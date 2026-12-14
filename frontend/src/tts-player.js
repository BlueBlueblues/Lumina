const MAX_CACHE_ENTRIES = 16;
const blobUrlCache = new Map();

let activeState = "idle"; // "idle" | "loading" | "playing"
let activeId = "";
let activeProvider = "";
let activeAudio = null;
let activeController = null;
let playSeq = 0;

function emitState() {
  window.dispatchEvent(
    new CustomEvent("lumina:tts-state", {
      detail: { state: activeState, id: activeId, provider: activeProvider },
    }),
  );
}

function setDucking(active) {
  try {
    window.LuminaPoolside?.setDucking?.(Boolean(active));
  } catch {}
}

function cleanText(raw) {
  return String(raw || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 450);
}

function stop({ silent = false } = {}) {
  playSeq += 1;
  if (activeController) {
    try { activeController.abort(); } catch {}
    activeController = null;
  }
  if (activeAudio) {
    try {
      activeAudio.onended = null;
      activeAudio.onerror = null;
      activeAudio.pause();
      activeAudio.removeAttribute("src");
    } catch {}
    activeAudio = null;
  }
  try {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch {}
  setDucking(false);
  const changed = activeState !== "idle" || activeId !== "";
  activeState = "idle";
  activeId = "";
  activeProvider = "";
  if (!silent && changed) emitState();
}

function cachePut(key, url) {
  if (blobUrlCache.has(key)) {
    blobUrlCache.delete(key);
  }
  blobUrlCache.set(key, url);
  if (blobUrlCache.size > MAX_CACHE_ENTRIES) {
    const oldestKey = blobUrlCache.keys().next().value;
    const oldUrl = blobUrlCache.get(oldestKey);
    blobUrlCache.delete(oldestKey);
    if (oldUrl) {
      try { URL.revokeObjectURL(oldUrl); } catch {}
    }
  }
}

function speakWithBrowserSynthesis(text, id, seq) {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      if (seq === playSeq) stop();
      resolve(false);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-CN";
      utter.rate = 0.96;
      utter.pitch = 1.02;
      activeProvider = "browser-offline";
      activeState = "playing";
      activeId = id;
      setDucking(true);
      emitState();
      utter.onend = () => {
        if (seq === playSeq) stop();
        resolve(true);
      };
      utter.onerror = () => {
        if (seq === playSeq) stop();
        resolve(false);
      };
      window.speechSynthesis.speak(utter);
    } catch {
      if (seq === playSeq) stop();
      resolve(false);
    }
  });
}

function playBlobUrl(url, id, provider, seq) {
  return new Promise((resolve, reject) => {
    const audio = new Audio(url);
    activeAudio = audio;
    activeProvider = provider;
    activeState = "playing";
    activeId = id;
    setDucking(true);
    emitState();
    audio.onended = () => {
      if (seq === playSeq) stop();
      resolve(true);
    };
    audio.onerror = () => {
      if (seq === playSeq) {
        reject(new Error("audio_playback_error"));
      } else {
        resolve(false);
      }
    };
    audio.play().catch((err) => reject(err));
  });
}

async function speak({ id = "tts-item", text = "", scene = "shiguang", forceOffline = false, speed = 0.98 } = {}) {
  const cleaned = cleanText(text);
  if (!cleaned) return false;

  if (activeId === id && activeState !== "idle") {
    stop();
    return false;
  }

  stop({ silent: true });
  const seq = playSeq;
  activeId = id;
  activeState = "loading";
  activeProvider = "";
  emitState();

  const offline = Boolean(forceOffline) || (typeof navigator !== "undefined" && navigator.onLine === false);
  if (offline) {
    return speakWithBrowserSynthesis(cleaned, id, seq);
  }

  const cacheKey = `${scene}:${speed}:${cleaned}`;
  const cached = blobUrlCache.get(cacheKey);
  if (cached) {
    try {
      return await playBlobUrl(cached, id, "cache", seq);
    } catch {
      blobUrlCache.delete(cacheKey);
    }
  }

  const controller = new AbortController();
  activeController = controller;
  try {
    const res = await fetch("/api/lumina/tts/speak", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: cleaned, scene, speed }),
      signal: controller.signal,
    });
    if (seq !== playSeq) return false;
    if (!res.ok) throw new Error(`tts_http_${res.status}`);
    const provider = res.headers.get("X-Lumina-Tts-Provider") || "minimax";
    const blob = await res.blob();
    if (seq !== playSeq) return false;
    const url = URL.createObjectURL(blob);
    cachePut(cacheKey, url);
    activeController = null;
    return await playBlobUrl(url, id, provider, seq);
  } catch (err) {
    if (seq !== playSeq || err?.name === "AbortError") {
      return false;
    }
    return speakWithBrowserSynthesis(cleaned, id, seq);
  }
}

window.LuminaTts = {
  speak,
  stop,
  isPlaying: (id) => (id ? activeId === id && activeState !== "idle" : activeState !== "idle"),
  getState: () => ({ state: activeState, id: activeId, provider: activeProvider }),
};
