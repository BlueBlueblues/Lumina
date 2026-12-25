import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import Fastify, { type FastifyError } from "fastify";
import { config, corsOrigins } from "./config.js";
import { closePool, isDatabaseConfigured } from "./database/connection.js";
import { AppError } from "./lib/errors.js";
import { deepSeek } from "./providers/deepseek.provider.js";
import { isImageConfigured } from "./services/postcard.service.js";
import { isTtsConfigured } from "./services/tts.service.js";
import { aiRoutes } from "./routes/ai.routes.js";
import { luminaRoutes } from "./routes/lumina.routes.js";
import { syncRoutes } from "./routes/sync.routes.js";
import { evidenceRoutes } from "./routes/evidence.routes.js";
import { mcpRoutes } from "./routes/mcp.routes.js";
import { verifyPassportTierToken } from "./services/sync.service.js";

const app = Fastify({
  logger: {
    level: config.LOG_LEVEL,
    redact: ["req.headers.authorization", "req.headers.cookie", 'req.headers["x-lumina-device-token"]'],
  },
  bodyLimit: 16 * 1024 * 1024,
  trustProxy: config.TRUST_PROXY,
});

await app.register(helmet, {
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" },
  xContentTypeOptions: false,
  frameguard: false,
  referrerPolicy: false,
  hsts: false,
});

await app.register(cors, {
  origin: corsOrigins.includes("*") ? true : corsOrigins,
  exposedHeaders: ["X-Lumina-Tier", "Retry-After", "X-Lumina-Tts-Provider", "X-Lumina-Tts-Model"],
});

app.setNotFoundHandler((_request, reply) =>
  reply.status(404).send({
    error: { code: "not_found", message: "Not found." },
  }),
);

app.setErrorHandler((error: FastifyError, request, reply) => {
  if (error instanceof AppError) {
    if (error.statusCode >= 500) {
      request.log.error({ err: error, code: error.code }, "request failed");
    }
    return reply.status(error.statusCode).send({
      error: {
        code: error.code,
        message: error.message,
        ...(error.statusCode < 500 && error.details !== undefined
          ? { details: error.details }
          : {}),
      },
    });
  }

  if (error.statusCode === 413) {
    return reply.status(413).send({
      error: {
        code: "payload_too_large",
        message: "Request body is too large.",
      },
    });
  }

  request.log.error({ err: error }, "unhandled error");
  return reply.status(500).send({
    error: { code: "internal_error", message: "Internal server error." },
  });
});

const BUILD_RELEASE = process.env.LUMINA_BUILD_RELEASE || "v2.0.0-20261219";

app.get("/api/health", async (request, reply) => {
  const devTok = typeof request.headers["x-lumina-device-token"] === "string" ? request.headers["x-lumina-device-token"].trim() : "";
  const authHdr = typeof request.headers.authorization === "string" && request.headers.authorization.startsWith("Bearer ") ? request.headers.authorization.slice(7).trim() : "";
  const candidate = devTok.length >= 20 ? devTok : authHdr.length >= 20 ? authHdr : "";
  const currentTier = candidate && (await verifyPassportTierToken(candidate)) ? "passport" : "guest";
  reply.header("X-Lumina-Tier", currentTier);
  return ({
  currentTier,
  ok: true,
  service: "lumina-backend",
  version: "2.0.0",
  build: BUILD_RELEASE,
  time: new Date().toISOString(),
  syncConfigured: isDatabaseConfigured(),
  aiConfigured: deepSeek.configured,
  imageConfigured: isImageConfigured(),
  asrConfigured: Boolean(config.ASR_API_KEY),
  ttsConfigured: isTtsConfigured(),
  emailOtpConfigured: Boolean(config.RESEND_API_KEY),
  visionDedicated: Boolean(config.VISION_API_KEY && config.VISION_BASE_URL),
  models: {
    chat: config.DEEPSEEK_CHAT_MODEL,
    chatFallback: config.AI_FALLBACK_MODEL ?? null,
    vision: config.VISION_API_KEY && config.VISION_BASE_URL ? config.VISION_MODEL : config.DEEPSEEK_VISION_MODEL,
    visionFallback: config.VISION_FALLBACK_MODEL ?? null,
    asr: config.ASR_MODEL,
    ttsPrimary: config.TTS_PRIMARY_MODEL,
    ttsFallback: config.TTS_FALLBACK_MODEL,
    image: config.IMAGE_MODEL,
  },
  rateLimitTiers: {
    guest: { perMinute: 15, dailyPerIp: 80 },
    passport: { perMinute: config.AI_RATE_LIMIT_PER_MINUTE, dailyGlobalLimit: config.AI_DAILY_LIMIT },
    image: { perMinute: config.IMAGE_RATE_LIMIT_PER_MINUTE, dailyGlobalLimit: config.IMAGE_DAILY_LIMIT },
  },
  });
});

if (config.ENABLE_LEGACY_AI_ROUTES) {
  await app.register(aiRoutes, { prefix: "/api/ai" });
}
await app.register(luminaRoutes, { prefix: "/api/lumina" });
await app.register(syncRoutes, { prefix: "/api/sync" });
await app.register(evidenceRoutes, { prefix: "/api/recall" });
await app.register(mcpRoutes, { prefix: "/api/mcp" });

app.addHook("onClose", async () => {
  await closePool();
});

async function shutdown(signal: string): Promise<void> {
  app.log.info({ signal }, "shutting down");
  try {
    await app.close();
    process.exit(0);
  } catch (error) {
    console.error("Graceful shutdown failed:", error);
    process.exit(1);
  }
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

try {
  await app.listen({ host: config.HOST, port: config.PORT });
  app.log.info(
    {
      syncConfigured: isDatabaseConfigured(),
      aiConfigured: deepSeek.configured,
    },
    "Lumina backend ready",
  );
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
