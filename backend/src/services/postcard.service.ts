import { config } from "../config.js";
import { AppError } from "../lib/errors.js";
import {
  buildBaoyuMinimaxPrompt,
  LUMINA_POSTCARD_IMAGERY_PROMPT,
} from "../prompts/postcard.prompts.js";
import { deepSeek } from "../providers/deepseek.provider.js";
import {
  postcardExtractResultSchema,
  sanitizeBannedVisualTriggers,
  type PostcardExtractRequest,
  type PostcardExtractResult,
  type PostcardGenerateRequest,
} from "../schemas/postcard.schema.js";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);

export type ImageModelName = "image-01" | "MiniMax-H3-Image" | "minimax-h3-image-highspeed";

export interface ImageRuntimeConfig {
  IMAGE_PROVIDER: "minimax" | "disabled";
  IMAGE_BASE_URL: string;
  IMAGE_API_KEY?: string;
  IMAGE_MODEL: ImageModelName;
  IMAGE_AREA: "1K" | "2K" | "4K";
  IMAGE_FALLBACK_BASE_URL?: string;
  IMAGE_FALLBACK_API_KEY?: string;
  IMAGE_FALLBACK_MODEL?: ImageModelName;
}

export function isImageConfigured(runtimeConfig: ImageRuntimeConfig = config): boolean {
  return Boolean(
    runtimeConfig.IMAGE_API_KEY && runtimeConfig.IMAGE_PROVIDER !== "disabled",
  );
}

export async function extractPostcardImagery(
  input: PostcardExtractRequest,
): Promise<PostcardExtractResult> {
  const raw = await deepSeek.json(
    [
      { role: "system", content: LUMINA_POSTCARD_IMAGERY_PROMPT },
      {
        role: "user",
        content: JSON.stringify({
          note: input.note,
          mood: input.mood ?? null,
        }),
      },
    ],
    postcardExtractResultSchema,
    { temperature: 0.2, maxTokens: 450 },
  );

  return {
    ...raw,
    imagery_zh: raw.imagery_zh
      .map((item) => sanitizeBannedVisualTriggers(item))
      .filter(Boolean)
      .slice(0, 6),
    focal_motifs_en:
      sanitizeBannedVisualTriggers(raw.focal_motifs_en) ||
      "soft morning mist drifting over quiet garden greenery",
    palette_en:
      sanitizeBannedVisualTriggers(raw.palette_en) ||
      "Background: Warm Off-White (#FAF8F0) paper wash; Primary: Muted Slate Teal (#5B8A8A); Accent: Soft Warm Apricot (#F4A261)",
  };
}

function extractImageUrl(payload: unknown): string | null {
  if (!payload || typeof payload !== "object") return null;
  const obj = payload as Record<string, unknown>;
  const data = obj.data;
  if (Array.isArray(data) && data.length > 0) {
    const first = data[0] as Record<string, unknown> | undefined;
    if (typeof first?.url === "string" && first.url.trim()) return first.url.trim();
  }
  if (data && typeof data === "object" && !Array.isArray(data)) {
    const dataObj = data as Record<string, unknown>;
    if (Array.isArray(dataObj.image_urls) && typeof dataObj.image_urls[0] === "string") {
      return dataObj.image_urls[0].trim();
    }
    if (Array.isArray(dataObj.data) && dataObj.data.length > 0) {
      const nested = dataObj.data[0] as Record<string, unknown> | undefined;
      if (typeof nested?.url === "string" && nested.url.trim()) return nested.url.trim();
    }
  }
  return null;
}

