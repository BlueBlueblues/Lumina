/*
 * Animation presets from Codrops Animocons, Icon 14, Icon 3, and Icon 6.
 * https://github.com/codrops/Animocons/blob/36a9d1ba0b6dff2996f004ac46b2df607d3d047c/js/demo.js
 * Copyright 2016, Codrops
 * Bundled mo.js 0.265.6: Copyright 2015, Oleg Solomka
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const controls = 'button, a[href], summary, [role="button"], [role="tab"]';
const presets = [bubbles, pastelBurst, rayBurst];
const players = [];
let previousControl;
let previousClick = -Infinity;
let activePlayer;
let count = 0;
let loadingMojs = false;

function motionDisabled() {
  return reducedMotion.matches || document.body.classList.contains("no-motion");
}

function loadMojs() {
  if (window.mojs || loadingMojs || motionDisabled()) return;
  loadingMojs = true;
  const script = document.createElement("script");
  script.src = new URL("./mo.animocons-0.265.6.min.js", import.meta.url).href;
  script.addEventListener("error", () => {
    loadingMojs = false;
    script.remove();
  }, { once: true });
  document.head.append(script);
}

document.addEventListener("click", (event) => {
  const control = event.target instanceof Element ? event.target.closest(controls) : null;
  if (!control || control.matches(":disabled") || control.closest('[aria-disabled="true"]')) return;
  if (event.button !== 0 || motionDisabled()) return;

  if (control.id === "enterCover") {
    if (window.requestIdleCallback) window.requestIdleCallback(loadMojs, { timeout: 1500 });
    else window.setTimeout(loadMojs, 200);
    return;
  }

  const mojs = window.mojs;
  if (!mojs) {
    loadMojs();
    return;
  }

  const now = performance.now();
  count = control === previousControl && now - previousClick < 700 ? Math.min(count + 1, presets.length) : 1;
  previousControl = control;
  previousClick = now;

  activePlayer?.timeline.stop();
  activePlayer?.parent.remove();
  activePlayer = players[count - 1] ??= makePlayer(mojs, presets[count - 1], count);
  const { parent, timeline } = activePlayer;

  if (event.detail === 0) {
    const bounds = control.getBoundingClientRect();
    parent.style.left = `${bounds.left + bounds.width / 2}px`;
    parent.style.top = `${bounds.top + bounds.height / 2}px`;
  } else {
    parent.style.left = `${event.clientX}px`;
    parent.style.top = `${event.clientY}px`;
  }

  document.body.append(parent);
  timeline.replay();
}, { capture: true, passive: true });

function makePlayer(mojs, preset, level) {
  const parent = document.createElement("span");
  parent.className = "lumina-animocon";
  parent.dataset.count = String(level);
  parent.setAttribute("aria-hidden", "true");
  const timeline = new mojs.Timeline({
    onPlaybackComplete: () => parent.remove(),
  });
  timeline.add(preset(mojs, parent));
  return { parent, timeline };
}

// Animocons Icon 14
function bubbles(mojs, parent) {
  return [
    // ring animation
    new mojs.Shape({
      parent,
      duration: 750,
      type: 'circle',
      radius: {0: 40},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {35:0},
      opacity: 0.2,
      top: '45%',
      easing: mojs.easing.bezier(0, 1, 0.5, 1)
    }),
    new mojs.Shape({
      parent,
      duration: 500,
      delay: 100,
      type: 'circle',
      radius: {0: 20},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {5:0},
      opacity: 0.2,
      x: 40,
      y: -60,
      easing: mojs.easing.sin.out
    }),
    new mojs.Shape({
      parent,
      duration: 500,
      delay: 180,
      type: 'circle',
      radius: {0: 10},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {5:0},
      opacity: 0.5,
      x: -10,
      y: -80,
      isRunLess: true,
      easing: mojs.easing.sin.out
    }),
    new mojs.Shape({
      parent,
      duration: 800,
      delay: 240,
      type: 'circle',
      radius: {0: 20},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {5:0},
      opacity: 0.3,
      x: -70,
      y: -10,
      easing: mojs.easing.sin.out
    }),
    new mojs.Shape({
      parent,
      duration: 800,
      delay: 240,
      type: 'circle',
      radius: {0: 20},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {5:0},
      opacity: 0.4,
      x: 80,
      y: -50,
      easing: mojs.easing.sin.out
    }),
    new mojs.Shape({
      parent,
      duration: 1000,
      delay: 300,
      type: 'circle',
      radius: {0: 15},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {5:0},
      opacity: 0.2,
      x: 20,
      y: -100,
      easing: mojs.easing.sin.out
    }),
    new mojs.Shape({
      parent,
      duration: 600,
      delay: 330,
      type: 'circle',
      radius: {0: 25},
      fill: 'transparent',
      stroke: '#F35186',
      strokeWidth: {5:0},
      opacity: 0.4,
      x: -40,
      y: -90,
      easing: mojs.easing.sin.out
    }),
  ];
}

// Animocons Icon 3
function pastelBurst(mojs, parent) {
  return [
    // burst animation
    new mojs.Burst({
      parent,
      count: 6,
      radius: {40:90},
      children: {
        fill: [ '#988ADE', '#DE8AA0', '#8AAEDE', '#8ADEAD', '#DEC58A', '#8AD1DE' ],
        opacity: 0.6,
        scale: 1,
        radius: { 7: 0 },
        duration: 1500,
        delay: 300,
        easing: mojs.easing.bezier(0.1, 1, 0.3, 1)
      }
    }),
    // ring animation
    new mojs.Shape({
      parent,
      type: 'circle',
      scale: { 0: 1 },
      radius: 50,
      fill: 'transparent',
      stroke: '#988ADE',
      strokeWidth: {35:0},
      opacity: 0.6,
      duration: 750,
      easing: mojs.easing.bezier(0, 1, 0.5, 1)
    }),
  ];
}

// Animocons Icon 6
function rayBurst(mojs, parent) {
  return [
    // burst animation
    new mojs.Burst({
      parent,
      radius: {40:110},
      count: 20,
      children: {
        shape: 'line',
        fill: 'white',
        radius: { 12: 0 },
        scale: 1,
        stroke: '#988ADE',
        strokeWidth: 2,
        duration: 1500,
        easing: mojs.easing.bezier(0.1, 1, 0.3, 1)
      },
    }),
    // ring animation
    new mojs.Shape({
      parent,
      radius: {10: 60},
      fill: 'transparent',
      stroke: '#988ADE',
      strokeWidth: {30:0},
      duration: 800,
      easing: mojs.easing.bezier(0.1, 1, 0.3, 1)
    }),
  ];
}
