import { geminiProvider } from "./providers/gemini";
import { checkRateLimit, logUsage } from "./usage";
import type { GenerateOptions, GenerateResult } from "./types";

/**
 * Main entry point for all AI generation in CareerStack.
 * Feature code MUST use this — never import Gemini SDK directly.
 */
export async function generateText(opts: GenerateOptions): Promise<GenerateResult> {
  // 1. Rate limit check (fast fail)
  await checkRateLimit(opts.userId, opts.taskType);
  
  // 2. Call Gemini
  const result = await geminiProvider.generate(opts);
  
  // 3. Log usage (non-blocking failure)
  await logUsage(opts.userId, opts.taskType, "gemini", result.tokensUsed);
  
  return result;
}

// Re-export types and errors for consumers
export type { GenerateOptions, GenerateResult, AITaskType } from "./types";
export { AIError, AIRateLimitError, AIProviderError, AINotConfiguredError } from "./errors";
