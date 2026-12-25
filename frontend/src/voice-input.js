/**
 * Offline browser voice dictation powered by Transformers.js + Xenova/whisper-tiny (int8 ONNX)
 * + pure client-side VAD (voice-vad.js) + off-main-thread Web Worker (whisper.worker.js).
 * Zero audio bytes leave the device; does not depend on Google Web Speech servers.
 */

import { analyzeSpeechPcm, createLiveVadMonitor } from "./voice-vad.js";
import { iconSvg } from "./lumina-icons.js";

export const WHISPER_MODEL_ID = "Xenova/whisper-tiny";
const CLOUD_ASR_ENDPOINT = "/api/lumina/asr/transcribe";
const CLOUD_ASR_TIMEOUT_MS = 12_000;

function readAuthTokenQuick() {
  try {
    const h = window.LuminaPassport?.getDeviceAuthHeader?.();
    const tok = h?.["X-Lumina-Device-Token"];
    if (tok && tok.length >= 20) return tok;
  } catch {}
  try {
    const demoTok = sessionStorage.getItem("lumina_demo_token");
    if (demoTok && demoTok.length >= 20) return demoTok;
  } catch {}
  return null;
}

function isLocalOnlyCompanionMode() {
  try {
    return localStorage.getItem("lumina.shiguang.mode.v1") === "local";
  } catch {
    return false;
  }
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error("音频读取失败"));
    reader.readAsDataURL(blob);
  });
}

