/**
 * Pure browser-side Voice Activity Detection (VAD) for Lumina offline dictation.
 * - Live microphone energy & speech-band monitor with automatic ambient floor calibration.
 * - Offline PCM RMS + speech-duration analyzer that fast-rejects silence before Whisper.
 * Zero audio data ever leaves the browser.
 */

export function analyzeSpeechPcm(pcm16k, options = {}) {
  const sampleRate = options.sampleRate ?? 16000;
  const frameSamples = Math.max(160, Math.round((sampleRate * (options.frameMs ?? 20)) / 1000));
  const rmsThreshold = options.rmsThreshold ?? 0.012;
  const minSpeechMs = options.minSpeechMs ?? 160;
  const padSamples = Math.round((sampleRate * (options.padMs ?? 200)) / 1000);

  if (!pcm16k || !pcm16k.length) {
    return {
      hasSpeech: false,
      reason: "empty",
      peakRms: 0,
      meanRms: 0,
      speechMs: 0,
      trimmed: new Float32Array(0),
    };
  }

  let peakRms = 0;
  let sumRms = 0;
  let frameCount = 0;
  let voicedSamples = 0;
  let firstVoiced = -1;
  let lastVoiced = -1;

  for (let start = 0; start < pcm16k.length; start += frameSamples) {
    const end = Math.min(pcm16k.length, start + frameSamples);
    let sq = 0;
    for (let i = start; i < end; i++) {
      const v = pcm16k[i];
      sq += v * v;
    }
    const len = end - start;
    const rms = Math.sqrt(sq / Math.max(1, len));
    if (rms > peakRms) peakRms = rms;
    sumRms += rms;
    frameCount++;
    if (rms >= rmsThreshold) {
      voicedSamples += len;
      if (firstVoiced === -1) firstVoiced = start;
      lastVoiced = end;
    }
  }

  const meanRms = frameCount ? sumRms / frameCount : 0;
  const speechMs = (voicedSamples / sampleRate) * 1000;

  if (peakRms < rmsThreshold || speechMs < minSpeechMs || firstVoiced === -1) {
    return {
      hasSpeech: false,
      reason: "silence",
      peakRms,
      meanRms,
      speechMs,
      trimmed: new Float32Array(0),
    };
  }

  const trimStart = Math.max(0, firstVoiced - padSamples);
  const trimEnd = Math.min(pcm16k.length, lastVoiced + padSamples);
  const trimmed =
    trimStart === 0 && trimEnd === pcm16k.length
      ? pcm16k
      : pcm16k.slice(trimStart, trimEnd);

  return {
    hasSpeech: true,
    reason: "speech",
    peakRms,
    meanRms,
    speechMs,
    trimmed,
  };
}

export function createLiveVadMonitor({
  stream,
  onLevel,
  onSpeechStart,
  onAutoStop,
  noSpeechTimeoutMs = 4200,
  silenceAfterSpeechMs = 1500,
} = {}) {
  const AudioCtx = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
  if (!AudioCtx || !stream) {
    return { stop: () => {} };
  }

  let stopped = false;
  let ctx = null;
  let source = null;
  let timer = null;
  let speechDetected = false;
  let consecutiveSpeechTicks = 0;
  const startedAt = Date.now();
  let lastSpeechAt = startedAt;
  let noiseFloor = 0.008;
  let calibrationSamples = 0;

  try {
    ctx = new AudioCtx();
    source = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    source.connect(analyser);
    const timeBuf = new Float32Array(analyser.fftSize);

    timer = window.setInterval(() => {
      if (stopped) return;
      if (typeof analyser.getFloatTimeDomainData === "function") {
        analyser.getFloatTimeDomainData(timeBuf);
      } else {
        const bytes = new Uint8Array(analyser.fftSize);
        analyser.getByteTimeDomainData(bytes);
        for (let i = 0; i < bytes.length; i++) timeBuf[i] = (bytes[i] - 128) / 128;
      }

      let sq = 0;
      for (let i = 0; i < timeBuf.length; i++) sq += timeBuf[i] * timeBuf[i];
      const rms = Math.sqrt(sq / timeBuf.length);
      const now = Date.now();

      if (calibrationSamples < 6) {
        noiseFloor = calibrationSamples === 0 ? rms : (noiseFloor * 0.7 + rms * 0.3);
        calibrationSamples++;
      }

      const threshold = Math.max(0.015, Math.min(0.06, noiseFloor * 2.4 + 0.006));
      onLevel?.(rms, rms >= threshold);

      if (rms >= threshold) {
        consecutiveSpeechTicks++;
        if (consecutiveSpeechTicks >= 2) {
          lastSpeechAt = now;
          if (!speechDetected) {
            speechDetected = true;
            onSpeechStart?.();
          }
        }
      } else {
        consecutiveSpeechTicks = 0;
      }

      if (!speechDetected && now - startedAt >= noSpeechTimeoutMs) {
        stop();
        onAutoStop?.("no_speech");
        return;
      }

      if (speechDetected && now - lastSpeechAt >= silenceAfterSpeechMs) {
        stop();
        onAutoStop?.("silence_end");
      }
    }, 60);
  } catch {
    // Fallback gracefully if AudioContext cannot attach to stream.
  }

  function stop() {
    if (stopped) return;
    stopped = true;
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    try {
      source?.disconnect();
    } catch {}
    try {
      void ctx?.close();
    } catch {}
    source = null;
    ctx = null;
  }

  return { stop };
}
