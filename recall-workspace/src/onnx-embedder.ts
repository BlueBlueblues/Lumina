import { clearVectorCache, setLocalEmbedder, type LocalEmbedder } from "./hybrid-search";

export const ONNX_MODEL_ID = "Xenova/bge-small-zh-v1.5";
const VENDOR_RUNTIME_URL = "/vendor/transformers/transformers.min.js";
const TRANSFORMERS_CDN = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";

type ProgressCb = (progress: number, message: string) => void;

let cachedEmbedder: LocalEmbedder | null = null;
let activeLoadToken = 0;

export function cancelBrowserOnnxEmbedder(): void {
  activeLoadToken += 1;
}

export function resetBrowserOnnxEmbedderCache(): void {
  activeLoadToken += 1;
  cachedEmbedder = null;
  setLocalEmbedder(null);
  clearVectorCache();
}

async function headOk(url: string): Promise<boolean> {
  if (typeof window === "undefined" || typeof fetch !== "function") return false;
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

async function loadTransformersModule(): Promise<{ mod: Record<string, unknown>; localVendor: boolean }> {
  const customLoader = (globalThis as { __LUMINA_TRANSFORMERS_LOADER__?: () => Promise<Record<string, unknown>> })
    .__LUMINA_TRANSFORMERS_LOADER__;
  if (typeof customLoader === "function") {
    return { mod: await customLoader(), localVendor: false };
  }
  if (await headOk(VENDOR_RUNTIME_URL)) {
    return { mod: await import(/* @vite-ignore */ VENDOR_RUNTIME_URL), localVendor: true };
  }
  return { mod: await import(/* @vite-ignore */ TRANSFORMERS_CDN), localVendor: false };
}

export async function enableBrowserOnnxEmbedder(onProgress?: ProgressCb): Promise<LocalEmbedder> {
  if (cachedEmbedder) {
    setLocalEmbedder(cachedEmbedder);
    clearVectorCache();
    onProgress?.(100, "已启用端侧 ONNX 语义模型（bge-small-zh-v1.5）");
    return cachedEmbedder;
  }

  const token = ++activeLoadToken;
  const ensureNotCancelled = () => {
    if (token !== activeLoadToken) {
      throw new DOMException("已取消加载 ONNX 语义模型", "AbortError");
    }
  };

  onProgress?.(5, "正在初始化 WebAssembly / ONNX 推理引擎…");
  const { mod, localVendor } = await loadTransformersModule();
  ensureNotCancelled();
  const env = mod.env as Record<string, unknown> | undefined;
  const pipeline = mod.pipeline as (
    task: string,
    model: string,
    options?: Record<string, unknown>,
  ) => Promise<(text: string, opts?: Record<string, unknown>) => Promise<{ data: ArrayLike<number> }>>;

  if (typeof pipeline !== "function") {
    throw new Error("未能加载端侧 Transformers.js 运行时。");
  }

  const localAvailable = await headOk(`/models/${ONNX_MODEL_ID}/config.json`);
  if (env) {
    if (localVendor && env.backends && typeof env.backends === "object") {
      const backends = env.backends as { onnx?: { wasm?: { wasmPaths?: string; numThreads?: number; proxy?: boolean } } };
      if (backends.onnx?.wasm) {
        backends.onnx.wasm.wasmPaths = "/vendor/transformers/";
        if (typeof crossOriginIsolated !== "undefined" && !crossOriginIsolated) {
          backends.onnx.wasm.numThreads = 1;
        }
        backends.onnx.wasm.proxy = false;
      }
    }
    if (localAvailable) {
      env.allowLocalModels = true;
      env.localModelPath = "/models/";
      env.allowRemoteModels = false;
    } else {
      env.allowLocalModels = false;
      env.allowRemoteModels = true;
      env.remoteHost = "https://hf-mirror.com/";
    }
  }

  ensureNotCancelled();
  const fileProgress = new Map<string, number>();
  let maxPct = 8;
  const extractor = await pipeline("feature-extraction", ONNX_MODEL_ID, {
    dtype: "q8",
    progress_callback: (info: { status?: string; progress?: number; file?: string }) => {
      if (token !== activeLoadToken) return;
      if (typeof info?.progress === "number" && Number.isFinite(info.progress)) {
        const key = info.file || ONNX_MODEL_ID;
        const clamped = Math.max(0, Math.min(100, info.progress));
        fileProgress.set(key, Math.max(fileProgress.get(key) ?? 0, clamped));
        let onnxP = 0;
        let otherSum = 0;
        let otherCnt = 0;
        for (const [fname, fp] of fileProgress.entries()) {
          if (/\.onnx$/i.test(fname)) onnxP = Math.max(onnxP, fp);
          else {
            otherSum += fp;
            otherCnt += 1;
          }
        }
        const otherAvg = otherCnt > 0 ? otherSum / otherCnt : 0;
        const weighted = Math.round(8 + otherAvg * 0.14 + onnxP * 0.76);
        const pct = Math.max(maxPct, Math.min(98, weighted));
        maxPct = pct;
        onProgress?.(pct, `正在加载端侧语义模型 ${pct}%（${info.file || ONNX_MODEL_ID}）`);
      }
    },
  });
  ensureNotCancelled();

  const embedder: LocalEmbedder = {
    async embed(text: string): Promise<Float32Array> {
      const output = await extractor(text, { pooling: "cls", normalize: true });
      return Float32Array.from(output.data);
    },
  };

  cachedEmbedder = embedder;
  setLocalEmbedder(embedder);
  clearVectorCache();
  onProgress?.(100, "已启用端侧 ONNX 语义向量（OOV 词表外语义检索已激活）");
  return embedder;
}

export function disableBrowserOnnxEmbedder(): void {
  setLocalEmbedder(null);
  clearVectorCache();
}
