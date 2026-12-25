import { createHash } from "node:crypto";
import type { FastifyReply, FastifyRequest } from "fastify";
import { verifyPassportTierToken } from "../services/sync.service.js";

interface SlidingBucket {
  timestamps: number[];
}

export interface TieredRateLimitOptions {
  guestPerMinute?: number;
  guestDailyPerIp?: number;
  passportPerMinute?: number;
  verifyToken?: (token: string) => Promise<boolean> | boolean;
}

export type RequestWithTier = FastifyRequest & { luminaTier?: "passport" | "guest" };

function extractDeviceToken(request: FastifyRequest): string | null {
  const authHeader = request.headers.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    const bearer = authHeader.slice("Bearer ".length).trim();
    if (bearer.length >= 20 && bearer.length <= 200) return bearer;
  }
  const deviceHeader = request.headers["x-lumina-device-token"];
  if (typeof deviceHeader === "string") {
    const token = deviceHeader.trim();
    if (token.length >= 20 && token.length <= 200) return token;
  }
  return null;
}

export function createRateLimiter(
  limitPerMinute: number,
  dailyGlobalLimit = 0,
  tierOptions?: TieredRateLimitOptions,
) {
  const buckets = new Map<string, SlidingBucket>();
  const guestDailyCounts = new Map<string, number>();
  let currentDay = new Date().toISOString().slice(0, 10);
  let dailyCount = 0;

  const sweeper = setInterval(() => {
    const cutoff = Date.now() - 60_000;
    for (const [key, bucket] of buckets) {
      bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);
      if (bucket.timestamps.length === 0) buckets.delete(key);
    }
  }, 60_000);
  sweeper.unref();

  return async function rateLimit(
    request: FastifyRequest,
    reply: FastifyReply,
  ): Promise<void> {
    const now = Date.now();
    const today = new Date(now).toISOString().slice(0, 10);
    if (today !== currentDay) {
      currentDay = today;
      dailyCount = 0;
      guestDailyCounts.clear();
    }

    const rawToken = extractDeviceToken(request);
    const verifier = tierOptions?.verifyToken ?? verifyPassportTierToken;
    const token = rawToken && (await verifier(rawToken)) ? rawToken : null;
    const tier: "passport" | "guest" = token ? "passport" : "guest";
    (request as RequestWithTier).luminaTier = tier;
    reply.header("X-Lumina-Tier", tier);

    if (dailyGlobalLimit > 0 && dailyCount >= dailyGlobalLimit) {
      await reply.status(503).send({
        error: {
          code: "ai_budget_exceeded",
          message: "今日 AI 服务调用已达配额上限，本地记录与检索仍可正常使用。",
        },
      });
      return;
    }

    const guestDailyCap = tierOptions?.guestDailyPerIp ?? 0;
    if (tier === "guest" && guestDailyCap > 0) {
      const ipDaily = guestDailyCounts.get(request.ip) ?? 0;
      if (ipDaily >= guestDailyCap) {
        await reply.status(429).send({
          error: {
            code: "guest_daily_limit",
            message: `今日游客端 AI 对话/整理已达每日配额（${guestDailyCap} 次/天），免费登录「光影通行证」即可解锁更高额度；本地记录与离线查始终可用。`,
          },
        });
        return;
      }
    }

    const effectivePerMinute =
      tier === "passport"
        ? (tierOptions?.passportPerMinute ?? limitPerMinute)
        : (tierOptions?.guestPerMinute !== undefined
            ? limitPerMinute > 0
              ? Math.min(limitPerMinute, tierOptions.guestPerMinute)
              : tierOptions.guestPerMinute
            : limitPerMinute);

    if (effectivePerMinute <= 0) {
      if (dailyGlobalLimit > 0) dailyCount += 1;
      if (tier === "guest" && guestDailyCap > 0) {
        guestDailyCounts.set(request.ip, (guestDailyCounts.get(request.ip) ?? 0) + 1);
      }
      return;
    }

    const bucketKey = token
      ? `passport:${createHash("sha256").update(token).digest("hex").slice(0, 16)}`
      : `guest:${request.ip}`;

    const cutoff = now - 60_000;
    let bucket = buckets.get(bucketKey);
    if (!bucket) {
      bucket = { timestamps: [] };
      buckets.set(bucketKey, bucket);
    } else {
      bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);
    }

    if (bucket.timestamps.length >= effectivePerMinute) {
      const oldest = bucket.timestamps[0] ?? now;
      const retryAfter = Math.max(1, Math.ceil((oldest + 60_000 - now) / 1000));
      await reply
        .header("Retry-After", String(retryAfter))
        .status(429)
        .send({
          error: {
            code: "rate_limited",
            message:
              tier === "guest"
                ? "游客每分钟调用频次已满，请稍候片刻或登录「光影通行证」解锁更高额度。"
                : "Too many AI requests. Please try again shortly.",
          },
        });
      return;
    }

    bucket.timestamps.push(now);
    if (dailyGlobalLimit > 0) dailyCount += 1;
    if (tier === "guest" && guestDailyCap > 0) {
      guestDailyCounts.set(request.ip, (guestDailyCounts.get(request.ip) ?? 0) + 1);
    }
  };
}

let sharedAiLimiter: ReturnType<typeof createRateLimiter> | null = null;
export function getSharedAiRateLimiter(
  limitPerMinute: number,
  dailyGlobalLimit: number,
  tierOptions?: TieredRateLimitOptions,
) {
  if (!sharedAiLimiter) {
    sharedAiLimiter = createRateLimiter(limitPerMinute, dailyGlobalLimit, tierOptions);
  }
  return sharedAiLimiter;
}
