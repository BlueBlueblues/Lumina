/* Lumina Offline Browser Voice Dictation (Transformers.js + Xenova/whisper-tiny int8 ONNX)
 * Zero audio bytes leave the device; does not depend on Google Web Speech servers.
 */

export const WHISPER_MODEL_ID = "Xenova/whisper-tiny";
const VENDOR_RUNTIME_URL = "/vendor/transformers/transformers.min.js";
const CDN_RUNTIME_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.1/dist/transformers.min.js";

let pipelinePromise = null;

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
    for (let j = start; j < end; j += 1) sum += samples[j];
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

export async function loadWhisperPipeline(onProgress) {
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

    return pipeline("automatic-speech-recognition", WHISPER_MODEL_ID, {
      dtype: "q8",
      progress_callback: (info) => {
        if (typeof info?.progress === "number") {
          const pct = Math.max(5, Math.min(98, Math.round(info.progress)));
          onProgress?.(pct, `正在缓存离线语音模型 Whisper-Tiny (${pct}%)…`);
        }
      },
    });
  })().catch((err) => {
    pipelinePromise = null;
    throw err;
  });
  return pipelinePromise;
}

export function resetWhisperCacheForTest() {
  pipelinePromise = null;
}

export async function transcribePcmWithWhisper(pcm16k, onProgress) {
  if (!pcm16k || pcm16k.length < 400) return "";
  const transcriber = await loadWhisperPipeline(onProgress);
  onProgress?.(99, "正在本机离线识别中文语音（音频不离端）…");
  const out = await transcriber(pcm16k, {
    language: "chinese",
    task: "transcribe",
    chunk_length_s: 30,
    stride_length_s: 5,
  });
  return String(out?.text || "").trim();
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

function createController({ button, target, statusEl, defaultLabel }) {
  if (!button || !target) return { stop: () => {} };

  let mediaRecorder = null;
  let micStream = null;
  let chunks = [];
  let timerId = null;
  let seconds = 0;
  let recording = false;
  let transcribing = false;
  let cancelled = false;

  const setStatus = (msg) => {
    if (statusEl) {
      statusEl.textContent = msg || "";
      statusEl.hidden = !msg;
    }
  };

  const cleanupMedia = () => {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
    if (micStream) {
      for (const track of micStream.getTracks()) track.stop();
      micStream = null;
    }
    mediaRecorder = null;
    recording = false;
    button.classList.remove("recording");
    button.setAttribute("aria-pressed", "false");
    button.textContent = defaultLabel;
  };

  const stop = () => {
    if (recording && mediaRecorder) {
      cancelled = true;
      try {
        if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
      } catch {}
    }
    cleanupMedia();
  };

  button.addEventListener("click", async () => {
    if (transcribing) return;

    if (recording && mediaRecorder) {
      cancelled = false;
      button.disabled = true;
      button.classList.remove("recording");
      button.textContent = "本地转写中…";
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
      try {
        if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
      } catch {
        cleanupMedia();
        button.disabled = false;
      }
      return;
    }

    if (typeof window.LUMINA_VOICE_TRANSCRIBER === "function") {
      try {
        transcribing = true;
        button.classList.add("recording");
        button.setAttribute("aria-pressed", "true");
        button.textContent = "转写中…";
        setStatus("正在通过自定义转写钩子录入…");
        const text = await window.LUMINA_VOICE_TRANSCRIBER();
        if (text) appendSentence(target, text);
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

    try {
      cancelled = false;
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
        const blob = new Blob(chunks, { type: mimeType || "audio/webm" });
        cleanupMedia();
        if (wasCancelled || !blob.size) {
          button.disabled = false;
          if (!wasCancelled) setStatus("未录到有效声音，请靠近麦克风再试。");
          return;
        }
        transcribing = true;
        button.disabled = true;
        button.textContent = "本地识别中…";
        try {
          const pcm16k = await decodeBlobTo16kPcm(blob);
          const text = await transcribePcmWithWhisper(pcm16k, (_pct, msg) => setStatus(msg));
          if (text) {
            appendSentence(target, text);
            setStatus("离线 Whisper-Tiny 识别完成（音频未上传），可点击「整理成一段」原句抽取。");
          } else {
            setStatus("未识别到清晰人声，请再说一遍。");
          }
        } catch (err) {
          setStatus(err instanceof Error ? err.message : "本地语音转写失败，请重试。");
        } finally {
          transcribing = false;
          button.disabled = false;
          button.textContent = defaultLabel;
        }
      };

      recording = true;
      mediaRecorder.start(250);
      button.classList.add("recording");
      button.setAttribute("aria-pressed", "true");
      button.textContent = "停止并识别 00:00";
      setStatus("正在本机录音（离线 Whisper-Tiny 仅在本地识别）… 说完再点一次按钮。");
      timerId = window.setInterval(() => {
        seconds += 1;
        if (recording) button.textContent = `停止并识别 ${formatSeconds(seconds)}`;
      }, 1000);

      // Background warm-up of local Whisper-Tiny ONNX while user speaks
      loadWhisperPipeline((_pct, msg) => {
        if (recording) setStatus(`录音中 (${formatSeconds(seconds)}) · ${msg}`);
      }).catch(() => {});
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

  return { stop };
}

export function initVoiceInput() {
  if (typeof document === "undefined") return;
  const writeCtrl = createController({
    button: document.getElementById("tVoiceBtn"),
    target: document.getElementById("tNote"),
    statusEl: document.getElementById("tVoiceStatus"),
    defaultLabel: "离线语音口述",
  });
  const talkCtrl = createController({
    button: document.getElementById("tTalkVoiceBtn"),
    target: document.getElementById("tAnswer"),
    statusEl: document.getElementById("tTalkVoiceStatus"),
    defaultLabel: "离线语音接着说",
  });

  const stopAll = () => {
    writeCtrl.stop();
    talkCtrl.stop();
  };

  for (const id of ["closeText", "tSend", "tSendAnswer", "tIntegrate"]) {
    document.getElementById(id)?.addEventListener("click", stopAll);
  }

  const sheet = document.getElementById("sheetText");
  if (sheet && typeof MutationObserver === "function") {
    new MutationObserver(() => {
      if (sheet.hidden) stopAll();
    }).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initVoiceInput, { once: true });
  } else {
    initVoiceInput();
  }
}
