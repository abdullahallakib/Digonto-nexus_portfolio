/**
 * Minimal in-memory sliding-window rate limiter for public form endpoints.
 * Swap for Upstash Redis (UPSTASH_REDIS_REST_URL/TOKEN) once traffic
 * outgrows a single Vercel region — the call signature stays identical.
 */
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

const hits = new Map<string, number[]>();

export function rateLimit(key: string): { success: boolean; remaining: number } {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const timestamps = (hits.get(key) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= MAX_REQUESTS) {
    hits.set(key, timestamps);
    return { success: false, remaining: 0 };
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return { success: true, remaining: MAX_REQUESTS - timestamps.length };
}
