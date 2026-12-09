(function initPoolsideCapsule() {
  if (document.getElementById("luminaPoolsideCapsule")) return;

  const STORAGE_KEY = "lumina_poolside_capsule_v1";
  const AUDIO_URLS = {
    rain: "./assets/audio/rain.mp3",
    stream: "./assets/audio/stream.mp3",
  };
  const ICON_SVG = {
    headphones: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
    volumeX: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
    rain: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`,
    stream: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
    clock: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    play: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    pause: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
  };
  const iconFor = (k) => (window.LuminaIcons?.svg ? window.LuminaIcons.svg(k) : "") || ICON_SVG[k] || "";
  const SOUND_META = {
    off: { label: "静音", iconKey: "volumeX" },
    rain: { label: "细雨", iconKey: "rain" },
    stream: { label: "溪水", iconKey: "stream" },
  };
  const PRESETS = [3, 5, 10];

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const vol = typeof raw.volume === "number" ? Math.max(0, Math.min(1, raw.volume)) : 0.45;
      const mins = PRESETS.includes(raw.minutes) ? raw.minutes : 5;
      return { volume: vol, minutes: mins };
    } catch {
      return { volume: 0.45, minutes: 5 };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ volume: state.volume, minutes: state.minutes }),
      );
    } catch {}
  }

  const prefs = loadPrefs();
  const state = {
    expanded: false,
    sound: "off", // off | rain | stream
    volume: prefs.volume,
    minutes: prefs.minutes,
    remainingSec: prefs.minutes * 60,
    timerRunning: false,
  };

  let timerHandle = null;

  // Web Audio dual-source 1.5s crossfade loop engine + HTMLAudio / pink-noise fallbacks
  const audioBuffers = new Map();
  let audioCtx = null;
  let masterGain = null;
  let loopStopper = null;
  let fallbackEl = null;
  let playToken = 0;

  function ensureAudioContext() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") void audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = state.volume;
    masterGain.connect(audioCtx.destination);
    return audioCtx;
  }

  function updateEngineVolume() {
    if (masterGain && audioCtx) {
      masterGain.gain.setTargetAtTime(state.volume, audioCtx.currentTime, 0.05);
    }
    if (fallbackEl) {
      fallbackEl.volume = state.volume;
    }
  }

  function stopAmbientPlayback() {
    playToken += 1;
    if (loopStopper) {
      try { loopStopper(); } catch {}
      loopStopper = null;
    }
    if (fallbackEl) {
      try { fallbackEl.pause(); fallbackEl.src = ""; } catch {}
      fallbackEl = null;
    }
  }

  function startProceduralFallback(mode, ctx, token) {
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.06;
      b6 = white * 0.115926;
    }
    if (token !== playToken) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = mode === "rain" ? "bandpass" : "lowpass";
    filter.frequency.value = mode === "rain" ? 1100 : 620;
    filter.Q.value = mode === "rain" ? 0.55 : 0.7;

    src.connect(filter);
    filter.connect(masterGain);
    src.start();
    loopStopper = () => {
      try { src.stop(); } catch {}
      try { src.disconnect(); filter.disconnect(); } catch {}
    };
  }

  function startCrossfadeLoop(buffer, ctx, token) {
    const duration = buffer.duration;
    if (!duration || duration <= 2.4) {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(masterGain);
      src.start();
      loopStopper = () => {
        try { src.stop(); } catch {}
        try { src.disconnect(); } catch {}
      };
      return;
    }

    const fadeSec = Math.min(1.5, duration * 0.22);
    const activeNodes = new Set();
    let schedTimer = null;
    let cancelled = false;

    function spawnIteration(startTime) {
      if (cancelled || token !== playToken) return;
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      src.connect(gain);
      gain.connect(masterGain);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(1, startTime + fadeSec);
      const fadeOutAt = startTime + duration - fadeSec;
      gain.gain.setValueAtTime(1, fadeOutAt);
      gain.gain.linearRampToValueAtTime(0, startTime + duration);

      src.start(startTime);
      src.stop(startTime + duration + 0.04);
      const entry = { src, gain };
      activeNodes.add(entry);
      src.onended = () => {
        activeNodes.delete(entry);
        try { src.disconnect(); gain.disconnect(); } catch {}
      };

      const nextStart = startTime + duration - fadeSec;
      const delayMs = Math.max(80, (nextStart - ctx.currentTime - 0.35) * 1000);
      schedTimer = setTimeout(() => spawnIteration(nextStart), delayMs);
    }

    spawnIteration(ctx.currentTime + 0.02);
    loopStopper = () => {
      cancelled = true;
      if (schedTimer) clearTimeout(schedTimer);
      for (const entry of activeNodes) {
        try { entry.src.stop(); } catch {}
        try { entry.src.disconnect(); entry.gain.disconnect(); } catch {}
      }
      activeNodes.clear();
    };
  }

  async function startAmbientSound(mode) {
    stopAmbientPlayback();
    const token = playToken;
    if (mode === "off") return;

    const url = AUDIO_URLS[mode];
    const ctx = ensureAudioContext();
    if (ctx && masterGain) {
      try {
        let buf = audioBuffers.get(mode);
        if (!buf) {
          const res = await fetch(url);
          if (!res.ok) throw new Error("Audio fetch failed");
          const arr = await res.arrayBuffer();
          buf = await ctx.decodeAudioData(arr);
          audioBuffers.set(mode, buf);
        }
        if (token !== playToken) return;
        startCrossfadeLoop(buf, ctx, token);
        return;
      } catch {}
    }

    // Fallback 1: HTMLAudioElement
    try {
      const el = new Audio(url);
      el.loop = true;
      el.volume = state.volume;
      await el.play();
      if (token !== playToken) {
        el.pause();
        return;
      }
      fallbackEl = el;
      return;
    } catch {}

    // Fallback 2: Procedural pink noise
    if (ctx && masterGain && token === playToken) {
      startProceduralFallback(mode, ctx, token);
    }
  }

  function playCompletionChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chimeGain = ctx.createGain();
    chimeGain.gain.setValueAtTime(Math.max(0.18, state.volume * 0.55), now);
    chimeGain.connect(ctx.destination);

    // Gentle singing bowl / water drop harmonic partials
    [528, 792, 1056].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const partialGain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      partialGain.gain.setValueAtTime(0.0001, now);
      partialGain.gain.exponentialRampToValueAtTime(0.22 / (idx + 1), now + 0.03);
      partialGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.1 - idx * 0.25);
      osc.connect(partialGain);
      partialGain.connect(chimeGain);
      osc.start(now);
      osc.stop(now + 2.2);
    });
  }

  function syncPondRainLinkage() {
    const scene = document.getElementById("koiScene");
    if (!scene) return;
    if (state.sound === "rain") {
      scene.setAttribute("data-capsule-rain", "on");
    } else {
      scene.removeAttribute("data-capsule-rain");
    }
  }

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function showToast(msg) {
    if (window.LuminaUI?.toast) {
      window.LuminaUI.toast(msg);
      return;
    }
    const t = document.getElementById("toast");
    if (t) {
      t.textContent = msg;
      t.classList.add("on");
      setTimeout(() => t.classList.remove("on"), 3200);
    }
  }

  function startTimer() {
    if (state.timerRunning) return;
    if (state.remainingSec <= 0) state.remainingSec = state.minutes * 60;
    state.timerRunning = true;
    timerHandle = setInterval(() => {
      if (!state.timerRunning) return;
      state.remainingSec -= 1;
      if (state.remainingSec <= 0) {
        state.remainingSec = 0;
        state.timerRunning = false;
        clearInterval(timerHandle);
        timerHandle = null;
        playCompletionChime();
        showToast("写到这里就很好，可以存下啦");
        state.remainingSec = state.minutes * 60;
      }
      render();
    }, 1000);
    render();
  }

  function pauseTimer() {
    state.timerRunning = false;
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    render();
  }

  function resetTimer() {
    pauseTimer();
    state.remainingSec = state.minutes * 60;
    render();
  }

  // DOM setup
  const wrap = document.createElement("div");
  wrap.id = "luminaPoolsideCapsule";
  wrap.className = "pc-wrap";
  wrap.innerHTML = `
    <section class="pc-popover" id="pcPopover" hidden aria-label="池畔伴写控制">
      <div class="pc-pop-head">
        <h3 class="pc-pop-title">池畔伴写</h3>
        <button class="pc-pop-close" type="button" id="pcClose" aria-label="收起池畔伴写">×</button>
      </div>
      <div class="pc-row">
        <div class="pc-row-inline">
          <span class="pc-label">环境声</span>
          <div class="pc-seg" role="group" aria-label="环境声选择">
            <button class="pc-chip" type="button" data-pc-sound="off">${iconFor("volumeX")}<span>静音</span></button>
            <button class="pc-chip" type="button" data-pc-sound="rain">${iconFor("rain")}<span>细雨</span></button>
            <button class="pc-chip" type="button" data-pc-sound="stream">${iconFor("stream")}<span>溪水</span></button>
          </div>
        </div>
        <div class="pc-vol-row">
          <label class="pc-label" for="pcVolRange">音量</label>
          <input id="pcVolRange" type="range" min="0" max="100" step="1">
          <span class="pc-vol-val" id="pcVolLabel"></span>
        </div>
      </div>
      <div class="pc-row">
        <div class="pc-row-inline">
          <span class="pc-label">静心写</span>
          <div class="pc-seg" role="group" aria-label="静心时长">
            <button class="pc-chip" type="button" data-pc-min="3">3分</button>
            <button class="pc-chip" type="button" data-pc-min="5">5分</button>
            <button class="pc-chip" type="button" data-pc-min="10">10分</button>
          </div>
        </div>
        <div class="pc-timer-actions">
          <button class="pc-main-btn" type="button" id="pcTimerToggle"></button>
          <button class="pc-reset-btn" type="button" id="pcTimerReset" title="重置计时">重置</button>
        </div>
      </div>
    </section>
    <button class="pc-pill" type="button" id="pcPill" aria-expanded="false" aria-controls="pcPopover"></button>
  `;
  document.body.appendChild(wrap);

  const popover = wrap.querySelector("#pcPopover");
  const pill = wrap.querySelector("#pcPill");
  const volRange = wrap.querySelector("#pcVolRange");
  const volLabel = wrap.querySelector("#pcVolLabel");
  const timerToggle = wrap.querySelector("#pcTimerToggle");

  function syncDockMetrics() {
    const w = Math.ceil(pill.getBoundingClientRect().width || pill.offsetWidth || 116);
    if (w > 0) {
      document.documentElement.style.setProperty("--lumina-pc-pill-w", `${w}px`);
    }
  }

  function render() {
    popover.hidden = !state.expanded;
    pill.setAttribute("aria-expanded", String(state.expanded));
    document.body.classList.toggle("pc-popover-open", state.expanded);

    const meta = SOUND_META[state.sound] || SOUND_META.off;
    const isActive = state.sound !== "off" || state.timerRunning;
    pill.dataset.active = String(isActive);

    if (state.sound !== "off" && state.timerRunning) {
      pill.innerHTML = `${iconFor(meta.iconKey)}<span>${meta.label} · ${formatMmSs(state.remainingSec)}</span>`;
    } else if (state.sound !== "off") {
      pill.innerHTML = `${iconFor(meta.iconKey)}<span>${meta.label}</span>`;
    } else if (state.timerRunning) {
      pill.innerHTML = `${iconFor("clock")}<span>${formatMmSs(state.remainingSec)}</span>`;
    } else {
      pill.innerHTML = `${iconFor("headphones")}<span>池畔伴写</span>`;
    }

    wrap.querySelectorAll("[data-pc-sound]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-pc-sound") === state.sound));
    });
    wrap.querySelectorAll("[data-pc-min]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(Number(btn.getAttribute("data-pc-min")) === state.minutes));
    });

    const pct = Math.round(state.volume * 100);
    volRange.value = String(pct);
    volLabel.textContent = `${pct}%`;

    timerToggle.innerHTML = state.timerRunning
      ? `${iconFor("pause")}<span>暂停 · ${formatMmSs(state.remainingSec)}</span>`
      : state.remainingSec < state.minutes * 60
        ? `${iconFor("play")}<span>继续 · ${formatMmSs(state.remainingSec)}</span>`
        : `${iconFor("play")}<span>开始静心书写</span>`;
    requestAnimationFrame(syncDockMetrics);
  }

  pill.addEventListener("click", () => {
    state.expanded = !state.expanded;
    render();
  });
  wrap.querySelector("#pcClose")?.addEventListener("click", () => {
    state.expanded = false;
    render();
  });

  wrap.querySelectorAll("[data-pc-sound]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-pc-sound") || "off";
      state.sound = next === state.sound && next !== "off" ? "off" : next;
      syncPondRainLinkage();
      render();
      void startAmbientSound(state.sound);
    });
  });

  volRange.addEventListener("input", () => {
    state.volume = Math.max(0, Math.min(1, Number(volRange.value) / 100));
    savePrefs();
    updateEngineVolume();
    volLabel.textContent = `${Math.round(state.volume * 100)}%`;
  });

  wrap.querySelectorAll("[data-pc-min]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mins = Number(btn.getAttribute("data-pc-min")) || 5;
      state.minutes = mins;
      savePrefs();
      if (!state.timerRunning) {
        state.remainingSec = mins * 60;
      }
      render();
    });
  });

  timerToggle.addEventListener("click", () => {
    if (state.timerRunning) pauseTimer();
    else startTimer();
  });
  wrap.querySelector("#pcTimerReset")?.addEventListener("click", () => resetTimer());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.expanded) {
      state.expanded = false;
      render();
    }
  });

  document.addEventListener("pointerdown", (e) => {
    if (state.expanded && e.target instanceof Element && !wrap.contains(e.target)) {
      state.expanded = false;
      render();
    }
  });

  window.addEventListener("lumina:close-poolside", () => {
    if (state.expanded) {
      state.expanded = false;
      render();
    }
  });

  if (typeof ResizeObserver === "function") {
    new ResizeObserver(syncDockMetrics).observe(pill);
  }
  window.addEventListener("resize", syncDockMetrics, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncDockMetrics).catch(() => {});
  }

  render();
})();