async function transcribeWithCloudAsr(blob, { signal } = {}) {
  const audioBase64 = await blobToBase64(blob);
  const timeoutCtrl = new AbortController();
  const timer = window.setTimeout(() => timeoutCtrl.abort(), CLOUD_ASR_TIMEOUT_MS);
  const onParentAbort = () => timeoutCtrl.abort();
  signal?.addEventListener("abort", onParentAbort, { once: true });

  const headers = { "Content-Type": "application/json" };
  const tok = readAuthTokenQuick();
  if (tok) headers["X-Lumina-Device-Token"] = tok;

  try {
    const res = await fetch(CLOUD_ASR_ENDPOINT, {
      method: "POST",
      headers,
      body: JSON.stringify({
        audioBase64,
        mimeType: blob.type || "audio/webm",
      }),
      signal: timeoutCtrl.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    return {
      text: normalizeToSimplified(String(data?.text || "").trim()),
      engine: data?.engine || "cloud-asr",
      model: data?.model || "FunAudioLLM/SenseVoiceSmall",
    };
  } finally {
    window.clearTimeout(timer);
    signal?.removeEventListener("abort", onParentAbort);
  }
}
const VENDOR_RUNTIME_URL = "/vendor/transformers/transformers.min.js";
const CDN_RUNTIME_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";
const COLD_LOAD_TIMEOUT_MS = 90_000;
const TRANSCRIBE_TIMEOUT_MS = 25_000;

function setBtnVisual(btn, iconName, label) {
  if (!btn) return;
  const cleanLabel = String(label || "").replace(/^[🎙\s]+/, "");
  const ico = typeof document !== "undefined" && iconName ? iconSvg(iconName) : "";
  if (ico && "innerHTML" in btn) {
    btn.innerHTML = `${ico}<span>${cleanLabel.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`;
  } else {
    btn.textContent = cleanLabel;
  }
}

let pipelinePromise = null;
let modelReady = false;
let asrWorker = null;
let workerJobSeq = 0;
const pendingWorkerJobs = new Map();

const TRAD_TO_SIMP_PAIRS = [
  ["這裡處個時後邊點說話覺聽見寫過還對開關門燈風雲雨雪電飛機車站園書館裡頭", "这里处个时后边点说话觉听见写过还对开关门灯风云雨雪电飞机车站园书馆里头"],
  ["為學問實錄經記憶與給總結嗎呢吧啊嗎麼樣歡樂憂傷驚恐憤怒煩躁靜輕鬆暖涼暗亮", "为学问实录经记忆与给总结吗呢吧啊吗么样欢乐忧伤惊恐愤怒烦躁静轻松暖凉暗亮"],
  ["幾張圖畫照相紙筆墨畫樓窗桌椅床杯茶飯麵菜湯魚肉果花草樹葉鳥貓狗朋友爸媽爺奶", "几张图画照相纸笔墨画楼窗桌椅床杯茶饭面菜汤鱼肉果花草树叶鸟猫狗朋友爸妈爷奶"],
  ["早晚晨昏夜午週歲號錢買賣東西南北遠近長短高低冷熱紅藍綠黃白黑灰紫銀金鐵石", "早晚晨昏夜午周岁号钱买卖东西南北远近长短高低冷热红蓝绿黄白黑灰紫银金铁石"],
  ["準備結束繼續停止開始嘗試改變選擇確定應該可能或許其實雖然因為所以但是如果", "准备结束继续停止开始尝试改变选择确定应该可能或许其实虽然因为所以但是如果"],
  ["體會感覺發現經歷記錄整理核對搜尋查詢證明根據來源細節情況問題答案想法願望", "体会感觉发现经历记录整理核对搜寻查询证明根据来源细节情况问题答案想法愿望"],
  ["剛才昨天明天今天現在將來曾經一直常常偶爾突然慢慢快點安靜熱鬧孤單溫暖感動", "刚才昨天明天今天现在将来曾经一直常常偶尔突然慢慢快点安静热闹孤单温暖感动"],
  ["遊泳散步跑步爬山騎車開車坐船吃飯喝水睡覺起床工作學習讀書寫字拍照錄音聊天", "游泳散步跑步爬山骑车开车坐船吃饭喝水睡觉起床工作学习读书写字拍照录音聊天"],
  ["該項條類組雙單萬億塊顆雙輪帶廣產設標區轉運裝達進退讓請謝別離歸來去往留", "该项条类组双单万亿块颗双轮带广产设标区转运装达进退让请谢别离归来去往留"],
  ["裏裡麵這那誰哪什麼怎麼為什麼嗎呢吧", "里里面这那谁哪什么怎么为什么吗呢吧"]
];

const T2S_MAP = (() => {
  const m = new Map([
    ["這", "这"], ["裡", "里"], ["裏", "里"], ["個", "个"], ["時", "时"], ["後", "后"], ["邊", "边"],
    ["點", "点"], ["說", "说"], ["話", "话"], ["覺", "觉"], ["聽", "听"], ["見", "见"], ["寫", "写"],
    ["過", "过"], ["還", "还"], ["對", "对"], ["開", "开"], ["關", "关"], ["門", "门"], ["燈", "灯"],
    ["風", "风"], ["雲", "云"], ["電", "电"], ["飛", "飞"], ["機", "机"], ["車", "车"], ["園", "园"],
    ["書", "书"], ["館", "馆"], ["頭", "头"], ["為", "为"], ["學", "学"], ["問", "问"], ["實", "实"],
    ["錄", "录"], ["經", "经"], ["記", "记"], ["憶", "忆"], ["與", "与"], ["給", "给"], ["總", "总"],
    ["結", "结"], ["嗎", "吗"], ["麼", "么"], ["樣", "样"], ["歡", "欢"], ["樂", "乐"], ["憂", "忧"],
    ["傷", "伤"], ["驚", "惊"], ["憤", "愤"], ["煩", "烦"], ["靜", "静"], ["輕", "轻"], ["鬆", "松"],
    ["涼", "凉"], ["幾", "几"], ["張", "张"], ["圖", "图"], ["畫", "画"], ["紙", "纸"], ["筆", "笔"],
    ["樓", "楼"], ["麵", "面"], ["湯", "汤"], ["魚", "鱼"], ["樹", "树"], ["葉", "叶"], ["鳥", "鸟"],
    ["貓", "猫"], ["爺", "爷"], ["媽", "妈"], ["週", "周"], ["歲", "岁"], ["號", "号"], ["錢", "钱"],
    ["買", "买"], ["賣", "卖"], ["東", "东"], ["遠", "远"], ["長", "长"], ["熱", "热"], ["紅", "红"],
    ["藍", "蓝"], ["綠", "绿"], ["黃", "黄"], ["銀", "银"], ["鐵", "铁"], ["準", "准"], ["備", "备"],
    ["續", "续"], ["嘗試", "尝试"], ["變", "变"], ["選", "选"],
    ["擇", "择"], ["確", "确"], ["應", "应"], ["該", "该"], ["許", "许"], ["雖", "虽"], ["因", "因"],
    ["體", "体"], ["會", "会"], ["發", "发"], ["歷", "历"], ["核", "核"], ["搜", "搜"],
    ["尋", "寻"], ["查", "查"], ["證", "证"], ["據", "据"], ["來", "来"], ["細", "细"], ["節", "节"],
    ["況", "况"], ["題", "题"], ["願", "愿"], ["剛", "刚"], ["現", "现"], ["將", "将"],
    ["曾", "曾"], ["常", "常"], ["爾", "尔"], ["突", "突"], ["安", "安"], ["鬧", "闹"],
    ["單", "单"], ["溫", "温"], ["動", "动"], ["遊", "游"], ["跑", "跑"], ["騎", "骑"], ["吃", "吃"],
    ["飯", "饭"], ["睡", "睡"], ["作", "作"], ["讀", "读"], ["條", "条"],
    ["類", "类"], ["組", "组"], ["雙", "双"], ["萬", "万"], ["億", "亿"], ["塊", "块"], ["顆", "颗"],
    ["輪", "轮"], ["帶", "带"], ["廣", "广"], ["產", "产"], ["設", "设"], ["標", "标"], ["區", "区"],
    ["轉", "转"], ["運", "运"], ["裝", "装"], ["達", "达"], ["進", "进"], ["退", "退"], ["讓", "让"],
    ["請", "请"], ["謝", "谢"], ["離", "离"], ["歸", "归"], ["雲", "云"], ["晚", "晚"],
    ["林", "林"], ["河", "河"], ["陽", "阳"], ["光", "光"], ["氣", "气"], ["晴", "晴"], ["陰", "阴"],
    ["雨", "雨"], ["霧", "雾"], ["處", "处"], ["錯", "错"], ["沒", "没"], ["有", "有"], ["無", "无"],
    ["線", "线"], ["網", "网"], ["聲", "声"], ["音", "音"],
    ["誰", "谁"], ["哪", "哪"], ["什", "什"], ["從", "从"], ["當", "当"], ["著", "着"], ["並", "并"],
    ["兩", "两"], ["們", "们"], ["得", "得"], ["師", "师"], ["醫", "医"], ["院", "院"],
    ["齒", "齿"], ["廳", "厅"], ["館", "馆"], ["店", "店"], ["溫", "温"], ["柔", "柔"], ["聲", "声"],
  ]);
  for (const [trad, simp] of TRAD_TO_SIMP_PAIRS) {
    if (trad.length === simp.length) {
      for (let i = 0; i < trad.length; i += 1) {
        m.set(trad[i], simp[i]);
      }
    }
  }
  return m;
})();

export function normalizeToSimplified(text) {
  const s = String(text || "");
  if (!s) return "";
  let out = "";
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    out += T2S_MAP.get(ch) || ch;
  }
  return out;
}

export function appendSentence(target, addition) {
  const clean = String(addition || "").trim();
  if (!clean) return;
  const cur = target.value;
  const sep = !cur || /[\n。！？!?，,\s]$/.test(cur) ? "" : " ";
  target.value = `${cur}${sep}${clean}`;
  if (typeof Event === "function") {
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }
}

export function downsampleBufferTo16k(samples, sourceRate, targetRate = 16000) {
  if (!samples || !samples.length) return new Float32Array(0);
  if (sourceRate === targetRate) {
    return samples instanceof Float32Array ? samples : Float32Array.from(samples);
  }
  const ratio = sourceRate / targetRate;
  const outLength = Math.max(1, Math.round(samples.length / ratio));
  const result = new Float32Array(outLength);
  for (let i = 0; i < outLength; i += 1) {
    const start = Math.floor(i * ratio);
    const end = Math.min(samples.length, Math.floor((i + 1) * ratio));
    if (end <= start) {
      result[i] = samples[Math.min(start, samples.length - 1)] || 0;
      continue;
    }
    let sum = 0;
    for (let j = start; j < end; j += 1) {
      sum += samples[j];
    }
    result[i] = sum / (end - start);
  }
  return result;
}

async function headOk(url) {
  if (typeof fetch !== "function") return false;
  try {
    const res = await fetch(url, { method: "HEAD" });
    return res.ok;
  } catch {
    return false;
  }
}

async function loadTransformersRuntime() {
  const customLoader = globalThis.__LUMINA_ASR_LOADER__;
  if (typeof customLoader === "function") {
    return { mod: await customLoader(), localVendor: false };
  }
  const hasVendor = await headOk(VENDOR_RUNTIME_URL);
  const modUrl = hasVendor ? VENDOR_RUNTIME_URL : CDN_RUNTIME_URL;
  const mod = await import(/* @vite-ignore */ modUrl);
  return { mod, localVendor: hasVendor };
}

function resetAsrWorker(reason = "已取消语音输入。") {
  if (asrWorker) {
    try {
      asrWorker.terminate();
    } catch {}
    asrWorker = null;
  }
  for (const [, job] of pendingWorkerJobs) {
    window.clearTimeout(job.timer);
    const err = new Error(reason);
    err.name = "AbortError";
    job.reject(err);
  }
  pendingWorkerJobs.clear();
  modelReady = false;
}

function ensureAsrWorker() {
  if (asrWorker) return asrWorker;
  const workerUrl = new URL("./whisper.worker.js?v=20261209-v16", import.meta.url);
  const worker = new Worker(workerUrl, { type: "module" });
  worker.addEventListener("message", (event) => {
    const data = event.data || {};
    const job = data.id != null ? pendingWorkerJobs.get(data.id) : null;
    if (data.type === "progress") {
      if (data.pct >= 100) modelReady = true;
      if (data.broadcast) {
        for (const pending of pendingWorkerJobs.values()) {
          pending.onProgress?.(data.pct, data.message);
        }
      } else {
        job?.onProgress?.(data.pct, data.message);
      }
      return;
    }
    if (data.type === "ready") {
      modelReady = true;
      if (job) {
        window.clearTimeout(job.timer);
        pendingWorkerJobs.delete(data.id);
        job.resolve("");
      }
      return;
    }
    if (data.type === "result") {
      modelReady = true;
      if (job) {
        window.clearTimeout(job.timer);
        pendingWorkerJobs.delete(data.id);
        job.resolve(normalizeToSimplified(String(data.text || "").trim()));
      }
      return;
    }
    if (data.type === "error") {
      if (job) {
        window.clearTimeout(job.timer);
        pendingWorkerJobs.delete(data.id);
        job.reject(new Error(data.message || "语音识别未完成"));
      }
    }
  });
  worker.addEventListener("error", () => {
    resetAsrWorker("后台语音线程异常，已重置，请重试。");
  });
  asrWorker = worker;
  return worker;
}

function runWorkerJob(type, payload, onProgress, { signal, timeoutMs = TRANSCRIBE_TIMEOUT_MS } = {}) {
  const worker = ensureAsrWorker();
  const id = ++workerJobSeq;
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => {
      pendingWorkerJobs.delete(id);
      resetAsrWorker("识别超时，已自动重置，请重试或改用打字。");
    }, timeoutMs);

    const onAbort = () => {
      window.clearTimeout(timer);
      const pending = pendingWorkerJobs.get(id);
      pendingWorkerJobs.delete(id);
      signal?.removeEventListener("abort", onAbort);
      if (type === "transcribe" && !modelReady && asrWorker) {
        // Keep the background model download running so next click starts instantly.
        const err = new Error("已取消本次识别（离线模型仍在后台缓存，下次点击更快）。");
        err.name = "AbortError";
        pending?.reject(err);
        return;
      }
      resetAsrWorker("已取消语音输入。");
    };

    if (signal?.aborted) {
      onAbort();
      return;
    }
    signal?.addEventListener("abort", onAbort, { once: true });

    pendingWorkerJobs.set(id, {
      resolve: (val) => {
        signal?.removeEventListener("abort", onAbort);
        resolve(val);
      },
      reject: (err) => {
        signal?.removeEventListener("abort", onAbort);
        reject(err);
      },
      onProgress,
      timer,
    });

    if (type === "transcribe" && payload?.pcm instanceof Float32Array) {
      const copy = new Float32Array(payload.pcm);
      worker.postMessage({ type, id, pcm: copy }, [copy.buffer]);
    } else {
      worker.postMessage({ type, id, ...payload });
    }
  });
}

