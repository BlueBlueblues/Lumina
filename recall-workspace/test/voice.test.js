// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  WHISPER_MODEL_ID,
  appendSentence,
  downsampleBufferTo16k,
  normalizeToSimplified,
  resetWhisperCacheForTest,
  transcribePcmWithWhisper,
} from "../../frontend/src/voice-input.js";

afterEach(() => {
  resetWhisperCacheForTest();
  delete globalThis.__LUMINA_ASR_LOADER__;
  vi.unstubAllGlobals();
});

describe("offline browser Whisper-Tiny voice dictation", () => {
  it("downsamples 48kHz audio to 16kHz mono Float32Array", () => {
    const src = new Float32Array(4800).fill(0.25);
    const out = downsampleBufferTo16k(src, 48000, 16000);
    expect(out).toBeInstanceOf(Float32Array);
    expect(out.length).toBe(1600);
    expect(out[0]).toBeCloseTo(0.25, 4);
  });

  it("appends transcribed text cleanly to journal inputs and dispatches input events", () => {
    const ta = document.createElement("textarea");
    const onInput = vi.fn();
    ta.addEventListener("input", onInput);

    appendSentence(ta, "今天傍晚在操场跑了三圈");
    expect(ta.value).toBe("今天傍晚在操场跑了三圈");

    appendSentence(ta, "风很凉快。");
    expect(ta.value).toBe("今天傍晚在操场跑了三圈 风很凉快。");
    expect(onInput).toHaveBeenCalledTimes(2);
  });

  it("runs local ASR pipeline with Xenova/whisper-tiny int8 and Chinese task options", async () => {
    const asrCalls = [];
    const pipeSpy = vi.fn(async (_task, _model, _opts) => async (pcm, cfg) => {
      asrCalls.push({ len: pcm.length, cfg });
      return { text: " 和小林在河邊看晚霞，風很溫柔 " };
    });
    globalThis.__LUMINA_ASR_LOADER__ = async () => ({
      env: {},
      pipeline: pipeSpy,
    });

    const pcm = new Float32Array(3200).fill(0.1);
    const text = await transcribePcmWithWhisper(pcm);
    expect(text).toBe("和小林在河边看晚霞，风很温柔");
    expect(pipeSpy).toHaveBeenCalledWith("automatic-speech-recognition", WHISPER_MODEL_ID, expect.objectContaining({ dtype: "q8" }));
    expect(asrCalls[0]).toEqual({
      len: 3200,
      cfg: { language: "chinese", task: "transcribe", chunk_length_s: 30, stride_length_s: 5 },
    });
  });

  it("normalizes common Traditional Chinese Whisper outputs to Simplified Chinese", () => {
    expect(normalizeToSimplified("這張圖畫記錄了昨晚在公園散步的聲音")).toBe("这张图画记录了昨晚在公园散步的声音");
  });
});
