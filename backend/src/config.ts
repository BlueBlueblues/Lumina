import "dotenv/config";
import { z } from "zod";

const booleanFromString = z
  .enum(["true", "false", "1", "0"])
  .default("false")
  .transform((value) => value === "true" || value === "1");

const optionalString = z.preprocess(
  (value) =>
    typeof value === "string" && value.trim() === "" ? undefined : value,
  z.string().min(1).optional(),
);

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  HOST: z.string().min(1).default("127.0.0.1"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  LOG_LEVEL: z
    .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
    .default("info"),
  TRUST_PROXY: booleanFromString,
  CORS_ORIGIN: z.string().default("http://localhost:5173,http://127.0.0.1:5173"),

  DATABASE_URL: optionalString,
  DATABASE_POOL_MAX: z.coerce.number().int().min(1).max(20).default(5),

  DEEPSEEK_API_KEY: optionalString,
  DEEPSEEK_BASE_URL: z.string().url().default("https://api.deepseek.com"),
  DEEPSEEK_CHAT_MODEL: z.string().min(1).default("deepseek-chat"),
  DEEPSEEK_VISION_MODEL: z.string().min(1).default("deepseek-chat"),
  AI_TEMPERATURE: z.coerce.number().min(0).max(2).default(0.4),
  AI_DISABLE_THINKING: booleanFromString,
  AI_FALLBACK_BASE_URL: optionalString,
  AI_FALLBACK_API_KEY: optionalString,
  AI_FALLBACK_MODEL: optionalString,
  AI_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().min(0).default(30),
  AI_DAILY_LIMIT: z.coerce.number().int().min(0).default(1000),
  ENABLE_LEGACY_AI_ROUTES: booleanFromString,

  // Image generation provider (optional at boot; postcard APIs return 503 when absent)
  IMAGE_PROVIDER: z.enum(["minimax", "disabled"]).default("minimax"),
  IMAGE_BASE_URL: z.string().url().default("https://api.minimaxi.com/v1"),
  IMAGE_API_KEY: optionalString,
  IMAGE_MODEL: z.enum(["image-01", "MiniMax-H3-Image", "minimax-h3-image-highspeed"]).default("image-01"),
  IMAGE_AREA: z.enum(["1K", "2K", "4K"]).default("1K"),
  IMAGE_FALLBACK_BASE_URL: optionalString,
  IMAGE_FALLBACK_API_KEY: optionalString,
  IMAGE_FALLBACK_MODEL: z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.enum(["image-01", "MiniMax-H3-Image", "minimax-h3-image-highspeed"]).optional(),
  ),
  IMAGE_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().min(1).default(6),
  IMAGE_DAILY_LIMIT: z.coerce.number().int().min(1).default(80),

  TOKEN_PEPPER: z.string().default(""),
  PAIRING_CODE_TTL_SECONDS: z.coerce.number().int().min(60).max(3600).default(600),

  RESEND_API_KEY: optionalString,
  RESEND_FROM: z.string().min(3).default("光影志 <noreply@notify.shiyulab.xyz>"),
  ASR_API_BASE_URL: z.string().url().default("https://api.siliconflow.cn/v1"),
  ASR_API_KEY: optionalString,
  ASR_MODEL: z.string().min(1).default("FunAudioLLM/SenseVoiceSmall"),
  VISION_BASE_URL: optionalString,
  VISION_API_KEY: optionalString,
  VISION_MODEL: z.string().min(1).default("glm-5.3-flash"),
  VISION_FALLBACK_BASE_URL: optionalString,
  VISION_FALLBACK_API_KEY: optionalString,
  VISION_FALLBACK_MODEL: optionalString,

  TTS_PRIMARY_PROVIDER: z.enum(["minimax", "openai", "disabled"]).default("minimax"),
  TTS_PRIMARY_BASE_URL: optionalString,
  TTS_PRIMARY_API_KEY: optionalString,
  TTS_PRIMARY_MODEL: z.string().min(1).default("speech-2.6-turbo"),
  TTS_PRIMARY_VOICE: z.string().min(1).default("female-shaonv"),
  TTS_FALLBACK_BASE_URL: optionalString,
  TTS_FALLBACK_API_KEY: optionalString,
  TTS_FALLBACK_MODEL: z.string().min(1).default("FunAudioLLM/CosyVoice2-0.5B"),
  TTS_FALLBACK_VOICE: z.string().min(1).default("FunAudioLLM/CosyVoice2-0.5B:claire"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid environment configuration:");
  console.error(parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const config = parsed.data;
export const isProduction = config.NODE_ENV === "production";

if (isProduction && config.TOKEN_PEPPER.length < 16) {
  console.error("TOKEN_PEPPER must be at least 16 characters in production.");
  process.exit(1);
}

export const corsOrigins = config.CORS_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
