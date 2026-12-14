import { config } from "../config.js";
import { AppError, ServiceUnavailableError } from "../lib/errors.js";
import type { TtsSpeakRequest } from "../schemas/lumina.schema.js";

export type TtsProviderName = "minimax" | "siliconflow";

export interface TtsSynthesizeResult {
  audio: Buffer;
  contentType: "audio/mpeg";
  provider: TtsProviderName;
  model: string;
}

export function isTtsConfigured(): boolean {
  const minimaxReady =
    config.TTS_PRIMARY_PROVIDER !== "disabled" &&
    Boolean((config.TTS_PRIMARY_API_KEY || config.IMAGE_API_KEY)?.trim());
  const siliconflowReady = Boolean((config.TTS_FALLBACK_API_KEY || config.ASR_API_KEY)?.trim());
  return minimaxReady || siliconflowReady;
}

export function sanitizeTtsText(raw: string): string {
  return String(raw || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/^[#>\s*-]+/gm, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 450);
}

async function callMinimaxTts(
  text: string,
  scene: TtsSpeakRequest["scene"],
  speed: number,
  fetchFn: typeof fetch,
): Promise<TtsSynthesizeResult> {
  const apiKey = (config.TTS_PRIMARY_API_KEY || config.IMAGE_API_KEY || "").trim();
  const baseUrl = (config.TTS_PRIMARY_BASE_URL || config.IMAGE_BASE_URL || "https://api.minimaxi.com/v1").replace(
    /\/+$/,
    "",
  );
  if (!apiKey) {
    throw new Error("minimax_unconfigured");
  }
  const voiceId = scene === "recall" ? "female-yujie" : config.TTS_PRIMARY_VOICE;
  const res = await fetchFn(`${baseUrl}/t2a_v2`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: config.TTS_PRIMARY_MODEL,
      text,
      stream: false,
      voice_setting: {
        voice_id: voiceId,
        speed: Number(speed.toFixed(2)),
        vol: 1,
        pitch: 0,
      },
      audio_setting: {
        sample_rate: 32000,
        bitrate: 128000,
        format: "mp3",
        channel: 1,
      },
    }),
    signal: AbortSignal.timeout(12_000),
  });
  if (!res.ok) {
    throw new Error(`minimax_http_${res.status}`);
  }
  const json = (await res.json()) as {
    base_resp?: { status_code?: number; status_msg?: string };
    data?: { audio?: string };
  };
  if (json.base_resp?.status_code && json.base_resp.status_code !== 0) {
    throw new Error(`minimax_biz_${json.base_resp.status_code}`);
  }
  const hex = String(json.data?.audio || "").trim();
  if (!hex || !/^[0-9a-fA-F]+$/.test(hex)) {
    throw new Error("minimax_empty_audio");
  }
  const audio = Buffer.from(hex, "hex");
  if (audio.length < 256) {
    throw new Error("minimax_short_audio");
  }
  return {
    audio,
    contentType: "audio/mpeg",
    provider: "minimax",
    model: config.TTS_PRIMARY_MODEL,
  };
}

async function callSiliconFlowTts(
  text: string,
  scene: TtsSpeakRequest["scene"],
  speed: number,
  fetchFn: typeof fetch,
): Promise<TtsSynthesizeResult> {
  const apiKey = (config.TTS_FALLBACK_API_KEY || config.ASR_API_KEY || "").trim();
  const baseUrl = (config.TTS_FALLBACK_BASE_URL || config.ASR_API_BASE_URL || "https://api.siliconflow.cn/v1").replace(
    /\/+$/,
    "",
  );
  if (!apiKey) {
    throw new Error("siliconflow_unconfigured");
  }
  const voice =
    scene === "recall" ? `${config.TTS_FALLBACK_MODEL}:anna` : config.TTS_FALLBACK_VOICE;
  const res = await fetchFn(`${baseUrl}/audio/speech`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: config.TTS_FALLBACK_MODEL,
      input: text,
      voice,
      response_format: "mp3",
      speed: Number(speed.toFixed(2)),
    }),
    signal: AbortSignal.timeout(12_000),
  });
  if (!res.ok) {
    throw new Error(`siliconflow_http_${res.status}`);
  }
  const arr = await res.arrayBuffer();
  const audio = Buffer.from(arr);
  if (audio.length < 256) {
    throw new Error("siliconflow_short_audio");
  }
  return {
    audio,
    contentType: "audio/mpeg",
    provider: "siliconflow",
    model: config.TTS_FALLBACK_MODEL,
  };
}

export async function synthesizeSpeech(
  input: TtsSpeakRequest,
  deps?: { fetchFn?: typeof fetch },
): Promise<TtsSynthesizeResult> {
  if (!isTtsConfigured()) {
    throw new ServiceUnavailableError("tts_unavailable", "云端语音播报未配置");
  }
  const cleanText = sanitizeTtsText(input.text);
  if (!cleanText) {
    throw new AppError(400, "invalid_tts_text", "没有可朗读的有效文字。");
  }
  const fetchFn = deps?.fetchFn ?? fetch;

  const primaryEnabled =
    config.TTS_PRIMARY_PROVIDER === "minimax" &&
    Boolean((config.TTS_PRIMARY_API_KEY || config.IMAGE_API_KEY)?.trim());
  const fallbackEnabled = Boolean((config.TTS_FALLBACK_API_KEY || config.ASR_API_KEY)?.trim());

  const errors: string[] = [];
  if (primaryEnabled) {
    try {
      return await callMinimaxTts(cleanText, input.scene, input.speed, fetchFn);
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
    }
  }
  if (fallbackEnabled) {
    try {
      return await callSiliconFlowTts(cleanText, input.scene, input.speed, fetchFn);
    } catch (err) {
      errors.push(err instanceof Error ? err.message : String(err));
    }
  }
  throw new AppError(
    502,
    "tts_upstream_error",
    `云端语音合成暂不可用 (${errors[0] || "upstream_failed"})`,
  );
}