function shouldUseWorker() {
  return typeof window !== "undefined" &&
    typeof Worker === "function" &&
    typeof globalThis.__LUMINA_ASR_LOADER__ !== "function";
}

export async function loadWhisperPipeline(onProgress) {
  if (shouldUseWorker()) {
    if (modelReady) return { worker: true };
    await runWorkerJob("preload", {}, onProgress, { timeoutMs: COLD_LOAD_TIMEOUT_MS });
    return { worker: true };
  }
  if (pipelinePromise) return pipelinePromise;
  pipelinePromise = (async () => {
    onProgress?.(3, "正在初始化端侧 Whisper-Tiny 离线语音引擎…");
    const { mod, localVendor } = await loadTransformersRuntime();
    const env = mod?.env;
    const pipeline = mod?.pipeline;
    if (typeof pipeline !== "function") {
      throw new Error("未能加载离线语音推理运行时。");
    }

    const hasLocalModel = await headOk(`/models/${WHISPER_MODEL_ID}/config.json`);
    if (env) {
      if (localVendor && env.backends?.onnx?.wasm) {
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

    const pipe = await pipeline("automatic-speech-recognition", WHISPER_MODEL_ID, {
      dtype: "q8",
      progress_callback: (info) => {
        if (typeof info?.progress === "number") {
          const pct = Math.max(5, Math.min(95, Math.round(info.progress)));
          onProgress?.(pct, `正在加载离线语音模型 Whisper-Tiny (${pct}%)…`);
        }
      },
    });
    modelReady = true;
    onProgress?.(100, "离线语音已就绪");
    return pipe;
  })().catch((err) => {
    pipelinePromise = null;
    modelReady = false;
    throw err;
  });
  return pipelinePromise;
}

export function resetWhisperCacheForTest() {
  pipelinePromise = null;
  modelReady = false;
  if (asrWorker) resetAsrWorker("test reset");
}

export async function transcribePcmWithWhisper(pcm16k, onProgress, options = {}) {
  if (!pcm16k || pcm16k.length < 400) return "";
  const vad = analyzeSpeechPcm(pcm16k);
  if (!vad.hasSpeech) {
    onProgress?.(100, "未检测到清晰人声（已跳过模型推理）");
    return "";
  }
  const speechPcm = vad.trimmed.length ? vad.trimmed : pcm16k;

  if (shouldUseWorker()) {
    return runWorkerJob("transcribe", { pcm: speechPcm }, onProgress, options);
  }

  const transcriber = await loadWhisperPipeline(onProgress);
  onProgress?.(99, "正在转写语音…");
  const out = await transcriber(speechPcm, {
    language: "chinese",
    task: "transcribe",
    chunk_length_s: 30,
    stride_length_s: 5,
  });
  return normalizeToSimplified(String(out?.text || "").trim());
}

async function decodeBlobTo16kPcm(blob) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) throw new Error("当前浏览器不支持 Web Audio 音频解码。");
  const buf = await blob.arrayBuffer();
  const ctx = new AudioCtx();
  try {
    const decoded = await ctx.decodeAudioData(buf);
    const len = decoded.length;
    const chCount = Math.max(1, decoded.numberOfChannels || 1);
    const mono = new Float32Array(len);
    for (let ch = 0; ch < chCount; ch += 1) {
      const data = decoded.getChannelData(ch);
      for (let i = 0; i < len; i += 1) {
        mono[i] += data[i] / chCount;
      }
    }
    return downsampleBufferTo16k(mono, decoded.sampleRate || 48000, 16000);
  } finally {
    await ctx.close().catch(() => {});
  }
}

