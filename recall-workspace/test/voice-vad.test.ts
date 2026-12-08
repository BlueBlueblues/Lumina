// @vitest-environment happy-dom
import { describe, expect, it } from "vitest";
// @ts-expect-error Browser ES module also loaded directly by the journal shell.
import { analyzeSpeechPcm } from "../../frontend/src/voice-vad.js";

describe("voice-vad silence detection & trimming", () => {
  it("fast-rejects pure silence and very faint background hum without calling Whisper", () => {
    const t0 = performance.now();
    const silence = new Float32Array(32_000); // 2s pure silence
    const res1 = analyzeSpeechPcm(silence);
    const dt = performance.now() - t0;

    expect(res1.hasSpeech).toBe(false);
    expect(res1.reason).toBe("silence");
    expect(res1.trimmed.length).toBe(0);
    expect(dt).toBeLessThan(25);

    const hum = new Float32Array(16_000).fill(0.004);
    const res2 = analyzeSpeechPcm(hum);
    expect(res2.hasSpeech).toBe(false);
  });

  it("retains spoken segments and trims excess leading/trailing silence", () => {
    const pcm = new Float32Array(48_000); // 3s @ 16kHz
    // Speech from 1.0s to 1.8s (800ms)
    for (let i = 16_000; i < 28_800; i++) {
      pcm[i] = 0.08 * Math.sin((2 * Math.PI * 220 * i) / 16000);
    }
    const res = analyzeSpeechPcm(pcm);
    expect(res.hasSpeech).toBe(true);
    expect(res.speechMs).toBeGreaterThanOrEqual(700);
    // Trimmed should drop most of the 1s leading/trailing silence while keeping 200ms padding
    expect(res.trimmed.length).toBeLessThan(26_000);
    expect(res.trimmed.length).toBeGreaterThan(12_800);
  });
});
