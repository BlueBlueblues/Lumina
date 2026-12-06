/*
 * Lumina Anime-Style Click Effect powered by Anime.js v3.2.2 (juliangarnier/anime, 60k+ stars, MIT License)
 * Renders delicate 60fps sakura petals, 4-point anime starlight sparkles, and watercolor ripples on click.
 */

const CONTROLS = 'button, a[href], summary, [role="button"], [role="tab"], .moodDot';
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const PALETTES = {
  warm: {
    petals: ["#e86f8c", "#f38ca6", "#f7a9bc", "#ff8da8"],
    stars: ["#d8941c", "#f3a833", "#e66f8c", "#fff6d1"],
    ring: "rgba(56, 98, 78, 0.56)",
    glow: "rgba(247, 183, 198, 0.42)",
  },
  rain: {
    petals: ["#b6dcff", "#d8eeff", "#e6dcff", "#9bc6f2"],
    stars: ["#ffffff", "#bfe6ff", "#ffdce8", "#9cd3ff"],
    ring: "rgba(155, 198, 242, 0.42)",
    glow: "rgba(165, 216, 255, 0.46)",
  },
};

function motionDisabled() {
  return reducedMotion.matches || document.body.classList.contains("no-motion");
}

function getPalette() {
  const weather = document.getElementById("koiScene")?.dataset?.weather || "calm";
  return weather === "low" || weather === "sad" ? PALETTES.rain : PALETTES.warm;
}

const canvas = document.createElement("canvas");
canvas.id = "animeClickCanvas";
canvas.setAttribute("aria-hidden", "true");
Object.assign(canvas.style, {
  position: "fixed",
  inset: "0",
  width: "100vw",
  height: "100vh",
  pointerEvents: "none",
  zIndex: "9999",
});
document.body.appendChild(canvas);

const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let dpr = 1;
const particles = [];
let rafId = 0;

function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas, { passive: true });

function drawSakuraPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(p.scale, p.scale * p.flip);
  ctx.globalAlpha = Math.max(0, p.alpha);
  ctx.fillStyle = p.color;
  ctx.shadowColor = p.glow;
  ctx.shadowBlur = 6;
  ctx.beginPath();
  ctx.moveTo(0, -p.size);
  ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.72, p.size * 0.92, p.size * 0.55, 0, p.size);
  ctx.bezierCurveTo(-p.size * 0.92, p.size * 0.55, -p.size * 0.85, -p.size * 0.72, 0, -p.size);
  // Subtle anime sakura notch
  ctx.moveTo(-p.size * 0.16, -p.size * 0.86);
  ctx.lineTo(0, -p.size * 0.62);
  ctx.lineTo(p.size * 0.16, -p.size * 0.86);
  ctx.fill();
  ctx.restore();
}

