import { PageTransition } from '@/features/dashboard/components/page-transition';
import { EmptyState } from '@/features/dashboard/components/empty-state';
import { ResumeIllustration } from '@/features/dashboard/components/illustrations';
import { listResumesAction } from "@/features/resumes/actions";
import { CreateResumeCTA } from "@/features/resumes/components/create-resume-cta";

export default async function ResumesPage() {
  const { resumes, error } = await listResumesAction();
  
  if (error) {
    console.error("[ResumesPage] listResumesAction error:", error);
  }
  console.log("[ResumesPage] listResumesAction returned:", resumes?.length ?? 0, "resumes");

  return (
    <PageTransition>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Resumes
            </h1>

            <p className="text-muted-foreground mt-1">
              Manage and tailor your professional resumes.
            </p>
          </div>
        </div>

        <div className="bg-card rounded-xl border shadow-sm">
          <EmptyState
            title="No resumes yet"
            description="Create your first tailored resume to start applying for jobs with confidence."
            action={<CreateResumeCTA />}
            illustration={<ResumeIllustration />}
          />
        </div>

      </div>
    </PageTransition>
  );
}