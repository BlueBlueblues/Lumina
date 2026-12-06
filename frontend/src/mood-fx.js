/* ─────────────────────────────────────────────────────────────
   心情按钮「墨池」点击反馈 v2 · 独立外挂脚本
   只做三件事：给按钮加三层结构、接管点击节奏、按连击数播放墨效。
   不修改任何现有 JS，不移除原有监听，删掉本文件即完全复原。
   ───────────────────────────────────────────────────────────── */
(() => {
  'use strict';

  const BAR_SELECTOR = '#koiMoodBar';
  const COMBO_MS = 700;
  const MAX_NODES = 18;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const rand = (min, max) => min + Math.random() * (max - min);

  /* 每个按钮的实际底色不同，墨色必须跟着底色走，否则浅底上的浅墨等于没反应 */
  const PALETTES = {
    happy: {
      '--mfx-ink': '92, 62, 18', '--mfx-ink-a': '.26',
      '--mfx-ripple': '184, 138, 46', '--mfx-glow': '255, 246, 214', '--mfx-mote': '92, 62, 20',
    },
    calm: {
      '--mfx-ink': '28, 74, 60', '--mfx-ink-a': '.30',
      '--mfx-ripple': '44, 116, 94', '--mfx-glow': '240, 252, 246', '--mfx-mote': '26, 70, 56',
    },
    low: {
      '--mfx-ink': '24, 70, 94', '--mfx-ink-a': '.28',
      '--mfx-ripple': '46, 118, 150', '--mfx-glow': '232, 246, 255', '--mfx-mote': '24, 72, 96',
    },
    /* 很低落未选中：按钮是浅底，用深青墨 */
    sad: {
      '--mfx-ink': '26, 72, 96', '--mfx-ink-a': '.28',
      '--mfx-ripple': '48, 116, 150', '--mfx-glow': '232, 246, 255', '--mfx-mote': '26, 72, 96',
    },
    /* 很低落已选中：按钮变深藏蓝，改用青白墨 */
    sadOnDark: {
      '--mfx-ink': '176, 220, 240', '--mfx-ink-a': '.30',
      '--mfx-ripple': '200, 236, 250', '--mfx-glow': '226, 246, 255', '--mfx-mote': '196, 232, 248',
    },
  };

  function paletteFor(button, wasPressed) {
    const mood = button.dataset.mood;
    if (mood === 'sad' && wasPressed) return PALETTES.sadOnDark;
    return PALETTES[mood] || PALETTES.calm;
  }

  function isReduced() {
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.body.classList.contains('no-motion')
    );
  }

  /* 给按钮补上：裁切层 / 溢出层 / 内容层 */
  function decorate(button) {
    if (button.querySelector(':scope > .mfx-clip')) return;

    const clip = document.createElement('span');
    clip.className = 'mfx-clip';
    clip.setAttribute('aria-hidden', 'true');

    const field = document.createElement('span');
    field.className = 'mfx-field';
    field.setAttribute('aria-hidden', 'true');

    const content = document.createElement('span');
    content.className = 'mfx-content';
    while (button.firstChild) content.appendChild(button.firstChild);

    button.append(clip, field, content);
  }

  /* 点击原点：优先真实指针坐标，键盘触发时退回内侧偏右空白处 */
  function resolveOrigin(rect, event) {
    if (event && event.detail > 0) {
      return {
        x: clamp(event.clientX - rect.left, 5, rect.width - 5),
        y: clamp(event.clientY - rect.top, 5, rect.height - 5),
      };
    }
    return {
      x: clamp(rect.width * 0.78, 7, rect.width - 7),
      y: clamp(rect.height * 0.52, 5, rect.height - 5),
    };
  }

  function spawn(container, className, vars, lifetimeMs) {
    if (container.childElementCount >= MAX_NODES) {
      container.firstElementChild?.remove();
    }
    const node = document.createElement('span');
    node.className = className;
    for (const key of Object.keys(vars)) node.style.setProperty(key, vars[key]);
    container.appendChild(node);

    let dropped = false;
    const drop = () => {
      if (dropped) return;
      dropped = true;
      clearTimeout(timer);
      node.remove();
    };
    const timer = setTimeout(drop, lifetimeMs);
    node.addEventListener('animationend', drop, { once: true });
    node.addEventListener('animationcancel', drop, { once: true });
    return node;
  }

  function play(button, event, stage, wasPressed) {
    const rect = button.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const clip = button.querySelector(':scope > .mfx-clip');
    const field = button.querySelector(':scope > .mfx-field');
    if (!clip || !field) return;

    const { x, y } = resolveOrigin(rect, event);
    const origin = {
      '--fx': `${x.toFixed(1)}px`,
      '--fy': `${y.toFixed(1)}px`,
      ...paletteFor(button, wasPressed),
    };

    /* 降级：一次轻柔亮起，不做位移 */
    if (isReduced()) {
      spawn(clip, 'mfx-glow', origin, 460);
      return;
    }

    /* 第 1 拍：落墨（核心 + 外晕） */
    spawn(clip, 'mfx-ink', origin, 700);
    spawn(clip, 'mfx-halo', origin, 860);

    /* 第 2 拍：水纹（两圈错峰） */
    if (stage >= 2) {
      spawn(field, 'mfx-ripple', { ...origin, '--delay': '40ms' }, 780);
      spawn(field, 'mfx-ripple mfx-ripple--b', { ...origin, '--delay': '130ms' }, 920);
    }

    /* 第 3 拍：散墨（5–6 粒，扇区加抖动） */
    if (stage === 3) {
      const count = Math.random() < 0.5 ? 5 : 6;
      const base = rand(0, Math.PI * 2);
      for (let i = 0; i < count; i += 1) {
        const angle = base + (i * Math.PI * 2) / count + rand(-0.22, 0.22);
        const distance = rand(18, 34);
        spawn(
          field,
          'mfx-mote',
          {
            ...origin,
            '--dx': `${(Math.cos(angle) * distance).toFixed(1)}px`,
            '--dy': `${(Math.sin(angle) * distance * 0.86).toFixed(1)}px`,
            '--sz': `${rand(4.5, 8).toFixed(1)}px`,
            '--alpha': rand(0.44, 0.68).toFixed(2),
            '--rot': `${rand(-60, 60).toFixed(0)}deg`,
            '--dur': `${rand(480, 620).toFixed(0)}ms`,
            '--delay': `${(90 + i * 22).toFixed(0)}ms`,
          },
          960
        );
      }
    }
  }

  function init() {
    const bar = document.querySelector(BAR_SELECTOR);
    if (!bar) return;

    const buttons = Array.from(bar.querySelectorAll('button[data-mood]'));
    if (!buttons.length) return;
    buttons.forEach(decorate);

    let comboButton = null;
    let comboCount = 0;
    let comboAt = 0;
    let wasPressed = false;

    /* 捕获阶段先记下点击前的选中态：页面自己的监听会在冒泡阶段改写 aria-pressed */
    bar.addEventListener(
      'click',
      (event) => {
        const button = event.target instanceof Element ? event.target.closest('button[data-mood]') : null;
        wasPressed = !!button && button.getAttribute('aria-pressed') === 'true';
      },
      true
    );

    bar.addEventListener(
      'click',
      (event) => {
        const button = event.target instanceof Element ? event.target.closest('button[data-mood]') : null;
        if (!button || !bar.contains(button)) return;

        const now = performance.now();
        if (button !== comboButton || now - comboAt > COMBO_MS) {
          comboCount = 1;
        } else {
          comboCount = (comboCount % 3) + 1;
        }
        comboButton = button;
        comboAt = now;

        play(button, event, comboCount, wasPressed);
      },
      { passive: true }
    );

    /* 切走页面时清空，避免离屏节点堆积 */
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) return;
      for (const layer of bar.querySelectorAll('.mfx-clip, .mfx-field')) layer.textContent = '';
      comboButton = null;
      comboCount = 0;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