function formatSeconds(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function createController({ button, target, statusEl, defaultLabel, onResult }) {
  if (!button || !target) return { stop: () => {} };
  if (button.dataset.voiceBound === "1") {
    return button.__luminaVoiceCtrl || { stop: () => {} };
  }
  button.dataset.voiceBound = "1";

  let mediaRecorder = null;
  let micStream = null;
  let vadMonitor = null;
  let activeAbort = null;
  let chunks = [];
  let timerId = null;
  let seconds = 0;
  let recording = false;
  let transcribing = false;
  let cancelled = false;
  let autoStopReason = "";
  let waveCanvas = null;
  let meterCtx = null;
  let meterRaf = null;

  const ensureStatusStruct = () => {
    if (!statusEl) return null;
    if (!waveCanvas) {
      waveCanvas = document.createElement("canvas");
      waveCanvas.className = "voiceWave";
      waveCanvas.width = 88;
      waveCanvas.height = 20;
      waveCanvas.hidden = true;
    }
    return waveCanvas;
  };

  const setStatus = (msg, showWave = false) => {
    if (!statusEl) return;
    const canvas = ensureStatusStruct();
    statusEl.innerHTML = "";
    if (!msg) {
      statusEl.hidden = true;
      return;
    }
    statusEl.hidden = false;
    if (canvas) {
      canvas.hidden = !showWave;
      if (showWave) statusEl.appendChild(canvas);
    }
    const span = document.createElement("span");
    span.textContent = msg;
    statusEl.appendChild(span);
  };

  const stopMeter = () => {
    if (meterRaf) {
      window.cancelAnimationFrame?.(meterRaf);
      meterRaf = null;
    }
    if (meterCtx) {
      meterCtx.close().catch(() => {});
      meterCtx = null;
    }
    if (waveCanvas) waveCanvas.hidden = true;
  };

  const startMeter = (stream) => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const canvas = ensureStatusStruct();
    if (!AudioCtx || !canvas || !canvas.getContext) return;
    try {
      meterCtx = new AudioCtx();
      const src = meterCtx.createMediaStreamSource(stream);
      const analyser = meterCtx.createAnalyser();
      analyser.fftSize = 64;
      src.connect(analyser);
      const data = new Uint8Array(analyser.frequencyBinCount);
      const g = canvas.getContext("2d");
      const draw = () => {
        if (!recording || !g) return;
        analyser.getByteFrequencyData(data);
        g.clearRect(0, 0, canvas.width, canvas.height);
        const bars = 14;
        const step = Math.max(1, Math.floor(data.length / bars));
        for (let i = 0; i < bars; i += 1) {
          const val = data[i * step] / 255;
          const h = Math.max(3, Math.round(val * 16));
          const x = i * 6 + 2;
          const y = Math.round((canvas.height - h) / 2);
          g.fillStyle = val > 0.35 ? "#3c5b3c" : "#8b7b65";
          g.fillRect(x, y, 4, h);
        }
        meterRaf = window.requestAnimationFrame?.(draw);
      };
      draw();
    } catch {
      stopMeter();
    }
  };

  const cleanupMedia = () => {
    stopMeter();
    vadMonitor?.stop?.();
    vadMonitor = null;
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (micStream) {
      for (const track of micStream.getTracks()) track.stop();
      micStream = null;
    }
    mediaRecorder = null;
    const wasRecording = recording;
    recording = false;
    button.classList.remove("recording", "cancelling");
    button.setAttribute("aria-pressed", "false");
    setBtnVisual(button, "mic", defaultLabel);
    if (wasRecording && window.LuminaCompanion?.getState() === "listen") {
      window.LuminaCompanion.setState("calm");
    }
  };

  const stop = () => {
    if (transcribing && activeAbort) {
      activeAbort.abort();
      activeAbort = null;
    }
    if (recording && mediaRecorder) {
      cancelled = true;
      autoStopReason = "";
      try {
        if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
      } catch {}
    }
    cleanupMedia();
  };

  const triggerStopRecorder = ({ cancel = false, reason = "" } = {}) => {
    if (!recording || !mediaRecorder) return;
    cancelled = cancel;
    autoStopReason = reason;
    vadMonitor?.stop?.();
    vadMonitor = null;
    stopMeter();
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (!cancel) {
      button.classList.remove("recording");
      setBtnVisual(button, "clock", "准备识别…");
    }
    try {
      if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
    } catch {
      cleanupMedia();
      button.disabled = false;
    }
  };

  button.addEventListener("click", async () => {
    if (transcribing) {
      activeAbort?.abort();
      activeAbort = null;
      return;
    }

    if (recording && mediaRecorder) {
      triggerStopRecorder({ cancel: false, reason: "manual" });
      return;
    }

    if (typeof window.LUMINA_VOICE_TRANSCRIBER === "function") {
      try {
        transcribing = true;
        button.classList.add("recording");
        button.setAttribute("aria-pressed", "true");
        setBtnVisual(button, "square", "转写中…");
        setStatus("正在通过自定义转写钩子录入…");
        const text = await window.LUMINA_VOICE_TRANSCRIBER();
        if (text) {
          appendSentence(target, normalizeToSimplified(text));
          onResult?.(normalizeToSimplified(text));
        }
        setStatus("已完成语音转写。");
      } catch (err) {
        setStatus(err instanceof Error ? err.message : "语音转写失败。");
      } finally {
        transcribing = false;
        cleanupMedia();
      }
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof window.MediaRecorder !== "function") {
      setStatus("当前上下文不支持麦克风录音（需 HTTPS 或 localhost）。");
      return;
    }

    const willUseCloud = typeof navigator !== "undefined" && navigator.onLine && !isLocalOnlyCompanionMode();
    if (!willUseCloud && !modelReady) {
      button.disabled = true;
      setStatus("离线模式首次使用：正在准备端侧语音包（就绪后再开始录音）…", true);
      try {
        await loadWhisperPipeline((_pct, msg) => setStatus(msg, true));
      } catch (err) {
        button.disabled = false;
        setStatus(err instanceof Error ? err.message : "离线语音模型加载失败，请重试或改用打字。");
        return;
      }
      button.disabled = false;
    }

    try {
      cancelled = false;
      autoStopReason = "";
      chunks = [];
      seconds = 0;
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", ""];
      const mimeType = preferredTypes.find((t) => !t || MediaRecorder.isTypeSupported(t)) || "";
      mediaRecorder = mimeType ? new MediaRecorder(micStream, { mimeType }) : new MediaRecorder(micStream);

      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      mediaRecorder.onstop = async () => {
        const wasCancelled = cancelled;
        const stopReason = autoStopReason;
        const blob = new Blob(chunks, { type: mimeType || "audio/webm" });
        cleanupMedia();
        if (stopReason === "no_speech") {
          button.disabled = false;
          setStatus("未检测到人声（已自动停止，未触发模型），请靠近麦克风再试。");
          return;
        }
        if (wasCancelled || !blob.size) {
          button.disabled = false;
          setStatus(wasCancelled ? "已取消录音。" : "未录到有效声音，请靠近麦克风再试。");
          return;
        }

        transcribing = true;
        activeAbort = new AbortController();
        button.disabled = false;
        button.classList.add("cancelling");
        setBtnVisual(button, "square", "取消识别");
        const canTryCloud =
          typeof navigator !== "undefined" &&
          navigator.onLine &&
          !isLocalOnlyCompanionMode();
        let text = "";
        let engineLabel = "语音转写完成";

        try {
          let cloudDone = false;
          if (canTryCloud) {
            setStatus("云端高速识别中（SenseVoice，不落盘）…", true);
            try {
              const tel = (globalThis.__luminaSessionTelemetry = globalThis.__luminaSessionTelemetry || { cloudAsrCount: 0, localWhisperCount: 0 });
              tel.cloudAsrCount += 1;
              const cloudOut = await transcribeWithCloudAsr(blob, { signal: activeAbort.signal });
              text = cloudOut.text || "";
              engineLabel = "云端无状态识别完成（不落盘）";
              cloudDone = true;
            } catch (cloudErr) {
              if (cloudErr?.name === "AbortError" && activeAbort.signal.aborted) {
                throw cloudErr;
              }
              setStatus("云端暂忙，已无缝切回端侧离线 Whisper 识别…", true);
            }
          }

          if (!cloudDone) {
            setStatus(
              modelReady
                ? "正在本机离线转写语音（0 音频上传）…"
                : "首次离线转写，正在准备端侧 Whisper 语音包…",
              true,
            );
            const tel = (globalThis.__luminaSessionTelemetry = globalThis.__luminaSessionTelemetry || { cloudAsrCount: 0, localWhisperCount: 0 });
            tel.localWhisperCount += 1;
            const pcm16k = await decodeBlobTo16kPcm(blob);
            text = await transcribePcmWithWhisper(pcm16k, (_pct, msg) => setStatus(msg, true), {
              signal: activeAbort.signal,
              timeoutMs: modelReady ? TRANSCRIBE_TIMEOUT_MS : COLD_LOAD_TIMEOUT_MS,
            });
            engineLabel = "端侧离线转写完成（0 音频上传）";
          }

          if (text) {
            appendSentence(target, text);
            onResult?.(text);
            setStatus(engineLabel);
          } else {
            setStatus("未检测到清晰人声，已跳过识别，请靠近麦克风再试。");
          }
        } catch (err) {
          if (err?.name === "AbortError") {
            setStatus(err.message || "已取消语音输入。");
          } else {
            setStatus(err instanceof Error ? err.message : "语音识别未完成，请重试或改用打字。");
          }
        } finally {
          activeAbort = null;
          transcribing = false;
          button.disabled = false;
          button.classList.remove("cancelling");
          setBtnVisual(button, "mic", defaultLabel);
        }
      };

      recording = true;
      mediaRecorder.start(250);
      if (window.LuminaCompanion?.getState() !== "think") window.LuminaCompanion?.setState("listen");
      button.classList.add("recording");
      button.setAttribute("aria-pressed", "true");
      setBtnVisual(button, "square", "停止 00:00");
      const readyNote = willUseCloud ? "云端高速识别已就绪" : "端侧离线语音已就绪";
      setStatus(`正在等开口（${readyNote} · 无声 4 秒自动停止）`, true);
      startMeter(micStream);

      vadMonitor = createLiveVadMonitor({
        stream: micStream,
        noSpeechTimeoutMs: 4200,
        silenceAfterSpeechMs: 1500,
        onSpeechStart: () => {
          if (recording) {
            setStatus(`正在录音 (${formatSeconds(seconds)}) · 说完停顿 1.5 秒自动识别`, true);
          }
        },
        onAutoStop: (reason) => {
          if (!recording) return;
          if (reason === "no_speech") {
            triggerStopRecorder({ cancel: true, reason: "no_speech" });
          } else if (reason === "silence_end") {
            triggerStopRecorder({ cancel: false, reason: "silence_end" });
          }
        },
      });

      timerId = window.setInterval(() => {
        seconds += 1;
        if (recording) setBtnVisual(button, "square", `停止 ${formatSeconds(seconds)}`);
      }, 1000);

      // Do not compete with active mic recording or cloud ASR by preloading 39MB Whisper mid-speech.
    } catch (err) {
      cleanupMedia();
      const msg = err?.name === "NotAllowedError"
        ? "未获得麦克风权限，请在浏览器地址栏允许访问麦克风。"
        : err instanceof Error
          ? err.message
          : "无法访问麦克风设备。";
      setStatus(msg);
    }
  });

  const ctrl = { stop };
  button.__luminaVoiceCtrl = ctrl;
  return ctrl;
}

