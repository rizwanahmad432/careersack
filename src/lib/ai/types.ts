export type AITaskType =
  | "bullet_rewrite"
  | "summary_generation"
  | "skill_suggestion"
  | "research_summary"
  | "email_draft"
  | "cv_tailor"
  | "general";

export interface GenerateOptions {
  prompt: string;
  systemPrompt?: string;
  maxTokens?: number;
  temperature?: number;
  userId: string;
  taskType: AITaskType;
}

export interface GenerateResult {
  text: string;
  provider: "gemini";
  tokensUsed?: number;
}

export interface AIProvider {
  name: "gemini";
  generate(opts: GenerateOptions): Promise<GenerateResult>;
}
