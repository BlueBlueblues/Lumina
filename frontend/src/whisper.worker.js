/**
 * Off-main-thread Whisper-Tiny ASR Web Worker for Lumina.
 * Keeps UI responsive during WASM/ONNX compilation and inference.
 */

const WHISPER_MODEL_ID = "Xenova/whisper-tiny";
const VENDOR_RUNTIME_URL = "/vendor/transformers/transformers.web.min.js";
const VENDOR_FALLBACK_URL = "/vendor/transformers/transformers.min.js";
const CDN_RUNTIME_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";

let pipelinePromise = null;
let loadedModUrl = "";

async function headOk(url) {
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

async function getPipeline(emit) {
  if (pipelinePromise) return pipelinePromise;
  pipelinePromise = (async () => {
    emit({ type: "progress", pct: 4, message: "正在初始化后台语音引擎…" });
    let runtimeUrl = CDN_RUNTIME_URL;
    let isLocalVendor = false;
    if (await headOk(VENDOR_RUNTIME_URL)) {
      runtimeUrl = VENDOR_RUNTIME_URL;
      isLocalVendor = true;
    } else if (await headOk(VENDOR_FALLBACK_URL)) {
      runtimeUrl = VENDOR_FALLBACK_URL;
      isLocalVendor = true;
    }
    loadedModUrl = runtimeUrl;
    const mod = await import(/* @vite-ignore */ runtimeUrl);
    const env = mod?.env;
    const pipeline = mod?.pipeline;
    if (typeof pipeline !== "function") {
      throw new Error("未能加载离线语音推理运行时。");
    }

    const hasLocalModel = await headOk(`/models/${WHISPER_MODEL_ID}/config.json`);
    if (env) {
      if (isLocalVendor && env.backends?.onnx?.wasm) {
        env.backends.onnx.wasm.wasmPaths = "/vendor/transformers/";
        if (typeof crossOriginIsolated !== "undefined" && !crossOriginIsolated) {
          env.backends.onnx.wasm.numThreads = 1;
        }
      }
      if (hasLocalModel) {
        env.allowLocalModels = true;
        env.localModelPath = "/models/";
        env.allowRemoteModels = false;
      } else {
        env.allowLocalModels = false;
        env.allowRemoteModels = true;
        env.remoteHost = "https://hf-mirror.com/";
      }
    }

    let lastFileNotice = 0;
    const pipe = await pipeline("automatic-speech-recognition", WHISPER_MODEL_ID, {
      dtype: "q8",
      progress_callback: (info) => {
        if (typeof info?.progress === "number") {
          const pct = Math.max(5, Math.min(95, Math.round(info.progress)));
          if (pct >= 95) {
            emit({ type: "progress", pct: 96, message: "正在后台编译本地 Whisper 模型（不卡顿页面）…" });
          } else {
            emit({ type: "progress", pct, message: `正在加载离线语音模型 (${pct}%)…` });
          }
        } else if (info?.status === "ready" || info?.status === "done") {
          const now = Date.now();
          if (now - lastFileNotice > 400) {
            lastFileNotice = now;
            emit({ type: "progress", pct: 97, message: "模型分片就绪，正在完成推理管线初始化…" });
          }
        }
      },
    });
    emit({ type: "progress", pct: 100, message: "本机 Whisper 已就绪 · 断网可用" });
    return pipe;
  })().catch((err) => {
    pipelinePromise = null;
    throw err;
  });
  return pipelinePromise;
}

self.addEventListener("message", async (event) => {
  const data = event.data || {};
  const id = data.id ?? null;
  const emit = (payload) => self.postMessage({ ...payload, id });

  if (data.type === "preload") {
    try {
      await getPipeline(emit);
      emit({ type: "ready", runtime: loadedModUrl });
    } catch (err) {
      emit({ type: "error", message: err instanceof Error ? err.message : "语音引擎加载失败" });
    }
    return;
  }

  if (data.type === "transcribe") {
    try {
      const transcriber = await getPipeline(emit);
      emit({ type: "progress", pct: 99, message: "正在后台离线识别中文语音（0 音频上传）…" });
      const pcm = data.pcm instanceof Float32Array ? data.pcm : Float32Array.from(data.pcm || []);
      const out = await transcriber(pcm, {
        language: "chinese",
        task: "transcribe",
        chunk_length_s: 30,
        stride_length_s: 5,
      });
      emit({ type: "result", text: String(out?.text || "").trim() });
    } catch (err) {
      emit({ type: "error", message: err instanceof Error ? err.message : "本地语音转写失败" });
    }
  }
});
