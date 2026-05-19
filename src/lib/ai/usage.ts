import { createAdminClient } from "@/lib/supabase/admin";
import { RATE_LIMITS } from "./rate-limits";
import { AIRateLimitError } from "./errors";
import type { AITaskType } from "./types";

export async function checkRateLimit(userId: string, taskType: AITaskType): Promise<void> {
  const admin = createAdminClient();
  const limit = RATE_LIMITS[taskType];
  
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  
  const [hourResult, dayResult] = await Promise.all([
    admin.from("ai_usage").select("*", { count: "exact", head: true })
      .eq("user_id", userId).eq("task_type", taskType).gte("created_at", oneHourAgo),
    admin.from("ai_usage").select("*", { count: "exact", head: true })
      .eq("user_id", userId).eq("task_type", taskType).gte("created_at", oneDayAgo),
  ]);
  
  const hourCount = hourResult.count ?? 0;
  const dayCount = dayResult.count ?? 0;
  
  if (hourCount >= limit.perHour) {
    throw new AIRateLimitError(`Hourly limit (${limit.perHour}) exceeded for ${taskType}`);
  }
  if (dayCount >= limit.perDay) {
    throw new AIRateLimitError(`Daily limit (${limit.perDay}) exceeded for ${taskType}`);
  }
}

export async function logUsage(
  userId: string,
  taskType: AITaskType,
  provider: "gemini",
  tokensUsed?: number
): Promise<void> {
  const admin = createAdminClient();
  const { error } = await admin.from("ai_usage").insert({
    user_id: userId,
    task_type: taskType,
    provider,
    tokens_used: tokensUsed ?? null,
  });
  if (error) {
    // Don't throw — usage logging failure shouldn't break AI calls
    console.error("Failed to log AI usage:", error);
  }
}
