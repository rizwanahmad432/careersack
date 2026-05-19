import { GoogleGenerativeAI } from "@google/generative-ai";
import type { AIProvider, GenerateOptions, GenerateResult } from "../types";
import { AIProviderError, AINotConfiguredError } from "../errors";

const apiKey = process.env.GEMINI_API_KEY;
const client = apiKey ? new GoogleGenerativeAI(apiKey) : null;

function selectModel(taskType: GenerateOptions["taskType"]): string {
  // Quality-critical tasks use Pro, fast tasks use Flash
  if (taskType === "cv_tailor" || taskType === "research_summary") {
    return "gemini-2.5-pro";
  }
  return "gemini-2.0-flash";
}

export const geminiProvider: AIProvider = {
  name: "gemini",
  async generate(opts: GenerateOptions): Promise<GenerateResult> {
    if (!client) {
      throw new AINotConfiguredError();
    }
    try {
      const model = client.getGenerativeModel({
        model: selectModel(opts.taskType),
        systemInstruction: opts.systemPrompt,
        generationConfig: {
          maxOutputTokens: opts.maxTokens ?? 1024,
          temperature: opts.temperature ?? 0.7,
        },
      });
      const result = await model.generateContent(opts.prompt);
      const text = result.response.text();
      const tokensUsed = result.response.usageMetadata?.totalTokenCount;
      return { text, provider: "gemini", tokensUsed };
    } catch (err) {
      throw new AIProviderError(
        err instanceof Error ? err.message : "Gemini call failed",
        "gemini",
        err
      );
    }
  },
};
