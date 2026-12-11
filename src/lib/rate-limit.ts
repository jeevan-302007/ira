import { prisma } from "@/lib/prisma";

/**
 * In-memory fallback limiter for lightweight per-isolate checks (e.g. NextAuth route).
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
  reason?: "LIMIT_EXCEEDED" | "COOLDOWN";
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
      reason: "LIMIT_EXCEEDED",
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

/**
 * Database-backed rate limiter for Vercel serverless deployments.
 * Persists across cold starts and concurrent instances.
 */
export async function checkRateLimitDb(
  key: string,
  limit: number,
  windowMs: number,
  cooldownMs = 0
): Promise<RateLimitResult> {
  const now = new Date();
  const nowMs = now.getTime();

  return prisma.$transaction(async (tx) => {
    const bucket = await tx.rateLimitBucket.findUnique({ where: { key } });

    if (!bucket) {
      await tx.rateLimitBucket.create({
        data: {
          key,
          count: 1,
          windowStart: now,
          lastSentAt: cooldownMs > 0 ? now : null,
        },
      });
      return {
        allowed: true,
        remaining: Math.max(0, limit - 1),
        retryAfterSeconds: 0,
      };
    }

    const windowExpired = nowMs - bucket.windowStart.getTime() >= windowMs;
    if (windowExpired) {
      await tx.rateLimitBucket.update({
        where: { key },
        data: {
          count: 1,
          windowStart: now,
          lastSentAt: cooldownMs > 0 ? now : bucket.lastSentAt,
        },
      });
      return {
        allowed: true,
        remaining: Math.max(0, limit - 1),
        retryAfterSeconds: 0,
      };
    }

    if (cooldownMs > 0 && bucket.lastSentAt) {
      const elapsedSinceLast = nowMs - bucket.lastSentAt.getTime();
      if (elapsedSinceLast < cooldownMs) {
        return {
          allowed: false,
          remaining: Math.max(0, limit - bucket.count),
          retryAfterSeconds: Math.max(
            1,
            Math.ceil((cooldownMs - elapsedSinceLast) / 1000)
          ),
          reason: "COOLDOWN",
        };
      }
    }

    if (bucket.count >= limit) {
      const windowEndMs = bucket.windowStart.getTime() + windowMs;
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((windowEndMs - nowMs) / 1000)),
        reason: "LIMIT_EXCEEDED",
      };
    }

    const updated = await tx.rateLimitBucket.update({
      where: { key },
      data: {
        count: { increment: 1 },
        ...(cooldownMs > 0 ? { lastSentAt: now } : {}),
      },
    });

    return {
      allowed: true,
      remaining: Math.max(0, limit - updated.count),
      retryAfterSeconds: 0,
    };
  });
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
