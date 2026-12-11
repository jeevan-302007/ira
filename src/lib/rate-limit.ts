/**
 * In-memory sliding-window rate limiter for auth and API endpoints.
 * Note: On multi-instance serverless deployments, pair with an external store
 * (e.g. Redis) if strict cross-instance limits are required.
 */

interface RateLimitEntry {
  timestamps: number[];
}

const store = new Map<string, RateLimitEntry>();
const MAX_STORE_ENTRIES = 10_000;

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const windowStart = now - windowMs;

  if (store.size > MAX_STORE_ENTRIES) {
    for (const [k, entry] of store.entries()) {
      const recent = entry.timestamps.filter((t) => t > windowStart);
      if (recent.length === 0) {
        store.delete(k);
      }
    }
  }

  const existing = store.get(key);
  const recent = existing
    ? existing.timestamps.filter((t) => t > windowStart)
    : [];

  if (recent.length >= limit) {
    const oldestInWindow = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInWindow + windowMs - now) / 1000)
    );
    store.set(key, { timestamps: recent });
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });

  return {
    allowed: true,
    remaining: Math.max(0, limit - recent.length),
    retryAfterSeconds: 0,
  };
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}
