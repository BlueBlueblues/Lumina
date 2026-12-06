/* Lumina Dual-Style Anime Click VFX:
 * Style 1 ("frieren"): Rotating hexagram magic circle, 24 rune ticks & comet-tail beams
 * Style 2 ("sakura"): Multi-depth 3D notched sakura storm, Shinkai diagonal lens flare, bokeh orbs & cursor stardust trail
 * First click picks randomly between both styles; every subsequent click strictly alternates so consecutive clicks never repeat.
 */
(() => {
  const STYLES = ["frieren", "sakura"];
  const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");
  const TEXT_CONTROL_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
  const DISABLED_SELECTOR = ':disabled, [aria-disabled="true"]';

  const COLORS_FRIEREN = ["#2bf0fb", "#ffe047", "#d98cff", "#ff7eb3", "#5efce8", "#ffffff"];
  const PETAL_PAL = [
    ["#ff4f86", "#ffdbe7"],
    ["#ff6b9d", "#fff0f5"],
    ["#ff8fb8", "#ffffff"],
    ["#e63973", "#ffc2d6"],
  ];
  const BOKEH_PAL = ["#ffbfd6", "#ffe394", "#a8eaff", "#ffffff"];

  function motionDisabled() {
    return REDUCED_MOTION.matches || (document.body && document.body.classList.contains("no-motion"));
  }

  const existing = document.getElementById("luminaVfxCanvas");
  if (existing) existing.remove();

  const canvas = document.createElement("canvas");
  canvas.id = "luminaVfxCanvas";
  canvas.className = "lumina-vfx-canvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = window.innerWidth;
  let H = window.innerHeight;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  // Shared particle pools across both styles
  const flashes = [];
  const circles = [];
  const comets = [];
  const glints = [];
  const flares = [];
  const bokehs = [];
  const petals = [];
  const stardust = [];

  let lastStyle = null;
  let simNow = 0;
  let rafId = 0;
  let lastFrame = 0;
  let lastMoveTime = 0;
  let lastMoveX = -9999;
  let lastMoveY = -9999;

  function activeCount() {
    return (
      flashes.length +
      circles.length +
      comets.length +
      glints.length +
      flares.length +
      bokehs.length +
      petals.length +
      stardust.length
    );
  }

  function clearAll() {
    flashes.length = 0;
    circles.length = 0;
    comets.length = 0;
    glints.length = 0;
    flares.length = 0;
    bokehs.length = 0;
    petals.length = 0;
    stardust.length = 0;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastFrame = 0;
    ctx.clearRect(0, 0, W, H);
  }

  function trimPool(arr, maxLen) {
    if (arr.length > maxLen) arr.splice(0, arr.length - maxLen);
  }

  function pickNextStyle() {
    const next =
      lastStyle === null
        ? STYLES[Math.random() < 0.5 ? 0 : 1]
        : lastStyle === "frieren"
          ? "sakura"
          : "frieren";
    lastStyle = next;
    return next;
  }

  function ensureRunning() {
    if (rafId || motionDisabled()) return;
    lastFrame = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function drawStar(x, y, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 16;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? r : r * 0.22;
      if (i === 0) ctx.moveTo(Math.cos(a) * len, Math.sin(a) * len);
      else ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawMagicCircle(c, now) {
    const p = Math.min(1, (now - c.start) / c.dur);
    if (p >= 1) return false;
    const easeOut = 1 - Math.pow(1 - p, 3);
    const overshoot = p < 0.24 ? (p / 0.24) * 1.1 : 1.1 - (p - 0.24) * 0.14;
    const radius = c.maxR * Math.min(1.08, overshoot) * (0.32 + 0.68 * easeOut);
    const alpha = p < 0.12 ? p / 0.12 : Math.pow(1 - (p - 0.12) / 0.88, 1.2);

    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.globalAlpha = alpha;

    ctx.fillStyle = "rgba(18, 36, 48, 0.24)";
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = "lighter";

    // Outer arcane ring + 24 rune ticks
    ctx.save();
    ctx.rotate(p * 1.8);
    ctx.strokeStyle = "#3af2ff";
    ctx.shadowColor = "#3af2ff";
    ctx.shadowBlur = 18;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.8;
    ctx.setLineDash([9, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.87, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r1 = radius * 0.89;
      const r2 = radius * (i % 3 === 0 ? 1.08 : 1.01);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.strokeStyle = i % 3 === 0 ? "#ffe047" : "#a6f8ff";
      ctx.lineWidth = i % 3 === 0 ? 2.4 : 1.4;
      ctx.stroke();
    }
    ctx.restore();

    // Counter-rotating Hexagram
    ctx.save();
    ctx.rotate(-p * 2.4);
    ctx.strokeStyle = "#ffe047";
    ctx.shadowColor = "#ffb703";
    ctx.shadowBlur = 16;
    ctx.lineWidth = 2.4;
    const hr = radius * 0.84;
    for (let tri = 0; tri < 2; tri++) {
      ctx.beginPath();
      for (let v = 0; v < 3; v++) {
        const a = (tri * Math.PI) / 3 + (v * Math.PI * 2) / 3;
        const px = Math.cos(a) * hr;
        const py = Math.sin(a) * hr;
        if (v === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.strokeStyle = "#e0aaff";
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.45, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
    return true;
  }

  function drawNotchedPetal(p, dtMs) {
    const t = (simNow - p.start) / p.dur;
    if (t >= 1) return false;
    const sw = Math.sin(simNow * 0.005 * p.spinSpeed + p.phase) * 0.7;
    const wind = Math.sin(simNow * 0.002 + p.phase) * p.drift;
    const k = Math.min(48, dtMs) / 16;
    p.vx *= Math.pow(0.968, k);
    p.vy = p.vy * Math.pow(0.968, k) + p.gravity * k;
    p.x += (p.vx + wind * 0.48) * k;
    p.y += p.vy * k;
    p.rot += p.rotSpd * k;

    const fade = t < 0.1 ? t / 0.1 : t > 0.72 ? 1 - (t - 0.72) / 0.28 : 1;
    const tiltY = Math.max(0.32, Math.abs(Math.cos(p.rot * 0.7 + sw)));

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.scale(1, tiltY);
    ctx.globalAlpha = fade * p.opacity;

    const grad = ctx.createRadialGradient(0, p.size * 0.3, 0.5, 0, 0, p.size * 1.25);
    grad.addColorStop(0, p.pal[1]);
    grad.addColorStop(0.5, p.pal[0]);
    grad.addColorStop(1, "rgba(235, 58, 120, 0.92)");
    ctx.fillStyle = grad;
    ctx.shadowColor = "rgba(255, 80, 140, 0.65)";
    ctx.shadowBlur = p.depth === 2 ? 12 : 6;

    const s = p.size;
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.bezierCurveTo(s * 0.95, s * 0.45, s * 0.95, -s * 0.65, s * 0.24, -s * 0.95);
    ctx.lineTo(0, -s * 0.58);
    ctx.lineTo(-s * 0.24, -s * 0.95);
    ctx.bezierCurveTo(-s * 0.95, -s * 0.65, -s * 0.95, s * 0.45, 0, s);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
    return true;
  }

  function spawnFrieren(x, y) {
    flashes.push({ x, y, start: simNow, dur: 380, maxR: 88 });
    circles.push({ x, y, start: simNow, dur: 1150, maxR: 98 });

    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.22;
      const spd = 3.2 + Math.random() * 5.8;
      comets.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.5,
        color: COLORS_FRIEREN[i % COLORS_FRIEREN.length],
        size: 2.6 + Math.random() * 2.8,
        trail: [],
        start: simNow,
        dur: 820 + Math.random() * 380,
      });
    }
    for (let i = 0; i < 18; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 35 + Math.random() * 110;
      glints.push({
        sx: x,
        sy: y,
        tx: x + Math.cos(ang) * dist,
        ty: y + Math.sin(ang) * dist,
        r: 6 + Math.random() * 8,
        rot: Math.random() * Math.PI,
        color: COLORS_FRIEREN[(i + 1) % COLORS_FRIEREN.length],
        start: simNow,
        dur: 740 + Math.random() * 340,
      });
    }
    trimPool(flashes, 8);
    trimPool(circles, 8);
    trimPool(comets, 120);
    trimPool(glints, 90);
  }

  function spawnSakura(x, y) {
    flares.push({ x, y, start: simNow, dur: 560, ang: -0.4, len: 250 });

    for (let i = 0; i < 14; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.0 + Math.random() * 2.8;
      bokehs.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 28,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.25,
        r: 12 + Math.random() * 26,
        color: BOKEH_PAL[i % BOKEH_PAL.length],
        start: simNow,
        dur: 840 + Math.random() * 420,
      });
    }

    for (let i = 0; i < 38; i++) {
      const depth = i < 12 ? 0 : i < 26 ? 1 : 2;
      const ang = Math.random() * Math.PI * 2;
      const spd = (depth === 2 ? 4.8 : depth === 1 ? 3.5 : 2.3) * (0.45 + Math.random() * 0.9);
      petals.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 1.2,
        gravity: depth === 2 ? 0.055 : depth === 1 ? 0.042 : 0.028,
        drift: depth === 2 ? 1.5 : 0.9,
        size: depth === 2 ? 14 + Math.random() * 6 : depth === 1 ? 9 + Math.random() * 4 : 5 + Math.random() * 3,
        depth,
        opacity: depth === 0 ? 0.78 : depth === 1 ? 0.94 : 1.0,
        rot: Math.random() * Math.PI * 2,
        rotSpd: (Math.random() - 0.5) * 0.14,
        spinSpeed: 0.7 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        pal: PETAL_PAL[i % PETAL_PAL.length],
        start: simNow,
        dur: 1050 + Math.random() * 550,
      });
    }
    trimPool(flares, 8);
    trimPool(bokehs, 84);
    trimPool(petals, 240);
  }

  function spawnStardustAt(x, y) {
    const count = 1 + (Math.random() > 0.45 ? 1 : 0);
    for (let m = 0; m < count; m++) {
      stardust.push({
        x: x + (Math.random() - 0.5) * 12,
        y: y + (Math.random() - 0.5) * 12,
        vx: (Math.random() - 0.5) * 1.1,
        vy: 0.25 + Math.random() * 0.75,
        r: 2.4 + Math.random() * 3.0,
        color: Math.random() > 0.35 ? "#ff9ec2" : "#ffe896",
        start: simNow,
        dur: 680 + Math.random() * 280,
      });
    }
    trimPool(stardust, 120);
    ensureRunning();
  }

  function triggerBurst(x, y, forcedStyle) {
    if (motionDisabled()) return null;
    const style =
      forcedStyle === "frieren" || forcedStyle === "sakura"
        ? ((lastStyle = forcedStyle), forcedStyle)
        : pickNextStyle();
    if (style === "frieren") spawnFrieren(x, y);
    else spawnSakura(x, y);
    ensureRunning();
    return style;
  }

  function stepAndDraw(dtMs) {
    simNow += dtMs;
    const k = Math.min(48, dtMs) / 16;
    ctx.clearRect(0, 0, W, H);

    // 1. Soft bokeh orbs & Shinkai lens flares (lighter)
    if (flares.length || bokehs.length || flashes.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (let i = flares.length - 1; i >= 0; i--) {
        const f = flares[i];
        const p = (simNow - f.start) / f.dur;
        if (p >= 1) {
          flares.splice(i, 1);
          continue;
        }
        const alpha = Math.sin(p * Math.PI) * 0.92;
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.ang);
        ctx.globalAlpha = alpha;
        const len = f.len * (0.4 + 0.6 * Math.sin(p * Math.PI * 0.6));
        const g = ctx.createLinearGradient(-len, 0, len, 0);
        g.addColorStop(0, "rgba(255, 160, 200, 0)");
        g.addColorStop(0.3, "rgba(255, 224, 150, 0.75)");
        g.addColorStop(0.5, "rgba(255, 255, 255, 0.98)");
        g.addColorStop(0.7, "rgba(180, 238, 255, 0.75)");
        g.addColorStop(1, "rgba(180, 238, 255, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(0, 0, len, 6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = bokehs.length - 1; i >= 0; i--) {
        const b = bokehs[i];
        const p = (simNow - b.start) / b.dur;
        if (p >= 1) {
          bokehs.splice(i, 1);
          continue;
        }
        b.x += b.vx * k;
        b.y += b.vy * k;
        const alpha = Math.sin(p * Math.PI) * 0.56;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * (0.65 + p * 0.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = alpha * 1.25;
        ctx.stroke();
      }

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const p = (simNow - f.start) / f.dur;
        if (p >= 1) {
          flashes.splice(i, 1);
          continue;
        }
        const r = f.maxR * (1 - Math.pow(1 - p, 3));
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, r);
        g.addColorStop(0, `rgba(255,255,255,${(1 - p) * 0.98})`);
        g.addColorStop(0.35, `rgba(90,242,255,${(1 - p) * 0.72})`);
        g.addColorStop(1, "rgba(90,242,255,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Frieren rotating magic circles
    for (let i = circles.length - 1; i >= 0; i--) {
      if (!drawMagicCircle(circles[i], simNow)) circles.splice(i, 1);
    }

    // 3. Frieren comet-tail beams (lighter)
    if (comets.length) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = comets.length - 1; i >= 0; i--) {
        const m = comets[i];
        const p = (simNow - m.start) / m.dur;
        if (p >= 1) {
          comets.splice(i, 1);
          continue;
        }
        m.trail.push({ x: m.x, y: m.y });
        if (m.trail.length > 11) m.trail.shift();
        m.x += m.vx * k;
        m.y += m.vy * k;
        m.vx *= Math.pow(0.968, k);
        m.vy = m.vy * Math.pow(0.968, k) + 0.04 * k;

        const alpha = 1 - Math.pow(p, 1.4);
        for (let t = 1; t < m.trail.length; t++) {
          const tp = t / m.trail.length;
          ctx.strokeStyle = m.color;
          ctx.globalAlpha = alpha * tp * 0.92;
          ctx.lineWidth = m.size * tp * 1.7;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.trail[t - 1].x, m.trail[t - 1].y);
          ctx.lineTo(m.trail[t].x, m.trail[t].y);
          ctx.stroke();
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Frieren star glints
    for (let i = glints.length - 1; i >= 0; i--) {
      const g = glints[i];
      const p = (simNow - g.start) / g.dur;
      if (p >= 1) {
        glints.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - p, 3);
      const x = g.sx + (g.tx - g.sx) * ease;
      const y = g.sy + (g.ty - g.sy) * ease;
      const scale = Math.sin(p * Math.PI);
      drawStar(x, y, g.r * (0.45 + scale * 0.95), g.rot + p * 1.8, g.color, (1 - p) * 0.98);
    }

    // 5. Shinkai cursor stardust trail
    for (let i = stardust.length - 1; i >= 0; i--) {
      const s = stardust[i];
      const p = (simNow - s.start) / s.dur;
      if (p >= 1) {
        stardust.splice(i, 1);
        continue;
      }
      s.x += s.vx * k;
      s.y += s.vy * k;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = (1 - p) * 0.94;
      ctx.fillStyle = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 10;
      ctx.translate(s.x, s.y);
      const r = s.r * (1 - p * 0.35);
      ctx.beginPath();
      for (let j = 0; j < 8; j++) {
        const a = (j * Math.PI) / 4;
        const l = j % 2 === 0 ? r * 2.1 : r * 0.45;
        if (j === 0) ctx.moveTo(Math.cos(a) * l, Math.sin(a) * l);
        else ctx.lineTo(Math.cos(a) * l, Math.sin(a) * l);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 6. Shinkai 3D notched sakura petals
    for (let i = petals.length - 1; i >= 0; i--) {
      if (!drawNotchedPetal(petals[i], dtMs)) petals.splice(i, 1);
    }
  }

  function loop(now) {
    if (motionDisabled()) {
      clearAll();
      return;
    }
    const dt = Math.min(1000, Math.max(8, now - lastFrame));
    lastFrame = now;
    stepAndDraw(dt);
    if (activeCount() > 0) {
      rafId = requestAnimationFrame(loop);
    } else {
      rafId = 0;
      lastFrame = 0;
      ctx.clearRect(0, 0, W, H);
    }
  }

  document.addEventListener(
    "click",
    (event) => {
      if (event.button !== 0 || motionDisabled()) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target) {
        if (target.closest(DISABLED_SELECTOR) || target.closest(TEXT_CONTROL_SELECTOR)) return;
      }
      let x = event.clientX;
      let y = event.clientY;
      if (event.detail === 0 && target) {
        const bounds = target.getBoundingClientRect();
        x = bounds.left + bounds.width / 2;
        y = bounds.top + bounds.height / 2;
      }
      triggerBurst(x, y);
    },
    { capture: true, passive: true }
  );

  document.addEventListener(
    "pointermove",
    (event) => {
      if (motionDisabled() || event.pointerType === "touch") return;
      const now = performance.now();
      if (now - lastMoveTime < 34) return;
      const dx = event.clientX - lastMoveX;
      const dy = event.clientY - lastMoveY;
      if (dx * dx + dy * dy < 144) return;
      lastMoveTime = now;
      lastMoveX = event.clientX;
      lastMoveY = event.clientY;
      spawnStardustAt(event.clientX, event.clientY);
    },
    { passive: true }
  );

  if (REDUCED_MOTION.addEventListener) {
    REDUCED_MOTION.addEventListener("change", () => {
      if (motionDisabled()) clearAll();
    });
  }
  if (document.body && window.MutationObserver) {
    const mo = new MutationObserver(() => {
      if (motionDisabled()) clearAll();
    });
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

  window.LuminaClickVfx = {
    trigger: (x, y, style) => triggerBurst(x, y, style),
    getLastStyle: () => lastStyle,
    getActiveCount: () => activeCount(),
    clear: clearAll,
  };
})();