export function initVoiceInput() {
  if (typeof document === "undefined") return;
  const ctrls = [
    createController({ button: document.getElementById("tVoiceBtn"), target: document.getElementById("tNote"), statusEl: document.getElementById("tVoiceStatus"), defaultLabel: "语音口述" }),
    createController({ button: document.getElementById("tTalkVoiceBtn"), target: document.getElementById("tAnswer"), statusEl: document.getElementById("tTalkVoiceStatus"), defaultLabel: "语音接着说" }),
    createController({ button: document.getElementById("pNoteVoiceBtn"), target: document.getElementById("note"), statusEl: document.getElementById("pNoteVoiceStatus"), defaultLabel: "语音说一句" }),
    createController({ button: document.getElementById("pAnswerVoiceBtn"), target: document.getElementById("photoAnswer"), statusEl: document.getElementById("pAnswerVoiceStatus"), defaultLabel: "语音答一句" }),
    createController({ button: document.getElementById("pExtraVoiceBtn"), target: document.getElementById("extra"), statusEl: document.getElementById("pExtraVoiceStatus"), defaultLabel: "语音补充" }),
  ];

  const stopAll = () => {
    for (const c of ctrls) c.stop();
  };

  for (const id of ["closeText", "closeRecord", "tSend", "tSendAnswer", "tIntegrate", "btnNext", "btnBack", "photoAnswerGo", "extraGo"]) {
    document.getElementById(id)?.addEventListener("click", stopAll);
  }

  const bindRecallVoice = () => {
    const qBtn = document.getElementById("erVoiceBtn");
    const qInput = document.getElementById("er-query");
    const qStat = document.getElementById("erVoiceStatus");
    if (qBtn && qInput) {
      ctrls.push(createController({ button: qBtn, target: qInput, statusEl: qStat, defaultLabel: "语音说线索" }));
    }
    const rBtn = document.getElementById("erRefineVoiceBtn");
    const rInput = document.getElementById("er-correction");
    const rStat = document.getElementById("erRefineVoiceStatus");
    if (rBtn && rInput) {
      ctrls.push(createController({ button: rBtn, target: rInput, statusEl: rStat, defaultLabel: "语音纠正" }));
    }
  };
  bindRecallVoice();

  if (typeof window !== "undefined") {
    window.LuminaVoice = {
      bind: (opts) => {
        const c = createController(opts);
        if (c && !ctrls.includes(c)) ctrls.push(c);
        return c;
      },
      bindOne: (opts) => {
        const c = createController(opts);
        if (c && !ctrls.includes(c)) ctrls.push(c);
        return c;
      },
      stopAll,
      bindRecallVoice,
    };
    window.dispatchEvent(new CustomEvent('lumina:voice-ready'));
  }

  const wsHost = document.getElementById("evidenceWorkspace");
  if (wsHost && typeof MutationObserver === "function") {
    new MutationObserver(() => bindRecallVoice()).observe(wsHost, { childList: true, subtree: true });
  }

  const recordOverlay = document.getElementById("record");
  if (recordOverlay && typeof MutationObserver === "function") {
    new MutationObserver(() => {
      if (recordOverlay.hidden) stopAll();
    }).observe(recordOverlay, { attributes: true, attributeFilter: ["hidden"] });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initVoiceInput, { once: true });
  } else {
    initVoiceInput();
  }
}
