import { z } from "zod";

export const templateIdSchema = z.enum([
  "classic",
  "modern",
  "minimal",
  "creative",
  "academic",
]);

export const createResumeSchema = z.object({
  title: z.string().min(1).max(100).optional(),
  template: templateIdSchema.default("classic"),
});

export const renameResumeSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(100),
});

export const changeTemplateSchema = z.object({
  id: z.string().uuid(),
  template: templateIdSchema,
});

export const idSchema = z.object({
  id: z.string().uuid(),
});

export type CreateResumeInput = z.infer<typeof createResumeSchema>;
export type RenameResumeInput = z.infer<typeof renameResumeSchema>;
export type ChangeTemplateInput = z.infer<typeof changeTemplateSchema>;
export type IdInput = z.infer<typeof idSchema>;
