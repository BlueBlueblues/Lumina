/* 原创程序化水墨锦鲤池背景 Canvas（100% 矢量与数学笔触实时绘制，零第三方位图依赖） */
(() => {
  'use strict';

  const scene = document.getElementById('koiScene');
  const moodBar = document.getElementById('koiMoodBar');
  const home = document.getElementById('screen-home');
  if (!scene || !moodBar || !home) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'koiInteractive';
  canvas.hidden = true;
  scene.insertBefore(canvas, scene.firstChild);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const tau = Math.PI * 2;
  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const angleDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const approach = (value, target, rate, dt) => target + (value - target) * Math.exp(-rate * dt);

  const moods = {
    happy: { key: 'happy', rain: 0, sun: 0.95 },
    calm:  { key: 'calm',  rain: 0, sun: 0.08 },
    low:   { key: 'low',   rain: 0.36, sun: 0 },
    sad:   { key: 'sad',   rain: 1.0, sun: 0 },
  };
  scene.dataset.weather = 'calm';

  // Refined watercolor-ink koi palettes (low saturation, high elegance with rice paper)
  const colors = [
    ['#f7ede0', '#d16b4f'],
    ['#f2dec1', '#b47a44'],
    ['#faf6ee', '#8c9b92'],
    ['#e8b39a', '#9f473f'],
    ['#e2decb', '#526061'],
    ['#f6eedb', '#cf8456'],
  ];

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0, height = 0, ratio = 1;
  let waterTop = 64, laneBottom = 220;
  let rain = 0, sun = moods.calm.sun, target = moods.calm, rainCredit = 0, clock = 0;
  let running = false, frameId = 0, lastTime = 0;
  let pointer = null;
  let lilyPads = [];
  const fishes = [], drops = [], rainRipples = [], touchRipples = [], sparkles = [];

  function initDecor(w, h) {
    sparkles.length = 0;
    for (let i = 0; i < 24; i++) {
      sparkles.push({
        x: rand(w * 0.04, w * 0.78),
        y: rand(h * 0.08, h * 0.75),
        r: rand(1.4, 3.0),
        phase: rand(0, tau),
        speed: rand(1.4, 2.8),
      });
    }
    lilyPads = [
      { x: w * 0.08, y: h * 0.84, rx: 74, ry: 52, rot: -0.35, notch: 0.4, tone: 'rgba(128, 158, 134, 0.24)' },
      { x: w * 0.14, y: h * 0.90, rx: 46, ry: 34, rot: 0.4, notch: -0.2, tone: 'rgba(146, 174, 146, 0.20)' },
      { x: w * 0.91, y: h * 0.78, rx: 86, ry: 58, rot: 2.4, notch: 0.3, tone: 'rgba(122, 152, 130, 0.22)' },
      { x: w * 0.84, y: h * 0.88, rx: 52, ry: 36, rot: 1.7, notch: -0.4, tone: 'rgba(138, 166, 140, 0.18)' },
      { x: w * 0.89, y: h * 0.16, rx: 62, ry: 44, rot: 3.8, notch: 0.2, tone: 'rgba(134, 162, 138, 0.16)' },
    ];
  }

  function resize() {
    const w = scene.clientWidth || window.innerWidth;
    const h = scene.clientHeight || window.innerHeight;
    if (!w || !h) return;
    const activeTop = document.querySelector('.screen:not([hidden]) .top');
    waterTop = activeTop ? Math.max(52, activeTop.offsetHeight) : 64;
    laneBottom = Math.max(waterTop + 80, h * 0.34);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === width && h === height && dpr === ratio) return;
    const oldW = width || w, oldH = height || h;
    width = w; height = h; ratio = dpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initDecor(w, h);
    for (const fish of fishes) {
      fish.x *= w / oldW;
      fish.y *= h / oldH;
    }
    drops.length = rainRipples.length = touchRipples.length = 0;
  }

  function drawPondBackdrop() {
    // 1. Soft atmospheric rice-paper celadon-ink gradient blended smoothly by weather
    const bg = ctx.createLinearGradient(0, 0, width * 0.65, height);
    if (rain > 0.45) {
      bg.addColorStop(0, '#c7d6df');
      bg.addColorStop(0.55, '#aebfc9');
      bg.addColorStop(1, '#8fa6b3');
    } else if (sun > 0.45) {
      bg.addColorStop(0, '#f7f3e4');
      bg.addColorStop(0.52, '#e2ece2');
      bg.addColorStop(1, '#cde0d6');
    } else {
      bg.addColorStop(0, '#eef2eb');
      bg.addColorStop(0.55, '#dce8e1');
      bg.addColorStop(1, '#c5d9d2');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // 2. Subtle drifting ink-wash mist clouds
    const drift1 = Math.sin(clock * 0.18) * 18;
    const drift2 = Math.cos(clock * 0.14) * 14;
    const g1 = ctx.createRadialGradient(width * 0.22 + drift1, height * 0.32, 20, width * 0.22 + drift1, height * 0.32, width * 0.45);
    g1.addColorStop(0, sun > 0.3 ? 'rgba(255, 244, 210, 0.42)' : 'rgba(250, 248, 242, 0.34)');
    g1.addColorStop(1, 'rgba(250, 248, 242, 0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, width, height);

    const g2 = ctx.createRadialGradient(width * 0.78 - drift2, height * 0.72, 24, width * 0.78 - drift2, height * 0.72, width * 0.42);
    g2.addColorStop(0, 'rgba(84, 118, 108, 0.13)');
    g2.addColorStop(1, 'rgba(84, 118, 108, 0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, width, height);

    // 3. Gentle corner watercolor lily pads
    for (const pad of lilyPads) {
      const swayX = Math.sin(clock * 0.55 + pad.x * 0.01) * 2.5;
      const swayY = Math.cos(clock * 0.45 + pad.y * 0.01) * 2.0;
      ctx.save();
      ctx.translate(pad.x + swayX, pad.y + swayY);
      ctx.rotate(pad.rot);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.ellipse(0, 0, pad.rx, pad.ry, 0, 0.24, tau - 0.12);
      ctx.closePath();
      ctx.fillStyle = pad.tone;
      ctx.fill();
      ctx.strokeStyle = 'rgba(72, 102, 84, 0.18)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
    }
  }

  function makeFish(index) {
    const x = width * (0.10 + (index + 0.5) * 0.80 / colors.length);
    return {
      x,
      y: index < 3 ? rand(waterTop + 36, laneBottom) : rand(waterTop + 55, height - 48),
      length: rand(46, 66),
      direction: rand(0, tau),
      turn: rand(0, tau),
      speed: 15,
      cruise: rand(18, 34),
      phase: rand(0, tau),
      tail: 1,
      wander: rand(0.6, 2.8),
      pause: 0,
      reaction: 0,
      burst: false,
      color: colors[index % colors.length],
    };
  }

  function fishSize(fish) {
    return fish.length * (width <= 640 ? 0.80 : 1);
  }

  function updateFish(fish, dt) {
    fish.reaction = Math.max(0, fish.reaction - dt);
    fish.pause = Math.max(0, fish.pause - dt);
    fish.wander -= dt;
    if (fish.wander <= 0 && !fish.reaction) {
      fish.turn = fish.direction + rand(-1.4, 1.4);
      fish.cruise = rand(18, 34);
      fish.wander = rand(1.6, 4.8);
      if (Math.random() < 0.25) fish.pause = rand(0.6, 1.5);
    }

    const size = fishSize(fish);
    const margin = size * 0.65;
    const left = margin, right = Math.max(margin + 40, width - margin);
    const ceiling = waterTop + margin * 0.5;
    const bottom = Math.max(ceiling + 40, height - margin);
    const travel = Math.max(fish.speed, 14) * 0.56 + 10;
    const aheadX = fish.x + Math.cos(fish.direction) * travel;
    const aheadY = fish.y + Math.sin(fish.direction) * travel;
    const inwardX = clamp(aheadX, left, right) - aheadX;
    const inwardY = clamp(aheadY, ceiling, bottom) - aheadY;
    const turning = inwardX !== 0 || inwardY !== 0;
    const desired = turning ? Math.atan2(inwardY, inwardX) : fish.turn;
    let steering = angleDiff(fish.direction, desired) * 1.8;

    if (!turning && !fish.reaction) {
      for (const other of fishes) {
        if (other === fish) continue;
        const dx = fish.x - other.x, dy = fish.y - other.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < size * 1.15) {
          steering += clamp(angleDiff(fish.direction, Math.atan2(dy, dx)), -0.6, 0.6) * (1 - dist / (size * 1.15));
        }
      }
    }

    const rate = turning ? 2.8 : fish.reaction ? 2.5 : 1.25;
    fish.direction += clamp(steering, -rate, rate) * dt;
    if (turning && !fish.reaction) fish.turn = fish.direction;
    const boosting = fish.burst && fish.reaction > 0.25;
    const speed = fish.pause ? 1.4 : fish.cruise * (boosting ? 2.2 : 1);
    fish.speed = approach(fish.speed, turning ? Math.min(speed, 16) : speed, 4.0, dt);
    fish.x = clamp(fish.x + Math.cos(fish.direction) * fish.speed * dt, left, right);
    fish.y = clamp(fish.y + Math.sin(fish.direction) * fish.speed * dt, ceiling, bottom);
    fish.tail = approach(fish.tail, fish.reaction ? 1.7 : fish.pause ? 0.35 : 1, 6, dt);
    fish.phase += (2.8 + fish.speed * 0.09) * dt;
  }

  function drawFish(fish) {
    const length = fishSize(fish);
    const wag = Math.sin(fish.phase) * fish.tail * 0.11;

    // Soft water shadow
    ctx.save();
    ctx.translate(fish.x + 6, fish.y + 8);
    ctx.rotate(fish.direction);
    ctx.scale(length * 0.95, length * 0.95);
    ctx.globalAlpha = 0.12 + sun * 0.10;
    ctx.fillStyle = '#243a35';
    ctx.beginPath();
    ctx.moveTo(0.53, 0);
    ctx.bezierCurveTo(0.48, -0.24, 0.08, -0.26, -0.46, wag);
    ctx.bezierCurveTo(0.05, 0.26, 0.48, 0.24, 0.53, 0);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(fish.x, fish.y);
    ctx.rotate(fish.direction);
    ctx.scale(length, length);

    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    ctx.moveTo(0.53, 0);
    ctx.bezierCurveTo(0.48, -0.24, 0.08, -0.26, -0.46, wag);
    ctx.bezierCurveTo(0.05, 0.26, 0.48, 0.24, 0.53, 0);
    ctx.fillStyle = fish.color[0];
    ctx.fill();

    ctx.save();
    ctx.clip();
    ctx.fillStyle = fish.color[1];
    ctx.beginPath();
    ctx.ellipse(0.28, -0.05, 0.16, 0.11, -0.4, 0, tau);
    ctx.ellipse(-0.14, 0.06, 0.17, 0.115, 0.37, 0, tau);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = fish.color[0];
    ctx.globalAlpha = 0.62;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(0.10, side * 0.17, 0.14, 0.048, side * (-0.61 + wag), 0, tau);
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(-0.30, wag * 0.5);
    ctx.quadraticCurveTo(-0.55, wag * 0.75, -0.70, wag * 1.5 - 0.135);
    ctx.quadraticCurveTo(-0.66, wag * 1.5, -0.76, wag * 1.5 + 0.13);
    ctx.quadraticCurveTo(-0.51, wag, -0.30, wag * 0.5);
    ctx.fill();

    ctx.globalAlpha = 0.72;
    ctx.fillStyle = '#2a302a';
    for (const y of [-0.085, 0.085]) {
      ctx.beginPath();
      ctx.arc(0.40, y, 0.022, 0, tau);
      ctx.fill();
    }
    ctx.restore();
  }

  function hitFish(fish, x, y) {
    const dx = x - fish.x, dy = y - fish.y, l = fishSize(fish);
    const c = Math.cos(fish.direction), s = Math.sin(fish.direction);
    return ((dx * c + dy * s + l * 0.06) / (l * 0.72)) ** 2 + ((dy * c - dx * s) / (l * 0.25 + 6)) ** 2 < 1;
  }

  function react(fish) {
    if (fish.reaction || reduced()) return;
    fish.pause = 0;
    fish.reaction = 0.94;
    fish.burst = Math.random() < 0.5;
    fish.turn = fish.direction + (Math.random() < 0.5 ? -1 : 1) * (fish.burst ? 0.48 : 1.42);
  }

  function spawnDrop() {
    const heavy = rain > 0.55;
    drops.push({
      x: rand(8, Math.max(20, width - 8)),
      y: rand(16, Math.max(40, height - 16)),
      life: 0,
      travel: heavy ? rand(130, 220) : rand(80, 150),
      duration: heavy ? rand(0.32, 0.46) : rand(0.44, 0.62),
      length: heavy ? rand(24, 40) : rand(15, 24),
      width: heavy ? 1.5 : 1.1,
    });
  }

  function ripple(list, x, y, fromRain) {
    const cap = fromRain ? 48 : 18;
    if (list.length >= cap) list.shift();
    list.push({
      x, y, life: 0,
      duration: fromRain ? 0.85 : 1.1,
      radius: fromRain ? rand(14, 28) : rand(42, 58),
      fromRain,
    });
  }

  function drawRipples(list, dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const item = list[i];
      item.life += dt;
      const t = item.life / item.duration;
      if (t >= 1) { list.splice(i, 1); continue; }
      const r = item.radius * (1 - (1 - t) ** 2);
      ctx.beginPath();
      ctx.arc(item.x, item.y, r, 0, tau);
      ctx.lineWidth = item.fromRain ? 1.1 : 1.6;
      ctx.strokeStyle = item.fromRain
        ? `rgba(218, 240, 250, ${(1 - t) * 0.55})`
        : `rgba(74, 112, 98, ${(1 - t) * 0.48})`;
      ctx.stroke();
    }
  }

  function draw(dt) {
    clock += dt;
    ctx.clearRect(0, 0, width, height);
    const still = reduced();
    rain = still ? target.rain : approach(rain, target.rain, 1.85, dt);
    sun = still ? target.sun : approach(sun, target.sun, 1.85, dt);

    drawPondBackdrop();

    for (const fish of fishes) {
      if (!still) updateFish(fish, dt);
      drawFish(fish);
    }

    if (sun > 0.05) {
      ctx.save();
      for (const sp of sparkles) {
        const pulse = 0.5 + 0.5 * Math.sin(clock * sp.speed + sp.phase);
        const alpha = Math.min(0.45, sun * 0.5) * pulse ** 2;
        if (alpha < 0.03) continue;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#fff9df';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(sp.x - sp.r * 2, sp.y);
        ctx.lineTo(sp.x + sp.r * 2, sp.y);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (rain > 0.01) {
      ctx.fillStyle = 'rgba(28, 52, 70, 0.24)';
      ctx.globalAlpha = clamp(rain * 0.65, 0, 0.45);
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      if (!still) {
        rainCredit += (rain <= 0.42 ? 12 : 34) * dt;
      }
    }
    while (rainCredit >= 1) { spawnDrop(); rainCredit--; }

    drawRipples(rainRipples, dt);
    drawRipples(touchRipples, dt);

    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      drop.life += dt;
      const rem = 1 - drop.life / drop.duration;
      if (rem <= 0) {
        ripple(rainRipples, drop.x, drop.y, true);
        drops.splice(i, 1);
        continue;
      }
      const slant = 0.24;
      const x = drop.x - drop.travel * rem * slant;
      const y = drop.y - drop.travel * rem;
      ctx.beginPath();
      ctx.moveTo(x - drop.length * slant, y - drop.length);
      ctx.lineTo(x, y);
      ctx.lineWidth = drop.width;
      ctx.strokeStyle = `rgba(218, 240, 255, ${(0.35 + rain * 0.35) * Math.min(1, drop.life * 14)})`;
      ctx.stroke();
    }
  }

  function reduced() { return motion.matches || document.body.classList.contains('no-motion'); }

  function frame(now) {
    if (!running) return;
    draw(clamp((now - lastTime) / 1000, 0, 0.05));
    lastTime = now;
    frameId = requestAnimationFrame(frame);
  }

  function sync() {
    const scr = document.body.dataset.screen;
    const on = scr === 'home' || scr === 'record' || scr === 'review' || scr === 'archive';
    canvas.hidden = !on;
    if (!on || document.hidden || reduced()) {
      running = false;
      cancelAnimationFrame(frameId);
      drops.length = rainRipples.length = touchRipples.length = 0;
      rainCredit = 0;
      if (!on || document.hidden) { pointer = null; return; }
    }
    resize();
    if (!fishes.length) for (let i = 0; i < colors.length; i++) fishes.push(makeFish(i));
    if (reduced()) draw(0);
    else if (!running) {
      running = true;
      lastTime = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }

  function isPoolPointer(event) {
    const el = event.target;
    if (canvas.hidden || !(el instanceof Element)) return false;
    return !el.closest('.panel,.top,#koiMoodBar,.entry,.er-workspace,button,a,input,select,textarea,label,summary,[role="button"],[role="slider"]');
  }

  document.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !isPoolPointer(event)) return;
    const { clientX: x, clientY: y } = event;
    const fish = fishes.slice().reverse().find(item => hitFish(item, x, y));
    pointer = { id: event.pointerId, x, y, fish };
  }, { passive: true });
  document.addEventListener('pointerup', event => {
    const press = pointer;
    if (!press || event.pointerId !== press.id) return;
    pointer = null;
    if (Math.hypot(press.x - event.clientX, press.y - event.clientY) > 9 || !isPoolPointer(event)) return;
    if (press.fish) react(press.fish);
    if (!reduced()) ripple(touchRipples, event.clientX, event.clientY, false);
  }, { passive: true });
  document.addEventListener('pointercancel', () => { pointer = null; }, { passive: true });

  moodBar.addEventListener('click', event => {
    const button = event.target.closest('button[data-mood]');
    if (!button) return;
    const nextMood = moods[button.dataset.mood];
    if (!nextMood) return;
    target = nextMood;
    scene.dataset.weather = nextMood.key;
    for (const option of moodBar.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    if (reduced() && !canvas.hidden) draw(0);
  });

  new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['data-screen', 'class'] });
  window.addEventListener('resize', sync, { passive: true });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  sync();
})();
