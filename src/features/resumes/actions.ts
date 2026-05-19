"use server"

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import {
  createResumeSchema,
  renameResumeSchema,
  changeTemplateSchema,
  idSchema,
  type CreateResumeInput,
  type RenameResumeInput,
  type ChangeTemplateInput,
  type IdInput,
} from "./schemas";
import type { Resume, ResumeWithSections } from "./types";

export async function createResumeAction(
  input: CreateResumeInput
): Promise<{ resume?: Resume; error?: string }> {
  try {
    const { title, template } = createResumeSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    const { data, error } = await supabase
      .from("resumes")
      .insert({
        user_id: user.id,
        title: title || "Untitled Resume",
        template,
      })
      .select()
      .single();

    if (error) throw error;

    revalidatePath("/dashboard/resumes");
    return { resume: data };
  } catch (err) {
    console.error("createResumeAction error:", err);
    return { error: err instanceof Error ? err.message : "Failed to create resume" };
  }
}

export async function listResumesAction(): Promise<{
  resumes: Resume[];
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated", resumes: [] };
    }

    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("user_id", user.id)
      .is("deleted_at", null)
      .order("updated_at", { ascending: false });

    if (error) throw error;

    return { resumes: data || [] };
  } catch (err) {
    console.error("listResumesAction error:", err);
    return { resumes: [], error: err instanceof Error ? err.message : "Failed to list resumes" };
  }
}

export async function getResumeAction(input: IdInput): Promise<{
  resume?: ResumeWithSections;
  error?: string;
}> {
  try {
    const { id } = idSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    const { data: resume, error: resumeError } = await supabase
      .from("resumes")
      .select("*")
      .eq("id", id)
      .eq("user_id", user.id)
      .is("deleted_at", null)
      .single();

    if (resumeError || !resume) {
      return { error: "Resume not found" };
    }

    const { data: sections, error: sectionsError } = await supabase
      .from("resume_sections")
      .select("*")
      .eq("resume_id", id)
      .order("display_order", { ascending: true });

    if (sectionsError) throw sectionsError;

    const resumeWithSections: ResumeWithSections = {
      ...resume,
      sections: sections || [],
    };

    return { resume: resumeWithSections };
  } catch (err) {
    console.error("getResumeAction error:", err);
    return { error: err instanceof Error ? err.message : "Failed to get resume" };
  }
}

export async function renameResumeAction(
  input: RenameResumeInput
): Promise<{ success?: boolean; error?: string }> {
  try {
    const { id, title } = renameResumeSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    const { data, error } = await supabase
      .from("resumes")
      .update({ title })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error || !data) {
      return { error: "Resume not found or update failed" };
    }

    revalidatePath("/dashboard/resumes");
    revalidatePath(`/dashboard/resumes/${id}`);
    return { success: true };
  } catch (err) {
    console.error("renameResumeAction error:", err);
    return { error: err instanceof Error ? err.message : "Failed to rename resume" };
  }
}

export async function duplicateResumeAction(input: IdInput): Promise<{
  resume?: Resume;
  error?: string;
}> {
  try {
    const { id } = idSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    // 1. Fetch original resume and sections
    const { data: original, error: fetchError } = await supabase
      .from("resumes")
      .select("*, resume_sections(*)")
      .eq("id", id)
      .eq("user_id", user.id)
      .is("deleted_at", null)
      .single();

    if (fetchError || !original) {
      return { error: "Original resume not found" };
    }

    // 2. Insert new resume
    const { data: newResume, error: insertError } = await supabase
      .from("resumes")
      .insert({
        user_id: user.id,
        title: `${original.title} (Copy)`,
        template: original.template,
        full_name: original.full_name,
        professional_title: original.professional_title,
        email: original.email,
        phone: original.phone,
        location: original.location,
        website: original.website,
        linkedin: original.linkedin,
        github: original.github,
        summary: original.summary,
        is_tailored: original.is_tailored,
        parent_resume_id: original.parent_resume_id,
      })
      .select()
      .single();

    if (insertError || !newResume) throw insertError;

    // 3. Insert sections
    if (original.resume_sections && original.resume_sections.length > 0) {
      const newSections = original.resume_sections.map((section: any) => ({
        resume_id: newResume.id,
        section_type: section.section_type,
        display_order: section.display_order,
        content: section.content,
      }));

      const { error: sectionsInsertError } = await supabase
        .from("resume_sections")
        .insert(newSections);

      if (sectionsInsertError) throw sectionsInsertError;
    }

    revalidatePath("/dashboard/resumes");
    return { resume: newResume };
  } catch (err) {
    console.error("duplicateResumeAction error:", err);
    return { error: err instanceof Error ? err.message : "Failed to duplicate resume" };
  }
}

export async function deleteResumeAction(input: IdInput): Promise<{
  success?: boolean;
  error?: string;
}> {
  try {
    const { id } = idSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    // Soft delete: update deleted_at
    const { data, error } = await supabase
      .from("resumes")
      .update({ deleted_at: new Date().toISOString() })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error || !data) {
      return { error: "Resume not found or delete failed" };
    }

    revalidatePath("/dashboard/resumes");
    return { success: true };
  } catch (err) {
    console.error("deleteResumeAction error:", err);
    return { error: err instanceof Error ? err.message : "Failed to delete resume" };
  }
}

export async function changeResumeTemplateAction(
  input: ChangeTemplateInput
): Promise<{ success?: boolean; error?: string }> {
  try {
    const { id, template } = changeTemplateSchema.parse(input);
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return { error: "Not authenticated" };
    }

    const { data, error } = await supabase
      .from("resumes")
      .update({ template })
      .eq("id", id)
      .eq("user_id", user.id)
      .select()
      .single();

    if (error || !data) {
      return { error: "Resume not found or template update failed" };
    }

    revalidatePath(`/dashboard/resumes/${id}`);
    return { success: true };
  } catch (err) {
    console.error("changeResumeTemplateAction error:", err);
    return { error: err instanceof Error ? err.message : "Failed to change resume template" };
  }
}
