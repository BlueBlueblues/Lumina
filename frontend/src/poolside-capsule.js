(function initPoolsideCapsule() {
  if (document.getElementById("luminaPoolsideCapsule")) return;

  const STORAGE_KEY = "lumina_poolside_player_v2";
  const IDB_NAME = "lumina_local_tracks_v1";
  const IDB_STORE = "tracks";
  const PRESETS = [3, 5, 10];
  const AUDIO_URLS = {
    rain: "./assets/audio/rain.mp3",
    stream: "./assets/audio/stream.mp3",
  };

  const BUILTIN_TRACKS = [
    { id: "suite-01", title: "池畔暮雪", subtitle: "弦乐静思", url: "./assets/audio/suite-01.mp3", source: "builtin", durationSec: 70 },
    { id: "suite-02", title: "松风清音", subtitle: "钢琴独奏", url: "./assets/audio/suite-02.mp3", source: "builtin", durationSec: 224 },
    { id: "suite-03", title: "竹影微澜", subtitle: "器乐伴奏", url: "./assets/audio/suite-03.mp3", source: "builtin", durationSec: 313 },
    { id: "suite-04", title: "晚亭清弦", subtitle: "古意器乐", url: "./assets/audio/suite-04.mp3", source: "builtin", durationSec: 285 },
    { id: "suite-05", title: "旧时光年", subtitle: "怀旧琴音", url: "./assets/audio/suite-05.mp3", source: "builtin", durationSec: 147 },
    { id: "suite-06", title: "暮雨回响", subtitle: "夜听纯乐", url: "./assets/audio/suite-06.mp3", source: "builtin", durationSec: 266 },
  ];

  const ICON_SVG = {
    headphones: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
    volume2: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
    volumeX: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>`,
    rain: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`,
    stream: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>`,
    clock: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    play: `<svg class="lm-ico" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><path d="M7.5 5.25c0-.66.72-1.07 1.29-.73l10.5 6.75a.85.85 0 0 1 0 1.46l-10.5 6.75a.85.85 0 0 1-1.29-.73V5.25z"/></svg>`,
    pause: `<svg class="lm-ico" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.4"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.4"/></svg>`,
    prev: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="19 20 9 12 19 4 19 20" fill="currentColor"/><line x1="5" y1="19" x2="5" y2="5"/></svg>`,
    next: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4" fill="currentColor"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`,
    repeatList: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 2 21 6 17 10"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
    repeatOne: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="17 2 21 6 17 10"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><polyline points="7 22 3 18 7 14"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1.5v5"/></svg>`,
    shuffle: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>`,
    plus: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    trash: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>`,
    wind: `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/></svg>`,
  };

  function iconFor(key) {
    if (key === "play" || key === "pause" || key === "prev" || key === "next" || key === "repeatList" || key === "repeatOne" || key === "shuffle" || key === "plus" || key === "trash" || key === "wind" || key === "volume2") {
      return ICON_SVG[key] || "";
    }
    return (window.LuminaIcons?.svg ? window.LuminaIcons.svg(key) : "") || ICON_SVG[key] || "";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatMmSs(sec) {
    const s = Number.isFinite(sec) && sec > 0 ? Math.floor(sec) : 0;
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, Number(v) || 0));
  }

  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const legacy = JSON.parse(localStorage.getItem("lumina_poolside_capsule_v1") || "{}");
      const legacyVol = typeof legacy.volume === "number" ? clamp01(legacy.volume) : 0.36;
      return {
        currentTrackId: typeof raw.currentTrackId === "string" ? raw.currentTrackId : BUILTIN_TRACKS[0].id,
        playMode: ["list", "single", "shuffle"].includes(raw.playMode) ? raw.playMode : "list",
        musicVol: typeof raw.musicVol === "number" ? clamp01(raw.musicVol) : 0.65,
        rainVol: typeof raw.rainVol === "number" ? clamp01(raw.rainVol) : legacyVol,
        streamVol: typeof raw.streamVol === "number" ? clamp01(raw.streamVol) : legacyVol,
        oscillate: typeof raw.oscillate === "boolean" ? raw.oscillate : true,
        minutes: PRESETS.includes(raw.minutes) ? raw.minutes : (PRESETS.includes(legacy.minutes) ? legacy.minutes : 5),
        activeTab: ["tracks", "mixer", "timer"].includes(raw.activeTab) ? raw.activeTab : "tracks",
      };
    } catch {
      return {
        currentTrackId: BUILTIN_TRACKS[0].id,
        playMode: "list",
        musicVol: 0.65,
        rainVol: 0.36,
        streamVol: 0.36,
        oscillate: true,
        minutes: 5,
        activeTab: "tracks",
      };
    }
  }

  const prefs = loadPrefs();
  let duckFactor = 1;
  const state = {
    expanded: false,
    activeTab: prefs.activeTab,
    tracks: BUILTIN_TRACKS.map((t) => ({ ...t })),
    currentTrackId: prefs.currentTrackId,
    playMode: prefs.playMode,
    musicPlaying: false,
    musicLoading: false,
    musicVol: prefs.musicVol,
    currentTime: 0,
    duration: 0,
    isScrubbing: false,
    ambient: {
      rain: { enabled: false, vol: prefs.rainVol },
      stream: { enabled: false, vol: prefs.streamVol },
    },
    oscillate: prefs.oscillate,
    minutes: prefs.minutes,
    remainingSec: prefs.minutes * 60,
    timerRunning: false,
  };

  function savePrefs() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          currentTrackId: state.currentTrackId,
          playMode: state.playMode,
          musicVol: state.musicVol,
          rainVol: state.ambient.rain.vol,
          streamVol: state.ambient.stream.vol,
          oscillate: state.oscillate,
          minutes: state.minutes,
          activeTab: state.activeTab,
        }),
      );
    } catch {}
  }

  function currentTrack() {
    return state.tracks.find((t) => t.id === state.currentTrackId) || state.tracks[0];
  }

  // IndexedDB persistence for user-imported local tracks
  function openTrackDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("IndexedDB unavailable"));
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error("IndexedDB open failed"));
    });
  }

  async function idbLoadLocalTracks() {
    try {
      const db = await openTrackDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const store = tx.objectStore(IDB_STORE);
        const req = store.getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => resolve([]);
      });
    } catch {
      return [];
    }
  }

  async function idbPutLocalTrack(record) {
    const db = await openTrackDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("Failed saving local track"));
    });
  }

  async function idbDeleteLocalTrack(id) {
    const db = await openTrackDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      tx.objectStore(IDB_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("Failed deleting local track"));
    });
  }

  // Shared Web Audio graph (lazy initialization on first user gesture)
  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let musicGain = null;
  let musicEl = null;
  let musicSourceNode = null;
  let musicWebAudioWired = false;
  let musicTransitionToken = 0;

  // Dual ambient channel engine (rain & stream can run independently or layered)
  const audioBuffers = new Map();
  const ambientEngines = {
    rain: { gainNode: null, loopStopper: null, fallbackEl: null, token: 0 },
    stream: { gainNode: null, loopStopper: null, fallbackEl: null, token: 0 },
  };
  let oscillateTicker = null;
  let timerHandle = null;
  let vizRaf = null;
  let lastVizMs = 0;

  function ensureAudioContext() {
    try {
      if (navigator.audioSession && "type" in navigator.audioSession) {
        navigator.audioSession.type = "playback";
      }
    } catch {}
    if (audioCtx) {
      if (audioCtx.state === "suspended") void audioCtx.resume().catch(() => {});
      return audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;
      freqData = new Uint8Array(analyser.frequencyBinCount);

      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0;
      musicGain.connect(analyser);
      analyser.connect(audioCtx.destination);

      for (const ch of ["rain", "stream"]) {
        const g = audioCtx.createGain();
        g.gain.value = 0;
        g.connect(analyser);
        ambientEngines[ch].gainNode = g;
      }
      return audioCtx;
    } catch {
      return null;
    }
  }

  function ensureMusicElement() {
    if (musicEl) return musicEl;
    musicEl = document.createElement("audio");
    musicEl.id = "pcMusicAudio";
    musicEl.hidden = true;
    musicEl.preload = "metadata";
    musicEl.crossOrigin = "anonymous";
    musicEl.playsInline = true;
    wrap.appendChild(musicEl);

    musicEl.addEventListener("loadedmetadata", () => {
      const tr = currentTrack();
      const loadedId = musicEl.getAttribute("data-track-id");
      if (tr && loadedId === tr.id && Number.isFinite(musicEl.duration) && musicEl.duration > 0) {
        state.duration = musicEl.duration;
        if (!tr.durationSec) {
          tr.durationSec = musicEl.duration;
          renderTrackListDurations();
        }
      }
      updatePlaybackClockUI();
    });

    musicEl.addEventListener("timeupdate", () => {
      if (!state.isScrubbing) {
        const loadedId = musicEl.getAttribute("data-track-id");
        state.currentTime = musicEl.currentTime || 0;
        if (loadedId === state.currentTrackId && musicEl.readyState >= 1 && Number.isFinite(musicEl.duration) && musicEl.duration > 0) {
          state.duration = musicEl.duration;
        }
        updatePlaybackClockUI();
      }
    });

    musicEl.addEventListener("canplay", () => {
      state.musicLoading = false;
      updateTransportButtonsUI();
    });

    musicEl.addEventListener("ended", () => {
      if (state.playMode === "single") {
        musicEl.currentTime = 0;
        void musicEl.play().catch(() => {});
        return;
      }
      void playAdjacentTrack(1);
    });

    musicEl.addEventListener("playing", () => {
      delete musicEl.dataset.retried;
    });

    musicEl.addEventListener("error", () => {
      const cur = currentTrack();
      const baseSrc = cur?.src || "";
      if (musicEl.dataset.retried !== "1" && baseSrc && !/^blob:/i.test(baseSrc)) {
        musicEl.dataset.retried = "1";
        musicEl.src = baseSrc + (baseSrc.includes("?") ? "&" : "?") + "retry=" + Date.now();
        musicEl.load();
        void musicEl.play().catch(() => {});
        return;
      }
      state.musicLoading = false;
      state.musicPlaying = false;
      updateTransportButtonsUI();
      updatePillUI();
      syncSpectrumLoop();
      showToast("当前曲目加载遇到波动，可切换下一首试试");
    });

    return musicEl;
  }

  function wireMusicWebAudio() {
    const el = ensureMusicElement();
    const ctx = ensureAudioContext();
    if (!ctx || !musicGain) return false;
    if (musicWebAudioWired) return true;
    try {
      musicSourceNode = ctx.createMediaElementSource(el);
      musicSourceNode.connect(musicGain);
      musicWebAudioWired = true;
      el.volume = 1;
      return true;
    } catch {
      musicWebAudioWired = false;
      return false;
    }
  }

  function fadeMusicGain(target, durationSec, done) {
    const token = ++musicTransitionToken;
    const ms = Math.max(0, Math.round(durationSec * 1000));
    if (musicWebAudioWired && musicGain && audioCtx) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setValueAtTime(musicGain.gain.value, now);
      musicGain.gain.linearRampToValueAtTime(Math.max(0, target), now + Math.max(0.02, durationSec));
      if (done) {
        setTimeout(() => {
          if (token === musicTransitionToken) done();
        }, ms);
      }
      return token;
    }
    const el = ensureMusicElement();
    el.volume = clamp01(target);
    if (done) setTimeout(() => { if (token === musicTransitionToken) done(); }, 10);
    return token;
  }

  function targetMusicGain() {
    return clamp01(state.musicVol * duckFactor);
  }

  function applyMusicVolumeImmediate() {
    if (!state.musicPlaying) return;
    const target = targetMusicGain();
    if (musicWebAudioWired && musicGain && audioCtx) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setTargetAtTime(target, now, 0.04);
    } else if (musicEl) {
      musicEl.volume = target;
    }
  }

  function resolveTrackUrl(track) {
    if (!track) return "";
    if (track.url) return track.url;
    if (track.blob instanceof Blob) {
      track.url = URL.createObjectURL(track.blob);
      return track.url;
    }
    return "";
  }

  async function startTrackPlayback(trackId, restart = false) {
    const target = state.tracks.find((t) => t.id === trackId) || state.tracks[0];
    if (!target) return;
    const switched = state.currentTrackId !== target.id;
    state.currentTrackId = target.id;
    savePrefs();

    const el = ensureMusicElement();
    const url = resolveTrackUrl(target);
    if (!url) return;

    wireMusicWebAudio();
    state.musicLoading = true;
    if (switched || !el.getAttribute("data-track-id") || el.getAttribute("data-track-id") !== target.id) {
      try { el.pause(); } catch {}
      delete el.dataset.retried;
      state.currentTime = 0;
      state.duration = Number(target.durationSec) || 0;
      updatePlaybackClockUI();
      el.setAttribute("data-track-id", target.id);
      el.src = url;
      el.load();
    } else if (restart) {
      el.currentTime = 0;
      state.currentTime = 0;
    }

    if (musicWebAudioWired && musicGain && audioCtx) {
      musicGain.gain.setValueAtTime(0, audioCtx.currentTime);
    } else {
      el.volume = targetMusicGain();
    }

    renderTrackAndStage();
    try {
      await el.play();
      state.musicPlaying = true;
      state.musicLoading = false;
      fadeMusicGain(targetMusicGain(), 0.25);
      updateMediaSessionMetadata(target);
    } catch {
      state.musicPlaying = false;
      state.musicLoading = false;
    }
    render();
    syncSpectrumLoop();
  }

  function pauseMusicPlayback(fadeSec = 0.25) {
    if (!musicEl) {
      state.musicPlaying = false;
      render();
      syncSpectrumLoop();
      return;
    }
    state.musicPlaying = false;
    const tokenBefore = fadeMusicGain(0, fadeSec, () => {
      if (tokenBefore === musicTransitionToken && !state.musicPlaying && musicEl) {
        try { musicEl.pause(); } catch {}
      }
    });
    if (!musicWebAudioWired) {
      try { musicEl.pause(); } catch {}
    }
    try {
      if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused";
    } catch {}
    render();
    syncSpectrumLoop();
  }

  async function toggleMusicPlayback() {
    if (state.musicPlaying) {
      pauseMusicPlayback(0.25);
    } else {
      await startTrackPlayback(state.currentTrackId, false);
    }
  }

  async function playAdjacentTrack(step) {
    if (!state.tracks.length) return;
    const idx = state.tracks.findIndex((t) => t.id === state.currentTrackId);
    let nextIdx = idx < 0 ? 0 : idx;
    if (state.playMode === "shuffle" && state.tracks.length > 1) {
      let cand = Math.floor(Math.random() * state.tracks.length);
      if (cand === idx) cand = (idx + 1) % state.tracks.length;
      nextIdx = cand;
    } else {
      nextIdx = (idx + step + state.tracks.length) % state.tracks.length;
    }
    await startTrackPlayback(state.tracks[nextIdx].id, true);
  }

  function updateMediaSessionMetadata(track) {
    try {
      if (!("mediaSession" in navigator) || !track) return;
      navigator.mediaSession.metadata = new window.MediaMetadata({
        title: track.title,
        artist: `光影志 · ${track.subtitle || "池畔纯乐"}`,
        album: "池畔伴写 · 液态乐匣",
      });
      navigator.mediaSession.playbackState = state.musicPlaying ? "playing" : "paused";
      navigator.mediaSession.setActionHandler("play", () => { void toggleMusicPlayback(); });
      navigator.mediaSession.setActionHandler("pause", () => { pauseMusicPlayback(0.25); });
      navigator.mediaSession.setActionHandler("previoustrack", () => { void playAdjacentTrack(-1); });
      navigator.mediaSession.setActionHandler("nexttrack", () => { void playAdjacentTrack(1); });
    } catch {}
  }

  // Independent Ambient Channels (rain / stream)
  function effectiveAmbientGain(ch) {
    const cfg = state.ambient[ch];
    if (!cfg || !cfg.enabled) return 0;
    let factor = 1;
    if (state.oscillate) {
      const phaseOffset = ch === "stream" ? Math.PI * 0.65 : 0;
      const nowSec = performance.now() / 1000;
      factor = 0.775 + 0.225 * Math.cos((nowSec * Math.PI * 2) / 10 + phaseOffset);
    }
    return clamp01(cfg.vol * factor);
  }

  function refreshAmbientGains(smoothSec = 0.08) {
    for (const ch of ["rain", "stream"]) {
      const eng = ambientEngines[ch];
      const target = effectiveAmbientGain(ch);
      if (eng.gainNode && audioCtx) {
        eng.gainNode.gain.setTargetAtTime(target, audioCtx.currentTime, smoothSec);
      }
      if (eng.fallbackEl) {
        eng.fallbackEl.volume = target;
      }
    }
  }

  function syncOscillateTicker() {
    const anyOn = state.ambient.rain.enabled || state.ambient.stream.enabled;
    if (anyOn && state.oscillate && !oscillateTicker) {
      oscillateTicker = setInterval(() => refreshAmbientGains(0.18), 140);
    } else if ((!anyOn || !state.oscillate) && oscillateTicker) {
      clearInterval(oscillateTicker);
      oscillateTicker = null;
      refreshAmbientGains(0.08);
    }
  }

  function stopAmbientChannel(ch, fadeOut = true) {
    const eng = ambientEngines[ch];
    const token = ++eng.token;
    const clean = () => {
      if (token !== eng.token) return;
      if (eng.loopStopper) {
        try { eng.loopStopper(); } catch {}
        eng.loopStopper = null;
      }
      if (eng.fallbackEl) {
        try { eng.fallbackEl.pause(); eng.fallbackEl.src = ""; } catch {}
        eng.fallbackEl = null;
      }
    };

    if (fadeOut && eng.gainNode && audioCtx) {
      const now = audioCtx.currentTime;
      eng.gainNode.gain.cancelScheduledValues(now);
      eng.gainNode.gain.setValueAtTime(eng.gainNode.gain.value, now);
      eng.gainNode.gain.linearRampToValueAtTime(0, now + 0.25);
      setTimeout(clean, 260);
    } else {
      clean();
    }
  }

  function startChannelProceduralFallback(ch, ctx, gainNode, token) {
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
    const eng = ambientEngines[ch];
    if (token !== eng.token) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = ch === "rain" ? "bandpass" : "lowpass";
    filter.frequency.value = ch === "rain" ? 1100 : 620;
    filter.Q.value = ch === "rain" ? 0.55 : 0.7;

    src.connect(filter);
    filter.connect(gainNode);
    src.start();
    eng.loopStopper = () => {
      try { src.stop(); } catch {}
      try { src.disconnect(); filter.disconnect(); } catch {}
    };
  }

  function startChannelCrossfadeLoop(ch, buffer, ctx, gainNode, token) {
    const eng = ambientEngines[ch];
    const duration = buffer.duration;
    if (!duration || duration <= 2.4) {
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;
      src.connect(gainNode);
      src.start();
      eng.loopStopper = () => {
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
      if (cancelled || token !== eng.token) return;
      const src = ctx.createBufferSource();
      const gain = ctx.createGain();
      src.buffer = buffer;
      src.connect(gain);
      gain.connect(gainNode);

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
    eng.loopStopper = () => {
      cancelled = true;
      if (schedTimer) clearTimeout(schedTimer);
      for (const entry of activeNodes) {
        try { entry.src.stop(); } catch {}
        try { entry.src.disconnect(); entry.gain.disconnect(); } catch {}
      }
      activeNodes.clear();
    };
  }

  async function startAmbientChannel(ch) {
    stopAmbientChannel(ch, false);
    const eng = ambientEngines[ch];
    const token = eng.token;
    const url = AUDIO_URLS[ch];
    const ctx = ensureAudioContext();

    if (ctx && eng.gainNode) {
      const now = ctx.currentTime;
      eng.gainNode.gain.cancelScheduledValues(now);
      eng.gainNode.gain.setValueAtTime(0, now);
      eng.gainNode.gain.linearRampToValueAtTime(effectiveAmbientGain(ch), now + 0.25);
      try {
        let buf = audioBuffers.get(ch);
        if (!buf) {
          const res = await fetch(url);
          if (!res.ok) throw new Error("Ambient fetch failed");
          const arr = await res.arrayBuffer();
          buf = await ctx.decodeAudioData(arr);
          audioBuffers.set(ch, buf);
        }
        if (token !== eng.token || !state.ambient[ch].enabled) return;
        startChannelCrossfadeLoop(ch, buf, ctx, eng.gainNode, token);
        syncOscillateTicker();
        syncSpectrumLoop();
        return;
      } catch {}
    }

    // Fallback 1: HTMLAudioElement
    try {
      const el = new Audio(url);
      el.loop = true;
      el.volume = effectiveAmbientGain(ch);
      await el.play();
      if (token !== eng.token || !state.ambient[ch].enabled) {
        el.pause();
        return;
      }
      eng.fallbackEl = el;
      syncOscillateTicker();
      syncSpectrumLoop();
      return;
    } catch {}

    // Fallback 2: Procedural filtered pink noise
    if (ctx && eng.gainNode && token === eng.token && state.ambient[ch].enabled) {
      startChannelProceduralFallback(ch, ctx, eng.gainNode, token);
      syncOscillateTicker();
      syncSpectrumLoop();
    }
  }

  function setAmbientChannelEnabled(ch, enabled) {
    const next = Boolean(enabled);
    if (state.ambient[ch].enabled === next) return;
    state.ambient[ch].enabled = next;
    syncPondRainLinkage();
    if (next) {
      void startAmbientChannel(ch);
    } else {
      stopAmbientChannel(ch, true);
      syncOscillateTicker();
      syncSpectrumLoop();
    }
    render();
  }

  function syncPondRainLinkage() {
    const scene = document.getElementById("koiScene");
    if (!scene) return;
    if (state.ambient.rain.enabled) {
      scene.setAttribute("data-capsule-rain", "on");
    } else {
      scene.removeAttribute("data-capsule-rain");
    }
  }

  async function applyMixPreset(preset) {
    if (preset === "rain-piano") {
      if (!state.musicPlaying) await startTrackPlayback(state.currentTrackId, false);
      state.ambient.stream.enabled = false;
      stopAmbientChannel("stream", true);
      state.ambient.rain.vol = 0.35;
      state.ambient.rain.enabled = true;
      savePrefs();
      syncPondRainLinkage();
      void startAmbientChannel("rain");
      refreshAmbientGains(0.15);
    } else if (preset === "stream-think") {
      if (!state.musicPlaying) await startTrackPlayback(state.currentTrackId, false);
      state.ambient.rain.enabled = false;
      stopAmbientChannel("rain", true);
      state.ambient.stream.vol = 0.35;
      state.ambient.stream.enabled = true;
      savePrefs();
      syncPondRainLinkage();
      void startAmbientChannel("stream");
      refreshAmbientGains(0.15);
    } else if (preset === "nature-only") {
      if (state.musicPlaying) pauseMusicPlayback(0.35);
      state.ambient.stream.enabled = false;
      stopAmbientChannel("stream", true);
      state.ambient.rain.vol = 0.5;
      state.ambient.rain.enabled = true;
      savePrefs();
      syncPondRainLinkage();
      void startAmbientChannel("rain");
      refreshAmbientGains(0.15);
    } else if (preset === "mute-all") {
      if (state.musicPlaying) pauseMusicPlayback(0.25);
      state.ambient.rain.enabled = false;
      state.ambient.stream.enabled = false;
      stopAmbientChannel("rain", true);
      stopAmbientChannel("stream", true);
      syncPondRainLinkage();
      syncOscillateTicker();
    }
    render();
    syncSpectrumLoop();
  }

  function playCompletionChime() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const chimeGain = ctx.createGain();
    chimeGain.gain.setValueAtTime(Math.max(0.18, state.musicVol * 0.5), now);
    chimeGain.connect(ctx.destination);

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
        if (state.musicPlaying) pauseMusicPlayback(1.2);
        if (state.ambient.rain.enabled) {
          state.ambient.rain.enabled = false;
          stopAmbientChannel("rain", true);
        }
        if (state.ambient.stream.enabled) {
          state.ambient.stream.enabled = false;
          stopAmbientChannel("stream", true);
        }
        syncPondRainLinkage();
        syncOscillateTicker();
        syncSpectrumLoop();
        playCompletionChime();
        showToast("写到这里就很好，可以存下啦");
        state.remainingSec = state.minutes * 60;
        render();
        return;
      }
      updateTimerUI();
      updatePillUI();
    }, 1000);
    updateTimerUI();
    updatePillUI();
    render();
  }

  function pauseTimer() {
    state.timerRunning = false;
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
    updateTimerUI();
    updatePillUI();
    render();
  }

  function resetTimer() {
    pauseTimer();
    state.remainingSec = state.minutes * 60;
    updateTimerUI();
    updatePillUI();
    render();
  }

  // Spectrum visualization (~22fps, skipped when reduced-motion / hidden / idle)
  function isMotionReduced() {
    const mq = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return Boolean(mq || document.body.classList.contains("no-motion") || document.body.classList.contains("reduce-motion"));
  }

  function anyAudioPlaying() {
    return state.musicPlaying || state.ambient.rain.enabled || state.ambient.stream.enabled;
  }

  function setBarHeights(vals) {
    pillBars.forEach((bar, idx) => {
      const h = vals[idx % vals.length];
      bar.style.transform = `scaleY(${h.toFixed(3)})`;
    });
    stageBars.forEach((bar, idx) => {
      const h = vals[idx % vals.length];
      bar.style.transform = `scaleY(${h.toFixed(3)})`;
    });
  }

  function syncSpectrumLoop() {
    const active = anyAudioPlaying() && !document.hidden && !isMotionReduced();
    if (!active) {
      if (vizRaf) {
        cancelAnimationFrame(vizRaf);
        vizRaf = null;
      }
      setBarHeights(anyAudioPlaying() ? [0.52, 0.78, 0.6, 0.85, 0.48] : [0.28, 0.42, 0.34, 0.46, 0.28]);
      return;
    }
    if (vizRaf) return;
    const step = (ts) => {
      if (!anyAudioPlaying() || document.hidden || isMotionReduced()) {
        vizRaf = null;
        return;
      }
      if (ts - lastVizMs >= 44) {
        lastVizMs = ts;
        const vals = [0.3, 0.45, 0.55, 0.45, 0.3];
        if (analyser && freqData && audioCtx && audioCtx.state === "running") {
          analyser.getByteFrequencyData(freqData);
          const bins = [1, 3, 5, 8, 12];
          let sum = 0;
          for (let i = 0; i < 5; i += 1) {
            const raw = freqData[bins[i]] || 0;
            sum += raw;
            vals[i] = 0.25 + (raw / 255) * 0.75;
          }
          if (sum < 8) {
            // Subtle calm harmonic fallback if CORS or element fallback masks PCM bins
            const t = ts / 340;
            for (let i = 0; i < 5; i += 1) {
              vals[i] = 0.32 + 0.52 * (0.5 + 0.5 * Math.sin(t + i * 1.15));
            }
          }
        } else {
          const t = ts / 340;
          for (let i = 0; i < 5; i += 1) {
            vals[i] = 0.32 + 0.52 * (0.5 + 0.5 * Math.sin(t + i * 1.15));
          }
        }
        setBarHeights(vals);
      }
      vizRaf = requestAnimationFrame(step);
    };
    vizRaf = requestAnimationFrame(step);
  }

  document.addEventListener("visibilitychange", () => syncSpectrumLoop());

  // Build DOM once (preserve IDs/classes cleanly; avoid blowing away child buttons on ticks)
  const wrap = document.createElement("div");
  wrap.id = "luminaPoolsideCapsule";
  wrap.className = "pc-wrap";
  wrap.innerHTML = `
    <section class="pc-popover" id="pcPopover" hidden aria-label="池畔伴写液态乐匣">
      <div class="pc-pop-head">
        <div class="pc-pop-title-wrap">
          <span class="pc-pop-dot" aria-hidden="true"></span>
          <h3 class="pc-pop-title">池畔伴写 · 液态乐匣</h3>
        </div>
        <button class="pc-pop-close" type="button" id="pcClose" aria-label="收起池畔伴写">×</button>
      </div>

      <div class="pc-stage">
        <div class="pc-stage-top">
          <div class="pc-disc" id="pcStageDisc" aria-hidden="true">
            <span class="pc-disc-core"></span>
          </div>
          <div class="pc-stage-meta">
            <div class="pc-stage-title" id="pcStageTitle">池畔暮雪</div>
            <div class="pc-stage-sub" id="pcStageSub">弦乐静思</div>
          </div>
          <div class="pc-stage-bars" id="pcStageBars" aria-hidden="true">
            <span class="pc-bar"></span>
            <span class="pc-bar"></span>
            <span class="pc-bar"></span>
            <span class="pc-bar"></span>
            <span class="pc-bar"></span>
          </div>
        </div>

        <div class="pc-scrub-wrap">
          <input class="pc-scrub" id="pcScrubRange" type="range" min="0" max="1000" step="1" value="0" aria-label="播放进度">
          <div class="pc-time-row">
            <span id="pcTimeCur">00:00</span>
            <span id="pcTimeDur">00:00</span>
          </div>
        </div>

        <div class="pc-controls-row">
          <button class="pc-ico-btn" type="button" id="pcModeBtn" title="切换播放模式"></button>
          <div class="pc-transport">
            <button class="pc-ico-btn" type="button" id="pcPrevBtn" title="上一首" aria-label="上一首">${iconFor("prev")}</button>
            <button class="pc-play-orb" type="button" id="pcPlayPauseBtn" title="播放或暂停" aria-label="播放">${iconFor("play")}</button>
            <button class="pc-ico-btn" type="button" id="pcNextBtn" title="下一首" aria-label="下一首">${iconFor("next")}</button>
          </div>
          <div class="pc-mini-vol">
            <span class="pc-mini-vol-ico" aria-hidden="true">${iconFor("volume2")}</span>
            <input class="pc-slider pc-slider-sm" id="pcMusicVolRange" type="range" min="0" max="100" step="1" aria-label="音乐音量">
          </div>
        </div>
      </div>

      <div class="pc-tabs" role="tablist" aria-label="伴写乐匣面板">
        <button class="pc-tab" type="button" role="tab" data-pc-tab="tracks" id="pcTabTracks" aria-selected="true">曲目 (6)</button>
        <button class="pc-tab" type="button" role="tab" data-pc-tab="mixer" id="pcTabMixer" aria-selected="false">混音<span class="pc-tab-badge" id="pcMixerDot" hidden></span></button>
        <button class="pc-tab" type="button" role="tab" data-pc-tab="timer" id="pcTabTimer" aria-selected="false">静坐<span class="pc-tab-time" id="pcTabTime" hidden></span></button>
      </div>

      <div class="pc-tab-body">
        <div class="pc-pane" data-pc-pane="tracks">
          <div class="pc-track-list" id="pcTrackList" role="listbox" aria-label="池畔纯乐曲目"></div>
          <div class="pc-import-row">
            <input type="file" id="pcLocalFileInput" accept="audio/*" multiple hidden>
            <button class="pc-chip pc-import-btn" type="button" id="pcImportBtn">${iconFor("plus")}<span>导入本地纯乐</span></button>
            <span class="pc-import-hint">仅存本机浏览器</span>
          </div>
        </div>

        <div class="pc-pane" data-pc-pane="mixer" hidden>
          <div class="pc-mixer-card">
            <div class="pc-mix-row">
              <button class="pc-chip pc-mix-toggle" type="button" id="pcRainToggle" aria-pressed="false">${iconFor("rain")}<span>细雨</span></button>
              <input class="pc-slider" id="pcRainVolRange" type="range" min="0" max="100" step="1" aria-label="细雨音量">
              <span class="pc-vol-val" id="pcRainVolLabel">36%</span>
            </div>
            <div class="pc-mix-row">
              <button class="pc-chip pc-mix-toggle" type="button" id="pcStreamToggle" aria-pressed="false">${iconFor("stream")}<span>溪水</span></button>
              <input class="pc-slider" id="pcStreamVolRange" type="range" min="0" max="100" step="1" aria-label="溪水音量">
              <span class="pc-vol-val" id="pcStreamVolLabel">36%</span>
            </div>
          </div>

          <div class="pc-osc-row">
            <div class="pc-osc-text">
              <span class="pc-osc-title">${iconFor("wind")}<span>自然呼吸起伏</span></span>
              <span class="pc-osc-sub">10 秒柔和潮汐强弱</span>
            </div>
            <button class="pc-switch" type="button" id="pcOscSwitch" role="switch" aria-checked="true" aria-label="自然呼吸起伏开关">
              <span class="pc-switch-knob"></span>
            </button>
          </div>

          <div class="pc-preset-row">
            <span class="pc-label">声景预设</span>
            <div class="pc-seg">
              <button class="pc-chip" type="button" data-pc-preset="rain-piano">雨夜听琴</button>
              <button class="pc-chip" type="button" data-pc-preset="stream-think">溪畔独思</button>
              <button class="pc-chip" type="button" data-pc-preset="nature-only">纯享白噪</button>
              <button class="pc-chip" type="button" data-pc-preset="mute-all">全部静音</button>
            </div>
          </div>
        </div>

        <div class="pc-pane" data-pc-pane="timer" hidden>
          <div class="pc-row-inline">
            <span class="pc-label">静心时长</span>
            <div class="pc-seg" role="group" aria-label="静心时长">
              <button class="pc-chip" type="button" data-pc-min="3">3分</button>
              <button class="pc-chip" type="button" data-pc-min="5">5分</button>
              <button class="pc-chip" type="button" data-pc-min="10">10分</button>
            </div>
          </div>
          <p class="pc-timer-hint">倒计时结束时，音乐与水声将在 1.2 秒内轻柔淡出。</p>
          <div class="pc-timer-actions">
            <button class="pc-main-btn" type="button" id="pcTimerToggle"></button>
            <button class="pc-reset-btn" type="button" id="pcTimerReset" title="重置计时">重置</button>
          </div>
        </div>
      </div>
    </section>

    <div class="pc-pill" id="pcPill" data-active="false" data-playing="false">
      <button class="pc-pill-main" type="button" id="pcPillMain" aria-expanded="false" aria-controls="pcPopover">
        <span class="pc-pill-orb" aria-hidden="true"><span class="pc-pill-orb-core"></span></span>
        <span class="pc-pill-label" id="pcPillLabel">池畔伴写</span>
        <span class="pc-mini-bars" id="pcPillBars" aria-hidden="true">
          <span class="pc-bar"></span>
          <span class="pc-bar"></span>
          <span class="pc-bar"></span>
          <span class="pc-bar"></span>
        </span>
      </button>
      <button class="pc-pill-quick" type="button" id="pcPillQuickBtn" aria-label="快速播放或暂停">${iconFor("play")}</button>
      <span class="pc-pill-progress" aria-hidden="true"><span class="pc-pill-progress-fill" id="pcPillProgressFill"></span></span>
    </div>
  `;
  document.body.appendChild(wrap);

  const popover = wrap.querySelector("#pcPopover");
  const pill = wrap.querySelector("#pcPill");
  const pillMain = wrap.querySelector("#pcPillMain");
  const pillLabel = wrap.querySelector("#pcPillLabel");
  const pillQuickBtn = wrap.querySelector("#pcPillQuickBtn");
  const pillProgressFill = wrap.querySelector("#pcPillProgressFill");
  const pillBars = Array.from(wrap.querySelectorAll("#pcPillBars .pc-bar"));
  const stageBars = Array.from(wrap.querySelectorAll("#pcStageBars .pc-bar"));

  const stageDisc = wrap.querySelector("#pcStageDisc");
  const stageTitle = wrap.querySelector("#pcStageTitle");
  const stageSub = wrap.querySelector("#pcStageSub");
  const scrubRange = wrap.querySelector("#pcScrubRange");
  const timeCurEl = wrap.querySelector("#pcTimeCur");
  const timeDurEl = wrap.querySelector("#pcTimeDur");
  const modeBtn = wrap.querySelector("#pcModeBtn");
  const prevBtn = wrap.querySelector("#pcPrevBtn");
  const playPauseBtn = wrap.querySelector("#pcPlayPauseBtn");
  const nextBtn = wrap.querySelector("#pcNextBtn");
  const musicVolRange = wrap.querySelector("#pcMusicVolRange");

  const tabTracks = wrap.querySelector("#pcTabTracks");
  const mixerDot = wrap.querySelector("#pcMixerDot");
  const tabTime = wrap.querySelector("#pcTabTime");
  const trackListEl = wrap.querySelector("#pcTrackList");
  const localFileInput = wrap.querySelector("#pcLocalFileInput");
  const importBtn = wrap.querySelector("#pcImportBtn");

  const rainToggle = wrap.querySelector("#pcRainToggle");
  const streamToggle = wrap.querySelector("#pcStreamToggle");
  const rainVolRange = wrap.querySelector("#pcRainVolRange");
  const streamVolRange = wrap.querySelector("#pcStreamVolRange");
  const rainVolLabel = wrap.querySelector("#pcRainVolLabel");
  const streamVolLabel = wrap.querySelector("#pcStreamVolLabel");
  const oscSwitch = wrap.querySelector("#pcOscSwitch");
  const timerToggle = wrap.querySelector("#pcTimerToggle");

  function syncDockMetrics() {
    const w = Math.ceil(pill.getBoundingClientRect().width || pill.offsetWidth || 136);
    if (w > 0) {
      document.documentElement.style.setProperty("--lumina-pc-pill-w", `${w}px`);
    }
  }

  function updatePlaybackClockUI() {
    const dur = state.duration > 0 ? state.duration : (currentTrack()?.durationSec || 0);
    const cur = Math.min(state.currentTime, dur || state.currentTime);
    const ratio = dur > 0 ? Math.max(0, Math.min(1, cur / dur)) : 0;
    if (!state.isScrubbing) {
      scrubRange.value = String(Math.round(ratio * 1000));
    }
    scrubRange.style.setProperty("--pc-scrub-pct", `${(ratio * 100).toFixed(2)}%`);
    pillProgressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
    timeCurEl.textContent = formatMmSs(cur);
    timeDurEl.textContent = dur > 0 ? formatMmSs(dur) : "--:--";
  }

  function updateTransportButtonsUI() {
    const playing = state.musicPlaying;
    stageDisc.dataset.playing = String(playing);
    playPauseBtn.innerHTML = playing ? iconFor("pause") : iconFor("play");
    playPauseBtn.setAttribute("aria-label", playing ? "暂停" : "播放");
    playPauseBtn.dataset.loading = String(state.musicLoading);

    const anyActive = anyAudioPlaying();
    pillQuickBtn.innerHTML = anyActive ? iconFor("pause") : iconFor("play");
    pillQuickBtn.setAttribute("aria-label", anyActive ? "暂停全部" : "播放纯乐");

    const modeMeta = {
      list: { key: "repeatList", title: "顺序循环" },
      single: { key: "repeatOne", title: "单曲循环" },
      shuffle: { key: "shuffle", title: "随心漫播" },
    }[state.playMode];
    modeBtn.innerHTML = iconFor(modeMeta.key);
    modeBtn.title = `播放模式：${modeMeta.title}`;
    modeBtn.setAttribute("aria-label", modeBtn.title);

    musicVolRange.value = String(Math.round(state.musicVol * 100));
    musicVolRange.style.setProperty("--pc-scrub-pct", `${Math.round(state.musicVol * 100)}%`);
  }

  function updatePillUI() {
    const track = currentTrack();
    const ambientParts = [];
    if (state.ambient.rain.enabled) ambientParts.push("细雨");
    if (state.ambient.stream.enabled) ambientParts.push("溪水");
    const active = anyAudioPlaying() || state.timerRunning;
    pill.dataset.active = String(active);
    pill.dataset.playing = String(anyAudioPlaying());
    pillMain.setAttribute("aria-expanded", String(state.expanded));

    if (state.musicPlaying && track) {
      pillLabel.textContent = ambientParts.length
        ? `${track.title} · ${ambientParts.join("+")}`
        : track.title;
    } else if (ambientParts.length && state.timerRunning) {
      pillLabel.textContent = `${ambientParts.join("+")} · ${formatMmSs(state.remainingSec)}`;
    } else if (ambientParts.length) {
      pillLabel.textContent = ambientParts.join(" · ");
    } else if (state.timerRunning) {
      pillLabel.textContent = formatMmSs(state.remainingSec);
    } else {
      pillLabel.textContent = "池畔伴写";
    }
    requestAnimationFrame(syncDockMetrics);
  }

  function updateTimerUI() {
    wrap.querySelectorAll("[data-pc-min]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(Number(btn.getAttribute("data-pc-min")) === state.minutes));
    });
    timerToggle.innerHTML = state.timerRunning
      ? `${iconFor("pause")}<span>暂停 · ${formatMmSs(state.remainingSec)}</span>`
      : state.remainingSec < state.minutes * 60
        ? `${iconFor("play")}<span>继续 · ${formatMmSs(state.remainingSec)}</span>`
        : `${iconFor("play")}<span>开始静心书写</span>`;
    if (state.timerRunning) {
      tabTime.hidden = false;
      tabTime.textContent = formatMmSs(state.remainingSec);
    } else {
      tabTime.hidden = true;
    }
  }

  function renderTrackListDurations() {
    trackListEl.querySelectorAll("[data-track-id]").forEach((row) => {
      const id = row.getAttribute("data-track-id");
      const tr = state.tracks.find((t) => t.id === id);
      const durEl = row.querySelector(".pc-track-dur");
      if (durEl && tr) {
        durEl.textContent = tr.durationSec > 0 ? formatMmSs(tr.durationSec) : "";
      }
    });
  }

  function renderTrackAndStage() {
    const track = currentTrack();
    if (track) {
      stageTitle.textContent = track.title;
      stageSub.textContent = track.subtitle || (track.source === "local" ? "本地导入" : "池畔纯乐");
    }
    tabTracks.textContent = `曲目 (${state.tracks.length})`;

    trackListEl.innerHTML = state.tracks
      .map((tr) => {
        const isCurrent = tr.id === state.currentTrackId;
        const isPlaying = isCurrent && state.musicPlaying;
        const durTxt = tr.durationSec > 0 ? formatMmSs(tr.durationSec) : "";
        return `
          <div class="pc-track-item${isCurrent ? " is-current" : ""}${isPlaying ? " is-playing" : ""}" role="option" tabindex="0" aria-selected="${isCurrent}" data-track-id="${escapeHtml(tr.id)}">
            <span class="pc-track-ind" aria-hidden="true">${
              isPlaying
                ? `<span class="pc-mini-bars is-live"><span class="pc-bar"></span><span class="pc-bar"></span><span class="pc-bar"></span></span>`
                : `<span class="pc-track-dot"></span>`
            }</span>
            <span class="pc-track-info">
              <span class="pc-track-name">${escapeHtml(tr.title)}</span>
              <span class="pc-track-sub">${escapeHtml(tr.subtitle || "")}</span>
            </span>
            <span class="pc-track-dur">${escapeHtml(durTxt)}</span>
            ${
              tr.source === "local"
                ? `<button class="pc-track-del" type="button" data-del-track="${escapeHtml(tr.id)}" title="移除本地曲目" aria-label="移除 ${escapeHtml(tr.title)}">${iconFor("trash")}</button>`
                : ""
            }
          </div>
        `;
      })
      .join("");
  }

  function renderMixerUI() {
    const rOn = state.ambient.rain.enabled;
    const sOn = state.ambient.stream.enabled;
    rainToggle.setAttribute("aria-pressed", String(rOn));
    streamToggle.setAttribute("aria-pressed", String(sOn));
    const rPct = Math.round(state.ambient.rain.vol * 100);
    const sPct = Math.round(state.ambient.stream.vol * 100);
    rainVolRange.value = String(rPct);
    streamVolRange.value = String(sPct);
    rainVolRange.style.setProperty("--pc-scrub-pct", `${rPct}%`);
    streamVolRange.style.setProperty("--pc-scrub-pct", `${sPct}%`);
    rainVolLabel.textContent = `${rPct}%`;
    streamVolLabel.textContent = `${sPct}%`;
    oscSwitch.setAttribute("aria-checked", String(state.oscillate));
    mixerDot.hidden = !(rOn || sOn);
  }

  function renderTabsUI() {
    wrap.querySelectorAll("[data-pc-tab]").forEach((btn) => {
      const tab = btn.getAttribute("data-pc-tab");
      btn.setAttribute("aria-selected", String(tab === state.activeTab));
    });
    wrap.querySelectorAll("[data-pc-pane]").forEach((pane) => {
      pane.hidden = pane.getAttribute("data-pc-pane") !== state.activeTab;
    });
  }

  function render() {
    popover.hidden = !state.expanded;
    document.body.classList.toggle("pc-popover-open", state.expanded);
    renderTrackAndStage();
    renderMixerUI();
    renderTabsUI();
    updatePlaybackClockUI();
    updateTransportButtonsUI();
    updateTimerUI();
    updatePillUI();
  }

  // Event bindings
  function togglePopover(force) {
    state.expanded = typeof force === "boolean" ? force : !state.expanded;
    render();
  }

  pillMain.addEventListener("click", () => {
    togglePopover();
  });

  pillQuickBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (anyAudioPlaying()) {
      if (state.musicPlaying) pauseMusicPlayback(0.25);
      if (state.ambient.rain.enabled) setAmbientChannelEnabled("rain", false);
      if (state.ambient.stream.enabled) setAmbientChannelEnabled("stream", false);
    } else {
      void startTrackPlayback(state.currentTrackId, false);
    }
  });

  wrap.querySelector("#pcClose")?.addEventListener("click", () => togglePopover(false));

  playPauseBtn.addEventListener("click", () => { void toggleMusicPlayback(); });
  prevBtn.addEventListener("click", () => { void playAdjacentTrack(-1); });
  nextBtn.addEventListener("click", () => { void playAdjacentTrack(1); });

  modeBtn.addEventListener("click", () => {
    const order = ["list", "single", "shuffle"];
    state.playMode = order[(order.indexOf(state.playMode) + 1) % order.length];
    savePrefs();
    updateTransportButtonsUI();
  });

  scrubRange.addEventListener("pointerdown", () => { state.isScrubbing = true; });
  scrubRange.addEventListener("input", () => {
    state.isScrubbing = true;
    const dur = state.duration > 0 ? state.duration : (currentTrack()?.durationSec || 0);
    const ratio = Number(scrubRange.value) / 1000;
    state.currentTime = dur * ratio;
    scrubRange.style.setProperty("--pc-scrub-pct", `${(ratio * 100).toFixed(2)}%`);
    timeCurEl.textContent = formatMmSs(state.currentTime);
  });
  const commitScrub = () => {
    if (!state.isScrubbing) return;
    state.isScrubbing = false;
    const el = ensureMusicElement();
    const dur = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : state.duration;
    if (dur > 0) {
      el.currentTime = (Number(scrubRange.value) / 1000) * dur;
      state.currentTime = el.currentTime;
    }
    updatePlaybackClockUI();
  };
  scrubRange.addEventListener("change", commitScrub);
  scrubRange.addEventListener("pointerup", commitScrub);

  musicVolRange.addEventListener("input", () => {
    state.musicVol = clamp01(Number(musicVolRange.value) / 100);
    savePrefs();
    applyMusicVolumeImmediate();
    musicVolRange.style.setProperty("--pc-scrub-pct", `${Math.round(state.musicVol * 100)}%`);
  });

  wrap.querySelectorAll("[data-pc-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.getAttribute("data-pc-tab") || "tracks";
      state.activeTab = tab;
      savePrefs();
      renderTabsUI();
    });
  });

  trackListEl.addEventListener("click", async (e) => {
    const target = e.target instanceof Element ? e.target : null;
    if (!target) return;
    const delBtn = target.closest("[data-del-track]");
    if (delBtn) {
      e.stopPropagation();
      const delId = delBtn.getAttribute("data-del-track");
      const idx = state.tracks.findIndex((t) => t.id === delId);
      if (idx >= 0) {
        const removed = state.tracks[idx];
        if (removed.url && removed.source === "local") {
          try { URL.revokeObjectURL(removed.url); } catch {}
        }
        state.tracks.splice(idx, 1);
        if (state.currentTrackId === delId) {
          pauseMusicPlayback(0.15);
          state.currentTrackId = state.tracks[0]?.id || "";
          savePrefs();
        }
        await idbDeleteLocalTrack(delId).catch(() => {});
        render();
      }
      return;
    }

    const row = target.closest("[data-track-id]");
    if (!row) return;
    const trackId = row.getAttribute("data-track-id");
    if (!trackId) return;
    if (trackId === state.currentTrackId && state.musicPlaying) {
      pauseMusicPlayback(0.25);
    } else {
      await startTrackPlayback(trackId, trackId !== state.currentTrackId);
    }
  });

  trackListEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const row = e.target instanceof Element ? e.target.closest("[data-track-id]") : null;
      if (row) {
        e.preventDefault();
        row.click();
      }
    }
  });

  importBtn.addEventListener("click", () => localFileInput.click());
  localFileInput.addEventListener("change", async () => {
    const files = Array.from(localFileInput.files || []);
    localFileInput.value = "";
    if (!files.length) return;
    let addedCount = 0;
    let firstAddedId = "";
    for (const file of files) {
      if (!file.type.startsWith("audio/") && !/\.(mp3|wav|flac|m4a|ogg|aac)$/i.test(file.name)) continue;
      const cleanName = file.name.replace(/\.[^/.]+$/, "").trim() || "本地纯乐";
      const id = `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const record = {
        id,
        title: cleanName.slice(0, 36),
        subtitle: "本地导入",
        source: "local",
        blob: file,
        mime: file.type || "audio/mpeg",
        durationSec: 0,
        createdAt: Date.now(),
      };
      try {
        await idbPutLocalTrack(record);
        state.tracks.push({
          ...record,
          url: URL.createObjectURL(file),
        });
        if (!firstAddedId) firstAddedId = id;
        addedCount += 1;
      } catch {}
    }
    if (addedCount > 0) {
      render();
      showToast(`已导入 ${addedCount} 首本地纯乐（仅存于本机）`);
      if (firstAddedId) void startTrackPlayback(firstAddedId, true);
    }
  });

  rainToggle.addEventListener("click", () => {
    setAmbientChannelEnabled("rain", !state.ambient.rain.enabled);
  });
  streamToggle.addEventListener("click", () => {
    setAmbientChannelEnabled("stream", !state.ambient.stream.enabled);
  });

  rainVolRange.addEventListener("input", () => {
    state.ambient.rain.vol = clamp01(Number(rainVolRange.value) / 100);
    savePrefs();
    refreshAmbientGains(0.05);
    renderMixerUI();
  });
  streamVolRange.addEventListener("input", () => {
    state.ambient.stream.vol = clamp01(Number(streamVolRange.value) / 100);
    savePrefs();
    refreshAmbientGains(0.05);
    renderMixerUI();
  });

  oscSwitch.addEventListener("click", () => {
    state.oscillate = !state.oscillate;
    savePrefs();
    syncOscillateTicker();
    renderMixerUI();
  });

  wrap.querySelectorAll("[data-pc-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-pc-preset") || "";
      void applyMixPreset(preset);
    });
  });

  wrap.querySelectorAll("[data-pc-min]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mins = Number(btn.getAttribute("data-pc-min")) || 5;
      state.minutes = mins;
      savePrefs();
      if (!state.timerRunning) state.remainingSec = mins * 60;
      render();
    });
  });

  timerToggle.addEventListener("click", () => {
    if (state.timerRunning) pauseTimer();
    else startTimer();
  });
  wrap.querySelector("#pcTimerReset")?.addEventListener("click", () => resetTimer());

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.expanded) togglePopover(false);
  });

  document.addEventListener("pointerdown", (e) => {
    if (state.expanded && e.target instanceof Element && !wrap.contains(e.target)) {
      togglePopover(false);
    }
  });

  window.addEventListener("lumina:close-poolside", () => {
    if (state.expanded) togglePopover(false);
  });

  if (typeof ResizeObserver === "function") {
    new ResizeObserver(syncDockMetrics).observe(pill);
  }
  window.addEventListener("resize", syncDockMetrics, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncDockMetrics).catch(() => {});
  }

  // Load persisted local tracks on startup
  void idbLoadLocalTracks().then((rows) => {
    if (!rows.length) return;
    rows.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
    for (const r of rows) {
      if (state.tracks.some((t) => t.id === r.id)) continue;
      if (!(r.blob instanceof Blob)) continue;
      state.tracks.push({
        id: r.id,
        title: r.title || "本地纯乐",
        subtitle: "本地导入",
        source: "local",
        blob: r.blob,
        url: URL.createObjectURL(r.blob),
        durationSec: r.durationSec || 0,
      });
    }
    if (!state.tracks.some((t) => t.id === state.currentTrackId)) {
      state.currentTrackId = state.tracks[0]?.id || "";
    }
    render();
  });

  window.LuminaPoolside = {
    setDucking(active) {
      const next = active ? 0.24 : 1;
      if (duckFactor === next) return;
      duckFactor = next;
      if (state.musicPlaying) {
        fadeMusicGain(targetMusicGain(), 0.22);
      }
    },
  };

  render();
})();
