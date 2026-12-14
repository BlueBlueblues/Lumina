/* Lumina Click VFX powered by CialloKing/ba-click-fx (MIT License)
 * Restrained Guofeng (国风) celadon / autumn-gold palette synced with #koiMoodBar.
 * Deferred initialization avoids blocking critical first paint (zero edits to ba-click-fx.js).
 */
const MOOD_COLORS = {
  calm: "#4cc9b8",
  happy: "#e5b55c",
  low: "#72a8c8",
  sad: "#8e9ec7",
};

const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");
const TEXT_CONTROL_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const DISABLED_SELECTOR = ':disabled, [aria-disabled="true"]';

function motionDisabled() {
  return REDUCED_MOTION.matches || (document.body && document.body.classList.contains("no-motion"));
}

function getActiveMoodKey() {
  const pressed = document.querySelector('#koiMoodBar button[data-mood][aria-pressed="true"]');
  const key = pressed ? pressed.getAttribute("data-mood") : null;
  return key && Object.prototype.hasOwnProperty.call(MOOD_COLORS, key) ? key : "calm";
}

let currentMood = getActiveMoodKey();
let currentColor = MOOD_COLORS[currentMood];
let fx = null;
let initPromise = null;

function applyMoodTheme(moodKey) {
  const nextMood = moodKey && Object.prototype.hasOwnProperty.call(MOOD_COLORS, moodKey) ? moodKey : "calm";
  const nextColor = MOOD_COLORS[nextMood];
  currentMood = nextMood;
  if (nextColor !== currentColor) {
    currentColor = nextColor;
    if (fx) fx.setThemeColor(currentColor);
  }
  return currentColor;
}

function syncMotionState() {
  if (fx) fx.setPaused(Boolean(motionDisabled()), { clear: true });
}

async function ensureFxLoaded(firstEvent = null) {
  if (fx) return fx;
  if (!initPromise) {
    initPromise = import("./ba-click-fx.js?v=1.3.15").then(({ BAClickFX }) => {
      fx = new BAClickFX({
        outputCompositing: "browser-overlay",
        hostCompositing: "screen",
        hostCompositingSurface: "dom-backdrop",
        themeColor: currentColor,
        themeColorMode: "relative-oklch",
        scale: 0.82,
        opacity: 0.9,
        clickEnabled: true,
        trailEnabled: true,
        trailAlways: false,
        touchAction: "auto",
        maxDpr: Math.min(window.devicePixelRatio || 1, 2),
        lightBackgroundContrastAlpha: 0.14,
        effectBackend: "auto",
        bloomBackend: "auto",
        inputFilter: (event) => {
          if (motionDisabled()) return false;
          const target = event && event.target instanceof Element ? event.target : null;
          if (target && (target.closest(DISABLED_SELECTOR) || target.closest(TEXT_CONTROL_SELECTOR))) {
            return false;
          }
          return true;
        },
      });
      try {
        fx.setFxParam("bloom.intensity", 1.15);
      } catch {}
      if (fx.canvas) {
        fx.canvas.classList.add("lumina-ba-fx");
        fx.canvas.style.zIndex = "9999";
      }
      syncMotionState();
      if (firstEvent && !motionDisabled() && typeof firstEvent.clientX === "number") {
        const target = firstEvent.target instanceof Element ? firstEvent.target : null;
        if (!target || (!target.closest(DISABLED_SELECTOR) && !target.closest(TEXT_CONTROL_SELECTOR))) {
          try { fx.boom(firstEvent.clientX, firstEvent.clientY); } catch {}
        }
      }
      window.LuminaClickVfx.fx = fx;
      return fx;
    }).catch(() => null);
  }
  return initPromise;
}

if (REDUCED_MOTION.addEventListener) {
  REDUCED_MOTION.addEventListener("change", syncMotionState);
}
if (document.body && window.MutationObserver) {
  new MutationObserver(syncMotionState).observe(document.body, { attributes: true, attributeFilter: ["class"] });
}
const moodBar = document.getElementById("koiMoodBar");
if (moodBar && window.MutationObserver) {
  new MutationObserver(() => applyMoodTheme(getActiveMoodKey())).observe(moodBar, {
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-pressed"],
  });
}

const onFirstPointer = (ev) => { void ensureFxLoaded(ev); };
window.addEventListener("pointerdown", onFirstPointer, { once: true, passive: true });
window.addEventListener("load", () => {
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(() => { void ensureFxLoaded(); }, { timeout: 2200 });
  } else {
    setTimeout(() => { void ensureFxLoaded(); }, 1500);
  }
}, { once: true });

window.LuminaClickVfx = {
  fx: null,
  getThemeColor: () => currentColor,
  getMood: () => currentMood,
  setMood: applyMoodTheme,
  boom: async (x, y) => {
    const inst = await ensureFxLoaded();
    if (inst) inst.boom(x, y);
  },
};
