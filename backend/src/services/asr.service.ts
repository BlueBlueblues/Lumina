import { config } from "../config.js";
import { AppError, ServiceUnavailableError } from "../lib/errors.js";

function extFromMime(mimeType: string): string {
  const m = mimeType.toLowerCase();
  if (m.includes("wav")) return "wav";
  if (m.includes("mp4") || m.includes("m4a")) return "m4a";
  if (m.includes("ogg")) return "ogg";
  if (m.includes("mpeg") || m.includes("mp3")) return "mp3";
  return "webm";
}

export async function transcribeCloudAudio({
  audioBase64,
  mimeType = "audio/webm",
}: {
  audioBase64: string;
  mimeType?: string;
}): Promise<{ text: string; engine: "cloud-asr"; model: string }> {
  if (!config.ASR_API_KEY) {
    throw new ServiceUnavailableError("asr_unavailable", "云端语音识别未配置");
  }
  const cleanB64 = String(audioBase64 || "").replace(/^data:[^;]+;base64,/, "");
  const buf = Buffer.from(cleanB64, "base64");
  if (buf.length < 64 || buf.length > 6 * 1024 * 1024) {
    throw new AppError(400, "invalid_audio", "音频数据为空或超过 6 MB 限制。");
  }

  const ext = extFromMime(mimeType);
  const form = new FormData();
  form.append("model", config.ASR_MODEL);
  form.append("file", new Blob([buf], { type: mimeType || "audio/webm" }), `voice.${ext}`);

  const base = config.ASR_API_BASE_URL.replace(/\/+$/, "");
  const res = await fetch(`${base}/audio/transcriptions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.ASR_API_KEY}`,
    },
    body: form,
    signal: AbortSignal.timeout(18_000),
  });

  if (!res.ok) {
    throw new AppError(502, "asr_upstream_error", `云端语音识别暂不可用 (${res.status})`);
  }
  const data = (await res.json()) as { text?: string };
  return {
    text: String(data?.text ?? "").trim(),
    engine: "cloud-asr",
    model: config.ASR_MODEL,
  };
}
