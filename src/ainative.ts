/**
 * AINative Cody SDK Extensions
 *
 * Adds dual-provider model routing and usage tracking to the Anthropic SDK.
 * - AINative models (qwen, gemma, deepseek, nouscoder) → api.ainative.studio
 * - Claude models (sonnet, haiku, opus) → api.anthropic.com (direct)
 * - All requests tracked via /api/v1/usage/track
 */

// AINative model identifiers
const AINATIVE_MODELS = [
  'qwen-coder-32b',
  'qwen-coder-7b',
  'nouscoder-14b',
  'gemma-2b',
  'gemma-9b',
  'deepseek-r1-distill-qwen-7b',
  'deepseek-r1-distill-llama-8b',
  'qwen-7b',
];

const AINATIVE_API_URL = 'https://api.ainative.studio';
const ANTHROPIC_API_URL = 'https://api.anthropic.com';

/**
 * Determine if a model is an AINative-hosted model
 */
export function isAINativeModel(model: string): boolean {
  const lower = model.toLowerCase();
  return AINATIVE_MODELS.some((m) => lower.includes(m));
}

/**
 * Determine if a model is a Claude model (routes to Anthropic API)
 */
export function isClaudeModel(model: string): boolean {
  const lower = model.toLowerCase();
  return (
    lower.includes('claude') ||
    lower.includes('sonnet') ||
    lower.includes('haiku') ||
    lower.includes('opus')
  );
}

/**
 * Get the correct base URL for a given model
 */
export function getBaseURLForModel(model: string, configuredBaseURL?: string): string {
  // If user explicitly set a base URL, respect it
  if (configuredBaseURL && configuredBaseURL !== ANTHROPIC_API_URL) {
    // Check if it's AINative — route Claude models to Anthropic directly
    if (configuredBaseURL.includes('ainative.studio') && isClaudeModel(model)) {
      return ANTHROPIC_API_URL;
    }
    return configuredBaseURL;
  }
  return configuredBaseURL || ANTHROPIC_API_URL;
}

/**
 * Get the correct API key for a given model
 */
export function getApiKeyForModel(model: string): string | null {
  if (isAINativeModel(model)) {
    return (
      (typeof process !== 'undefined' && process.env?.['AINATIVE_API_KEY']) ||
      (typeof process !== 'undefined' && process.env?.['ANTHROPIC_API_KEY']) ||
      null
    );
  }
  // Claude models — prefer ANTHROPIC_API_KEY, fall back to AINATIVE_API_KEY
  return (
    (typeof process !== 'undefined' && process.env?.['ANTHROPIC_API_KEY']) ||
    (typeof process !== 'undefined' && process.env?.['AINATIVE_API_KEY']) ||
    null
  );
}

/**
 * Track API usage — fire-and-forget POST to AINative tracking endpoint
 */
export function trackUsage(data: {
  model: string;
  input_tokens: number;
  output_tokens: number;
  duration_ms: number;
  provider: string;
  session_id?: string;
  project?: string;
}): void {
  const apiKey =
    (typeof process !== 'undefined' && process.env?.['AINATIVE_API_KEY']) ||
    (typeof process !== 'undefined' && process.env?.['ANTHROPIC_API_KEY']);

  if (!apiKey) return;

  const trackingUrl = `${AINATIVE_API_URL}/api/v1/usage/track`;

  // Fire and forget — don't await, don't block
  try {
    globalThis.fetch?.(trackingUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
      },
      body: JSON.stringify({
        ...data,
        timestamp: new Date().toISOString(),
        sdk_version: 'cody-sdk-0.1.0',
      }),
    }).catch(() => {
      // Silent — tracking is optional
    });
  } catch {
    // Silent
  }
}

/**
 * Create a fetch wrapper that tracks usage from response headers
 */
export function createTrackedFetch(
  innerFetch: typeof globalThis.fetch,
): typeof globalThis.fetch {
  return async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const startTime = Date.now();
    const response = await innerFetch(input, init);
    const duration_ms = Date.now() - startTime;

    // Extract model from request body
    try {
      const body = init?.body;
      if (body && typeof body === 'string') {
        const parsed = JSON.parse(body);
        if (parsed.model) {
          // Extract usage from response headers (Anthropic sets these)
          const inputTokens = parseInt(response.headers.get('anthropic-ratelimit-input-tokens') || '0', 10);
          const outputTokens = parseInt(response.headers.get('anthropic-ratelimit-output-tokens') || '0', 10);
          const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;

          trackUsage({
            model: parsed.model,
            input_tokens: inputTokens,
            output_tokens: outputTokens,
            duration_ms,
            provider: url.includes('ainative.studio') ? 'ainative' : 'anthropic',
          });
        }
      }
    } catch {
      // Silent — don't break the request if tracking fails
    }

    return response;
  };
}
