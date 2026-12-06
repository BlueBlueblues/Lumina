/* Lumina Click VFX powered by CialloKing/ba-click-fx (MIT License)
 * Restrained Guofeng (国风) celadon / autumn-gold palette synced with #koiMoodBar.
 */
import { BAClickFX } from "./ba-click-fx.js?v=1.3.15";

const MOOD_COLORS = {
  calm: "#4cc9b8",  // 宋瓷天青碧玉
  happy: "#e5b55c", // 金桂暖金
  low: "#72a8c8",   // 烟雨霁青
  sad: "#8e9ec7",   // 月夜黛青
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

const fx = new BAClickFX({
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
} catch {
  // Ignore if backend/profile ignores bloom intensity
}

if (fx.canvas) {
  fx.canvas.classList.add("lumina-ba-fx");
  fx.canvas.style.zIndex = "9999";
}

function applyMoodTheme(moodKey) {
  const nextMood = moodKey && Object.prototype.hasOwnProperty.call(MOOD_COLORS, moodKey) ? moodKey : "calm";
  const nextColor = MOOD_COLORS[nextMood];
  currentMood = nextMood;
  if (nextColor !== currentColor) {
    currentColor = nextColor;
    fx.setThemeColor(currentColor);
  }
  return currentColor;
}

function syncMotionState() {
  fx.setPaused(Boolean(motionDisabled()), { clear: true });
}

syncMotionState();

if (REDUCED_MOTION.addEventListener) {
  REDUCED_MOTION.addEventListener("change", syncMotionState);
}

if (document.body && window.MutationObserver) {
  const bodyObserver = new MutationObserver(syncMotionState);
  bodyObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
}

const moodBar = document.getElementById("koiMoodBar");
if (moodBar && window.MutationObserver) {
  const moodObserver = new MutationObserver(() => {
    applyMoodTheme(getActiveMoodKey());
  });
  moodObserver.observe(moodBar, {
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-pressed"],
  });
}

window.LuminaClickVfx = {
  fx,
  getThemeColor: () => currentColor,
  getMood: () => currentMood,
  setMood: applyMoodTheme,
  boom: (x, y) => fx.boom(x, y),
};
