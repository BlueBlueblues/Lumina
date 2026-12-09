/**
 * Off-main-thread Whisper-Tiny ASR Web Worker for Lumina.
 * Keeps UI responsive during WASM/ONNX compilation and inference,
 * broadcasts monotonic multi-file download progress across concurrent callers,
 * and configures single-thread non-proxied WASM when Cross-Origin-Isolated is absent.
 */

const WHISPER_MODEL_ID = "Xenova/whisper-tiny";
const VENDOR_RUNTIME_URL = "/vendor/transformers/transformers.min.js";
const CDN_RUNTIME_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";

let pipelinePromise = null;
let loadedModUrl = "";

const FILE_WEIGHTS = [
  ["decoder_model_merged", 30.7],
  ["encoder_model", 10.1],
  ["tokenizer.json", 2.5],
  ["vocab.json", 1.0],
  ["merges.txt", 0.5],
];

function weightForFile(file = "") {
  for (const [needle, weight] of FILE_WEIGHTS) {
    if (file.includes(needle)) return weight;
  }
  return 0.4;
}

async function headOk(url) {
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

async function getPipeline() {
  if (pipelinePromise) return pipelinePromise;
  const emitProgress = (pct, message) => {
    self.postMessage({ type: "progress", broadcast: true, pct, message });
  };

  pipelinePromise = (async () => {
    emitProgress(4, "正在初始化端侧离线语音引擎…");
    let runtimeUrl = CDN_RUNTIME_URL;
    let isLocalVendor = false;
    if (await headOk(VENDOR_RUNTIME_URL)) {
      runtimeUrl = VENDOR_RUNTIME_URL;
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
        env.backends.onnx.wasm.proxy = false;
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

    const fileMap = new Map();
    let maxPct = 5;
    let lastEmitAt = 0;

    const pipe = await pipeline("automatic-speech-recognition", WHISPER_MODEL_ID, {
      dtype: "q8",
      progress_callback: (info) => {
        const key = String(info?.file || info?.name || "model");
        if (typeof info?.progress === "number") {
          const prev = fileMap.get(key) || { ratio: 0, weight: weightForFile(key) };
          const total = typeof info?.total === "number" && info.total > 0 ? info.total / (1024 * 1024) : prev.weight;
          fileMap.set(key, {
            ratio: Math.max(prev.ratio, Math.min(1, info.progress / 100)),
            weight: Math.max(0.4, total),
          });
        } else if (info?.status === "done" || info?.status === "ready") {
          const prev = fileMap.get(key) || { ratio: 1, weight: weightForFile(key) };
          fileMap.set(key, { ratio: 1, weight: prev.weight });
        } else {
          return;
        }

        let weightedDone = 0;
        let weightSum = 45.0; // full quantized whisper-tiny budget (~45 MB)
        let actualSum = 0;
        for (const item of fileMap.values()) {
          weightedDone += item.ratio * item.weight;
          actualSum += item.weight;
        }
        weightSum = Math.max(weightSum, actualSum);
        const pct = Math.max(maxPct, Math.min(97, Math.round(5 + (weightedDone / weightSum) * 92)));
        const now = Date.now();
        if (pct > maxPct || now - lastEmitAt > 450) {
          maxPct = pct;
          lastEmitAt = now;
          if (pct >= 95) {
            emitProgress(96, "正在后台初始化本地 Whisper 模型（不卡顿页面）…");
          } else {
            emitProgress(pct, `正在加载离线语音模型 (${pct}%)…`);
          }
        }
      },
    });
    emitProgress(100, "本机 Whisper 已就绪 · 断网可用");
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
      await getPipeline();
      emit({ type: "ready", runtime: loadedModUrl });
    } catch (err) {
      emit({ type: "error", message: err instanceof Error ? err.message : "语音引擎加载失败" });
    }
    return;
  }

  if (data.type === "transcribe") {
    try {
      const transcriber = await getPipeline();
      emit({ type: "progress", broadcast: true, pct: 99, message: "正在本机离线识别中文语音（0 音频上传）…" });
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
