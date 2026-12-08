/*
 * Lumina Liquid Glass Refraction & Specular Engine
 * Adapted from shuding/liquid-glass (https://github.com/shuding/liquid-glass)
 * Copyright (c) 2025 Shu Ding — MIT License
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;

  const HERO_SELECTOR =
    ".coverEnter, .primary, .btn.primary, .er-primary, .sg-send-btn, .pc-main-btn, #koiMoodBar, .tabs, .viewTabs, .periodChips, .sg-mode-switch, .pc-pill, .sg-badge";
  const CARD_SELECTOR =
    ".panel, .entry";
  const SPECULAR_SELECTOR =
    ".coverEnter, .primary, .btn, .panel, .entry, .er-primary, .er-link, .er-option, .er-quick-pill, .sg-badge, .sg-icon-btn, .sg-close, .sg-prompt-chip, .sg-act-btn, .sg-mic-btn, .sg-send-btn, .pc-pill, .pc-chip, .pc-main-btn, .pc-reset-btn, #koiMoodBar, .tabs, .viewTabs, .periodChips, .sg-mode-switch";

  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

  function isMotionDisabled() {
    return Boolean(
      reducedMotionQuery?.matches || document.body?.classList.contains("no-motion"),
    );
  }

  // Chromium supports SVG url(#id) inside backdrop-filter; other engines keep rich CSS blur fallback.
  function supportsBackdropUrlFilter() {
    try {
      const ua = navigator.userAgent || "";
      const isChromium =
        /Chrome\/|Chromium\/|Edg\//.test(ua) && !/Firefox\//.test(ua);
      return (
        isChromium &&
        typeof CSS !== "undefined" &&
        typeof CSS.supports === "function" &&
        CSS.supports("backdrop-filter", "url(#lg-test)")
      );
    } catch {
      return false;
    }
  }

  // ── Core math from shuding/liquid-glass ──
  function smoothStep(a, b, t) {
    t = Math.max(0, Math.min(1, (t - a) / (b - a)));
    return t * t * (3 - 2 * t);
  }

  function length(x, y) {
    return Math.sqrt(x * x + y * y);
  }

  function roundedRectSDF(x, y, halfW, halfH, radius) {
    const qx = Math.abs(x) - halfW + radius;
    const qy = Math.abs(y) - halfH + radius;
    return (
      Math.min(Math.max(qx, qy), 0) +
      length(Math.max(qx, 0), Math.max(qy, 0)) -
      radius
    );
  }

  let seq = 0;
  let sharedSvg = null;
  let sharedDefs = null;
  const instances = new WeakMap();
  const trackedElements = new Set();
  const pendingUpdate = new Set();
  let rafScheduled = false;

  function ensureSvgRoot() {
    if (sharedSvg && sharedSvg.isConnected) return sharedDefs;
    sharedSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    sharedSvg.setAttribute("id", "lg-svg-defs");
    sharedSvg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    sharedSvg.setAttribute("width", "0");
    sharedSvg.setAttribute("height", "0");
    sharedSvg.setAttribute("aria-hidden", "true");
    sharedSvg.style.cssText =
      "position:fixed;top:0;left:0;width:0;height:0;pointer-events:none;z-index:-1;";
    sharedDefs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    sharedSvg.appendChild(sharedDefs);
    document.body.appendChild(sharedSvg);
    return sharedDefs;
  }

  function createFilterEntry(el, kind) {
    const defs = ensureSvgRoot();
    const id = `lg-refract-${++seq}`;
    const filter = document.createElementNS("http://www.w3.org/2000/svg", "filter");
    filter.setAttribute("id", id);
    filter.setAttribute("filterUnits", "userSpaceOnUse");
    filter.setAttribute("colorInterpolationFilters", "sRGB");
    filter.setAttribute("x", "0");
    filter.setAttribute("y", "0");

    const feImage = document.createElementNS("http://www.w3.org/2000/svg", "feImage");
    feImage.setAttribute("id", `${id}-map`);
    feImage.setAttribute("result", "dispMap");

    const feDisp = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "feDisplacementMap",
    );
    feDisp.setAttribute("in", "SourceGraphic");
    feDisp.setAttribute("in2", "dispMap");
    feDisp.setAttribute("xChannelSelector", "R");
    feDisp.setAttribute("yChannelSelector", "G");

    filter.appendChild(feImage);
    filter.appendChild(feDisp);
    defs.appendChild(filter);

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    return {
      el,
      kind,
      id,
      filter,
      feImage,
      feDisp,
      canvas,
      ctx,
      lastKey: "",
    };
  }

  function updateDisplacementMap(entry) {
    const { el, kind, id, filter, feImage, feDisp, canvas, ctx } = entry;
    if (!el.isConnected || !ctx) return;

    const rect = el.getBoundingClientRect();
    const cssW = Math.round(rect.width);
    const cssH = Math.round(rect.height);
    if (cssW < 8 || cssH < 8) return;

    const style = window.getComputedStyle(el);
    const rawRadius = parseFloat(style.borderTopLeftRadius) || (kind === "hero" ? 999 : 22);
    const radiusPx = Math.min(rawRadius, cssW * 0.5, cssH * 0.5);

    // Keep generation fast (< 2ms): 1x for pills/buttons, 0.5x for large cards (> 260px)
    const dpi = cssW > 260 || cssH > 260 ? 0.5 : 1;
    const w = Math.max(16, Math.round(cssW * dpi));
    const h = Math.max(16, Math.round(cssH * dpi));
    const key = `${cssW}x${cssH}@${Math.round(radiusPx)}:${kind}`;
    if (entry.lastKey === key) return;
    entry.lastKey = key;

    filter.setAttribute("width", String(cssW));
    filter.setAttribute("height", String(cssH));
    feImage.setAttribute("width", String(cssW));
    feImage.setAttribute("height", String(cssH));

    canvas.width = w;
    canvas.height = h;

    // Aspect-normalized SDF in pixel-proportion space so bevel curvature is uniform around edges
    const halfW = w * 0.5;
    const halfH = h * 0.5;
    const r = radiusPx * dpi;
    const bevelPx = (kind === "hero" ? 13 : 17) * dpi;
    const strength = kind === "hero" ? 0.42 : 0.24;

    const data = new Uint8ClampedArray(w * h * 4);
    const rawDx = new Float32Array(w * h);
    const rawDy = new Float32Array(w * h);
    let maxScale = 0.001;

    for (let y = 0; y < h; y++) {
      const py = y + 0.5 - halfH;
      for (let x = 0; x < w; x++) {
        const px = x + 0.5 - halfW;
        // Negative inside rounded rect, 0 on border
        const sdf = roundedRectSDF(px, py, halfW, halfH, r);
        const edgeDepth = -sdf; // 0 at edge, grows inward
        let dx = 0;
        let dy = 0;

        if (edgeDepth >= 0 && edgeDepth < bevelPx) {
          // Curved convex rim lens: strong refraction right at the bevel, smooth 0 in center
          const rim = smoothStep(bevelPx, 0, edgeDepth);
          const lens = rim * rim * strength;
          const dist = Math.hypot(px, py) || 1;
          // Slightly bend inward toward the center like a convex glass droplet
          const pull = Math.min(bevelPx * 1.15, dist * lens);
          dx = (-px / dist) * pull;
          dy = (-py / dist) * pull;
          if (Math.abs(dx) > maxScale) maxScale = Math.abs(dx);
          if (Math.abs(dy) > maxScale) maxScale = Math.abs(dy);
        }

        const idx = y * w + x;
        rawDx[idx] = dx;
        rawDy[idx] = dy;
      }
    }

    const scaleFactor = maxScale * 1.15;
    for (let idx = 0; idx < w * h; idx++) {
      const p = idx * 4;
      const rChan = Math.max(0, Math.min(255, Math.round((rawDx[idx] / scaleFactor + 0.5) * 255)));
      const gChan = Math.max(0, Math.min(255, Math.round((rawDy[idx] / scaleFactor + 0.5) * 255)));
      data[p] = rChan;
      data[p + 1] = gChan;
      data[p + 2] = 128;
      data[p + 3] = 255;
    }

    ctx.putImageData(new ImageData(data, w, h), 0, 0);
    feImage.setAttribute("href", canvas.toDataURL("image/png"));
    feImage.setAttributeNS(
      "http://www.w3.org/1999/xlink",
      "href",
      canvas.toDataURL("image/png"),
    );
    feDisp.setAttribute("scale", String(scaleFactor / dpi));

    const backdrop =
      kind === "hero"
        ? `url(#${id}) blur(14px) saturate(200%) contrast(1.04) brightness(1.06)`
        : `url(#${id}) blur(18px) saturate(195%) contrast(1.03) brightness(1.06)`;
    el.style.backdropFilter = backdrop;
    el.style.webkitBackdropFilter = backdrop;
    el.dataset.lgRefract = "1";
  }

  function flushUpdates() {
    rafScheduled = false;
    for (const el of pendingUpdate) {
      pendingUpdate.delete(el);
      const entry = instances.get(el);
      if (entry) updateDisplacementMap(entry);
    }
  }

  function scheduleUpdate(el) {
    pendingUpdate.add(el);
    if (!rafScheduled) {
      rafScheduled = true;
      requestAnimationFrame(flushUpdates);
    }
  }

  const ro =
    typeof ResizeObserver === "function"
      ? new ResizeObserver((entries) => {
          for (const e of entries) scheduleUpdate(e.target);
        })
      : null;

  function registerElement(el, kind) {
    if (!(el instanceof Element) || instances.has(el)) return;
    const entry = createFilterEntry(el, kind);
    instances.set(el, entry);
    trackedElements.add(el);
    if (ro) ro.observe(el);
    scheduleUpdate(el);
  }

  function scanRefractiveTargets() {
    document.querySelectorAll(HERO_SELECTOR).forEach((el) => registerElement(el, "hero"));
    document.querySelectorAll(CARD_SELECTOR).forEach((el) => {
      if (!instances.has(el)) registerElement(el, "card");
    });
  }

  function refreshAll() {
    for (const el of trackedElements) {
      if (el.isConnected) scheduleUpdate(el);
    }
  }

  // ── Pointer-following specular liquid light (--lg-mx / --lg-my) ──
  function initPointerSpecular() {
    let activeEl = null;
    let lastX = 0;
    let lastY = 0;
    let moveRaf = false;

    function updatePointer() {
      moveRaf = false;
      if (!activeEl || !activeEl.isConnected || isMotionDisabled()) return;
      const rect = activeEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const mx = Math.max(0, Math.min(100, ((lastX - rect.left) / rect.width) * 100));
      const my = Math.max(0, Math.min(100, ((lastY - rect.top) / rect.height) * 100));
      activeEl.style.setProperty("--lg-mx", `${mx.toFixed(1)}%`);
      activeEl.style.setProperty("--lg-my", `${my.toFixed(1)}%`);
    }

    document.addEventListener(
      "pointermove",
      (event) => {
        if (isMotionDisabled()) return;
        const target =
          event.target instanceof Element ? event.target.closest(SPECULAR_SELECTOR) : null;
        if (!target) {
          activeEl = null;
          return;
        }
        activeEl = target;
        lastX = event.clientX;
        lastY = event.clientY;
        if (!moveRaf) {
          moveRaf = true;
          requestAnimationFrame(updatePointer);
        }
      },
      { passive: true },
    );
  }

  function init() {
    initPointerSpecular();

    if (!supportsBackdropUrlFilter()) return;

    scanRefractiveTargets();

    const mo = new MutationObserver((mutations) => {
      let needScan = false;
      let needRefresh = false;
      for (const m of mutations) {
        if (m.type === "childList" && m.addedNodes.length > 0) {
          needScan = true;
        } else if (m.type === "attributes") {
          needRefresh = true;
        }
      }
      if (needScan) scanRefractiveTargets();
      if (needRefresh) refreshAll();
    });

    mo.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["hidden", "data-screen", "class"],
    });

    window.addEventListener("resize", refreshAll, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refreshAll).catch(() => {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
