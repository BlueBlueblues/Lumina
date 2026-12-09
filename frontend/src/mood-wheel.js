/* 光影志 · 统一 Russell 二维情感轮盘 + AI 建议拖动范围组件
 * - 支持鼠标/触屏 2D 环形拖拽 + 强弱滑轨联动 + 键盘无障碍微调
 * - 支持点击「AI 理解心情」调用 /api/lumina/infer-mood（断网回退本机端侧情感分析），
 *   在轮盘 SVG 与强弱滑轨上高亮推荐拖动区间与原文逐字依据，用户仍可自由精调
 */
(function (global) {
  'use strict';

  const ANCHORS = [
    { phi: 45, key: '喜', name: '雀跃', hex: '#f2cf96' },
    { phi: 135, key: '怒', name: '烦躁', hex: '#e7b0ad' },
    { phi: 225, key: '哀', name: '低落', hex: '#b6c6d5' },
    { phi: 315, key: '乐', name: '满足', hex: '#b3d6c1' },
  ];
  const CENTER = '#fbfcf9';

  function hex2rgb(hex) {
    const h = String(hex).replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgb2hex(r, g, b) {
    return '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  }
  function mix(a, b, t) {
    const A = hex2rgb(a), B = hex2rgb(b);
    return rgb2hex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
  }
  function wrap360(deg) {
    return ((Number(deg) % 360) + 360) % 360;
  }
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function moodFrom(phi, r) {
    phi = wrap360(phi);
    r = clamp(Number(r) || 0, 0, 1);
    const rad = (phi * Math.PI) / 180;
    const valence = r * Math.cos(rad);
    const arousal = r * Math.sin(rad);

    const sorted = ANCHORS.slice().sort((a, b) => a.phi - b.phi);
    let i = sorted.length - 1;
    for (let k = 0; k < sorted.length; k++) { if (sorted[k].phi <= phi) i = k; else break; }
    const a0 = sorted[i], a1 = sorted[(i + 1) % sorted.length];
    const span = ((a1.phi - a0.phi) + 360) % 360 || 360;
    const passed = ((phi - a0.phi) + 360) % 360;
    let color = mix(a0.hex, a1.hex, Math.min(1, passed / span));
    color = mix(CENTER, color, Math.pow(r, 0.7) * 0.95);

    const nearest = ANCHORS.reduce((best, a) => {
      const d = Math.abs(((phi - a.phi + 540) % 360) - 180);
      return d < best.d ? { d, a } : best;
    }, { d: 999, a: ANCHORS[0] }).a;

    const strength = r < 0.16 ? '说不上来' : r < 0.42 ? '很轻' : r < 0.72 ? '中等' : '强烈';
    return {
      phi,
      r,
      valence,
      arousal,
      anchor: nearest.key,
      anchorName: nearest.name,
      color,
      label: r < 0.16 ? '平静 · 说不清' : '偏' + nearest.name + '·' + strength,
    };
  }

  function moodAuraKey(m) {
    if (!m) return '';
    if (m.valence >= 0.22 || ((m.anchor === '喜' || m.anchor === '乐') && m.r >= 0.32)) return 'happy';
    if (m.valence <= -0.45 || (m.anchor === '哀' && m.r >= 0.60)) return 'sad';
    if (m.valence < -0.10 || m.anchor === '哀' || m.anchor === '怒') return 'low';
    return 'calm';
  }

  function inferMoodLocal(text) {
    const clean = String(text || '').trim();
    const lexicon = [
      { phi: 45, w: 1.0, words: ['开心', '高兴', '愉快', '快乐', '雀跃', '兴奋', '惊喜', '幸福', '好消息', '哈哈', '笑得很开心', '明媚', '灿烂'] },
      { phi: 315, w: 0.9, words: ['平静', '安稳', '踏实', '放松', '轻松', '满足', '温暖', '惬意', '舒服', '散步', '微风', '桂花', '想念', '温柔'] },
      { phi: 135, w: 1.0, words: ['烦躁', '烦死了', '生气', '气愤', '焦虑', '崩溃', '着急', '火大', '吵架', '受不了', '压抑', '紧绷'] },
      { phi: 225, w: 1.05, words: ['撑不住', '难过', '低落', '失落', '委屈', '想哭', '痛哭', '孤单', '没翻页', '叹气', '沉重', '发愁', '疲惫', '累了', '下雨'] },
    ];
    let vx = 0, vy = 0, hits = 0;
    const evidence = [];
    for (const grp of lexicon) {
      const rad = (grp.phi * Math.PI) / 180;
      for (const word of grp.words) {
        if (clean.includes(word)) {
          const idx = clean.indexOf(word);
          const before = clean.slice(Math.max(0, idx - 2), idx);
          const negated = /(不|没|别)/.test(before) && word !== '没翻页';
          const dir = negated ? -0.45 : 1;
          vx += Math.cos(rad) * grp.w * dir;
          vy += Math.sin(rad) * grp.w * dir;
          hits++;
          if (evidence.length < 3 && !evidence.includes(word)) evidence.push(word);
        }
      }
    }
    const intense = /(很|好|太|非常|实在|真的|极其|有点|撑不住)/.test(clean) ? 0.14 : 0;
    let phi = 315;
    let r = 0.24;
    if (hits > 0 && (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05)) {
      phi = wrap360((Math.atan2(vy, vx) * 180) / Math.PI);
      r = clamp(0.46 + Math.min(0.32, hits * 0.10) + intense, 0.24, 0.88);
    } else if (clean.length > 0) {
      phi = 315;
      r = 0.26;
    }
    const phiMin = Math.round(wrap360(phi - 20));
    const phiMax = Math.round(wrap360(phi + 20));
    const rMin = Number(clamp(r - 0.13, 0.08, r - 0.05).toFixed(2));
    const rMax = Number(clamp(r + 0.13, r + 0.05, 0.96).toFixed(2));
    const m = moodFrom(phi, r);
    return {
      phi: Math.round(phi),
      r: Number(r.toFixed(2)),
      phiMin,
      phiMax,
      rMin,
      rMax,
      confidence: hits > 0 ? 0.72 : 0.45,
      evidence,
      rationale: evidence.length
        ? `端侧识别到「${evidence.join('、')}」，建议可参考拖动到「${m.label}」附近（${Math.round(rMin * 100)}%–${Math.round(rMax * 100)}%）。`
        : '当前描述语气偏平缓，建议从「温和满足 / 低强度」一带开始轻拖微调。',
      source: 'local',
    };
  }

  function sectorPath(phiMin, phiMax, rMin, rMax) {
    const rIn = clamp(rMin, 0.04, 0.94) * 47;
    const rOut = clamp(rMax, rMin + 0.04, 0.98) * 47;
    const toPt = (deg, radPx) => {
      const rad = (deg * Math.PI) / 180;
      return [50 + Math.cos(rad) * radPx, 50 - Math.sin(rad) * radPx];
    };
    const [ox1, oy1] = toPt(phiMin, rOut);
    const [ox2, oy2] = toPt(phiMax, rOut);
    const [ix2, iy2] = toPt(phiMax, rIn);
    const [ix1, iy1] = toPt(phiMin, rIn);
    const span = ((phiMax - phiMin) + 360) % 360;
    const large = span > 180 ? 1 : 0;
    return [
      `M ${ox1.toFixed(2)} ${oy1.toFixed(2)}`,
      `A ${rOut.toFixed(2)} ${rOut.toFixed(2)} 0 ${large} 0 ${ox2.toFixed(2)} ${oy2.toFixed(2)}`,
      `L ${ix2.toFixed(2)} ${iy2.toFixed(2)}`,
      `A ${rIn.toFixed(2)} ${rIn.toFixed(2)} 0 ${large} 1 ${ix1.toFixed(2)} ${iy1.toFixed(2)}`,
      'Z',
    ].join(' ');
  }

  function mount(opts) {
    const container = typeof opts.container === 'string' ? document.querySelector(opts.container) : opts.container;
    if (!container) return null;

    let current = opts.initialMood ? moodFrom(opts.initialMood.phi, opts.initialMood.r) : null;
    let aiRange = null;
    let busy = false;
    const idPrefix = opts.idPrefix || ('mw_' + Math.random().toString(36).slice(2, 7));

    container.innerHTML =
      `<div class="mwShell" data-mood-aura="">
        <div class="mwWheelCol">
          <div class="mwWheel" role="slider" tabindex="0"
               aria-label="心情轮盘：拖动选定情绪方向与强弱，也可按方向键微调"
               aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="未标注">
            <svg class="mwOverlay" viewBox="0 0 100 100" aria-hidden="true">
              <circle class="mwRingGuide" cx="50" cy="50" r="18"></circle>
              <circle class="mwRingGuide" cx="50" cy="50" r="34"></circle>
              <path class="mwAiSector" d="" hidden></path>
            </svg>
            ${ANCHORS.map((a) => {
              const rad = (a.phi * Math.PI) / 180;
              return `<span class="mwAnchor" style="left:${(50 + Math.cos(rad) * 34).toFixed(1)}%;top:${(50 - Math.sin(rad) * 34).toFixed(1)}%"><i style="background:${a.hex}"></i>${a.key}</span>`;
            }).join('')}
            <div class="mwHandle" hidden></div>
          </div>
        </div>
        <div class="mwCtrlCol">
          <div class="mwTopRow">
            <div class="mwReadoutWrap">
              <span class="mwDot"></span>
              <span class="mwReadout">未标注 · 拖动轮盘或请 AI 理解</span>
            </div>
            <button type="button" class="link mwClearBtn" hidden>不标了</button>
          </div>
          <div class="mwSliderWrap">
            <div class="mwSlider" role="slider" tabindex="0"
                 aria-label="心情强度滑轨" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
              <div class="mwAiBand" hidden></div>
              <div class="mwSliderFill"></div>
              <div class="mwSliderHandle" hidden></div>
            </div>
            <div class="mwScaleLabels"><span>淡 / 平静</span><span>适中</span><span>强烈</span></div>
          </div>
          <div class="mwAiRow">
            <button type="button" class="btn primary sm mwAiBtn" id="${idPrefix}AiMoodBtn"
                    aria-describedby="${idPrefix}AiMoodPrivacy"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/></svg> <span>AI 理解心情（给参考范围）</span></button>
            <p class="mwAiPrivacy" id="${idPrefix}AiMoodPrivacy">联网时，点击后会将当前文字、场景类型和口述者称呼（如有）发送给 DeepSeek，生成心情参考。你也可以直接在轮盘上手动选择。</p>
          </div>
          <div class="mwAiTip" hidden></div>
        </div>
      </div>`;

    const shell = container.querySelector('.mwShell');
    const wheel = container.querySelector('.mwWheel');
    const sector = container.querySelector('.mwAiSector');
    const handle = container.querySelector('.mwHandle');
    const dot = container.querySelector('.mwDot');
    const readout = container.querySelector('.mwReadout');
    const clearBtn = container.querySelector('.mwClearBtn');
    const slider = container.querySelector('.mwSlider');
    const aiBand = container.querySelector('.mwAiBand');
    const sliderFill = container.querySelector('.mwSliderFill');
    const sliderHandle = container.querySelector('.mwSliderHandle');
    const aiBtn = container.querySelector('.mwAiBtn');
    const aiTip = container.querySelector('.mwAiTip');

    function getAuraEl() {
      if (!opts.auraTarget) return shell;
      return typeof opts.auraTarget === 'string' ? document.querySelector(opts.auraTarget) : opts.auraTarget;
    }

    function syncVisual() {
      const auraEl = getAuraEl();
      if (!current) {
        handle.hidden = true;
        sliderHandle.hidden = true;
        sliderFill.style.width = '0%';
        dot.style.background = '#c9cdd2';
        readout.textContent = '未标注 · 拖动轮盘或请 AI 理解';
        clearBtn.hidden = true;
        wheel.setAttribute('aria-valuenow', '0');
        wheel.setAttribute('aria-valuetext', '未标注');
        slider.setAttribute('aria-valuenow', '0');
        shell.dataset.moodAura = '';
        if (auraEl && auraEl !== shell) auraEl.removeAttribute('data-mood-aura');
      } else {
        const pct = Math.round(current.r * 100);
        const rad = (current.phi * Math.PI) / 180;
        const hx = 50 + Math.cos(rad) * current.r * 47;
        const hy = 50 - Math.sin(rad) * current.r * 47;
        handle.hidden = false;
        handle.style.left = hx.toFixed(2) + '%';
        handle.style.top = hy.toFixed(2) + '%';
        handle.style.background = current.color;

        sliderHandle.hidden = false;
        sliderHandle.style.left = pct + '%';
        sliderHandle.style.background = current.color;
        sliderFill.style.width = pct + '%';
        sliderFill.style.background = current.color;

        dot.style.background = current.color;
        readout.innerHTML = `<b>${escapeHtml(current.anchor)} · ${escapeHtml(current.anchorName)}</b> · ${pct}% 强度`;
        clearBtn.hidden = false;
        wheel.setAttribute('aria-valuenow', String(pct));
        wheel.setAttribute('aria-valuetext', `${current.label} ${pct}%`);
        slider.setAttribute('aria-valuenow', String(pct));

        const aura = moodAuraKey(current);
        shell.dataset.moodAura = aura;
        if (auraEl && auraEl !== shell) auraEl.setAttribute('data-mood-aura', aura);
        document.documentElement.style.setProperty('--mood-col', current.color);
      }

      if (aiRange) {
        sector.setAttribute('d', sectorPath(aiRange.phiMin, aiRange.phiMax, aiRange.rMin, aiRange.rMax));
        sector.hidden = false;
        const leftPct = clamp(aiRange.rMin * 100, 0, 96);
        const rightPct = clamp(aiRange.rMax * 100, leftPct + 4, 100);
        aiBand.style.left = leftPct.toFixed(1) + '%';
        aiBand.style.width = (rightPct - leftPct).toFixed(1) + '%';
        aiBand.hidden = false;

        const suggestedMood = moodFrom(aiRange.phi, aiRange.r);
        const srcText = aiRange.source === 'deepseek' ? 'DeepSeek 情感模型' : '端侧情感模型（离线可用）';
        const evHtml = (aiRange.evidence || []).length
          ? `<div class="mwEvidence">依据：${aiRange.evidence.map((e) => `<span>“${escapeHtml(e)}”</span>`).join('')}</div>`
          : '';
        aiTip.innerHTML =
          `<div class="mwAiHead"><span class="mwAiBadge">${escapeHtml(srcText)}</span>` +
          `<b>建议范围：${escapeHtml(suggestedMood.anchor)}·${escapeHtml(suggestedMood.anchorName)}（${Math.round(aiRange.rMin * 100)}%–${Math.round(aiRange.rMax * 100)}%）</b></div>` +
          evHtml +
          `<p class="mwAiReason">${escapeHtml(aiRange.rationale || '')}（拖动轮盘或滑轨可随时精调）</p>`;
        aiTip.hidden = false;
      } else {
        sector.hidden = true;
        aiBand.hidden = true;
        aiTip.hidden = true;
        aiTip.innerHTML = '';
      }
    }

    function setMood(phi, r, silent) {
      current = moodFrom(phi, r);
      syncVisual();
      if (!silent && typeof opts.onChange === 'function') opts.onChange(current);
      return current;
    }

    function clear(silent) {
      current = null;
      syncVisual();
      if (!silent && typeof opts.onClear === 'function') opts.onClear();
    }

    function clearAi() {
      aiRange = null;
      syncVisual();
    }

    function updateFromWheelEvent(e) {
      const rect = wheel.getBoundingClientRect();
      if (!rect.width) return;
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const dist = Math.sqrt(dx * dx + dy * dy);
      const phi = wrap360((Math.atan2(-dy, dx) * 180) / Math.PI);
      const r = clamp(dist / ((rect.width / 2) * 0.94), 0.08, 0.98);
      setMood(phi, r);
    }

    function updateFromSliderEvent(e) {
      const rect = slider.getBoundingClientRect();
      if (!rect.width) return;
      const r = clamp((e.clientX - rect.left) / rect.width, 0.08, 0.98);
      const phi = current ? current.phi : (aiRange ? aiRange.phi : 315);
      setMood(phi, r);
    }

    wheel.addEventListener('pointerdown', (e) => {
      try { wheel.setPointerCapture(e.pointerId); } catch {}
      updateFromWheelEvent(e);
      wheel.onpointermove = updateFromWheelEvent;
    });
    wheel.addEventListener('pointerup', () => { wheel.onpointermove = null; });
    wheel.addEventListener('pointercancel', () => { wheel.onpointermove = null; });
    wheel.addEventListener('keydown', (e) => {
      const base = current || { phi: 315, r: 0.42 };
      let phi = base.phi, r = base.r;
      if (e.key === 'ArrowLeft') { e.preventDefault(); phi = wrap360(phi + 15); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); phi = wrap360(phi - 15); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); r = clamp(r + 0.08, 0.08, 0.98); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); r = clamp(r - 0.08, 0.08, 0.98); }
      else return;
      setMood(phi, r);
    });

    slider.addEventListener('pointerdown', (e) => {
      try { slider.setPointerCapture(e.pointerId); } catch {}
      updateFromSliderEvent(e);
      slider.onpointermove = updateFromSliderEvent;
    });
    slider.addEventListener('pointerup', () => { slider.onpointermove = null; });
    slider.addEventListener('pointercancel', () => { slider.onpointermove = null; });
    slider.addEventListener('keydown', (e) => {
      const baseR = current ? current.r : 0.45;
      const basePhi = current ? current.phi : (aiRange ? aiRange.phi : 315);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); setMood(basePhi, clamp(baseR - 0.06, 0.08, 0.98)); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); setMood(basePhi, clamp(baseR + 0.06, 0.08, 0.98)); }
    });

    clearBtn.onclick = () => clear(false);

    aiBtn.onclick = async () => {
      if (busy) return;
      const rawText = typeof opts.getText === 'function' ? String(opts.getText() || '').trim() : '';
      if (!rawText) {
        if (typeof opts.onEmptyText === 'function') opts.onEmptyText();
        return;
      }
      busy = true;
      aiBtn.disabled = true;
      const prevLabel = aiBtn.textContent;
      aiBtn.textContent = 'AI 正在体会这段文字…';

      let result = null;
      const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 5500) : null;
      try {
        const speaker = typeof opts.getSpeaker === 'function' ? opts.getSpeaker() : undefined;
        const resp = await fetch('/api/lumina/infer-mood', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: rawText, context: opts.context || 'journal', speaker }),
          signal: ctrl ? ctrl.signal : undefined,
        });
        if (!resp.ok) throw new Error('HTTP ' + resp.status);
        result = await resp.json();
      } catch {
        result = inferMoodLocal(rawText);
      } finally {
        if (timer) clearTimeout(timer);
      }

      aiRange = result;
      busy = false;
      aiBtn.disabled = false;
      aiBtn.textContent = prevLabel;
      setMood(result.phi, result.r);
    };

    syncVisual();

    return {
      setMood,
      clear,
      clearAi,
      getMood: () => current,
      getAiRange: () => aiRange,
    };
  }

  global.LuminaMoodWheel = {
    mount,
    moodFrom,
    moodAuraKey,
    inferMoodLocal,
  };
})(window);