function drawFourPointStar(s) {
  ctx.save();
  ctx.translate(s.x, s.y);
  ctx.rotate(s.rot);
  ctx.globalAlpha = Math.max(0, s.alpha);
  ctx.fillStyle = s.color;
  ctx.shadowColor = s.color;
  ctx.shadowBlur = 8;
  const r = s.radius;
  const ir = r * 0.24;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = (i * Math.PI) / 4;
    const len = i % 2 === 0 ? r : ir;
    const px = Math.cos(rad) * len;
    const py = Math.sin(rad) * len;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawRing(r) {
  ctx.save();
  ctx.globalAlpha = Math.max(0, r.alpha);
  ctx.strokeStyle = r.color;
  ctx.lineWidth = r.lineWidth;
  ctx.beginPath();
  ctx.arc(r.x, r.y, Math.max(0.5, r.radius), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function renderLoop() {
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if (p.done) {
      particles.splice(i, 1);
      continue;
    }
    if (p.kind === "ring") drawRing(p);
    else if (p.kind === "petal") drawSakuraPetal(p);
    else drawFourPointStar(p);
  }
  if (particles.length > 0) {
    rafId = window.requestAnimationFrame(renderLoop);
  } else {
    rafId = 0;
  }
}

function ensureLoop() {
  if (!rafId) rafId = window.requestAnimationFrame(renderLoop);
}

function animateWithFallback(target, toProps, duration, easing) {
  const animeFn = window.anime;
  if (typeof animeFn === "function") {
    animeFn({
      targets: target,
      ...toProps,
      duration,
      easing: easing || "easeOutCubic",
      complete: () => { target.done = true; },
    });
    return;
  }
  // Minimal rAF fallback if anime hasn't finished parsing yet
  const start = performance.now();
  const from = {};
  for (const k of Object.keys(toProps)) from[k] = target[k];
  const step = (now) => {
    const t = Math.min(1, (now - start) / duration);
    const ease = 1 - Math.pow(1 - t, 3);
    for (const k of Object.keys(toProps)) {
      target[k] = from[k] + (toProps[k] - from[k]) * ease;
    }
    if (t < 1) requestAnimationFrame(step);
    else target.done = true;
  };
  requestAnimationFrame(step);
}

export function triggerAnimeBurst(x, y, intensity = 1) {
  if (!ctx || motionDisabled()) return;
  const pal = getPalette();

  // 1. Two expanding watercolor rings
  for (let i = 0; i < 2; i++) {
    const ring = {
      kind: "ring",
      x,
      y,
      radius: i === 0 ? 5 : 2,
      alpha: i === 0 ? 0.82 : 0.55,
      lineWidth: i === 0 ? 2.2 : 1.4,
      color: pal.ring,
      done: false,
    };
    particles.push(ring);
    animateWithFallback(
      ring,
      { radius: (i === 0 ? 44 : 62) * intensity, alpha: 0, lineWidth: 0.4 },
      i === 0 ? 520 : 680,
      "easeOutExpo",
    );
  }

  // 2. Anime sakura petals drifting with gentle swirl
  const petalCount = intensity > 0.9 ? 7 : 4;
  for (let i = 0; i < petalCount; i++) {
    const angle = (Math.PI * 2 * i) / petalCount + (Math.random() - 0.5) * 0.45;
    const dist = (26 + Math.random() * 34) * intensity;
    const petal = {
      kind: "petal",
      x,
      y,
      size: 6.2 + Math.random() * 3.4,
      scale: 0.55,
      flip: 0.72 + Math.random() * 0.28,
      rot: angle + Math.PI * 0.5,
      alpha: 0.95,
      color: pal.petals[i % pal.petals.length],
      glow: pal.glow,
      done: false,
    };
    particles.push(petal);
    animateWithFallback(
      petal,
      {
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist + 14,
        rot: petal.rot + (Math.random() > 0.5 ? 2.1 : -2.1),
        scale: 1.05,
        flip: 0.4 + Math.random() * 0.5,
        alpha: 0,
      },
      640 + Math.round(Math.random() * 220),
      "easeOutCubic",
    );
  }

  // 3. Crisp 4-point anime starlight sparkles
  const starCount = intensity > 0.9 ? 9 : 5;
  for (let i = 0; i < starCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = (18 + Math.random() * 44) * intensity;
    const star = {
      kind: "star",
      x,
      y,
      radius: 4.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI,
      alpha: 1,
      color: pal.stars[i % pal.stars.length],
      done: false,
    };
    particles.push(star);
    animateWithFallback(
      star,
      {
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist,
        radius: 0.4,
        rot: star.rot + 1.5,
        alpha: 0,
      },
      480 + Math.round(Math.random() * 180),
      "easeOutExpo",
    );
  }

  ensureLoop();
}

window.__triggerAnimeClickBurst = (x, y) => triggerAnimeBurst(x, y, 1.15);

let lastBurstAt = -Infinity;
document.addEventListener(
  "pointerdown",
  (event) => {
    if (event.button !== 0 || motionDisabled()) return;
    const now = performance.now();
    if (now - lastBurstAt < 45) return;
    lastBurstAt = now;
    const isControl = Boolean(
      event.target instanceof Element &&
      event.target.closest(CONTROLS),
    );
    triggerAnimeBurst(event.clientX, event.clientY, isControl ? 1.0 : 0.72);
  },
  { passive: true },
);
