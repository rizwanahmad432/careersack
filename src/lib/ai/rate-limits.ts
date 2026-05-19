import type { AITaskType } from "./types";

export const RATE_LIMITS: Record<AITaskType, { perHour: number; perDay: number }> = {
  bullet_rewrite: { perHour: 30, perDay: 100 },
  summary_generation: { perHour: 10, perDay: 30 },
  skill_suggestion: { perHour: 20, perDay: 50 },
  research_summary: { perHour: 15, perDay: 50 },
  email_draft: { perHour: 10, perDay: 30 },
  cv_tailor: { perHour: 5, perDay: 20 },
  general: { perHour: 50, perDay: 200 },
};
