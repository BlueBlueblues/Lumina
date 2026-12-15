/* 首页锦鲤池。坐标使用 CSS 像素，移动和天气共用同一个时钟。 */
(() => {
  'use strict';

  const scene = document.getElementById('koiScene');
  const front = document.getElementById('koiFront');
  const sway = document.getElementById('koiSway');
  const moodBar = document.getElementById('koiMoodBar');
  const home = document.getElementById('screen-home');
  if (!scene || !front || !sway || !moodBar || !home) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'koiInteractive';
  canvas.hidden = true;
  scene.insertBefore(canvas, front);
  const header = home.querySelector('.top');
  const grid = home.querySelector('.overviewGrid');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const tau = Math.PI * 2;
  const rand = (min, max) => min + Math.random() * (max - min);
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const angleDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
  const approach = (value, target, rate, dt) => target + (value - target) * Math.exp(-rate * dt);

  /* 四档心情参数：拉开显著视觉层次 */
  const moods = {
    happy: { key: 'happy', rain: 0,   sun: 1.0  },
    calm:  { key: 'calm',  rain: 0,   sun: .06  },
    low:   { key: 'low',   rain: .36, sun: 0    },
    sad:   { key: 'sad',   rain: 1.0, sun: 0    },
  };
  scene.dataset.weather = 'calm';

  const colors = [
    ['#f8e5c1', '#dc693d'], ['#efb855', '#a56a32'], ['#fff3d5', '#cfc39b'],
    ['#e47b45', '#a9302d'], ['#ded1a5', '#485353'], ['#f3e8ce', '#d58045'],
    ['#eabc4f', '#695135'],
  ];

  // Top of the rock bank in the original 16:9 foreground image.
  const bank = [[0,.73],[.07,.73],[.14,.80],[.22,.86],[.31,.89],[.48,.92],[.56,.92],
    [.68,.85],[.78,.86],[.90,.92],[.96,.81],[1,.81]];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let width, height, ratio, waterClip, sunshine, sunBeamGrad, stormMistGrad, waterTop, laneBottom;
  let shoreline = [];
  let rain = 0, sun = moods.calm.sun, target = moods.calm, rainCredit = 0, clock = 0;
  let running = false, frameId = 0, lastTime = 0;
  let pointer = null, foregroundMask = null;
  const fishes = [], drops = [], rainRipples = [], touchRipples = [], sparkles = [];

  function cover(rect) {
    const w = Math.max(rect.width, rect.height * 16 / 9);
    const h = w * 9 / 16;
    return { x: rect.left + (rect.width - w) / 2, y: rect.top + (rect.height - h) / 2, w, h };
  }

  const foreground = new Image();
  foreground.onload = () => {
    const sample = document.createElement('canvas');
    sample.width = 256;
    sample.height = 144;
    const sampling = sample.getContext('2d', { willReadFrequently: true });
    sampling.drawImage(foreground, 0, 0, sample.width, sample.height);
    foregroundMask = sampling.getImageData(0, 0, sample.width, sample.height).data;
  };
  const foregroundUrl = JSON.parse(document.getElementById('koi-data').textContent).front;
  if (foregroundUrl) foreground.src = foregroundUrl;

  function bankAt(x) {
    const right = shoreline.findIndex(point => point.x >= x);
    if (right < 0) return shoreline.at(-1).y;
    if (right === 0) return shoreline[0].y;
    const a = shoreline[right - 1], b = shoreline[right];
    return a.y + (b.y - a.y) * (x - a.x) / (b.x - a.x);
  }

  function waterAt(x, y) {
    return x >= 0 && x < width && y >= 0 && y < Math.min(height, bankAt(x));
  }

  // 前景层位置每帧只读取一次（避免每个雨滴/波光点都触发布局读取）
  let foregroundRect = null;
  function refreshForegroundRect() {
    foregroundRect = cover(sway.getBoundingClientRect());
  }

  function foregroundAt(x, y) {
    if (!foregroundMask) return false;
    if (!foregroundRect) refreshForegroundRect();
    const rect = foregroundRect;
    const i = Math.floor((x - rect.x) / rect.w * 256);
    const j = Math.floor((y - rect.y) / rect.h * 144);
    return i >= 0 && i < 256 && j >= 0 && j < 144 && foregroundMask[(j * 256 + i) * 4 + 3] > 110;
  }

  function initSparkles(w, h) {
    sparkles.length = 0;
    for (let i = 0; i < 28; i++) {
      sparkles.push({
        x: rand(w * .03, w * .72),
        y: rand(h * .07, h * .62),
        r: rand(1.4, 3.4),
        phase: rand(0, tau),
        speed: rand(1.6, 3.2),
      });
    }
  }

  function resize() {
    const w = scene.clientWidth, h = scene.clientHeight;
    if (!w || !h) return;
    waterTop = header.offsetHeight;
    const gridTop = grid.getBoundingClientRect().top + window.scrollY;
    laneBottom = Math.max(waterTop + 50, Math.min(gridTop - 12, waterTop + 160));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w === width && h === height && dpr === ratio) return;
    const oldWidth = width || w, oldHeight = height || h;
    width = w; height = h; ratio = dpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const fitted = cover({ left: -w * .05, top: -h * .05, width: w * 1.1, height: h * 1.1 });
    shoreline = bank.map(([x,y]) => ({ x: fitted.x + x * fitted.w, y: fitted.y + y * fitted.h }));
    waterClip = new Path2D();
    waterClip.moveTo(0, 0);
    waterClip.lineTo(w, 0);
    waterClip.lineTo(w, bankAt(w));
    for (const point of shoreline.slice().reverse()) {
      if (point.x > 0 && point.x < w) waterClip.lineTo(point.x, point.y);
    }
    waterClip.lineTo(0, bankAt(0));
    waterClip.closePath();

    // 左上角主暖阳光晕（增强亮度与覆盖范围）
    sunshine = ctx.createRadialGradient(w * .04, h * .05, 0, w * .04, h * .05, Math.max(w * .88, h * .75));
    sunshine.addColorStop(0, 'rgba(255, 232, 148, .78)');
    sunshine.addColorStop(.28, 'rgba(255, 214, 115, .44)');
    sunshine.addColorStop(.62, 'rgba(255, 228, 156, .16)');
    sunshine.addColorStop(1, 'rgba(255, 231, 168, 0)');

    // 丁达尔斜射暖光束渐变
    sunBeamGrad = ctx.createLinearGradient(0, 0, w * .78, h * .78);
    sunBeamGrad.addColorStop(0, 'rgba(255, 240, 178, .42)');
    sunBeamGrad.addColorStop(.45, 'rgba(255, 224, 138, .18)');
    sunBeamGrad.addColorStop(1, 'rgba(255, 224, 138, 0)');

    // 雨天顶部与水面冷雾渐变
    stormMistGrad = ctx.createLinearGradient(0, 0, 0, h);
    stormMistGrad.addColorStop(0, 'rgba(10, 32, 48, .56)');
    stormMistGrad.addColorStop(.45, 'rgba(12, 42, 60, .34)');
    stormMistGrad.addColorStop(1, 'rgba(8, 26, 40, .52)');

    initSparkles(w, h);
    for (const fish of fishes) {
      const sx = w / oldWidth;
      const sy = h / oldHeight;
      fish.x *= sx;
      fish.y *= sy;
      if (Array.isArray(fish.joints)) {
        for (const j of fish.joints) {
          j.x *= sx;
          j.y *= sy;
        }
      }
    }
    drops.length = rainRipples.length = touchRipples.length = 0;
  }

  /* 12 节角约束脊椎 + 仿生锦鲤宽度包络（借鉴 MIT: animal-proc-anim / fishdraw / ascii-koi） */
  const SPINE_WIDTHS = [0.135, 0.215, 0.23, 0.21, 0.178, 0.146, 0.114, 0.084, 0.058, 0.039, 0.024, 0.014];
  const KOI_VARIETIES = [
    { name: 'kohaku',  base: ['#fbf4e6', '#e6dac1'], spots: ['#dc5430', '#c43e22'], fin: '#f7ecda', patches: [0.16, 0.42, 0.70] },
    { name: 'yamabuki',base: ['#fae09c', '#dfb054'], spots: ['#e3942e'], fin: '#fcecc4', patches: [0.24, 0.56] },
    { name: 'tancho',  base: ['#fcf9f2', '#e2ded2'], spots: ['#cf342a'], fin: '#f8f3ea', patches: [] },
    { name: 'sanke',   base: ['#faf1df', '#dfd3be'], spots: ['#dc512e', '#32383e'], fin: '#f5ead6', patches: [0.18, 0.44, 0.68] },
    { name: 'asagi',   base: ['#e6e1d3', '#607378'], spots: ['#d96543'], fin: '#dce5e4', patches: [0.30, 0.62] },
    { name: 'kohaku2', base: ['#f9efe0', '#e4d5bc'], spots: ['#df6938', '#bd4227'], fin: '#f5e8d4', patches: [0.14, 0.48, 0.74] },
    { name: 'kin',     base: ['#f6cf78', '#c68d3a'], spots: ['#7d562d'], fin: '#fae3ae', patches: [0.28, 0.60] },
  ];

  function constrainSpineAngle(cur, prev, maxBend) {
    const diff = angleDiff(prev, cur);
    return prev + clamp(diff, -maxBend, maxBend);
  }

  function makeFish(index) {
    const top = waterTop;
    const x = width * (.09 + (index + .5) * .82 / colors.length);
    const y = index < 4 ? rand(top + 48, laneBottom) : rand(top + 65, Math.max(top + 70, bankAt(x) - 42));
    const dir = rand(0, tau);
    const length = rand(48, 68);
    const segLen = length * 0.088;
    const joints = [];
    for (let k = 0; k < 12; k++) {
      joints.push({
        x: x - Math.cos(dir) * k * segLen,
        y: y - Math.sin(dir) * k * segLen,
      });
    }
    const variety = KOI_VARIETIES[index % KOI_VARIETIES.length];
    const blotches = variety.patches.map((t, idx) => ({
      t,
      side: idx % 2 === 0 ? -1 : 1,
      rx: rand(0.10, 0.16),
      ry: rand(0.065, 0.105),
      rot: rand(-0.42, 0.42),
      color: variety.spots[idx % variety.spots.length],
    }));
    if (variety.name === 'sanke') {
      blotches.push({ t: 0.36, side: 1, rx: 0.055, ry: 0.045, rot: 0.2, color: '#292e33' });
      blotches.push({ t: 0.61, side: -1, rx: 0.05, ry: 0.04, rot: -0.3, color: '#292e33' });
    }
    return {
      x, y,
      length, direction: dir, turn: dir,
      speed: 16, cruise: rand(19, 38), phase: rand(0, tau), tail: 1,
      wander: rand(.5, 2.8), pause: 0, reaction: 0, burst: false, lane: index < 4,
      color: colors[index],
      variety,
      blotches,
      joints,
    };
  }

  function resolveSpine(fish, length) {
    const joints = fish.joints;
    const segLen = length * 0.088;
    const headSway = Math.sin(fish.phase) * 0.032 * fish.tail;
    joints[0].x = fish.x;
    joints[0].y = fish.y;
    let prevAngle = fish.direction + headSway;
    for (let i = 1; i < joints.length; i++) {
      const dx = joints[i].x - joints[i - 1].x;
      const dy = joints[i].y - joints[i - 1].y;
      const rawAng = (dx * dx + dy * dy) > 1e-4 ? Math.atan2(dy, dx) : prevAngle + Math.PI;
      const anchorAng = prevAngle + Math.PI;
      let ang = constrainSpineAngle(rawAng, anchorAng, 0.34);
      // 沿尾柄向后渐强正弦摆尾
      const waveAmp = (i >= 5 ? ((i - 4) / 7) * 0.068 * fish.tail : 0);
      ang += Math.sin(fish.phase - i * 0.56) * waveAmp;
      joints[i].x = joints[i - 1].x + Math.cos(ang) * segLen;
      joints[i].y = joints[i - 1].y + Math.sin(ang) * segLen;
      prevAngle = ang - Math.PI;
    }
  }

  function updateFish(fish, dt) {
    fish.reaction = Math.max(0, fish.reaction - dt);
    fish.pause = Math.max(0, fish.pause - dt);
    fish.wander -= dt;
    if (fish.wander <= 0 && !fish.reaction) {
      fish.turn = fish.direction + rand(-1.5, 1.5);
      fish.cruise = rand(19, 38);
      fish.wander = rand(1.4, 4.8);
      if (Math.random() < .24) fish.pause = rand(.55, 1.45);
    }

    const size = fishSize(fish);
    const margin = size * .54;
    const left = margin, right = width - margin, ceiling = waterTop + size * .30;
    const bottomAt = x => Math.max(ceiling + 20, Math.min(bankAt(x) - margin, fish.lane ? laneBottom : height - margin));
    const bottom = bottomAt(fish.x);
    const travel = Math.max(fish.speed, 14) * .56 + 8;
    const aheadX = fish.x + Math.cos(fish.direction) * travel;
    const aheadY = fish.y + Math.sin(fish.direction) * travel;
    const inwardX = clamp(aheadX, left, right) - aheadX;
    const inwardY = clamp(aheadY, ceiling, bottomAt(aheadX)) - aheadY;
    const turningAtBank = inwardX !== 0 || inwardY !== 0;
    const desired = turningAtBank ? Math.atan2(inwardY, inwardX) : fish.turn;
    let steering = angleDiff(fish.direction, desired) * 1.9;
    if (!turningAtBank && !fish.reaction) {
      for (const other of fishes) {
        if (other === fish) continue;
        const dx = fish.x - other.x, dy = fish.y - other.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 1 && distance < size * 1.05) {
          steering += clamp(angleDiff(fish.direction, Math.atan2(dy, dx)), -.65, .65) * (1 - distance / (size * 1.05));
        }
      }
    }
    const rate = turningAtBank ? 2.8 : fish.reaction ? 2.65 : 1.3;
    fish.direction += clamp(steering, -rate, rate) * dt;
    if (turningAtBank && !fish.reaction) fish.turn = fish.direction;
    const boosting = fish.burst && fish.reaction > .26;
    const speed = fish.pause ? 1.6 : fish.cruise * (boosting ? 2.25 : 1);
    fish.speed = approach(fish.speed, turningAtBank ? Math.min(speed, 16) : speed, 4.2, dt);
    fish.x = clamp(fish.x + Math.cos(fish.direction) * fish.speed * dt, left, right);
    fish.y = clamp(fish.y + Math.sin(fish.direction) * fish.speed * dt, ceiling, bottom);
    fish.tail = approach(fish.tail, fish.reaction ? 1.75 : fish.pause ? .38 : 1, 6, dt);
    fish.phase += (3.1 + fish.speed * .10) * dt;
    resolveSpine(fish, size);
  }

  function fishSize(fish) {
    return fish.length * (width <= 640 ? .83 : 1);
  }

  function spineNormals(joints, length) {
    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i < joints.length; i++) {
      const a = i === 0 ? joints[0] : joints[i - 1];
      const b = i === joints.length - 1 ? joints[i] : joints[i + 1];
      const ang = Math.atan2(a.y - b.y, a.x - b.x);
      const nx = -Math.sin(ang);
      const ny = Math.cos(ang);
      const w = SPINE_WIDTHS[i] * length;
      leftPts.push({ x: joints[i].x + nx * w, y: joints[i].y + ny * w, ang });
      rightPts.push({ x: joints[i].x - nx * w, y: joints[i].y - ny * w, ang });
    }
    return { leftPts, rightPts };
  }

  function traceBodyPath(targetCtx, joints, leftPts, rightPts, ox = 0, oy = 0) {
    const head = joints[0];
    const headAng = Math.atan2(head.y - joints[1].y, head.x - joints[1].x);
    const snoutX = head.x + Math.cos(headAng) * Math.hypot(leftPts[0].x - rightPts[0].x, leftPts[0].y - rightPts[0].y) * 0.56;
    const snoutY = head.y + Math.sin(headAng) * Math.hypot(leftPts[0].x - rightPts[0].x, leftPts[0].y - rightPts[0].y) * 0.56;
    targetCtx.beginPath();
    targetCtx.moveTo(snoutX + ox, snoutY + oy);
    targetCtx.quadraticCurveTo(leftPts[0].x + ox, leftPts[0].y + oy, leftPts[1].x + ox, leftPts[1].y + oy);
    for (let i = 1; i < leftPts.length - 1; i++) {
      const mx = (leftPts[i].x + leftPts[i + 1].x) * 0.5 + ox;
      const my = (leftPts[i].y + leftPts[i + 1].y) * 0.5 + oy;
      targetCtx.quadraticCurveTo(leftPts[i].x + ox, leftPts[i].y + oy, mx, my);
    }
    const tailTip = joints[joints.length - 1];
    targetCtx.lineTo(tailTip.x + ox, tailTip.y + oy);
    for (let i = rightPts.length - 1; i >= 1; i--) {
      const mx = (rightPts[i].x + rightPts[i - 1].x) * 0.5 + ox;
      const my = (rightPts[i].y + rightPts[i - 1].y) * 0.5 + oy;
      targetCtx.quadraticCurveTo(rightPts[i].x + ox, rightPts[i].y + oy, mx, my);
    }
    targetCtx.quadraticCurveTo(rightPts[0].x + ox, rightPts[0].y + oy, snoutX + ox, snoutY + oy);
    targetCtx.closePath();
  }

  function drawFin(rootX, rootY, baseAng, side, reach, breadth, finColor, flutter) {
    const sweep = baseAng + side * (1.88 + flutter * 0.16);
    const tipX = rootX + Math.cos(sweep) * reach;
    const tipY = rootY + Math.sin(sweep) * reach;
    const perp = sweep + side * Math.PI * 0.45;
    const c1x = rootX + Math.cos(sweep - side * 0.35) * reach * 0.62 + Math.cos(perp) * breadth * 0.4;
    const c1y = rootY + Math.sin(sweep - side * 0.35) * reach * 0.62 + Math.sin(perp) * breadth * 0.4;
    const c2x = rootX + Math.cos(sweep + side * 0.45) * reach * 0.52 - Math.cos(perp) * breadth * 0.72;
    const c2y = rootY + Math.sin(sweep + side * 0.45) * reach * 0.52 - Math.sin(perp) * breadth * 0.72;

    ctx.save();
    ctx.globalAlpha = 0.54;
    ctx.fillStyle = finColor;
    ctx.beginPath();
    ctx.moveTo(rootX, rootY);
    ctx.quadraticCurveTo(c1x, c1y, tipX, tipY);
    ctx.quadraticCurveTo(c2x, c2y, rootX, rootY);
    ctx.fill();

    // 细腻半透明鳍条（MIT fishdraw 思路）
    ctx.globalAlpha = 0.24;
    ctx.strokeStyle = 'rgba(255, 252, 240, 0.85)';
    ctx.lineWidth = 0.65;
    for (const r of [0.28, 0.52, 0.76]) {
      const rx = rootX + (tipX - rootX) * r + (c2x - c1x) * (0.28 - r * 0.15);
      const ry = rootY + (tipY - rootY) * r + (c2y - c1y) * (0.28 - r * 0.15);
      ctx.beginPath();
      ctx.moveTo(rootX, rootY);
      ctx.lineTo(rx, ry);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFish(fish) {
    const length = fishSize(fish);
    if (!fish.joints) resolveSpine(fish, length);
    const joints = fish.joints;
    const { leftPts, rightPts } = spineNormals(joints, length);
    const flutter = Math.sin(fish.phase) * fish.tail;
    const finColor = fish.variety?.fin || fish.color[0];

    // 1. 池底投影（晴天更浓，阴雨柔和，随真实 12 节弯曲）
    const shadowStrength = 0.14 + sun * 0.14;
    const sxOff = 6 + sun * 5;
    const syOff = 9 + sun * 6;
    ctx.save();
    ctx.globalAlpha = shadowStrength;
    ctx.fillStyle = '#06201c';
    traceBodyPath(ctx, joints, leftPts, rightPts, sxOff, syOff);
    ctx.fill();
    ctx.restore();

    // 2. 胸鳍与腹鳍（挂在弯曲躯干的第 2、5 节）
    const pAnchor = joints[2];
    const pAng = Math.atan2(joints[1].y - joints[3].y, joints[1].x - joints[3].x);
    drawFin(pAnchor.x, pAnchor.y, pAng, -1, length * 0.22, length * 0.09, finColor, flutter);
    drawFin(pAnchor.x, pAnchor.y, pAng,  1, length * 0.22, length * 0.09, finColor, -flutter);

    const vAnchor = joints[5];
    const vAng = Math.atan2(joints[4].y - joints[6].y, joints[4].x - joints[6].x);
    drawFin(vAnchor.x, vAnchor.y, vAng, -1, length * 0.125, length * 0.055, finColor, flutter * 0.7);
    drawFin(vAnchor.x, vAnchor.y, vAng,  1, length * 0.125, length * 0.055, finColor, -flutter * 0.7);

    // 3. 轻盈飘逸的双叶半透明尾鳍（从第 9-11 节自然甩出）
    const tRoot = joints[10];
    const tTip = joints[11];
    const tAng = Math.atan2(tTip.y - tRoot.y, tTip.x - tRoot.x);
    const tailLen = length * 0.25;
    const spread = 0.34;
    const lTipX = tTip.x + Math.cos(tAng + spread) * tailLen;
    const lTipY = tTip.y + Math.sin(tAng + spread) * tailLen;
    const rTipX = tTip.x + Math.cos(tAng - spread) * tailLen;
    const rTipY = tTip.y + Math.sin(tAng - spread) * tailLen;
    const notchX = tTip.x + Math.cos(tAng) * tailLen * 0.56;
    const notchY = tTip.y + Math.sin(tAng) * tailLen * 0.56;

    ctx.save();
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = finColor;
    ctx.beginPath();
    ctx.moveTo(tRoot.x, tRoot.y);
    ctx.quadraticCurveTo(tTip.x + Math.cos(tAng + 0.55) * tailLen * 0.5, tTip.y + Math.sin(tAng + 0.55) * tailLen * 0.5, lTipX, lTipY);
    ctx.quadraticCurveTo(notchX, notchY, rTipX, rTipY);
    ctx.quadraticCurveTo(tTip.x + Math.cos(tAng - 0.55) * tailLen * 0.5, tTip.y + Math.sin(tAng - 0.55) * tailLen * 0.5, tRoot.x, tRoot.y);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = 'rgba(255, 252, 240, 0.85)';
    ctx.lineWidth = 0.7;
    for (const s of [-0.24, -0.08, 0.08, 0.24]) {
      ctx.beginPath();
      ctx.moveTo(tRoot.x, tRoot.y);
      ctx.lineTo(tTip.x + Math.cos(tAng + s) * tailLen * 0.84, tTip.y + Math.sin(tAng + s) * tailLen * 0.84);
      ctx.stroke();
    }
    ctx.restore();

    // 4. 主躯干渐变（头部微暖亮 → 尾部柔和过渡）+ 裁切有机花斑
    ctx.save();
    traceBodyPath(ctx, joints, leftPts, rightPts, 0, 0);
    const bodyGrad = ctx.createLinearGradient(joints[0].x, joints[0].y, joints[11].x, joints[11].y);
    bodyGrad.addColorStop(0, fish.variety?.base?.[0] || fish.color[0]);
    bodyGrad.addColorStop(1, fish.variety?.base?.[1] || fish.color[1]);
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    ctx.clip();
    // 丹顶（Tancho）额头朱红圆印，其余品种交错马鞍斑块
    if (fish.variety?.name === 'tancho') {
      const hAng = Math.atan2(joints[0].y - joints[1].y, joints[0].x - joints[1].x);
      ctx.globalAlpha = 0.92;
      ctx.fillStyle = fish.variety.spots[0];
      ctx.beginPath();
      ctx.ellipse(joints[0].x + Math.cos(hAng) * length * 0.02, joints[0].y + Math.sin(hAng) * length * 0.02, length * 0.085, length * 0.072, hAng, 0, tau);
      ctx.fill();
    } else if (fish.blotches?.length) {
      for (const b of fish.blotches) {
        const idx = clamp(Math.round(b.t * 10), 0, 10);
        const j = joints[idx];
        const jAng = Math.atan2(joints[Math.max(0, idx - 1)].y - joints[idx + 1].y, joints[Math.max(0, idx - 1)].x - joints[idx + 1].x);
        const nx = -Math.sin(jAng) * b.side;
        const ny = Math.cos(jAng) * b.side;
        const shift = SPINE_WIDTHS[idx] * length * 0.36;
        ctx.globalAlpha = 0.90;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.ellipse(j.x + nx * shift, j.y + ny * shift, length * b.rx, length * b.ry, jAng + b.rot, 0, tau);
        ctx.fill();
      }
    }

    // 沿脊背一条细微水面高光脊线，增加立体肉感与通透水润感
    ctx.globalAlpha = 0.28 + sun * 0.14;
    ctx.strokeStyle = '#fffdf5';
    ctx.lineWidth = Math.max(1.2, length * 0.042);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(joints[0].x, joints[0].y);
    for (let i = 1; i <= 7; i++) ctx.lineTo(joints[i].x, joints[i].y);
    ctx.stroke();
    ctx.restore();

    // 5. 精致双眼（带微小高光反光点，贴合头部轮廓）
    const hAng = Math.atan2(joints[0].y - joints[1].y, joints[0].x - joints[1].x);
    const eNx = -Math.sin(hAng), eNy = Math.cos(hAng);
    const eyeF = length * 0.045;
    const eyeS = length * 0.095;
    ctx.save();
    for (const s of [-1, 1]) {
      const ex = joints[0].x + Math.cos(hAng) * eyeF + eNx * eyeS * s;
      const ey = joints[0].y + Math.sin(hAng) * eyeF + eNy * eyeS * s;
      ctx.fillStyle = '#202624';
      ctx.globalAlpha = 0.86;
      ctx.beginPath();
      ctx.arc(ex, ey, Math.max(1.2, length * 0.022), 0, tau);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(ex + 0.5, ey - 0.5, Math.max(0.5, length * 0.008), 0, tau);
      ctx.fill();
    }
    ctx.restore();
  }

  function hitFish(fish, x, y) {
    const dx = x - fish.x, dy = y - fish.y, l = fishSize(fish);
    const cosine = Math.cos(fish.direction), sine = Math.sin(fish.direction);
    return ((dx * cosine + dy * sine + l * .06) / (l * .69)) ** 2 +
      ((dy * cosine - dx * sine) / (l * .24 + 5)) ** 2 < 1;
  }

  function react(fish) {
    if (fish.reaction || reduced()) return;
    fish.pause = 0;
    fish.reaction = .94;
    fish.burst = Math.random() < .5;
    fish.turn = fish.direction + (Math.random() < .5 ? -1 : 1) * (fish.burst ? .48 : 1.42);
  }

  /* 绘制愉快晴天的左上角斜射光束与水面波光 */
  function drawSunlightEffects(dt) {
    if (sun <= .01) return;
    ctx.save();
    ctx.globalAlpha = sun;
    ctx.fillStyle = sunshine;
    ctx.fillRect(0, 0, width, height);

    const beamStrength = clamp((sun - .12) / .88, 0, 1);
    if (beamStrength > .01) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const beams = [
        [.16, .34, .88, .55],
        [.38, .58, .95, .72],
        [.62, .84, .78, .92],
        [.04, .18, .68, .95],
      ];
      for (let i = 0; i < beams.length; i++) {
        const [a0, a1, reach, weight] = beams[i];
        const drift = Math.sin(clock * (.7 + i * .23) + i * 1.4) * .035;
        ctx.globalAlpha = beamStrength * weight;
        ctx.fillStyle = sunBeamGrad;
        ctx.beginPath();
        ctx.moveTo(-20, -20);
        ctx.lineTo(width * (a0 + drift) * reach, height * reach);
        ctx.lineTo(width * (a1 + drift) * reach, height * reach);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    if (sun > .025) {
      // 短笔触随水面闪动，保持平静天气的光线很淡。
      for (const sp of sparkles) {
        if (!waterAt(sp.x, sp.y) || foregroundAt(sp.x, sp.y)) continue;
        const pulse = .5 + .5 * Math.sin(Math.floor(clock * 12) / 12 * sp.speed + sp.phase);
        const alpha = Math.min(.78, sun * 2.5) * pulse ** 2;
        if (alpha < .035) continue;
        const length = sp.r * (1.9 + pulse * 1.6);
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#fff6cf';
        ctx.lineWidth = 1.1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(sp.x - length, sp.y + .6);
        ctx.quadraticCurveTo(sp.x, sp.y - 1.1, sp.x + length, sp.y);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function spawnDrop() {
    const heavy = rain > .55;
    for (let attempt = 0; attempt < 4; attempt++) {
      const x = rand(4, width - 4);
      const maxBank = Math.min(height - 4, bankAt(x) - 4);
      const y = rand(14, Math.max(30, maxBank));
      if (foregroundAt(x, y)) continue;
      drops.push({
        x,
        y,
        life: 0,
        travel: heavy ? rand(140, 250) : rand(90, 170),
        duration: heavy ? rand(.32, .48) : rand(.44, .62),
        length: heavy ? rand(26, 46) : rand(17, 27),
        width: heavy ? rand(1.4, 2.15) : rand(1.15, 1.5),
        canRipple: waterAt(x, y),
      });
      return;
    }
  }

  function ripple(list, x, y, fromRain) {
    const heavy = rain > .55;
    const cap = fromRain ? (heavy ? 92 : 36) : 22;
    if (list.length >= cap) list.shift();
    list.push({
      x,
      y,
      life: 0,
      duration: fromRain ? (heavy ? .92 : .85) : 1.15,
      radius: fromRain ? (heavy ? rand(22, 42) : rand(16, 28)) : rand(48, 64),
      fromRain,
      heavy: fromRain && heavy,
      angle: fromRain ? 0 : rand(0, tau),
    });
  }

  function drawRipples(list, dt) {
    for (let i = list.length - 1; i >= 0; i--) {
      const item = list[i];
      item.life += dt;
      const t = item.life / item.duration;
      if (t >= 1) { list.splice(i, 1); continue; }
      const x = item.x, y = item.y;
      if (!item.fromRain) {
        drawTouchRipple(item, t);
        continue;
      }
      const radius = item.radius * (1 - (1 - t) ** 2);
      const count = item.heavy ? 2 : 1;
      for (let ring = 0; ring < count; ring++) {
        const r = radius - ring * 7;
        if (r <= 0) continue;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, tau);
        ctx.lineWidth = item.heavy ? 1.45 : 1.15;
        const baseAlpha = item.heavy ? .76 : .58;
        ctx.strokeStyle = `rgba(218, 246, 252, ${(1 - t) * baseAlpha * (ring ? .56 : 1)})`;
        ctx.stroke();
      }
      // 雨滴刚落水时的中心水珠亮点
      if (t < .22) {
        ctx.beginPath();
        ctx.arc(x, y, item.heavy ? 2.1 : 1.5, 0, tau);
        ctx.fillStyle = `rgba(235, 250, 255, ${(1 - t / .22) * (item.heavy ? .82 : .55)})`;
        ctx.fill();
      }
    }
  }

  function drawTouchRipple({ x, y, radius, angle }, t) {
    const spread = 1 - (1 - t) ** 2;
    ctx.save();
    ctx.lineCap = 'round';
    for (let ring = 0; ring < 2; ring++) {
      const r = radius * spread - ring * 11;
      if (r <= 0) continue;
      ctx.strokeStyle = ring ? '#e6f1df' : '#fff3cb';
      ctx.globalAlpha = (1 - t) * (ring ? .61 : .94);
      ctx.lineWidth = ring ? 1.15 : 2;
      for (let arc = 0; arc < 3; arc++) {
        const start = angle + arc * tau / 3 + ring * .28;
        ctx.beginPath();
        ctx.ellipse(x, y, r, r * .61, -.12, start, start + (arc === 1 ? 1.16 : 1.67));
        ctx.stroke();
      }
    }
    if (t < .52) {
      const travel = Math.min(1, t / .42);
      ctx.globalAlpha = .83 * (1 - t / .52);
      ctx.fillStyle = '#fff6d7';
      for (let i = 0; i < 5; i++) {
        const ray = angle + i * tau / 5;
        const offset = (13 + i % 3 * 4) * travel;
        const px = x + Math.cos(ray) * offset;
        const py = y + Math.sin(ray) * offset * .62 - Math.sin(travel * Math.PI) * 7;
        ctx.beginPath();
        ctx.ellipse(px, py, 2.2 - travel * .8, 1.1, ray, 0, tau);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function draw(dt) {
    clock += dt;
    refreshForegroundRect();
    ctx.clearRect(0, 0, width, height);
    const still = reduced();
    rain = still ? target.rain : approach(rain, target.rain, 1.85, dt);
    sun = still ? target.sun : approach(sun, target.sun, 1.85, dt);

    ctx.save();
    ctx.clip(waterClip);

    for (const fish of fishes) {
      if (!still) updateFish(fish, dt);
      drawFish(fish);
    }

    // 晴天暖光束与波光
    drawSunlightEffects(dt);

    // 雨天水面冷色压暗：稍低落微凉，很低落深沉明显
    if (rain > .004) {
      const darkAlpha = rain < .5 ? rain * .52 : .19 + (rain - .36) * .45;
      ctx.fillStyle = stormMistGrad;
      ctx.globalAlpha = clamp(darkAlpha, 0, .58);
      ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;

      if (!still) {
        // 拉开「稍低落（细雨稀疏）」与「很低落（密集雨幕）」的雨量差距（约 4 倍密度差）
        const areaScale = clamp(width * height / 15000, 32, 86);
        const rainRate = rain <= .42 ? rain * 1.05 : .44 + (rain - .36) * 2.15;
        rainCredit += rainRate * areaScale * dt;
      }
    }
    while (rainCredit >= 1) { spawnDrop(); rainCredit--; }

    drawRipples(rainRipples, dt);
    drawRipples(touchRipples, dt);
    ctx.restore();

    // 雨丝在全画幅绘制（不被岸石裁切，使雨丝清晰可见）
    for (let i = drops.length - 1; i >= 0; i--) {
      const drop = drops[i];
      drop.life += dt;
      const remaining = 1 - drop.life / drop.duration;
      if (remaining <= 0) {
        if (drop.canRipple) ripple(rainRipples, drop.x, drop.y, true);
        drops.splice(i, 1);
        continue;
      }
      const slant = .24;
      const x = drop.x - drop.travel * remaining * slant;
      const y = drop.y - drop.travel * remaining;
      ctx.beginPath();
      ctx.moveTo(x - drop.length * slant, y - drop.length);
      ctx.lineTo(x, y);
      ctx.lineWidth = drop.width;
      const streakAlpha = (.38 + rain * .46) * Math.min(1, drop.life * 14);
      ctx.strokeStyle = `rgba(224, 244, 255, ${streakAlpha})`;
      ctx.stroke();
    }
  }

  function modalCovered() {
    return document.body.classList.contains('has-open-modal') && !document.body.classList.contains('ag-gate-open');
  }
  function reduced() {
    return motion.matches || document.body.classList.contains('no-motion') || modalCovered();
  }

  function frame(now) {
    if (!running) return;
    draw(clamp((now - lastTime) / 1000, 0, .05));
    lastTime = now;
    frameId = requestAnimationFrame(frame);
  }

  function sync() {
    const scr = document.body.dataset.screen;
    const active = Boolean(scr && scr !== 'cover');
    const bgStill = scr !== 'home' && !document.body.classList.contains('ag-gate-open');
    canvas.hidden = !active;
    if (!active || document.hidden || reduced() || bgStill) {
      running = false;
      cancelAnimationFrame(frameId);
      drops.length = rainRipples.length = 0;
      touchRipples.length = 0;
      rainCredit = 0;
      if (!active || document.hidden) {
        pointer = null;
        return;
      }
    }
    resize();
    if (!fishes.length) for (let i = 0; i < colors.length; i++) fishes.push(makeFish(i));
    if (reduced() || bgStill) draw(0);
    else if (!running) {
      running = true;
      lastTime = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }
  window.addEventListener('lumina:motion-changed', sync);
  window.addEventListener('lumina:modal-state', sync);

  function isPoolPointer(event) {
    const el = event.target;
    if (canvas.hidden || document.body.dataset.screen !== 'home' || !(el instanceof Element)) return false;
    refreshForegroundRect();
    // The pond and the transparent homepage backdrop let taps fall through to the document root.
    return (home.contains(el) || el === document.body || el === document.documentElement) &&
      !el.closest('.panel,.top,#koiMoodBar,button,a,input,select,textarea,label,summary,[role="button"],[role="slider"]') &&
      waterAt(event.clientX, event.clientY) && !foregroundAt(event.clientX, event.clientY);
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
    const { clientX: x, clientY: y } = event;
    if (Math.hypot(press.x - x, press.y - y) > 9 || !isPoolPointer(event)) return;
    if (press.fish) react(press.fish);
    if (!reduced()) ripple(touchRipples, x, y, false);
  }, { passive: true });
  document.addEventListener('pointercancel', () => { pointer = null; }, { passive: true });

  let lastAutoRecordKey = '';
  let manualOverrideFor = null;

  function applyMood(key) {
    const nextMood = moods[key] || moods.calm;
    target = nextMood;
    scene.dataset.weather = nextMood.key;
    for (const option of moodBar.querySelectorAll('button')) {
      option.setAttribute('aria-pressed', String(option.dataset.mood === nextMood.key));
    }
    if (reduced() && !canvas.hidden) draw(0);
  }

  function localDayKey(isoOrDate) {
    const d = isoOrDate ? new Date(isoOrDate) : new Date();
    if (Number.isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function inferMoodFromRecord(rec) {
    if (!rec) return 'calm';
    const m = rec.mood;
    if (m && typeof m === 'object') {
      const val = typeof m.valence === 'number' ? m.valence : 0;
      const rad = typeof m.r === 'number' ? m.r : 0;
      const anchor = m.anchor || '';
      if (val >= 0.22 || ((anchor === '喜' || anchor === '乐') && rad >= 0.32)) return 'happy';
      if (val <= -0.45 || (anchor === '哀' && rad >= 0.60)) return 'sad';
      if (val < -0.10 || anchor === '哀' || anchor === '怒') return 'low';
      return 'calm';
    }
    const parts = [rec.final, rec.note];
    if (Array.isArray(rec.chat)) {
      for (const turn of rec.chat) {
        if (turn && turn.role === 'me' && turn.text) parts.push(turn.text);
      }
    }
    const text = parts.filter(Boolean).join(' ');
    if (!text) return 'calm';
    if (/(开心|高兴|愉快|快乐|满足|雀跃|轻松|喜欢|顺利|温暖|幸福|好消息|晴朗|太棒|惬意|明媚)/.test(text)) return 'happy';
    if (/(崩溃|撑不住|绝望|痛哭|大哭|极度低落|很低落|好难过|委屈死了|难受极了)/.test(text)) return 'sad';
    if (/(累|烦|难过|低落|疲惫|焦虑|沮丧|压抑|失落|孤单|叹气|郁闷|不开心|阴沉|发愁)/.test(text)) return 'low';
    return 'calm';
  }

  function readAllRecords() {
    if (window.LuminaRecords && typeof window.LuminaRecords.list === 'function') {
      try { return window.LuminaRecords.list() || []; } catch {}
    }
    try {
      const raw = localStorage.getItem('lumina.records.v3');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function syncMoodFromTodayRecords(force) {
    const today = localDayKey();
    const list = readAllRecords();
    const todays = list
      .filter(r => r && localDayKey(r.ts) === today)
      .sort((a, b) => (Date.parse(b.ts) || 0) - (Date.parse(a.ts) || 0));
    const latest = todays[0] || null;
    const latestKey = latest ? `${latest.id}:${latest.ts}:${latest.mood ? JSON.stringify(latest.mood) : ''}:${(latest.final || latest.note || '').slice(0, 24)}` : '__none__';

    if (force || latestKey !== lastAutoRecordKey) {
      lastAutoRecordKey = latestKey;
      if (!force && manualOverrideFor === latestKey) return;
      manualOverrideFor = null;
      applyMood(latest ? inferMoodFromRecord(latest) : 'calm');
    } else if (manualOverrideFor === null && !latest) {
      applyMood('calm');
    }
  }

  moodBar.addEventListener('click', event => {
    const button = event.target.closest('button[data-mood]');
    if (!button) return;
    const nextMood = moods[button.dataset.mood];
    if (!nextMood) return;
    manualOverrideFor = lastAutoRecordKey || '__none__';
    applyMood(nextMood.key);
  });

  window.addEventListener('lumina:records-changed', () => syncMoodFromTodayRecords(false));
  window.addEventListener('storage', (e) => {
    if (!e.key || e.key === 'lumina.records.v3') syncMoodFromTodayRecords(false);
  });
  if (window.LuminaRecords?.ready && typeof window.LuminaRecords.ready.then === 'function') {
    window.LuminaRecords.ready.then(() => syncMoodFromTodayRecords(false)).catch(() => {});
  }

  new MutationObserver(() => {
    sync();
    if (document.body.dataset.screen === 'home') syncMoodFromTodayRecords(false);
  }).observe(document.body, { attributes: true, attributeFilter: ['data-screen','class'] });
  window.addEventListener('resize', sync, { passive: true });
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  sync();
  syncMoodFromTodayRecords(true);
})();
