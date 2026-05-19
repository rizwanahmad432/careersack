export class AIError extends Error {
  constructor(message: string, public code: string, public cause?: unknown) {
    super(message);
    this.name = "AIError";
  }
}

export class AIRateLimitError extends AIError {
  constructor(message: string = "AI rate limit exceeded") {
    super(message, "RATE_LIMIT");
    this.name = "AIRateLimitError";
  }
}

export class AIProviderError extends AIError {
  constructor(message: string, public provider: string, cause?: unknown) {
    super(message, "PROVIDER_ERROR", cause);
    this.name = "AIProviderError";
  }
}

export class AINotConfiguredError extends AIError {
  constructor() {
    super("AI features are not configured. Set GEMINI_API_KEY in environment.", "NOT_CONFIGURED");
    this.name = "AINotConfiguredError";
  }
}