async function requestAndDownloadImage(
  baseUrlRaw: string,
  apiKey: string,
  model: ImageModelName,
  area: "1K" | "2K" | "4K",
  prompt: string,
  timeoutMs: number,
): Promise<{ imageDataUrl: string; model: ImageModelName }> {
  const baseUrl = baseUrlRaw.replace(/\/+$/, "");
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  };

  let upstreamUrl: string;
  let requestBody: Record<string, unknown>;
  if (model === "MiniMax-H3-Image" || model === "minimax-h3-image-highspeed") {
    upstreamUrl = `${baseUrl}/images/generations`;
    requestBody = {
      model,
      prompt,
      aspect_ratio: "4:3",
      area,
      response_format: "url",
    };
  } else {
    upstreamUrl = `${baseUrl}/image_generation`;
    requestBody = {
      model: "image-01",
      prompt,
      aspect_ratio: "4:3",
      response_format: "url",
      n: 1,
      prompt_optimizer: false,
    };
  }

  // Note: image generation is non-idempotent; never auto-retry on the same provider.
  let genRes: Response;
  try {
    genRes = await fetch(upstreamUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(requestBody),
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    throw new AppError(502, "image_provider_error", `生图请求超时或网络异常: ${msg}`);
  }

  let genJson: Record<string, unknown>;
  try {
    genJson = (await genRes.json()) as Record<string, unknown>;
  } catch {
    throw new AppError(502, "image_provider_error", "生图服务返回了无法解析的响应。");
  }

  const baseResp = genJson?.base_resp as { status_code?: number; status_msg?: string } | undefined;
  if (!genRes.ok || (baseResp && typeof baseResp.status_code === "number" && baseResp.status_code !== 0)) {
    const statusMsg = baseResp?.status_msg || `HTTP ${genRes.status}`;
    throw new AppError(502, "image_provider_error", `生图服务暂时不可用（${statusMsg}）。`);
  }

  const imageUrl = extractImageUrl(genJson);
  if (!imageUrl) {
    throw new AppError(502, "image_generation_failed", "生图服务未返回图片地址。");
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(imageUrl);
  } catch {
    throw new AppError(502, "image_generation_failed", "生图服务返回的图片地址无效。");
  }
  if (parsedUrl.protocol !== "https:") {
    throw new AppError(502, "image_generation_failed", "生图图片地址协议不受信任。");
  }

  let imgRes: Response;
  try {
    imgRes = await fetch(parsedUrl.toString(), {
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new AppError(502, "image_download_failed", "下载生成的明信片图片失败。");
  }
  if (!imgRes.ok) {
    throw new AppError(502, "image_download_failed", `下载生成的明信片图片失败（HTTP ${imgRes.status}）。`);
  }

  const contentTypeRaw = (imgRes.headers.get("content-type") || "image/jpeg")
    .split(";")[0]
    ?.trim()
    .toLowerCase() ?? "image/jpeg";
  const mime = ALLOWED_MIME.has(contentTypeRaw) ? contentTypeRaw : "image/jpeg";
  const arrayBuffer = await imgRes.arrayBuffer();
  if (arrayBuffer.byteLength === 0 || arrayBuffer.byteLength > MAX_IMAGE_BYTES) {
    throw new AppError(502, "image_download_failed", "生成的图片大小超出限制。");
  }

  const base64 = Buffer.from(arrayBuffer).toString("base64");
  return {
    imageDataUrl: `data:${mime};base64,${base64}`,
    model,
  };
}

export async function generatePostcardImage(
  input: PostcardGenerateRequest,
  runtimeConfig: ImageRuntimeConfig = config,
): Promise<{
  imageDataUrl: string;
  model: ImageModelName;
  elapsedMs: number;
  promptChars: number;
}> {
  if (!isImageConfigured(runtimeConfig)) {
    throw new AppError(
      503,
      "image_unavailable",
      "生图服务未配置，本地日记与检索功能不受影响。",
    );
  }

  const focalMotifs = sanitizeBannedVisualTriggers(input.focal_motifs_en);
  const paletteEn = sanitizeBannedVisualTriggers(input.palette_en);
  if (focalMotifs.length < 8 || paletteEn.length < 5) {
    throw new AppError(
      400,
      "invalid_postcard_prompt",
      "意象或配色参数过短，请补充后再试。",
    );
  }

  const prompt = buildBaoyuMinimaxPrompt({
    type: input.type,
    focal_motifs_en: focalMotifs,
    palette_en: paletteEn,
  });

  const startedAt = Date.now();
  const hasFallback = Boolean(
    runtimeConfig.IMAGE_FALLBACK_BASE_URL && runtimeConfig.IMAGE_FALLBACK_API_KEY,
  );
  const primaryTimeoutMs = hasFallback ? 45_000 : 95_000;

  try {
    const out = await requestAndDownloadImage(
      runtimeConfig.IMAGE_BASE_URL,
      runtimeConfig.IMAGE_API_KEY!,
      runtimeConfig.IMAGE_MODEL,
      runtimeConfig.IMAGE_AREA,
      prompt,
      primaryTimeoutMs,
    );
    return {
      ...out,
      elapsedMs: Date.now() - startedAt,
      promptChars: prompt.length,
    };
  } catch (err) {
    if (!(err instanceof AppError) || err.statusCode !== 502 || !hasFallback) {
      throw err;
    }
    const fallbackModel: ImageModelName = runtimeConfig.IMAGE_FALLBACK_MODEL ?? "MiniMax-H3-Image";
    console.warn(
      `[postcard] primary model ${runtimeConfig.IMAGE_MODEL} failed (${err.message}), failing over to ${fallbackModel}`,
    );
    const out = await requestAndDownloadImage(
      runtimeConfig.IMAGE_FALLBACK_BASE_URL!,
      runtimeConfig.IMAGE_FALLBACK_API_KEY!,
      fallbackModel,
      runtimeConfig.IMAGE_AREA,
      prompt,
      95_000,
    );
    return {
      ...out,
      elapsedMs: Date.now() - startedAt,
      promptChars: prompt.length,
    };
  }
}
