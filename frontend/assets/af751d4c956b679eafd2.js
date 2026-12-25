
/* 光影志 · 前端模型客户端与离线确定性规则兜底层
 * ------------------------------------------------------------------
 * 线上与容器部署经 /api/lumina/* 对接服务端多模型路由（DeepSeek-V4.1-Flash / MiniCPM-V-4.7 / SenseVoice / MiniMax TTS）；
 * 当用户主动切换离线模式或网络断开时，自动平滑回退至下方本地确定性规则引擎：
 *
 *   observe({ thumb, stats })  ->  facts 对象（字段与 mock 完全一致）
 *   write({ facts, mood, note, extra, stage }) -> string
 *
 * 真实实现里：
 *   observe  = 把 thumb（dataURL，256px）发给多模态模型，要求返回 JSON：
 *              { scene, light, subjects[], absence[], text_spans[], conf }
 *              服务端用 Zod 校验，失败重试 1 次，缺字段填 null（不要抛错）
 *   write    = 文本模型，stage='draft' 出 2–4 句描述，stage='memory' 出 3 个候选
 *   textReply({ turns, mood }) -> { reply, question }
 *              reply 承接一句；question 可空，问过的不再问
 *   textIntegrate({ turns, mood }) -> { text }
 *              只用用户说过的话整理，不添加画面事实
 *   photoQuestion({ facts, mood, note }) -> string
 *              照片入口只问一句，且不问画面里有什么
 * 密钥只能放在服务端（Next.js Route Handler / 你们已有的后端），不要进前端
 * ------------------------------------------------------------------ */

(function (global) {
  'use strict';

  const apiBase = (location.protocol === 'file:' || ['5173', '5500', '8080'].includes(location.port))
    ? 'http://127.0.0.1:3000'
    : '';
  const actualCalls = [];
  let activeRequestController = new AbortController();
  const nativeFetch = global.fetch.bind(global);
  function readActiveDeviceHeaders() {
    try {
      const h = window.LuminaPassport?.getDeviceAuthHeader?.();
      if (h && h['X-Lumina-Device-Token']) return { 'X-Lumina-Device-Token': h['X-Lumina-Device-Token'] };
    } catch (e) {}
    try {
      const demoTok = sessionStorage.getItem('lumina_demo_token');
      if (demoTok && demoTok.length >= 20) return { 'X-Lumina-Device-Token': demoTok };
    } catch (e) {}
    return {};
  }
  async function trackedFetch(url, options) { const entry={endpoint:String(url),startedAt:Date.now(),status:null}; actualCalls.push(entry); const authHeaders=readActiveDeviceHeaders(); const mergedHeaders={...authHeaders,...(options?.headers||{})}; try { const response=await nativeFetch(url,{...options,headers:mergedHeaders,signal:options?.signal || activeRequestController.signal}); entry.status=response.status; return response; } catch(e) { entry.status='network_error'; throw e; } }
  const cfg = {
    mode: 'http',                    // 接入真实后端
    endpoint: apiBase + '/api/lumina',
  };

  /* ---------- 小工具 ---------- */
  function hash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }
  function pick(arr, seed) { return arr[seed % arr.length]; }
  function hourOf(iso) { return new Date(iso).getHours(); }

  function timeWord(h) {
    if (h < 5) return '深夜';
    if (h < 8) return '清早';
    if (h < 11) return '上午';
    if (h < 14) return '中午';
    if (h < 17) return '下午';
    if (h < 19) return '傍晚';
    if (h < 23) return '夜里';
    return '深夜';
  }

  /* ---------- 观察：由图像统计推断事实（演示用） ----------
   * 真实模型看到的是像素；这里只拿到统计量，所以结论必然粗糙
   * 但字段形状与真实输出一致，前端不用改 */
  function observe({ stats, iso }) {
    const s = stats || {};
    const b = s.brightness == null ? 0.5 : s.brightness;
    const sat = s.saturation == null ? 0.4 : s.saturation;
    const h = hourOf(iso);
    const seed = hash(iso + '|' + Math.round(b * 100));

    const isNight = h >= 21 || h < 5;
    const isDusk = h >= 17 && h < 20;

    let scene, light;
    if (isNight) {
      if (b < 0.35) { scene = '夜里的街道'; light = '路灯把地面照出一块亮'; }
      else { scene = '夜里的室内'; light = '只有一处人工光源'; }
    } else if (isDusk && b < 0.62) {
      scene = '傍晚的街道'; light = '天光将尽，路灯刚亮';
    } else if (b > 0.72) {
      scene = '白天的窗外'; light = '光很足，几乎没有影子';
    } else if (sat < 0.14) {
      scene = '阴天的室外'; light = '均匀的灰白天光';
    } else if (sat > 0.5) {
      scene = '有颜色的角落'; light = '颜色比光线更抢眼';
    } else {
      scene = '室内的一角'; light = '光源在侧面，明暗过渡很缓';
    }

    const pool = {
      '夜里的街道': ['路灯', '停着的自行车', '关了的店门'],
      '夜里的室内': ['一盏台灯', '摊开的书', '半杯水'],
      '傍晚的街道': ['路灯', '停着的自行车', '远处的云'],
      '白天的窗外': ['树影', '楼与楼之间的天空', '晾着的衣服'],
      '阴天的室外': ['湿掉的地面', '一把伞', '路沿'],
      '有颜色的角落': ['一块布', '墙上的画', '摆件'],
      '室内的一角': ['桌角', '椅子', '窗台'],
    }[scene] || ['桌面'];

    const subjects = [pick(pool, seed), pick(pool, seed + 7)].filter((v, i, a) => a.indexOf(v) === i);
    const absence = [];
    if (b < 0.3 || seed % 3 === 0) absence.push('画面里没有人');
    if (seed % 5 === 0) absence.push('桌上只有一副碗筷');

    return {
      scene: scene,
      time: timeWord(h),
      light: light,
      subjects: subjects,
      absence: absence,
      text_spans: [],
      palette: s.palette || [],
      brightness: Number(b.toFixed(2)),
      saturation: Number(sat.toFixed(2)),
      conf: 0.55 + (seed % 30) / 100,
    };
  }

  /* ---------- 写作：两段式 ---------- */
  function joinSent(list) {
    return list.filter(Boolean).join('，').replace(/，+/g, '，').replace(/\s+/g, ' ').trim();
  }

  function clean(s) {
    return String(s == null ? '' : s).replace(/[！？\s]+$/, '');
  }

  function sentence(s) {
    const t = clean(s);
    return t || '';
  }

  function draftFor({ facts, mood, note }) {
    const t = facts.time || '';
    const scene = facts.scene || '一个角落';
    const light = facts.light || '';
    const sub = (facts.subjects || []).slice(0, 2).join('和');
    const abs = (facts.absence || [])[0];

    const parts = [];
    if (note) parts.push(sentence(note));
    parts.push(sentence((t ? t + '，' : '') + scene));
    if (light) parts.push(sentence(light));
    if (sub) parts.push(sentence(sub + '在画面里'));
    if (abs && parts.length < 4) parts.push(sentence(abs));
    return joinSent(parts.slice(0, 4));
  }

  const MEM_TPL = {
    // 承接事实 + 用户原话；不出现“治愈/拥抱/温柔以待”等词
    a: (f, note, extra, seed) => {
      const sub = (f.subjects || [])[0] || '它';
      const first = note ? sentence(note) : sentence((f.time ? f.time + '，' : '') + (f.scene || '那会儿'));
      const second = sentence(sub + '一直在那儿');
      const third = extra ? sentence(extra) : '我坐了一会儿';
      return joinSent([first, second, third]);
    },
    b: (f, note, extra, seed) => {
      const sub = (f.subjects || [])[0] || '它';
      const first = sentence('回来的时候，' + (f.scene || '屋里') + '还是那个样子');
      const second = sentence(extra || '我看着' + sub + '，没想什么');
      const third = note ? sentence(note) : '';
      return joinSent([first, second, third]);
    },
    c: (f, note, extra, seed) => {
      const sub = (f.subjects || [])[0] || '它';
      const first = note ? sentence(note) : '说不上好，也说不上不好';
      const second = sentence(extra || sub + '在，我也在');
      const third = '这一天就这么过去了';
      return joinSent([first, second, third]);
    },
  };

  function memoryFor({ facts, mood, note, extra, variant }) {
    const key = ['a', 'b', 'c'][variant % 3];
    return MEM_TPL[key](facts, note || '', extra || '', variant);
  }

  /* ---------- 文字记录：可以一直聊下去 ----------
   * 规则只做两件事：接一句；在素材还少、且没问过的时候问一句。
   * 不分析、不劝、不添加用户没说过的事实。 */
  function turnText(turns) {
    return (Array.isArray(turns) ? turns : [])
      .filter((t) => t && t.role === 'me')
      .map((t) => String(t.text == null ? '' : t.text).trim())
      .filter(Boolean);
  }

  function askedQuestions(turns) {
    return (Array.isArray(turns) ? turns : [])
      .filter((t) => t && t.role === 'it' && t.question)
      .map((t) => t.question);
  }

  function textReply({ turns, mood }) {
    const mine = turnText(turns);
    const last = mine[mine.length - 1] || '';
    const all = mine.join(' ');
    const turn = mine.length;
    const seed = hash(all + '|' + (mood && mood.phi != null ? mood.phi : 'x') + '|' + turn);
    const replies = [
      '我听着，你慢慢说',
      '嗯，这句我记住了',
      '这些不用写得更好，已经够了',
      '说出来的这些，比画面还清楚',
      '我在，接着说吧',
    ];

    const asked = askedQuestions(turns);
    const candidates = [];
    if (/会|班|公司|学校|课/.test(last)) candidates.push('散会之后，你去了哪儿');
    if (/饭|吃|喝|咖啡|茶/.test(last)) candidates.push('那顿饭，吃了多久');
    if (/家|屋|房间|窗/.test(last)) candidates.push('屋里还有别人吗');
    if (/路|街|车站|地铁|公交/.test(last)) candidates.push('那段路，你走了多久');
    candidates.push('后来呢', '那天还发生了什么', '当时在哪儿，还记得吗', '这句话，你想对谁说', '如果给这会儿留一个画面，会是什么');

    let question = '';
    if (turn <= 3 && last.length < 60) {
      question = candidates.find((q) => asked.indexOf(q) < 0) || '';
    } else if (last.length < 10) {
      question = '还有一点想说的吗';
      if (asked.indexOf(question) >= 0) question = '';
    }
    return { reply: pick(replies, seed), question: question };
  }

  function textIntegrated({ turns }) {
    const mine = turnText(turns);
    const picked = mine.length > 3
      ? [mine[0], mine[mine.length - 2], mine[mine.length - 1]]
      : mine;
    const parts = picked.map((s) => clean(s).replace(/[。；;]+$/, '')).filter(Boolean);
    // 收尾只用中性的说法：不引用光线、时辰，避免和用户已经写下的内容打架
    const closes = ['这些，先放在这里', '就这样，留在这里', '这一页，先写到这儿', '其余的，慢慢再说'];
    const close = pick(closes, hash(mine.join('|')));
    parts.push(close);
    return joinSent(parts.slice(0, 4));
  }

  function photoQuestion({ facts, mood, note }) {
    const n = String(note == null ? '' : note).trim();
    const seed = hash((facts && facts.scene || '') + '|' + (mood && mood.phi != null ? mood.phi : 'x') + '|' + n);
    const qs = [];
    if (n) qs.push('你刚才写的那句，后来呢');
    if (mood && mood.valence < -0.12) qs.push('要是愿意，说说这会儿心里最放不下的是什么');
    else if (mood && mood.valence > 0.15) qs.push('这一天里，有没有哪一刻想多留一会儿');
    qs.push('那会儿，你本来在做什么', '那天还有什么事，是你想留下的');
    return pick(qs, seed);
  }

  /* ---------- http 实现（骨架，接真实模型时补这里） ---------- */
  async function httpObserve(payload) {
    const r = await trackedFetch(cfg.endpoint + '/observe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: payload.thumb, iso: payload.iso }),
    });
    if (!r.ok) throw new Error('observe failed: ' + r.status);
    return await r.json(); // 后端需按同一 schema 返回
  }

  async function httpWrite(payload) {
    const r = await trackedFetch(cfg.endpoint + '/write', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!r.ok) throw new Error('write failed: ' + r.status);
    const j = await r.json();
    return j.text;
  }

  async function httpTextReply(payload) {
    const r = await trackedFetch(cfg.endpoint + '/text/reply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ turns: payload.turns, mood: payload.mood }),
    });
    if (!r.ok) throw new Error('text reply failed: ' + r.status);
    return await r.json(); // { reply, question }，缺字段按空串处理
  }

  async function httpTextIntegrate(payload) {
    if (!payload.onDelta) {
      const r = await trackedFetch(cfg.endpoint + '/text/integrate', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({turns:payload.turns,mood:payload.mood})});
      if (!r.ok) throw new Error('text integrate failed: '+r.status); return (await r.json()).text;
    }
    const response=await trackedFetch(cfg.endpoint+'/text/integrate/stream',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({turns:payload.turns,mood:payload.mood}),signal:payload.signal});
    if (!response.ok || !response.body) throw new Error('stream unavailable');
    const reader=response.body.getReader();const decoder=new TextDecoder();let pending='',text='',done=false;
    try {
      while(true){const chunk=await reader.read();if(chunk.done)break;pending+=decoder.decode(chunk.value,{stream:true});const frames=pending.split('\n\n');pending=frames.pop();
        for(const frame of frames){const line=frame.split('\n').find(l=>l.startsWith('data: '));if(!line)continue;const event=JSON.parse(line.slice(6));
          if(event.type==='sentence'){text+=(text?'\n':'')+event.text;payload.onDelta(text);}
          if(event.type==='done'){text=event.text;payload.onDelta(text);done=true;}
          if(frame.startsWith('event: error'))throw new Error(event.message);
        }
      }
      if(!done)throw new Error('incomplete stream');return text;
    } finally { await reader.cancel().catch(()=>{}); }
  }

  async function httpPhotoQuestion(payload) {
    const r = await trackedFetch(cfg.endpoint + '/photo/question', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ facts: payload.facts, mood: payload.mood, note: payload.note }),
    });
    if (!r.ok) throw new Error('photo question failed: ' + r.status);
    const j = await r.json();
    return j.question || '';
  }

  let lastFallbackAt = 0;
  function localFallback(message) { if (Date.now()-lastFallbackAt>8000) { global.LuminaUI?.toast?.(message); lastFallbackAt=Date.now(); } }
  function safeLocalText(payload) {
    const user=[payload.note,payload.extra].filter(Boolean).map(String).map((s)=>s.trim()).filter(Boolean);
    return user.join('\n');
  }
  /* ---------- 对外 ---------- */
  global.Providers = {
    cfg: cfg,
    trace() { return { calls:actualCalls.length, requests:actualCalls.map(c=>({...c})), tools:[] }; },
    resetTrace() { activeRequestController.abort(); activeRequestController=new AbortController(); actualCalls.length=0; },
    cancel() { activeRequestController.abort(); },
    async observe(payload) {
      if (cfg.mode === 'http') {
        try { return await httpObserve(payload); }
        catch (e) { if(e?.name==='AbortError')throw e; localFallback('AI 暂时不可用，当前保留原话或使用本地整理。'); console.warn('[Lumina] observe http failed, using local fallback', e); }
      }
      await new Promise((r) => setTimeout(r, 260)); // 模拟一次网络往返
      return { scene:'未能读取画面', time:'', light:'', subjects:[], absence:[], text_spans:[], palette:payload.stats?.palette||[], brightness:payload.stats?.brightness??0.5, saturation:payload.stats?.saturation??0.5, conf:0 };
    },
    async draft(payload) {
      if (cfg.mode === 'http') {
        try { return await httpWrite({ ...payload, stage: 'draft' }); }
        catch (e) { if(e?.name==='AbortError')throw e; localFallback('AI 写稿暂时繁忙，可先写下你的原话或稍后重试。'); console.warn('[Lumina] draft http failed, using local fallback', e); }
      }
      await new Promise((r) => setTimeout(r, 320));
      return safeLocalText(payload) || '画面细节已提取，可以补充一句你此刻的感受。';
    },
    async memory(payload) {
      if (cfg.mode === 'http') {
        const list = [];
        for (let i = 0; i < 3; i++) {
          if (i > 0) await new Promise((r) => setTimeout(r, 360));
          for (let att = 0; att < 2; att++) {
            try {
              const txt = await httpWrite({ ...payload, stage: 'memory', variant: i });
              if (txt && String(txt).trim() && !String(txt).includes('照片分析（尚待核对）')) {
                if (!list.includes(txt)) list.push(txt);
              }
              break;
            } catch (err) {
              if (err?.name === 'AbortError') throw err;
              if (att === 0) await new Promise((r) => setTimeout(r, 1200));
            }
          }
        }
        if (list.length > 0) return list;
        localFallback('AI 写稿暂时繁忙，未生成占位假句；可点重试或保存自己的原话。');
        throw new Error('ai_write_unavailable');
      }
      await new Promise((r) => setTimeout(r, 380));
      const cleanUser = safeLocalText(payload);
      return cleanUser ? [cleanUser] : [];
    },
    async textReply(payload) {
      if (cfg.mode === 'http') {
        try { return await httpTextReply(payload); }
        catch (e) { if(e?.name==='AbortError')throw e; localFallback('AI 暂时不可用，当前保留原话或使用本地整理。'); console.warn('[Lumina] text reply http failed, using local fallback', e); }
      }
      await new Promise((r) => setTimeout(r, 320));
      return { reply:'你写下的是：'+(payload.turns||[]).filter(t=>t.role==='me').slice(-1).map(t=>t.text).join(''), question:'' };
    },
    async textIntegrate(payload) {
      if (cfg.mode === 'http') {
        try { return await httpTextIntegrate(payload); }
        catch (e) { if(e?.name==='AbortError')throw e; localFallback('AI 暂时不可用，当前保留原话或使用本地整理。'); console.warn('[Lumina] text integrate http failed, using local fallback', e); }
      }
      await new Promise((r) => setTimeout(r, 360));
      return { text: (payload.turns||[]).filter(t=>t.role==='me').map(t=>t.text).join('\n') };
    },
    async photoQuestion(payload) {
      if (cfg.mode === 'http') {
        try { return await httpPhotoQuestion(payload); }
        catch (e) { if(e?.name==='AbortError')throw e; localFallback('AI 暂时不可用，当前保留原话或使用本地整理。'); console.warn('[Lumina] photo question http failed, using local fallback', e); }
      }
      await new Promise((r) => setTimeout(r, 220));
      return '';
    },
  };
})(window);

/* ===== 新版：旧版数据与流程接到五屏 ===== */
/* 光影志 · 新版单文件
 * 界面：已批准的三段式预览（封面 → 首页 → 记录 → 回看 → 档案）
 * 功能：沿用旧版 demo/app.js —— localStorage、30 条示例、导入导出、减少动效、
 *       运行状态、照片流程、文字流程、详情/删除、时间线/日历/筛选、聊着找。
 */
(function () {
  'use strict';

  /* ================= 常量 ================= */
  const ANCHORS = [
    { phi: 45, key: '喜', name: '雀跃', hex: '#f2cf96' },
    { phi: 135, key: '怒', name: '烦躁', hex: '#e7b0ad' },
    { phi: 225, key: '哀', name: '低落', hex: '#b6c6d5' },
    { phi: 315, key: '乐', name: '满足', hex: '#b3d6c1' },
  ];
  const CENTER = '#fbfcf9';
  const KEY = 'lumina.records.v3';

  /* ================= 状态 ================= */
  const S = {
    step: 1, shape: 'ring', mode: 'photo',
    full: null, thumb: null, stats: null,
    mood: null, note: '', facts: null, draft: '', extra: '',
    photoQ: '', photoA: '',
    cands: [], picked: -1, ownCandText: '', iso: null,
    filter: 'all', period: '30',
    cal: null,           // 日历当前月份 {y, m}
    day: null,
    scene: null,           // 只看某一天（YYYY-MM-DD）
    keepFilter: false,
    view: 'cover',
    reviewTab: 'chat',
    archiveTab: 'analysis',
    arc: 'timeline',
    rp: 'month',         // 回看：上周 / 上月 / 今年 / 全部
    ap: '30',            // 数据分析：近 30 天 / 今年 / 全部
  };

  let recordGeneration = 0;
  let textIntegrationController = null;
  const T = {
    mood: null, t: null, phi: null, note: '', chat: [], busy: false,
    integrated: '', pick: 'integrated', iso: null,
  };

  const R = {
    turns: [],
    filters: { from: null, to: null, timeLabel: '', mood: null, keywords: [], negative: [] },
  };

  const NEUTRAL_MOOD = {
    phi: null, r: 0, valence: 0, arousal: 0, anchor: '', label: '未标注',
    color: '#c9cdd2', unmarked: true,
  };

  const DAY = 86400000;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  /* 种子缩略图：photo/ 里的 12 张写实照片，构建时内嵌成 900x506 的 WebP（不联网） */
  const SEED_THUMBS = {
    rain: '/assets/03bf75e8a2267d34a8d7.webp',
    book: '/assets/0d1db6a8fd280b056132.webp',
    toast: '/assets/53f3f9e55cabbf934b31.webp',
    windowPlants: '/assets/7bef08ba87cccbd178b9.webp',
    tea: '/assets/79fc4db679646f01a963.webp',
    dinner: '/assets/b4a0c67a9362bd04b896.webp',
    bread: '/assets/b3fe7229da6c321a34fd.webp',
    leaves: '/assets/c6a424236bf4db98f308.webp',
    lamp: '/assets/689a0666f6c00de6196f.webp',
    dew: '/assets/a7d52a4d14ced8f2ead3.webp',
    fruit: '/assets/030c294fa7e4c01e802b.webp',
    plant: '/assets/ec42be1768c34558e0b2.webp'
  };

  /* ================= 小工具 ================= */
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { t.classList.remove('on'); }, 2300);
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function emptyState(text, action, label) {
    return '<div class="empty"><p>' + escapeHtml(text) + '</p>' +
      (action ? '<div class="emptyActions"><button class="emptyAct" type="button" data-empty="' +
        action + '">' + escapeHtml(label) + '</button></div>' : '') +
      '</div>';
  }

  function bindEmpty(el) {
    Array.from(el.querySelectorAll('[data-empty]')).forEach((b) => {
      b.onclick = () => {
        const a = b.dataset.empty;
        if (a === 'photo') openSheet('photo');
        if (a === 'text') openTextSheet();
        if (a === 'seed') seed();
        if (a === 'records') { S.day = null; S.filter = 'all'; showView('archive'); }
        if (a === 'review') showView('review');
        if (a === 'cover') backToCover();
      };
    });
  }

  function unique(list) { return list.filter((x, i, a) => x && a.indexOf(x) === i); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function sod(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function dayKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function md(d) { return (d.getMonth() + 1) + '.' + pad2(d.getDate()); }
  function cnmd(d) { return (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日'; }
  function weekdayCN(d) { return '日一二三四五六'[d.getDay()]; }

  /* ================= 存储 ================= */
  const store = {
    read() { if (window.LuminaRecords) return window.LuminaRecords.list(); try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } },
    async ready() { if (!window.LuminaRecords) throw new Error('本地数据库还未准备好，请稍后再试'); await window.LuminaRecords.ready; },
    async write(list, deletedIds = []) {
      try { await store.ready(); await window.LuminaRecords.replace(list, { deletedIds }); return true; }
      catch (e) { toast('未能保存，本地原有记录没有改动。请重试。'); console.error('[Lumina] record write failed', e); return false; }
    },
    async add(rec) { try { await store.ready(); } catch { toast('本地数据库还未准备好，请稍后再试'); return false; } const l = store.read(); l.unshift(rec); return store.write(l); },
    async remove(id) { return store.write(store.read().filter((r) => r.id !== id), [id]); },
  };

  /* ================= 颜色与心情 ================= */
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

  function moodFrom(phi, r) {
    phi = ((phi % 360) + 360) % 360;
    r = Math.max(0, Math.min(1, r));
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
      return d < best.d ? { d: d, a: a } : best;
    }, { d: 999, a: ANCHORS[0] }).a;

    const strength = r < 0.16 ? '说不上来' : r < 0.42 ? '很轻' : r < 0.72 ? '中等' : '强烈';
    return {
      phi: phi, r: r, valence: valence, arousal: arousal,
      anchor: nearest.key, anchorName: nearest.name, color: color,
      label: r < 0.16 ? '平静 · 说不清' : '偏' + nearest.name + '·' + strength,
    };
  }

  function faceSVG(v, a, size, color) {
    const open = 0.55 + 0.5 * Math.max(-0.4, a);
    const bulge = 0.13 * v;
    const brow = -10 * Math.max(0, a) * Math.max(0, -v);
    return `<svg width="${size}" height="${size}" viewBox="-0.5 -0.5 1 1" aria-hidden="true">
      <circle cx="0" cy="0" r="0.47" fill="${color}" stroke="rgba(26,29,34,.22)" stroke-width="0.012"/>
      <ellipse cx="-0.19" cy="-0.10" rx="0.045" ry="${(0.045 * open).toFixed(3)}" fill="#252b34"/>
      <ellipse cx="0.19" cy="-0.10" rx="0.045" ry="${(0.045 * open).toFixed(3)}" fill="#252b34"/>
      <g stroke="#252b34" stroke-width="0.02" stroke-linecap="round">
        <line x1="-0.25" y1="-0.23" x2="-0.13" y2="-0.23" transform="rotate(${brow} -0.19 -0.23)"/>
        <line x1="0.13" y1="-0.23" x2="0.25" y2="-0.23" transform="rotate(${-brow} 0.19 -0.23)"/>
      </g>
      <path d="M-0.15 0.14 Q0 ${(0.14 + bulge * 2.2).toFixed(3)} 0.15 0.14"
            fill="none" stroke="#252b34" stroke-width="0.026" stroke-linecap="round"/>
    </svg>`;
  }

  /* ================= 图像 ================= */
  function loadImage(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); res(img); };
      img.onerror = rej;
      img.src = url;
    });
  }
  function drawScaled(img, maxEdge) {
    const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.width * scale));
    c.height = Math.max(1, Math.round(img.height * scale));
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return c;
  }
  function analyse(canvas) {
    const data = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    let sb = 0, ss = 0, n = 0;
    const pts = [];
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      sb += 0.299 * r + 0.587 * g + 0.114 * b;
      ss += mx === 0 ? 0 : (mx - mn) / mx;
      n++;
      if (i % 16 === 0) pts.push([r, g, b]);
    }
    return { brightness: sb / n / 255, saturation: ss / n, palette: kmeans(pts, 5) };
  }
  function kmeans(points, k) {
    if (!points.length) return ['#8b9299'];
    const c = [];
    for (let i = 0; i < k; i++) c.push(points[Math.floor((points.length * (i + 0.5)) / k)]);
    for (let it = 0; it < 8; it++) {
      const sums = Array.from({ length: k }, () => [0, 0, 0, 0]);
      points.forEach((p) => {
        let best = 0, bd = Infinity;
        for (let j = 0; j < k; j++) {
          const dr = p[0] - c[j][0], dg = p[1] - c[j][1], db = p[2] - c[j][2];
          const d = dr * dr + dg * dg + db * db;
          if (d < bd) { bd = d; best = j; }
        }
        sums[best][0] += p[0]; sums[best][1] += p[1]; sums[best][2] += p[2]; sums[best][3]++;
      });
      for (let j = 0; j < k; j++) if (sums[j][3]) {
        c[j] = [sums[j][0] / sums[j][3], sums[j][1] / sums[j][3], sums[j][2] / sums[j][3]];
      }
    }
    return c.map((x) => rgb2hex(x[0], x[1], x[2]));
  }

  /* ================= 日期 ================= */
  function fmt(iso) {
    const d = new Date(iso);
    return {
      d: d.getDate(), m: d.getMonth() + 1, y: d.getFullYear(),
      hm: pad2(d.getHours()) + ':' + pad2(d.getMinutes()),
      full: d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日',
      key: dayKey(d),
      h: d.getHours(),
    };
  }

  /* ================= 记录类型与占位 ================= */
  function kindOf(r) { return r.kind || (r.thumb ? 'photo' : 'text'); }
  function moodOf(r) { return r.mood || NEUTRAL_MOOD; }
  function dayMood(recs) {
    const marked = recs.find((r) => r.mood);
    return moodOf(marked || recs[0]);
  }
  function recFacts(r) { return kindOf(r) === 'photo' ? r.facts : null; }
  function recText(r) {
    if (r.final || r.draft || r.note) return r.final || r.draft || r.note || '';
    if (Array.isArray(r.oralStories) && r.oralStories.length) {
      const s = r.oralStories[0];
      return '[' + (s.speaker || '家人') + '口述] ' + (s.note || s.answers?.vivid || s.answers?.whoTook || '');
    }
    return '';
  }
  function recBlob(r) {
    const f = recFacts(r) || {};
    const chat = (r.chat || []).map((t) => t.text).join(' ');
    const oral = (r.oralStories || []).map((s) => [s.speaker, s.recordedAt, s.note, s.answers?.whoTook, s.answers?.whoElse, s.answers?.vivid].join(' ')).join(' ');
    return [r.final, r.draft, r.note, r.reply, chat, oral, f.scene, (f.subjects || []).join('')].join(' ');
  }
  function rowMedia(r) {
    const k = kindOf(r);
    if (r.thumb && (k === 'photo' || k === 'oral')) return '<span class="hthumb"><img src="' + r.thumb + '" alt=""></span>';
    if (k === 'oral') return '<span class="hthumb hthumb--text" aria-hidden="true">口</span>';
    return '<span class="hthumb hthumb--text" aria-hidden="true">“</span>';
  }
  function hitMedia(r) {
    const k = kindOf(r);
    if (r.thumb && (k === 'photo' || k === 'oral')) return '<img src="' + r.thumb + '" alt="">';
    if (k === 'oral') return '<div class="hitLetter" aria-hidden="true">口</div>';
    return '<div class="hitLetter" aria-hidden="true">“</div>';
  }

  /* ================= 视图切换 ================= */
  const INTRO_SEEN_KEY = 'lumina_intro_seen_v1';
  const MOTION_PREF_KEY = 'lumina_reduce_motion_v1';
  const TEXT_DRAFT_KEY = 'lumina_draft_text_v1';
  const LARGE_TEXT_PREF_KEY = 'lumina_large_text_v1';

  function isLargeTextEnabled() {
    if (document.documentElement.classList.contains('lumina-large-text')) return true;
    try { return localStorage.getItem(LARGE_TEXT_PREF_KEY) === '1'; } catch (e) { return false; }
  }
  function setLargeTextMode(on, opts) {
    const enabled = Boolean(on);
    document.documentElement.classList.toggle('lumina-large-text', enabled);
    const btn = document.querySelector('[data-act="large-text"]');
    if (btn) btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    const ltState = document.getElementById('menuLargeTextState');
    if (ltState) { ltState.textContent = enabled ? '已开启' : '关'; ltState.classList.toggle('on', enabled); }
    try { localStorage.setItem(LARGE_TEXT_PREF_KEY, enabled ? '1' : '0'); } catch (e) {}
    window.dispatchEvent(new CustomEvent('lumina:large-text-changed', { detail: { enabled } }));
    if (!(opts && opts.silent)) {
      toast(enabled ? '已开启全站大字阅读（已记住偏好）' : '已关闭大字阅读');
    }
    return enabled;
  }

  function hasSeenIntro() {
    try { return localStorage.getItem(INTRO_SEEN_KEY) === '1'; } catch (e) { return false; }
  }
  function markIntroSeen() {
    try { localStorage.setItem(INTRO_SEEN_KEY, '1'); } catch (e) {}
  }
  function readTextDraft() {
    try { return sessionStorage.getItem(TEXT_DRAFT_KEY) || ''; } catch (e) { return ''; }
  }
  function writeTextDraft(val) {
    try {
      if (val && String(val).trim()) sessionStorage.setItem(TEXT_DRAFT_KEY, String(val));
      else sessionStorage.removeItem(TEXT_DRAFT_KEY);
    } catch (e) {}
  }
  function clearTextDraft() {
    try { sessionStorage.removeItem(TEXT_DRAFT_KEY); } catch (e) {}
  }

  const introVideo = $('#introVideo');
  const cover = $('#screen-cover');
  const skipBtn = $('#skipIntro');
  let coverArrived = false;

  function arriveCover() {
    if (coverArrived) return;
    coverArrived = true;
    cover.classList.add('has-arrived');
    if (skipBtn) skipBtn.hidden = true;
  }
  function coverFallback() {
    cover.classList.remove('has-video');
    cover.classList.add('no-video');
    arriveCover();
  }
  function restoreCoverVideoSrc() {
    if (!introVideo) return;
    const srcEl = introVideo.querySelector('source');
    if (srcEl && !srcEl.getAttribute('src')) {
      srcEl.setAttribute('src', srcEl.dataset.src || '/assets/6fb21e6599e1124abc38.mp4');
      introVideo.load();
    }
  }
  function playCover() {
    coverArrived = false;
    cover.classList.remove('has-arrived');
    cover.classList.remove('no-video');
    cover.classList.add('has-video');
    if (skipBtn) skipBtn.hidden = false;
    if (!introVideo) { coverFallback(); return; }
    try {
      restoreCoverVideoSrc();
      introVideo.currentTime = 0;
      const p = introVideo.play();
      if (p && p.catch) p.catch(coverFallback);
    } catch (e) { coverFallback(); }
  }
  function pauseCoverVideo() {
    try {
      if (!introVideo) return;
      introVideo.pause();
      const srcEl = introVideo.querySelector('source');
      if (srcEl && srcEl.getAttribute('src')) {
        srcEl.dataset.src = srcEl.getAttribute('src');
        srcEl.removeAttribute('src');
      }
      introVideo.removeAttribute('src');
      introVideo.load();
    } catch (e) {}
  }
  function enterFromCover(opts) {
    markIntroSeen();
    pauseCoverVideo();
    arriveCover();
    showView('home', opts);
  }

  function setScreen(name) {
    $$('.screen').forEach((s) => { s.hidden = s.id !== 'screen-' + name; });
    document.body.dataset.screen = name;
    S.view = name;
  }

  function backToCover() {
    pauseCoverVideo();
    setScreen('cover');
    $$('.tab').forEach((t) => t.classList.remove('active'));
    window.scrollTo(0, 0);
    playCover();
  }

  function showView(name, opts) {
    opts = opts || {};
    if (name === 'cover') { backToCover(); return; }
    pauseCoverVideo();
    if (name === 'archive' && !S.keepFilter) { S.day = null; S.scene = null; }
    S.keepFilter = false;

    const run = function () {
      setScreen(name);
      $$('.tab').forEach((t) => {
        const on = t.dataset.go === name;
        t.classList.toggle('active', on);
        if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
      });
      if (name === 'home') renderHome();
      if (name === 'review') { renderReview(); setReviewTab(S.reviewTab); }
      if (name === 'archive') { setArchiveTab(S.archiveTab); }
      window.scrollTo(0, 0);
    };

    /* Direct foreground transition avoids Chromium/Edge/Mobile full-screen ViewTransition Canvas flashes */
    run();
    const el = $('#screen-' + name);
    if (el) { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); }
  }

  function setReviewTab(k) {
    S.reviewTab = k === 'chat' ? 'chat' : 'time';
    $$('[data-review]').forEach((b) => b.classList.toggle('active', b.dataset.review === S.reviewTab));
    const t = $('#reviewTime'), c = $('#reviewChat');
    if (t) t.hidden = S.reviewTab !== 'time';
    if (c) c.hidden = S.reviewTab !== 'chat';
    if (S.reviewTab === 'chat') renderRecall();
  }

  function setArchiveTab(k) {
    S.archiveTab = k === 'records' ? 'records' : 'analysis';
    $$('[data-archive]').forEach((b) => b.classList.toggle('active', b.dataset.archive === S.archiveTab));
    const a = $('#archiveAnalysis'), r = $('#archiveRecords');
    if (a) a.hidden = S.archiveTab !== 'analysis';
    if (r) r.hidden = S.archiveTab !== 'records';
    if (S.archiveTab === 'analysis') renderAnalysis();
    else renderRecordsPane();
  }

  function setArc(k) {
    S.arc = k === 'calendar' ? 'calendar' : 'timeline';
    $$('[data-arc]').forEach((b) => b.classList.toggle('active', b.dataset.arc === S.arc));
    const tl = $('#timeline'), cw = $('#calendarWrap');
    if (tl) tl.hidden = S.arc !== 'timeline';
    if (cw) cw.hidden = S.arc !== 'calendar';
    if (S.arc === 'calendar') renderCalendar(filtered(true));
  }

  function renderRecordsPane() {
    setArc(S.arc);
    renderTimeline();
    if (S.arc === 'calendar') renderCalendar(filtered(true));
  }

  /* ================= 首页 ================= */
  function renderDates() {
    const now = new Date();
    const t = cnmd(now) + ' · 周' + weekdayCN(now);
    const h = $('#homeDate');
    if (h) h.textContent = t;
    const r = $('#recordDate');
    if (r) r.textContent = t;
  }

  function renderHome() {
    const list = store.read();
    const now = new Date();
    renderDates();
    const hd = $('#homeDate');
    if (hd) hd.textContent = cnmd(now) + ' · 周' + weekdayCN(now);
    const rl = $('#recentList');
    rl.innerHTML = '';
    if (!list.length) {
      rl.innerHTML = '<div class="empty"><p>还没有留下什么</p><div class="emptyActions">' +
        '<button class="emptyAct" type="button" data-empty="seed">看看示例</button>' +
        '<button class="emptyAct" type="button" data-empty="text">写第一条</button></div></div>';
      bindEmpty(rl);
    } else {
      list.slice(0, 3).forEach((r) => {
        const f = fmt(r.ts);
        const m = moodOf(r);
        const row = document.createElement('button');
        row.type = 'button';
        row.className = 'hrow';
        row.title = '翻开这一条';
        row.innerHTML =
          '<span class="hdate"><b>' + f.m + ' 月 ' + f.d + ' 日</b><span>' + f.hm + '</span></span>' +
          rowMedia(r) +
          '<span class="htxt">' + escapeHtml(recText(r)) + '</span>' +
          '<span class="dot" role="img" aria-label="心情：' + escapeHtml(m.label || '未标注') + '" title="心情：' + escapeHtml(m.label || '未标注') + '" style="background:' + m.color + '"></span>';
        row.onclick = () => openDetail(r.id);
        rl.appendChild(row);
      });
    }

    renderWeek(list);
    renderHomeRecallCard(list);
  }

  function renderHomeRecallCard(listInput) {
    const box = $('#homeRecallStrip');
    if (!box) return;
    const api = window.LuminaRecallCards;
    const cards = api?.list?.() ?? [];
    if (!cards.length) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    const card = cards[0];
    const live = listInput || store.read();
    const fresh = api.checkFreshness ? api.checkFreshness(card, live) : { state: 'valid', reason: '原文指纹一致 · 引文有效' };
    const qQuote = (card.quotes || []).find((q) => q && q.quote)?.quote || '';
    box.hidden = false;
    box.innerHTML =
      '<div class="homeRecallRow">' +
      '<div class="homeRecallMain">' +
      '<div class="homeRecallKicker"><span>最近收藏的可核验回忆</span>' +
      '<span class="freshnessTag" data-state="' + escapeHtml(fresh.state) + '">' + escapeHtml(fresh.reason) + '</span>' +
      '<span>' + escapeHtml(card.memoryDate) + '</span></div>' +
      '<div class="homeRecallTitle">' + escapeHtml(card.query) + '</div>' +
      (qQuote ? '<div class="homeRecallQuote">“' + escapeHtml(qQuote.slice(0, 88)) + '”</div>' : '') +
      '</div>' +
      '<div class="homeRecallBtns">' +
      '<button class="btn sm primary" type="button" id="homeRcReopen">重新核验</button>' +
      (!card.demo ? '<button class="btn sm" type="button" id="homeRcOrig">查看原文</button>' : '') +
      '<button class="btn sm ghost" type="button" id="homeRcAll">全部回忆卡 (' + cards.length + ')</button>' +
      '</div></div>';

    const rBtn = $('#homeRcReopen');
    if (rBtn) rBtn.onclick = () => { setReviewTab('chat'); showView('review'); setTimeout(() => { window.LuminaRecallCards?.openInRecall?.(card.id); }, 60); };
    const oBtn = $('#homeRcOrig');
    if (oBtn) oBtn.onclick = () => openDetail(card.memoryId);
    const aBtn = $('#homeRcAll');
    if (aBtn) aBtn.onclick = () => { S.archiveTab = 'analysis'; showView('archive'); setTimeout(() => { $('#archiveRecallCardsPanel')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80); };
  }

  function renderWeek(list) {
    const box = $('#weekBand');
    box.innerHTML = '';
    const byDay = {};
    list.forEach((r) => { const k = fmt(r.ts).key; (byDay[k] = byDay[k] || []).push(r); });

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * DAY);
      const k = dayKey(d);
      days.push({ k: k, d: d, recs: byDay[k] || [] });
    }
    const todayKey = days[days.length - 1].k;
    const max = Math.max(1, days.reduce((s, d) => Math.max(s, d.recs.length), 0));

    days.forEach((day) => {
      const el = document.createElement('div');
      const has = day.recs.length > 0;
      el.className = 'day' + (day.k === todayKey ? ' today' : '') + (has ? '' : ' day--empty');
      const label = document.createElement('span');
      label.className = 'label';
      label.textContent = '一二三四五六日'[(day.d.getDay() + 6) % 7];
      const wrap = document.createElement('div');
      wrap.className = 'barWrap';
      if (has) {
        const m = dayMood(day.recs);
        const h = Math.round(16 + 62 * (day.recs.length / max));
        const bar = document.createElement('span');
        bar.className = 'bar';
        bar.style.height = h + 'px';
        bar.style.setProperty('--c', m.color);
        const num = document.createElement('b');
        num.className = 'barNum';
        num.textContent = day.recs.length;
        wrap.appendChild(num);
        wrap.appendChild(bar);
        el.title = (day.d.getMonth() + 1) + '月' + day.d.getDate() + '日 · ' + day.recs.length + ' 条 · 点开这天';
        el.setAttribute('role', 'button');
        el.tabIndex = 0;
        const go = () => goDay(day.k);
        el.onclick = go;
        el.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
      } else {
        const dot = document.createElement('span');
        dot.className = 'bar bar--empty';
        wrap.appendChild(dot);
        el.title = (day.d.getMonth() + 1) + '月' + day.d.getDate() + '日 · 空';
      }
      el.appendChild(wrap);
      el.appendChild(label);
      box.appendChild(el);
    });

    const active = days.filter((d) => d.recs.length).length;
    const wd = $('#weekDays');
    if (wd) wd.textContent = active;
    const wr = $('#weekRange');
    if (wr) wr.textContent = md(days[0].d) + ' – ' + md(days[6].d);

    const wf = $('#weekFoot');
    if (wf) {
      if (!active) {
        wf.textContent = '7 天里还没有记录';
      } else {
        let bestKey = null, bestN = 0;
        days.forEach((d) => {
          if (d.recs.length && d.recs.length >= bestN) { bestN = d.recs.length; bestKey = d.k; }
        });
        const bd = new Date(bestKey + 'T00:00:00');
        wf.textContent = '最多的一天是 ' + cnmd(bd) + '，共 ' + bestN + ' 条';
      }
    }
  }

  /* ================= 记录弹层 ================= */
  const O = { thumb: null, speaker: '外婆', phi: 315, r: 0.14 };

  function openSheet(mode) {
    if (mode === 'text') { openTextSheet(); return; }
    if (mode === 'oral') { openOralSheet(); return; }
    S.mode = 'photo';
    S.step = 1;
    S.mood = null; S.note = ''; S.facts = null; S.draft = ''; S.extra = '';
    S.cands = []; S.picked = -1; S.ownCandText = ''; S.iso = new Date().toISOString();
    S.full = null; S.thumb = null; S.stats = null;
    S.photoQ = ''; S.photoA = '';

    $('#preview').removeAttribute('src');
    $('#photoEmpty').style.display = '';
    $('#s2mood').textContent = '心情未选';
    $('#s2mood').style.borderColor = '';
    $('#factsList').innerHTML = '';
    $('#note').value = '';
    $('#extra').value = '';
    $('#cands').innerHTML = '';
    $('#similar').innerHTML = '';
    $('#photoQ').textContent = '';
    $('#photoAnswer').value = '';
    ['draftCard', 'askCard', 'addCard', 'finCard', 'simCard'].forEach((id) => { $('#' + id).hidden = true; });
    $('#moodFace').innerHTML = faceSVG(0, 0, 70, '#e8e2d6');
    $('#moodLabel').textContent = '还没选';
    $('#moodSub').textContent = S.shape === 'ring' ? '在圆环上点一下，或者拖一下' : '在直线上点一下';
    const f = fmt(S.iso);
    $('#s2date').textContent = f.full + ' ' + f.hm;
    document.documentElement.style.setProperty('--mood-col', '#e6cf9f');

    $('#sheetText').hidden = true;
    if ($('#sheetOral')) $('#sheetOral').hidden = true;
    $('#sheetPhoto').hidden = false;
    $('#record').setAttribute('aria-labelledby', 'stepTitle');
    lastOpener = document.activeElement;
    $('#record').hidden = false;
    goStep(1);
  }

  /* ================= 讲述人快捷标签与统一情感轮盘 ================= */
  const DEFAULT_SPEAKERS = ['自己', '妈妈', '爸爸', '奶奶', '爷爷', '外婆', '外公', '伴侣', '朋友'];
  const CUSTOM_SPEAKERS_KEY = 'lumina_custom_speakers_v1';
  let tWheel = null;
  let oralWheel = null;

  function loadSavedSpeakers() {
    try {
      const raw = JSON.parse(localStorage.getItem(CUSTOM_SPEAKERS_KEY) || '[]');
      return Array.isArray(raw) ? raw.filter((s) => typeof s === 'string' && s.trim() && !DEFAULT_SPEAKERS.includes(s.trim())).slice(0, 8) : [];
    } catch { return []; }
  }

  function rememberSpeaker(name) {
    const clean = String(name || '').trim();
    if (!clean || DEFAULT_SPEAKERS.includes(clean)) return;
    try {
      const next = [clean, ...loadSavedSpeakers().filter((s) => s !== clean)].slice(0, 8);
      localStorage.setItem(CUSTOM_SPEAKERS_KEY, JSON.stringify(next));
    } catch {}
  }

  function mountSpeakerChips(rowEl, inputEl, currentVal, onSelect) {
    if (!rowEl || !inputEl) return;
    const allNames = DEFAULT_SPEAKERS.concat(loadSavedSpeakers());
    rowEl.innerHTML = allNames.map((sp) =>
      '<button type="button" class="oralChip' + (sp === currentVal ? ' active' : '') + '" data-speaker="' + escapeHtml(sp) + '">' + escapeHtml(sp) + '</button>'
    ).join('') + '<button type="button" class="oralChip" data-custom="1">＋ 自定义</button>';

    const syncActive = (val) => {
      const trimmed = String(val || '').trim();
      Array.from(rowEl.querySelectorAll('.oralChip[data-speaker]')).forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.speaker === trimmed);
      });
    };

    rowEl.onclick = (e) => {
      const btn = e.target.closest('.oralChip');
      if (!btn) return;
      if (btn.dataset.custom === '1') {
        inputEl.value = '';
        inputEl.focus();
        syncActive('');
        if (typeof onSelect === 'function') onSelect('');
        return;
      }
      const sp = btn.dataset.speaker || '';
      inputEl.value = sp;
      syncActive(sp);
      if (typeof onSelect === 'function') onSelect(sp);
    };

    inputEl.oninput = () => {
      const val = inputEl.value.trim();
      syncActive(val);
      if (typeof onSelect === 'function') onSelect(val);
    };
  }

  function ensureTextWheel() {
    if (tWheel || !window.LuminaMoodWheel) return tWheel;
    const host = $('#tMoodWheelHost');
    if (!host) return null;
    tWheel = window.LuminaMoodWheel.mount({
      container: host,
      idPrefix: 't',
      context: 'journal',
      auraTarget: '#sheetText',
      getText: () => [$('#tNote')?.value, $('#tAnswer')?.value, tUserText()].filter(Boolean).join('\n').trim(),
      onEmptyText: () => toast('先写几句或语音口述，AI 就能体会文字给出心情建议范围'),
      onChange: (m) => { T.mood = m; },
      onClear: () => { T.mood = null; },
    });
    return tWheel;
  }

  function ensureOralWheel() {
    if (oralWheel || !window.LuminaMoodWheel) return oralWheel;
    const host = $('#oralMoodWheelHost');
    if (!host) return null;
    oralWheel = window.LuminaMoodWheel.mount({
      container: host,
      idPrefix: 'oral',
      context: 'oral',
      auraTarget: '#sheetOral',
      getSpeaker: () => ($('#oralSpeakerInput')?.value || O.speaker || '').trim(),
      getText: () => [$('#oralQ1')?.value, $('#oralQ2')?.value, $('#oralQ3')?.value, $('#oralNote')?.value].filter(Boolean).join('；').trim(),
      onEmptyText: () => toast('先填一句讲述原话或回答小问题，AI 就能给出心情建议范围'),
      onChange: (m) => { O.phi = m.phi; O.r = m.r; },
      onClear: () => { O.phi = 315; O.r = 0.14; },
    });
    return oralWheel;
  }

  /* ================= 家庭口述卡 ================= */
  function openOralSheet() {
    recordGeneration++; textIntegrationController?.abort(); Providers.cancel();
    S.mode = 'oral';
    O.thumb = null;
    O.speaker = '外婆';
    O.phi = 315;
    O.r = 0.14;

    const preview = $('#oralPreview');
    const empty = $('#oralPhotoEmpty');
    if (preview) { preview.removeAttribute('src'); preview.hidden = true; }
    if (empty) empty.hidden = false;
    if ($('#oralFile')) $('#oralFile').value = '';
    if ($('#oralSpeakerInput')) $('#oralSpeakerInput').value = O.speaker;
    if ($('#oralDateInput')) $('#oralDateInput').value = dayKey(new Date());
    if ($('#oralQ1')) $('#oralQ1').value = '';
    if ($('#oralQ2')) $('#oralQ2').value = '';
    if ($('#oralQ3')) $('#oralQ3').value = '';
    if ($('#oralNote')) $('#oralNote').value = '';
    mountSpeakerChips($('#oralSpeakerChips'), $('#oralSpeakerInput'), O.speaker, (val) => { O.speaker = val || '家人'; });
    const ow = ensureOralWheel();
    if (ow) { ow.clearAi(); ow.setMood(315, 0.14, true); }

    $('#sheetPhoto').hidden = true;
    $('#sheetText').hidden = true;
    if ($('#sheetOral')) $('#sheetOral').hidden = false;
    $('#record').setAttribute('aria-labelledby', 'oralTitle');
    if (!lastOpener) lastOpener = document.activeElement;
    $('#record').hidden = false;

    const vBtn = $('#oralVoiceBtn');
    const vInput = $('#oralNote');
    const vStat = $('#oralVoiceStatus');
    if (vBtn && vInput && window.LuminaVoice?.bind) {
      window.LuminaVoice.bind({ button: vBtn, target: vInput, statusEl: vStat, defaultLabel: '🎙 语音口述' });
    }
    setTimeout(() => { $('#oralNote')?.focus(); }, 80);
  }

  async function onOralFile(file) {
    if (!file || !file.type.startsWith('image/')) return toast('请选一张图片');
    try {
      const img = await loadImage(file);
      O.thumb = drawScaled(img, 320).toDataURL('image/jpeg', 0.78);
      const prev = $('#oralPreview');
      const empty = $('#oralPhotoEmpty');
      if (prev) { prev.src = O.thumb; prev.hidden = false; }
      if (empty) empty.hidden = true;
    } catch {
      toast('这张图读不出来，换一张试试');
    }
  }

  async function saveOralRecord() {
    window.LuminaVoice?.stopAll?.();
    const speaker = ($('#oralSpeakerInput')?.value || O.speaker || '').trim() || '家人';
    const recordedAt = ($('#oralDateInput')?.value || dayKey(new Date())).trim();
    const whoTook = ($('#oralQ1')?.value || '').trim();
    const whoElse = ($('#oralQ2')?.value || '').trim();
    const vivid = ($('#oralQ3')?.value || '').trim();
    const note = ($('#oralNote')?.value || '').trim();
    if (!note && !whoTook && !whoElse && !vivid) {
      return toast('先留一句讲述原话，或回答其中一个小问题');
    }
    const parts = [];
    if (whoTook) parts.push('拍摄者：' + whoTook);
    if (whoElse) parts.push('同行人：' + whoElse);
    if (vivid) parts.push('最清楚的细节：' + vivid);
    if (note) parts.push(note);
    const fullLine = '[' + speaker + ' · ' + recordedAt + ' 口述] ' + parts.join('；');
    const m = moodFrom(O.phi, O.r);
    const rec = {
      id: 'r' + Date.now().toString(36),
      ts: new Date(recordedAt + 'T12:00:00').toISOString(),
      kind: 'oral',
      thumb: O.thumb || null,
      palette: [m.color],
      mood: {
        phi: m.phi, r: m.r, valence: m.valence, arousal: m.arousal,
        anchor: m.anchor, label: m.label, color: m.color,
      },
      facts: null,
      note: fullLine,
      reply: '',
      question: '',
      draft: '',
      final: fullLine,
      chat: [],
      oralStories: [
        {
          id: 'os_' + Date.now().toString(36),
          speaker,
          recordedAt,
          answers: { whoTook, whoElse, vivid },
          note,
        },
      ],
      trace: [],
    };
    if (!await store.add(rec)) return;
    rememberSpeaker(speaker);
    closeRecordOverlay(true);
    window.dispatchEvent(new CustomEvent('lumina:records-changed', { detail: { origin: 'local' } }));
    renderHome(); renderReview();
    if (S.archiveTab === 'analysis') renderAnalysis();
    else renderRecordsPane();
    toast('已留存家庭口述卡（可在详情页继续补充家人原话）');
    window.dispatchEvent(new CustomEvent('lumina:record-saved', { detail: { record: rec } }));
    openDetail(rec.id);
  }

  /* ================= 文字记录 ================= */
  let lastOpener = null;

  function openConfirmDraftSheet(draftText) {
    writeTextDraft(draftText);
    const sheet = $('#luminaConfirmSheet');
    if (!sheet) return false;
    sheet.hidden = false;
    setTimeout(() => { $('#luminaConfirmStashClose')?.focus(); }, 40);
    return true;
  }

  /* 统一的关层：重置两张纸的状态，并把焦点还给打开它的那个按钮 */
  function closeRecordOverlay(force) {
    if (!force && S.mode === 'text' && !$('#sheetText').hidden && $('#tFinalPane').hidden) {
      const draftNote = ($('#tNote')?.value || '').trim();
      const draftAns = ($('#tAnswer')?.value || '').trim();
      const combinedDraft = T.chat.length ? [tUserText(), draftAns].filter(Boolean).join('\n') : draftNote;
      if ((combinedDraft.length > 0 || T.chat.length > 0) && !T.busy) {
        if (openConfirmDraftSheet(combinedDraft)) return true;
      }
    }
    recordGeneration++; textIntegrationController?.abort(); Providers.cancel(); T.busy = false;
    const cs = $('#luminaConfirmSheet');
    if (cs) cs.hidden = true;
    const rec = $('#record');
    if (!rec || rec.hidden) return false;
    rec.hidden = true;
    $('#sheetPhoto').hidden = true;
    $('#sheetText').hidden = true;
    if ($('#sheetOral')) $('#sheetOral').hidden = true;
    const back = lastOpener;
    lastOpener = null;
    if (back && back.isConnected && back.offsetParent !== null && typeof back.focus === 'function') {
      try { back.focus(); } catch (e) { /* 忽略 */ }
    }
    return true;
  }

  function openTextSheet() {
    recordGeneration++; textIntegrationController?.abort();
    S.mode = 'text';
    T.mood = null; T.t = null; T.phi = null; T.note = ''; T.chat = [];
    T.integrated = ''; T.pick = 'original'; T.busy = false;
    T.iso = new Date().toISOString();

    $('#sheetPhoto').hidden = true;
    if ($('#sheetOral')) $('#sheetOral').hidden = true;
    $('#sheetText').hidden = false;
    $('#record').setAttribute('aria-labelledby', 'tTitle');
    if (!lastOpener) lastOpener = document.activeElement;
    $('#record').hidden = false;

    const restoredDraft = readTextDraft();
    $('#tNote').value = restoredDraft;
    if ($('#tDraftHint')) $('#tDraftHint').hidden = !restoredDraft.trim();
    $('#tAnswer').value = '';
    $('#tThread').innerHTML = '';
    $('#tStage').textContent = '';
    $('#tOriginal').textContent = '';
    $('#tIntegrated').textContent = '';
    if ($('#tCardIntegrated')) $('#tCardIntegrated').hidden = false;
    $('#tSendAnswer').disabled = false;
    $('#tIntegrate').disabled = false;
    $('#tSend').disabled = false;
    if ($('#tDirectSave')) $('#tDirectSave').disabled = false;
    if ($('#tTalkDirectSave')) $('#tTalkDirectSave').disabled = false;
    $('#tSave').disabled = false;
    $('#tWritePane').hidden = false;
    $('#tTalkPane').hidden = true;
    $('#tFinalPane').hidden = true;
    const tw = ensureTextWheel();
    if (tw) { tw.clearAi(); tw.clear(true); }
    document.documentElement.style.setProperty('--mood-col', '#e6cf9f');

    const f = fmt(T.iso);
    $('#tDate').textContent = f.full + ' ' + f.hm;
    setTimeout(() => { const n = $('#tNote'); if (n) n.focus(); }, 80);
  }

  function appendTextTurn(role, text, question) {
    const el = document.createElement('div');
    el.className = 'tTurn tTurn--' + (role === 'me' ? 'me' : 'it');
    const who = document.createElement('span');
    who.className = 'tWho';
    who.textContent = role === 'me' ? '你' : '它';
    const p = document.createElement('p');
    p.textContent = text || '';
    el.appendChild(who);
    el.appendChild(p);
    if (question) {
      const q = document.createElement('p');
      q.className = 'tQ';
      q.textContent = question;
      el.appendChild(q);
    }
    const box = $('#tThread');
    box.appendChild(el);
    box.scrollTop = box.scrollHeight || 0;
  }

  async function textCatch() {
    const generation = recordGeneration;
    Providers.resetTrace();
    const note = $('#tNote').value.trim();
    if (!note) return toast('先写一句');
    if (T.busy) return;
    T.busy = true;
    T.note = note;
    T.chat = [{ role: 'me', text: note }];
    $('#tSend').disabled = true;
    $('#tSendAnswer').disabled = true;
    $('#tIntegrate').disabled = true;

    $('#tWritePane').hidden = true;
    $('#tTalkPane').hidden = false;
    $('#tFinalPane').hidden = true;
    $('#tThread').innerHTML = '';
    $('#tStage').textContent = '正在听…';
    appendTextTurn('me', note);

    let r;
    try { r = await Providers.textReply({ turns: T.chat, mood: T.mood }); }
    catch (e) { r = { reply: '这次没接住，你慢慢说，我在', question: '' }; }
    if (generation !== recordGeneration) return;
    const reply = (r && r.reply) || '我在，接着说吧';
    const question = (r && r.question) || '';
    T.chat.push({ role: 'it', text: reply, question: question });
    appendTextTurn('it', reply, question);
    $('#tStage').textContent = '';
    T.busy = false;
    $('#tSendAnswer').disabled = false;
    $('#tIntegrate').disabled = false;
    $('#tSend').disabled = false;
    $('#tAnswer').focus();
  }

  async function textContinue() {
    const generation = recordGeneration;
    const text = $('#tAnswer').value.trim();
    if (!text) return toast('说一句，或者点「整理成一段」');
    if (T.busy) return;
    T.busy = true;
    T.chat.push({ role: 'me', text: text });
    appendTextTurn('me', text);
    $('#tAnswer').value = '';
    $('#tSendAnswer').disabled = true;
    $('#tIntegrate').disabled = true;
    $('#tStage').textContent = '正在听…';

    let r;
    try { r = await Providers.textReply({ turns: T.chat, mood: T.mood }); }
    catch (e) { r = { reply: '这次没接住，你慢慢说，我在', question: '' }; }
    if (generation !== recordGeneration) return;
    const reply = (r && r.reply) || '我在，接着说吧';
    const question = (r && r.question) || '';
    T.chat.push({ role: 'it', text: reply, question: question });
    appendTextTurn('it', reply, question);
    $('#tStage').textContent = '';
    T.busy = false;
    $('#tSendAnswer').disabled = false;
    $('#tIntegrate').disabled = false;
    $('#tAnswer').focus();
  }

  async function textIntegrate() {
    const generation = recordGeneration;
    textIntegrationController = new AbortController();
    if (!T.chat.length) return toast('先写一句');
    if (T.busy) return;
    T.busy = true;
    $('#tSendAnswer').disabled = true;
    $('#tIntegrate').disabled = true;
    $('#tTalkPane').hidden = true;
    $('#tFinalPane').hidden = false;
    $('#tOriginal').textContent = tUserText();
    T.integrated = '';
    $('#tSave').disabled = true;
    $('#tIntegrated').textContent = '正在整理…';

    let out;
    try { out = await Providers.textIntegrate({ turns: T.chat, mood: T.mood, signal: textIntegrationController.signal, onDelta: (text) => { if(generation === recordGeneration) $('#tIntegrated').textContent = text; } }); }
    catch (e) { if(generation!==recordGeneration)return; out = { text: tUserText() }; toast('这次没整理成，先用你写的'); }
    if (generation !== recordGeneration) return;
    T.integrated = typeof out === 'string' ? out : (out && out.text) || tUserText();
    const rawUserText = tUserText().trim();
    const sameAsOrig = Boolean(rawUserText && T.integrated.trim() === rawUserText);
    if ($('#tCardIntegrated')) {
      $('#tCardIntegrated').hidden = false;
      const cardCh = $('#tCardIntegrated .ch');
      if (cardCh) cardCh.textContent = sameAsOrig ? '它整理的一段（原话已足够连贯，未做多余删改）' : '它整理的一段';
    }
    $('#tIntegrated').textContent = T.integrated;
    $('#tSave').disabled = false;
    setTextPick('original');
    T.busy = false;
    $('#tSendAnswer').disabled = false;
    $('#tIntegrate').disabled = false;
  }

  function tUserText() {
    return T.chat.filter((t) => t.role === 'me').map((t) => t.text).join('\n');
  }

  function setTextPick(pick) {
    T.pick = pick === 'original' ? 'original' : 'integrated';
    $$('.tCard').forEach((c) => c.classList.toggle('on', c.dataset.pick === T.pick));
  }

  async function commitTextDiaryRecord(rec, reenableBtns) {
    if (!await store.add(rec)) {
      reenableBtns();
      return false;
    }
    clearTextDraft();
    const isGuestMode = (() => { try { return sessionStorage.getItem('lumina_entry_mode') === 'guest'; } catch { return false; } })();
    closeRecordOverlay(true);
    window.dispatchEvent(new CustomEvent('lumina:records-changed', { detail: { origin: 'local' } }));
    toast(isGuestMode ? '已暂存于本次会话（游客浏览刷新后清空）' : '已经留下来了');
    window.dispatchEvent(new CustomEvent('lumina:record-saved', { detail: { record: rec } }));
    S.archiveTab = 'records';
    S.arc = 'timeline';
    S.filter = 'all';
    S.day = null;
    $$('.fchip').forEach((x) => x.classList.toggle('active', x.dataset.f === 'all'));
    showView('archive');
    return true;
  }

  async function saveDirectTextRecord(fromTalkPane) {
    const rawNote = fromTalkPane && T.chat.length
      ? [tUserText(), ($('#tAnswer')?.value || '').trim()].filter(Boolean).join('\n').trim()
      : ($('#tNote')?.value || '').trim();
    if (!rawNote) return toast('先写一句');
    if (T.busy) {
      recordGeneration++; textIntegrationController?.abort(); Providers.cancel(); T.busy = false;
    }
    const directBtn = $('#tDirectSave'), talkDirectBtn = $('#tTalkDirectSave');
    if (directBtn) directBtn.disabled = true;
    if (talkDirectBtn) talkDirectBtn.disabled = true;
    const m = T.mood;
    const firstIt = T.chat.find((t) => t.role === 'it') || {};
    const rec = {
      id: 'r' + Date.now().toString(36),
      ts: T.iso || new Date().toISOString(),
      kind: 'text',
      thumb: null,
      palette: m ? [m.color] : [],
      mood: m ? {
        phi: m.phi, r: m.r, valence: m.valence, arousal: m.arousal,
        anchor: m.anchor, label: m.label, color: m.color,
      } : null,
      facts: null,
      note: rawNote,
      reply: firstIt.text || '',
      question: firstIt.question || '',
      draft: rawNote,
      final: rawNote,
      chat: T.chat.length ? T.chat.slice() : [{ role: 'me', text: rawNote }],
      trace: [],
    };
    await commitTextDiaryRecord(rec, () => {
      if (directBtn) directBtn.disabled = false;
      if (talkDirectBtn) talkDirectBtn.disabled = false;
    });
  }

  async function saveTextRecord() {
    if (T.busy || !T.integrated) return toast('还在整理，稍等一下');
    $('#tSave').disabled = true;
    const finalText = T.pick === 'integrated' ? T.integrated : (tUserText() || T.note);
    const m = T.mood;
    const firstIt = T.chat.find((t) => t.role === 'it') || {};
    const rec = {
      id: 'r' + Date.now().toString(36),
      ts: T.iso || new Date().toISOString(),
      kind: 'text',
      thumb: null,
      palette: m ? [m.color] : [],
      mood: m ? {
        phi: m.phi, r: m.r, valence: m.valence, arousal: m.arousal,
        anchor: m.anchor, label: m.label, color: m.color,
      } : null,
      facts: null,
      note: T.note,
      reply: firstIt.text || '',
      question: firstIt.question || '',
      draft: T.integrated,
      final: finalText,
      chat: T.chat.slice(),
      trace: Providers.trace(),
    };
    await commitTextDiaryRecord(rec, () => { $('#tSave').disabled = false; });
  }

  const STEP_UI = {
    1: { k: '第 1 步 · 照片', t: '先放一张照片', d: '', n: '继续' },
    2: { k: '第 2 步 · 心情', t: '你当时是什么心情', d: '', n: '看看它' },
    3: { k: '第 3 步 · 写下', t: '把它写下来', d: '可以改用你自己写的', n: '留下来' },
  };

  function goStep(n) {
    S.step = n;
    const ui = STEP_UI[n];
    $('#stepKicker').textContent = ui.k;
    $('#stepTitle').textContent = ui.t;
    $('#stepDesc').textContent = ui.d;
    $('#btnNext').textContent = ui.n;
    $$('.pane').forEach((p) => p.classList.toggle('active', Number(p.dataset.pane) === n));
    $('#btnBack').textContent = n === 1 ? '取消' : '返回';
    const sp = document.querySelector('#sheetPhoto .sheetPaper');
    if (sp) sp.scrollTop = 0;
    refreshNext();
  }

  function refreshNext() {
    const b = $('#btnNext');
    const hint = $('#step3NextHint');
    if (S.step === 1) {
      b.disabled = false;
      b.textContent = S.full ? '用这张，继续' : '不拍照，直接写';
      if (hint) { hint.hidden = true; hint.textContent = ''; }
    } else if (S.step === 2) {
      b.disabled = false;
      b.textContent = S.mood ? '看看它' : '先不标，继续';
      if (hint) { hint.hidden = true; hint.textContent = ''; }
    } else {
      const ready = Boolean(S.cands.length && S.picked >= 0);
      b.disabled = !ready;
      if (hint) {
        hint.hidden = ready;
        hint.textContent = ready ? '' : '请点击「保留我的原话」，或回答追问 / 点击「不用答，直接写」生成候选后再点「留下来」';
      }
    }
  }

  async function onFile(file) {
    if (!file || !file.type.startsWith('image/')) return toast('请选一张图片');
    if (window.LuminaBridge?.captureOriginal) window.LuminaBridge.captureOriginal(file);
    try {
      const img = await loadImage(file);
      S.full = drawScaled(img, 1280).toDataURL('image/jpeg', 0.82);
      S.thumb = drawScaled(img, 256).toDataURL('image/jpeg', 0.78);
      S.stats = analyse(drawScaled(img, 64));
      $('#preview').src = S.full;
      $('#photoEmpty').style.display = 'none';
      goStep(2);
    } catch (e) { toast('这张图读不出来，换一张试试'); }
  }

  /* 心情控件同步给读屏：环形和直线各是一个 slider */
  function syncMoodAria() {
    const m = S.mood;
    const label = m ? m.label : '未选';
    const ring = $('#ring');
    if (ring) {
      ring.setAttribute('aria-valuenow', String(m ? Math.round(m.r * 100) : 0));
      ring.setAttribute('aria-valuetext', label);
    }
    const line = $('#line');
    if (line) {
      const t = m ? (Math.cos((m.phi * Math.PI) / 180) > 0 ? 0.5 + m.r / 2 : 0.5 - m.r / 2) : 0.5;
      line.setAttribute('aria-valuenow', String(Math.round(t * 100)));
      line.setAttribute('aria-valuetext', label);
    }
  }

  function lineT() {
    const m = S.mood;
    if (!m) return 0.5;
    return Math.cos((m.phi * Math.PI) / 180) > 0 ? 0.5 + m.r / 2 : 0.5 - m.r / 2;
  }

  function setMood(phi, r) {
    S.mood = moodFrom(phi, r);
    const m = S.mood;
    document.documentElement.style.setProperty('--mood-col', m.color);
    $('#moodFace').innerHTML = faceSVG(m.valence, m.arousal, 70, m.color);
    $('#moodLabel').textContent = m.label;
    $('#moodSub').textContent = '越靠外，心情越强；不用很准';
    $('#s2mood').textContent = m.label;
    $('#s2mood').style.borderColor = m.color;

    if (S.shape === 'ring') {
      const h = $('#ringHandle');
      if (h) {
        h.style.left = (50 + Math.cos((m.phi * Math.PI) / 180) * m.r * 50) + '%';
        h.style.top = (50 - Math.sin((m.phi * Math.PI) / 180) * m.r * 50) + '%';
        h.style.background = m.color;
      }
    } else {
      const h = $('#lineHandle');
      if (h) {
        const t = lineT();
        h.style.left = (t * 100) + '%';
        h.style.background = m.color;
      }
    }
    syncMoodAria();
    refreshNext();
  }

  function buildRing() {
    const ring = $('#ring');
    ring.innerHTML = '';
    ANCHORS.forEach((a) => {
      const rad = (a.phi * Math.PI) / 180;
      const el = document.createElement('span');
      el.className = 'anchor';
      el.style.left = (50 + Math.cos(rad) * 35) + '%';
      el.style.top = (50 - Math.sin(rad) * 35) + '%';
      el.innerHTML = '<i style="background:' + a.hex + '"></i>' + a.key;
      ring.appendChild(el);
    });
    const h = document.createElement('div');
    h.className = 'handle';
    h.id = 'ringHandle';
    h.style.display = 'none';
    ring.appendChild(h);
  }

  function ringPointer(e) {
    const ring = $('#ring');
    const b = ring.getBoundingClientRect();
    const dx = e.clientX - (b.left + b.width / 2);
    const dy = e.clientY - (b.top + b.height / 2);
    const dist = Math.sqrt(dx * dx + dy * dy);
    const phi = (Math.atan2(-dy, dx) * 180) / Math.PI;
    const h = $('#ringHandle');
    if (h) h.style.display = '';
    setMood(phi, Math.min(1, dist / (b.width / 2 * 0.94)));
  }

  function linePointer(e) {
    const line = $('#line');
    const b = line.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width));
    const h = $('#lineHandle');
    if (h) h.style.display = '';
    setMood(t < 0.5 ? 225 : 45, Math.abs(t - 0.5) * 2 * 0.9);
  }

  async function startObserve() {
    const generation = recordGeneration;
    Providers.resetTrace();
    S.note = $('#note').value.trim();
    S.photoQ = ''; S.photoA = '';
    goStep(3);
    $('#stage').textContent = '正在看这张照片…';
    ['draftCard', 'askCard', 'addCard', 'finCard', 'simCard'].forEach((id) => { $('#' + id).hidden = true; });
    $('#cands').innerHTML = '';
    $('#similar').innerHTML = '';
    S.cands = []; S.picked = -1;
    $('#s2mood').textContent = S.mood ? S.mood.label : '未标注';

    try {
      const facts = await Providers.observe({ thumb: S.full || S.thumb, stats: S.stats, iso: S.iso });
      if (generation !== recordGeneration) return;
      S.facts = facts;

      const ul = $('#factsList');
      ul.innerHTML = '';
      const items = []
        .concat(String(facts.scene || '').trim() ? ['场景：' + String(facts.scene).trim()] : [])
        .concat(String(facts.light || '').trim() ? ['光线：' + String(facts.light).trim()] : [])
        .concat(String(facts.time || '').trim() ? ['时间：' + String(facts.time).trim()] : [])
        .concat((facts.subjects || []).map((s) => '主体：' + s))
        .concat((facts.absence || []).map((s) => '没有：' + s));
      for (const it of items) {
        const li = document.createElement('li');
        li.textContent = it;
        ul.appendChild(li);
        await new Promise((r) => setTimeout(r, 110));
        if (generation !== recordGeneration) return;
      }

      $('#stage').textContent = '正在把这一刻写下来…';
      const generatedDraft = await Providers.draft({ facts: facts, mood: S.mood, note: S.note });
      if (generation !== recordGeneration) return;
      S.draft = generatedDraft;
      $('#draft').textContent = S.draft;
      $('#draftCard').hidden = false;
      $('#addCard').hidden = false;

      const photoQuestionResult = await Providers.photoQuestion({ facts: facts, mood: S.mood, note: S.note }).catch(() => '');
      if (generation !== recordGeneration) return;
      S.photoQ = photoQuestionResult;
      $('#photoQ').textContent = S.photoQ || '';
      $('#photoAnswer').value = '';
      $('#stage').textContent = '';
      if (S.photoQ) {
        $('#askCard').hidden = false;
        refreshNext();
      } else {
        $('#askCard').hidden = true;
        await generatePhotoCands();
      }
    } catch (err) {
      if (err?.name === 'AbortError' || generation !== recordGeneration) return;
      console.warn('[Lumina] startObserve error', err);
      $('#stage').textContent = 'AI 生成暂未完成，可写下你的原话或稍后重试。';
      refreshNext();
    }
  }

  async function generatePhotoCands() {
    const generation = recordGeneration;
    if (!S.facts) return;
    $('#photoAnswerGo').disabled = true;
    $('#photoSkipQ').disabled = true;
    $('#extraGo').disabled = true;
    $('#stage').textContent = '正在把这一刻写下来…';
    const supplement = $('#extra').value.trim();
    const extra = [S.photoA, supplement].filter(Boolean).join('，');
    S.extra = supplement;
    try {
      const generatedCandidates = await Providers.memory({ facts: S.facts, mood: S.mood, note: S.note, extra: extra });
      if (generation !== recordGeneration) return;
      const own = getPhotoOwnWords();
      const cleanCands = (generatedCandidates || []).filter((t) => t && !String(t).includes('照片分析（尚待核对）'));
      const merged = [];
      if (own) {
        S.ownCandText = own;
        merged.push(own);
      } else {
        S.ownCandText = '';
      }
      cleanCands.forEach((t) => {
        if (String(t).trim() !== own) merged.push(t);
      });
      S.cands = merged;
      S.picked = merged.length ? 0 : -1;
      renderCands();
      $('#finCard').hidden = false;
      renderSimilar();
      $('#simCard').hidden = false;
    } catch (e) {
      if (generation !== recordGeneration) return;
      const ownWords = [S.note, extra].filter(Boolean).join('\n').trim();
      if (ownWords) {
        S.ownCandText = ownWords;
        S.cands = [ownWords];
        S.picked = 0;
        toast('AI 写稿暂时繁忙，已为你保留自己的原话');
      } else {
        S.cands = [];
        S.picked = -1;
        toast('AI 写稿暂时繁忙，请点击「重新生成草稿」或在上方补充一句感受');
      }
      renderCands(true);
      $('#finCard').hidden = false;
    } finally {
      $('#stage').textContent = '';
      $('#photoAnswerGo').disabled = false;
      $('#photoSkipQ').disabled = false;
      $('#extraGo').disabled = false;
      refreshNext();
    }
  }

  async function answerPhotoQ(answer) {
    S.photoA = String(answer || '').trim();
    $('#askCard').hidden = true;
    await generatePhotoCands();
  }

  function getPhotoOwnWords() {
    const a = ($('#photoAnswer') ? $('#photoAnswer').value : S.photoA || '').trim();
    const b = ($('#extra') ? $('#extra').value : S.extra || '').trim();
    return [S.note, a, b].filter(Boolean).join('\n').trim();
  }

  function keepOwnPhotoWords() {
    const a = ($('#photoAnswer') ? $('#photoAnswer').value : '').trim();
    const b = ($('#extra') ? $('#extra').value : '').trim();
    if (a) S.photoA = a;
    if (b) S.extra = b;
    const own = getPhotoOwnWords();
    if (!own) {
      if ($('#addCard')) $('#addCard').hidden = false;
      $('#extra')?.focus();
      toast('先在「还想说点什么」写一句你的原话，即可一字不改保留');
      return;
    }
    S.ownCandText = own;
    const rest = (S.cands || []).filter((t) => String(t).trim() !== own);
    S.cands = [own, ...rest];
    S.picked = 0;
    if ($('#askCard')) $('#askCard').hidden = true;
    if ($('#addCard')) $('#addCard').hidden = false;
    if ($('#finCard')) $('#finCard').hidden = false;
    renderCands();
    refreshNext();
    $('#finCard')?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
    toast('已锁定你的原话（一字不改），点击「留下来」即可保存');
  }

  function renderCands(allowRetry = false) {
    const box = $('#cands');
    box.innerHTML = '';
    if (!S.cands.length) {
      const p = document.createElement('p');
      p.className = 'snote';
      p.style.margin = '0 0 8px';
      p.textContent = '暂时没有生成候选句，请点击重试或在上方「还想说点什么」写一句你的原话。';
      box.appendChild(p);
    } else {
      S.cands.forEach((text, i) => {
        const d = document.createElement('div');
        const isOwn = Boolean(S.ownCandText && String(text).trim() === S.ownCandText);
        d.className = 'cand' + (S.picked === i ? ' on' : '') + (isOwn ? ' cand--own' : '');
        if (isOwn) {
          d.innerHTML = '<span class="candOwnBadge">保留我的原话 · 一字不改</span><div class="candBody">' + escapeHtml(text) + '</div>';
        } else {
          d.textContent = text;
        }
        d.onclick = () => { S.picked = i; renderCands(allowRetry); refreshNext(); };
        box.appendChild(d);
      });
    }
    if (allowRetry || !S.cands.length) {
      const retryBtn = document.createElement('button');
      retryBtn.type = 'button';
      retryBtn.className = 'btn ghost sm';
      retryBtn.id = 'candRetryBtn';
      retryBtn.textContent = '重新生成草稿';
      retryBtn.onclick = () => void generatePhotoCands();
      box.appendChild(retryBtn);
    }
  }

  function renderSimilar() {
    const box = $('#similar');
    box.innerHTML = '';
    const pool = store.read().filter((r) => {
      if (!S.facts || kindOf(r) !== 'photo' || !r.facts) return false;
      if (r.facts.scene === S.facts.scene) return true;
      return (r.facts.subjects || []).some((s) => (S.facts.subjects || []).indexOf(s) >= 0);
    }).slice(0, 5);
    if (!pool.length) {
      box.innerHTML = '<span class="snote">还没有相似的时刻，再记几条，就会遇见</span>';
      return;
    }
    pool.forEach((r) => {
      const d = document.createElement('div');
      d.className = 'simitem';
      d.setAttribute('role', 'button');
      d.tabIndex = 0;
      const f = fmt(r.ts);
      d.innerHTML = '<img src="' + r.thumb + '" alt=""><span>' + f.m + '/' + f.d + ' ' + moodOf(r).label + '</span>';
      d.onclick = () => openDetail(r.id);
      d.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.id); }
      };
      box.appendChild(d);
    });
  }

  async function saveRecord() {
    if (!(S.cands.length && S.picked >= 0)) return toast('请先选择一段文字或写入你的原话');
    if (String(S.cands[S.picked] || '').includes('照片分析（尚待核对）')) return toast('检测到未核对占位内容，请点击重新生成或保存你的原话');
    const m = S.mood;
    const chat = [];
    if (S.photoQ) chat.push({ role: 'it', text: S.photoQ });
    if (S.photoA) chat.push({ role: 'me', text: S.photoA });
    const rec = {
      id: 'r' + Date.now().toString(36),
      ts: S.iso,
      kind: 'photo',
      thumb: S.thumb || null,
      palette: (S.stats && S.stats.palette) || (m ? [m.color] : []),
      mood: m ? {
        phi: m.phi, r: m.r, valence: m.valence, arousal: m.arousal,
        anchor: m.anchor, label: m.label, color: m.color,
      } : null,
      facts: S.facts,
      note: S.note,
      reply: '',
      question: S.photoQ || '',
      extra: S.extra || '',
      draft: S.draft,
      final: S.cands[S.picked],
      chat: chat,
      trace: Providers.trace(),
    };
    if (!await store.add(rec)) return;   // 写不进去时 store.write 已经提示过，别再报“成功”
    const isGuestMode = (() => { try { return sessionStorage.getItem('lumina_entry_mode') === 'guest'; } catch { return false; } })();
    closeRecordOverlay();
    toast(isGuestMode ? '已暂存于本次会话（游客浏览刷新后清空）' : '已经留下来了');
    window.dispatchEvent(new CustomEvent('lumina:record-saved', { detail: { record: rec } }));
    S.archiveTab = 'records';
    S.arc = 'timeline';
    S.filter = 'all';
    S.day = null;
    $$('.fchip').forEach((x) => x.classList.toggle('active', x.dataset.f === 'all'));
    showView('archive');
  }

  /* ================= 档案：筛选与时间线 ================= */
  function filtered(ignoreDay) {
    let list = store.read();
    const now = new Date();
    if (S.day && !ignoreDay) return list.filter((r) => fmt(r.ts).key === S.day);
    if (S.scene && !ignoreDay) return list.filter((r) => { const f = recFacts(r); return f && f.scene === S.scene; });
    if (S.filter === 'all') return list;
    if (S.filter === 'month') {
      return list.filter((r) => { const f = fmt(r.ts); return f.y === now.getFullYear() && f.m === now.getMonth() + 1; });
    }
    if (S.filter === 'week') {
      const start = new Date(now.getTime() - ((now.getDay() + 6) % 7) * DAY);
      start.setHours(0, 0, 0, 0);
      return list.filter((r) => new Date(r.ts).getTime() >= start.getTime());
    }
    if (S.filter === 'lastmonth') {
      const y = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      return list.filter((r) => { const f = fmt(r.ts); return f.y === y.getFullYear() && f.m === y.getMonth() + 1; });
    }
    return list.filter((r) => r.mood && r.mood.anchor === S.filter);
  }

  function renderTimeline() {
    const list = filtered();
    const fc = $('#filterCount');
    if (S.day) {
      const d = new Date(S.day + 'T00:00:00');
      fc.innerHTML = '只看 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日 · 共 ' + list.length + ' 条' +
        '<button class="dayClear" type="button">看全部</button>';
      const b = fc.querySelector('.dayClear');
      if (b) b.onclick = () => { S.day = null; renderRecordsPane(); };
    } else if (S.scene) {
      fc.innerHTML = '只看「' + escapeHtml(S.scene) + '」 · 共 ' + list.length + ' 条' +
        '<button class="dayClear" type="button">看全部</button>';
      const b = fc.querySelector('.dayClear');
      if (b) b.onclick = () => { S.scene = null; renderRecordsPane(); };
    } else {
      fc.textContent = '共 ' + list.length + ' 条';
    }

    const tl = $('#timeline');
    tl.innerHTML = '';
    if (!list.length) {
      const isFiltered = S.day || S.filter !== 'all';
      tl.innerHTML = isFiltered
        ? emptyState(S.day ? '这一天还空着' : '这个筛选下还没有', 'records', '看全部')
        : emptyState('这里还空着', 'photo', '写第一条');
      bindEmpty(tl);
      return;
    }
    list.forEach((r) => {
      const f = fmt(r.ts);
      const m = moodOf(r);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'trow';
      row.innerHTML =
        '<span class="rdate"><b>' + f.m + ' 月 ' + f.d + ' 日</b><span>' + f.hm + (f.y === new Date().getFullYear() ? '' : ' · ' + f.y) + '</span></span>' +
        rowMedia(r) +
        '<span class="rtext">' + escapeHtml(recText(r)) + '</span>' +
        '<span class="dot" role="img" aria-label="心情：' + escapeHtml(m.label || '未标注') + '" title="心情：' + escapeHtml(m.label || '未标注') + '" style="background:' + m.color + '"></span>';
      row.onclick = () => openDetail(r.id);
      tl.appendChild(row);
    });
  }

  function renderCalendar(all) {
    const cal = $('#calendar');
    const now = new Date();
    if (!S.cal) S.cal = { y: now.getFullYear(), m: now.getMonth() };
    const y = S.cal.y, m = S.cal.m;
    const days = new Date(y, m + 1, 0).getDate();
    const pad = (new Date(y, m, 1).getDay() + 6) % 7;
    const byDay = {};
    all.forEach((r) => { const k = fmt(r.ts).key; (byDay[k] = byDay[k] || []).push(r); });

    const title = $('#calTitle');
    if (title) title.textContent = y + ' 年 ' + (m + 1) + ' 月';

    cal.innerHTML = '';
    ['一', '二', '三', '四', '五', '六', '日'].forEach((d) => {
      const h = document.createElement('div');
      h.className = 'calhead';
      h.textContent = d;
      cal.appendChild(h);
    });
    for (let i = 0; i < pad; i++) cal.appendChild(document.createElement('div'));
    for (let d = 1; d <= days; d++) {
      const key = y + '-' + pad2(m + 1) + '-' + pad2(d);
      const cell = document.createElement('div');
      cell.className = 'calcell';
      if (d === now.getDate() && m === now.getMonth() && y === now.getFullYear()) cell.classList.add('today');
      if (S.day === key) cell.classList.add('picked');
      cell.textContent = d;
      const recs = byDay[key];
      if (recs && recs.length) {
        cell.classList.add('has');
        cell.setAttribute('role', 'button');
        cell.tabIndex = 0;
        const mm = dayMood(recs);
        cell.style.background = mm.color + '66';
        cell.title = recs.length + ' 条 · ' + recs.map((r) => moodOf(r).label).join(' / ') + ' · 点开这天';
        const go = () => pickDay(key);
        cell.onclick = go;
        cell.onkeydown = (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
        };
      } else {
        cell.title = '这一天没有记录';
      }
      cal.appendChild(cell);
    }
  }

  /* 修 bug：日历点有记录的一天 → 切到时间线并只看那一天 */
  function pickDay(key) {
    if (S.day === key) {
      S.day = null;
    } else {
      S.day = key;
      const d = new Date(key + 'T00:00:00');
      S.cal = { y: d.getFullYear(), m: d.getMonth() };
      S.filter = 'all';
      $$('.fchip').forEach((x) => x.classList.toggle('active', x.dataset.f === 'all'));
    }
    S.arc = 'timeline';
    setArchiveTab('records');
    const tl = $('#timeline');
    if (tl && tl.scrollIntoView) tl.scrollIntoView({ block: 'nearest' });
  }

  function goDay(key) {
    S.day = key;
    S.filter = 'all';
    S.keepFilter = true;
    S.arc = 'timeline';
    S.archiveTab = 'records';
    const d = new Date(key + 'T00:00:00');
    S.cal = { y: d.getFullYear(), m: d.getMonth() };
    $$('.fchip').forEach((x) => x.classList.toggle('active', x.dataset.f === 'all'));
    showView('archive');
  }

  function shiftMonth(d) {
    if (!S.cal) { const n0 = new Date(); S.cal = { y: n0.getFullYear(), m: n0.getMonth() }; }
    const n = new Date(S.cal.y, S.cal.m + d, 1);
    S.cal = { y: n.getFullYear(), m: n.getMonth() };
    renderCalendar(filtered(true));
  }

  /* ================= 档案：数据分析 ================= */
  function apRange(p) {
    const now = new Date();
    if (p === 'year') return { from: new Date(now.getFullYear(), 0, 1), to: now, label: '今年' };
    if (p === 'all') return { from: null, to: null, label: '这些日子' };
    return { from: sod(new Date(now.getTime() - 29 * DAY)), to: now, label: '这 30 天' };
  }

  function inRangeTs(r, from, to) {
    const t = new Date(r.ts).getTime();
    if (from && t < from.getTime()) return false;
    if (to && t > to.getTime()) return false;
    return true;
  }

  function renderAnalysis() {
    const range = apRange(S.ap);
    let list = store.read().filter((r) => inRangeTs(r, range.from, range.to));
    list.sort((a, b) => new Date(b.ts) - new Date(a.ts));

    let start = range.from;
    if (!start) {
      const oldest = store.read().reduce((m, r) => {
        const t = new Date(r.ts).getTime();
        return (!m || t < m) ? t : m;
      }, 0);
      start = oldest ? sod(new Date(oldest)) : sod(new Date(Date.now() - 29 * DAY));
    }

    const end = new Date();
    const byDay = {};
    list.forEach((r) => { const k = fmt(r.ts).key; (byDay[k] = byDay[k] || []).push(r); });
    const dayKeys = Object.keys(byDay);
    const active = dayKeys.length;

    const rangeEl = $('#archiveRange');
    const rangeTxt = md(start) + '–' + md(end) + '，共 ' + list.length + ' 条';
    if (rangeEl) rangeEl.textContent = range.from ? rangeTxt : ('全部，共 ' + list.length + ' 条');

    const lead = $('#riverLead');
    if (lead) {
      lead.innerHTML = range.label + '记了 <b>' + active + '</b> 天';
    }

    renderMap(list);
    renderScenes(list);
    renderRhythm(list);
    renderContrast(list);
    renderLetters(list, range.label);
    renderArchiveRecallCards();
  }

  function renderArchiveRecallCards() {
    const host = $('#archiveRecallCards');
    if (!host) return;
    const api = window.LuminaRecallCards;
    const cards = api?.list?.() ?? [];
    if (!cards.length) {
      host.innerHTML = '<span class="snote">在「回看 · 聊着找」确认证据并点击「📌 收入可核验回忆卡」后，卡片会同步出现在这里，方便随时重开与复核。</span>';
      return;
    }
    const live = store.read();
    host.innerHTML = '<div class="archiveRecallGrid">' + cards.map((card) => {
      const fresh = api.checkFreshness ? api.checkFreshness(card, live) : { state: 'valid', reason: '原文指纹一致 · 引文有效' };
      const qQuote = (card.quotes || []).find((q) => q && q.quote)?.quote || '';
      return '<article class="archiveRecallCard" data-freshness="' + escapeHtml(fresh.state) + '">' +
        '<div class="archiveRecallTop">' +
        '<span class="archiveRecallDate">' + escapeHtml(card.memoryDate) + ' · ' + escapeHtml(card.memoryTitle) + '</span>' +
        '<span class="freshnessTag" data-state="' + escapeHtml(fresh.state) + '">' + escapeHtml(fresh.reason) + '</span>' +
        '</div>' +
        '<div class="archiveRecallQuery">' + escapeHtml(card.query) + '</div>' +
        (card.resolutionNote ? '<div class="archiveRecallNote">备注：' + escapeHtml(card.resolutionNote) + '</div>' : '') +
        (qQuote ? '<blockquote class="archiveRecallQuote">“' + escapeHtml(qQuote.slice(0, 72)) + '”</blockquote>' : '') +
        '<div class="archiveRecallActions">' +
        '<button class="btn sm" type="button" data-rc-reopen="' + escapeHtml(card.id) + '">重新核验</button>' +
        (!card.demo ? '<button class="btn sm" type="button" data-rc-orig="' + escapeHtml(card.memoryId) + '">查看原文</button>' : '') +
        '</div></article>';
    }).join('') + '</div>';

    host.querySelectorAll('[data-rc-reopen]').forEach((btn) => {
      btn.onclick = () => {
        const cid = btn.getAttribute('data-rc-reopen');
        setReviewTab('chat');
        showView('review');
        setTimeout(() => { window.LuminaRecallCards?.openInRecall?.(cid); }, 60);
      };
    });
    host.querySelectorAll('[data-rc-orig]').forEach((btn) => {
      btn.onclick = () => openDetail(btn.getAttribute('data-rc-orig'));
    });
  }

  function bindChartTooltip(container, list) {
    let tipEl = container.querySelector('.moodTooltip');
    if (!tipEl) {
      tipEl = document.createElement('div');
      tipEl.className = 'moodTooltip';
      tipEl.hidden = true;
      container.appendChild(tipEl);
    }
    const show = (id, anchorEl) => {
      const rec = list.find((item) => item.id === id);
      if (!rec) return;
      const f = fmt(rec.ts);
      const m = moodOf(rec);
      const preview = (recText(rec) || '').slice(0, 34);
      if (anchorEl.dataset.rhythmSummary) {
        tipEl.innerHTML = '<div><strong>' + escapeHtml(anchorEl.dataset.rhythmSummary) +
          '</strong><em>打开当日最后一条记录 →</em></div>';
      } else tipEl.innerHTML =
        (rec.thumb ? '<img src="' + rec.thumb + '" alt="">' : '') +
        '<div><strong>' + f.m + '月' + f.d + '日 · ' + escapeHtml(m.label || '未标注') + '</strong>' +
        '<span>' + escapeHtml(preview || '（无文字内容）') + '</span>' +
        '<em>点击查看原文 →</em></div>';
      tipEl.hidden = false;
      const rect = container.getBoundingClientRect();
      const targetRect = anchorEl.getBoundingClientRect();
      const cx = Math.min(Math.max(12, targetRect.left - rect.left - 24), Math.max(12, rect.width - 220));
      const cy = Math.max(6, targetRect.top - rect.top - 64);
      tipEl.style.left = cx + 'px';
      tipEl.style.top = cy + 'px';
    };
    const hide = () => { tipEl.hidden = true; };
    container.querySelectorAll('[data-rec-id]').forEach((el) => {
      const id = el.getAttribute('data-rec-id');
      el.addEventListener('mouseenter', () => show(id, el));
      el.addEventListener('focus', () => show(id, el));
      el.addEventListener('mouseleave', hide);
      el.addEventListener('blur', hide);
      el.addEventListener('click', (ev) => { ev.stopPropagation(); hide(); openDetail(id); });
      el.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); hide(); openDetail(id); }
      });
    });
  }

  function renderMap(list) {
    const R = 104, C = 114;
    const box = $('#map');
    const marked = list.filter((r) => r.mood);
    if (!marked.length) {
      box.innerHTML = '<span class="snote">还没有标过心情的记录</span>';
      return;
    }
    let dots = '';
    marked.forEach((r) => {
      const rad = (r.mood.phi * Math.PI) / 180;
      const x = C + Math.cos(rad) * r.mood.r * R;
      const y = C - Math.sin(rad) * r.mood.r * R;
      const tip = fmt(r.ts).m + '/' + fmt(r.ts).d + ' · ' + (r.mood.label || '') + (r.note ? '：' + r.note.slice(0, 24) : '');
      dots += '<circle class="moodDot" tabindex="0" role="button" data-rec-id="' + escapeHtml(r.id) + '" aria-label="' + escapeHtml(tip) + '" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.8" fill="' +
        r.mood.color + '" opacity=".96" stroke="#ffffff" stroke-width="1.6"><title>' + escapeHtml(tip) + '</title></circle>';
    });
    const anchors = ANCHORS.map((a) => {
      const rad = (a.phi * Math.PI) / 180;
      const x = C + Math.cos(rad) * (R + 16), y = C - Math.sin(rad) * (R + 16);
      return '<text x="' + x + '" y="' + y + '" fill="#334155" font-size="12" font-weight="600" text-anchor="middle" dominant-baseline="middle">' + a.key + '</text>';
    }).join('');
    box.innerHTML = '<svg width="228" height="228" viewBox="0 0 228 228" role="img" aria-label="心情分布">' +
      '<circle cx="' + C + '" cy="' + C + '" r="' + R + '" fill="rgba(255,255,255,0.28)" stroke="rgba(30,41,59,.24)" stroke-width="1.1"/>' +
      '<circle cx="' + C + '" cy="' + C + '" r="' + (R / 2) + '" fill="none" stroke="rgba(30,41,59,.15)" stroke-dasharray="3 3"/>' +
      '<line x1="' + (C - R) + '" y1="' + C + '" x2="' + (C + R) + '" y2="' + C + '" stroke="rgba(30,41,59,.15)"/>' +
      '<line x1="' + C + '" y1="' + (C - R) + '" x2="' + C + '" y2="' + (C + R) + '" stroke="rgba(30,41,59,.15)"/>' +
      anchors + dots + '</svg>';
    bindChartTooltip(box, list);
  }

  function renderRhythm(list) {
    const box = $('#rhythmChart');
    if (!box) return;
    if (!list.length) {
      box.innerHTML = '<span class="snote">记下几条日记后，这里会串联成近 30 天时间情绪节律线</span>';
      return;
    }
    const items = list.slice().sort((a, b) => new Date(a.ts) - new Date(b.ts));
    const latestItemTs = items.reduce((m, r) => Math.max(m, new Date(r.ts).getTime()), 0);
    const todayEnd = sod(new Date());
    const hasInRecent30 = latestItemTs >= todayEnd.getTime() - 29 * DAY;
    const endDay = hasInRecent30 || !latestItemTs ? todayEnd : sod(new Date(latestItemTs));

    const byDay = {};
    items.forEach((r) => {
      const k = dayKey(new Date(r.ts));
      (byDay[k] = byDay[k] || []).push(r);
    });

    const W = 680, H = 136, PL = 46, PR = 22, PT = 16, PB = 26;
    const iw = W - PL - PR, ih = H - PT - PB;
    const midY = PT + ih / 2;
    const valOf = (r) => {
      if (!r.mood || !Number.isFinite(r.mood.phi) || !Number.isFinite(r.mood.r)) return null;
      const rad = (r.mood.phi * Math.PI) / 180;
      return Math.max(-1, Math.min(1, r.mood.r * Math.cos(rad)));
    };

    const slots = [];
    for (let i = 0; i < 30; i++) {
      const d = new Date(endDay.getTime() - (29 - i) * DAY);
      const k = dayKey(d);
      const dayRecs = byDay[k] || [];
      const x = PL + (i / 29) * iw;
      if (dayRecs.length) {
        const values = dayRecs.map(valOf).filter((value) => value !== null);
        const avgV = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null;
        const latestRec = dayRecs[dayRecs.length - 1];
        slots.push({ d, k, x, y: midY - (avgV ?? 0) * (ih / 2 - 7), avgV, marked: values.length, rec: latestRec, count: dayRecs.length, empty: false });
      } else {
        slots.push({ d, k, x, y: midY, rec: null, count: 0, empty: true });
      }
    }

    const activePts = slots.filter((s) => !s.empty && s.avgV !== null);
    const segments = [];
    for (let i = 1; i < activePts.length; i++) {
      const prev = activePts[i - 1], cur = activePts[i];
      const gapDays = Math.round((cur.d.getTime() - prev.d.getTime()) / DAY);
      if (gapDays > 1) {
        segments.push('<line x1="' + prev.x.toFixed(1) + '" y1="' + prev.y.toFixed(1) + '" x2="' + cur.x.toFixed(1) + '" y2="' + cur.y.toFixed(1) + '" stroke="rgba(100,116,139,0.38)" stroke-width="1.5" stroke-dasharray="4 3"/>');
      } else {
        segments.push('<line x1="' + prev.x.toFixed(1) + '" y1="' + prev.y.toFixed(1) + '" x2="' + cur.x.toFixed(1) + '" y2="' + cur.y.toFixed(1) + '" stroke="rgba(44,74,46,0.58)" stroke-width="2" stroke-linecap="round"/>');
      }
    }

    const xTicks = [slots[0], slots[14], slots[29]].map((s) =>
      '<text x="' + s.x.toFixed(1) + '" y="' + (H - 6) + '" fill="#64748b" font-size="10" text-anchor="middle">' + (s.d.getMonth() + 1) + '/' + s.d.getDate() + '</text>',
    ).join('');

    const dots = slots.map((s) => {
      const mdLabel = (s.d.getMonth() + 1) + '/' + s.d.getDate();
      if (s.empty) {
        const tip = mdLabel + ' · 当天未记录（留白，非低情绪）';
        return '<circle class="moodDot--empty" cx="' + s.x.toFixed(1) + '" cy="' + midY.toFixed(1) + '" r="3.2" fill="none" stroke="rgba(100,116,139,0.52)" stroke-width="1.4"><title>' + escapeHtml(tip) + '</title></circle>';
      }
      const category = s.avgV === null ? '未标注心情' : s.avgV > .05 ? '偏喜乐' : s.avgV < -.05 ? '偏低落' : '平和';
      const color = s.avgV === null ? '#fff' : s.avgV > .05 ? '#39715a' : s.avgV < -.05 ? '#486886' : '#64748b';
      const summary = s.avgV === null ? category : '日均 ' + s.avgV.toFixed(2) + ' · ' + category;
      const tip = mdLabel + ' · ' + summary + ' · ' + s.count + ' 条记录' + (s.marked < s.count ? '（' + s.marked + ' 条标注）' : '');
      return '<circle class="moodDot" tabindex="0" role="button" data-rec-id="' + escapeHtml(s.rec.id) + '" data-rhythm-summary="' + escapeHtml(tip) + '" aria-label="' + escapeHtml(tip) + '" cx="' + s.x.toFixed(1) + '" cy="' + s.y.toFixed(1) + '" r="5.5" fill="' + color + '" stroke="' + (s.avgV === null ? '#64748b' : '#fff') + '" stroke-width="1.5"><title>' + escapeHtml(tip) + '</title></circle>';
    }).join('');

    box.innerHTML = '<div class="rhythmLegend">' +
      '<span class="rhythmLegendItem"><i class="rhythmDotSample"></i> 每日点位取已标注记录的均值（点圆点查看当日最后一条）</span>' +
      '<span class="rhythmLegendItem"><i class="rhythmEmptySample"></i> 未记录（留白，不计作低情绪）</span>' +
      '</div>' +
      '<svg class="rhythmSvg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="近30天情绪时间节律">' +
      '<line x1="' + PL + '" y1="' + midY.toFixed(1) + '" x2="' + (W - PR) + '" y2="' + midY.toFixed(1) + '" stroke="rgba(30,41,59,.14)" stroke-dasharray="3 3"/>' +
      '<text x="8" y="' + (PT + 10) + '" fill="#64748b" font-size="10">偏喜乐</text>' +
      '<text x="8" y="' + (midY + 3).toFixed(1) + '" fill="#64748b" font-size="10">平和</text>' +
      '<text x="8" y="' + (H - PB) + '" fill="#64748b" font-size="10">偏低落</text>' +
      segments.join('') + xTicks + dots + '</svg>';
    bindChartTooltip(box, list);
  }

  function renderScenes(list) {
    const box = $('#scenes');
    box.innerHTML = '';
    const photos = list.filter((r) => recFacts(r));
    if (!photos.length) {
      box.innerHTML = '<span class="snote">这段时间只有文字，没有画面</span>';
      return;
    }
    const cnt = {};
    photos.forEach((r) => { const f = recFacts(r); cnt[f.scene] = (cnt[f.scene] || 0) + 1; });
    const totalPhotos = Math.max(1, photos.length);
    Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 6).forEach((k) => {
      const share = (cnt[k] / totalPhotos) * 100;
      const shareLabel = share < 0.1 ? '不足 0.1%' : Number(share.toFixed(1)) + '%';
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'srow srow--btn';
      row.title = '查看所有发生在「' + k + '」的记录';
      row.innerHTML = '<span>' + escapeHtml(k) + '</span><span class="sbar"><i style="width:' +
        share + '%"></i></span><span>' + cnt[k] + ' 次 (' + shareLabel + ') →</span>';
      row.onclick = () => {
        S.scene = k;
        S.day = null;
        S.filter = 'all';
        $$('.fchip').forEach((x) => x.classList.toggle('active', x.dataset.f === 'all'));
        setArchiveTab('records');
      };
      box.appendChild(row);
    });
  }

  function colorGap(a, b) {
    const A = hex2rgb(a), B = hex2rgb(b);
    return Math.min(1, Math.sqrt(Math.pow(A[0] - B[0], 2) + Math.pow(A[1] - B[1], 2) + Math.pow(A[2] - B[2], 2)) / 441);
  }

  function renderContrast(list) {
    const box = $('#contrast');
    box.innerHTML = '';
    const photos = list.filter((r) => kindOf(r) === 'photo' && r.palette && r.palette.length);
    if (!photos.length) {
      box.innerHTML = '<span class="snote">文字记录没有照片的颜色可对照</span>';
      return;
    }
    photos.slice(0, 7).forEach((r) => {
      const photo = r.palette[0];
      const gap = colorGap(moodOf(r).color, photo);
      const f = fmt(r.ts);
      const row = document.createElement('div');
      row.className = 'crow';
      row.innerHTML =
        '<span class="sw" style="background:' + moodOf(r).color + '"></span>' +
        '<span class="sw" style="background:' + photo + '"></span>' +
        '<span>' + f.m + '/' + f.d + '</span>' +
        '<span class="gapbar"><i style="width:' + Math.min(100, gap * 100).toFixed(0) + '%"></i></span>' +
        '<span>' + gap.toFixed(2) + '</span>';
      row.title = '照片的颜色，和当时的心情差得越远，越可能是“照片很好看，但我其实不太好”';
      box.appendChild(row);
    });
  }

  function renderLetters(list, label) {
    const box = $('#letters');
    const kpi = $('#archiveKpi');
    if (!list.length) {
      if (kpi) kpi.innerHTML = '';
      box.hidden = false;
      box.innerHTML = emptyState('还没有记录', 'text', '写第一条');
      bindEmpty(box);
      return;
    }
    const byDay = {};
    list.forEach((r) => { byDay[fmt(r.ts).key] = true; });
    const days = Object.keys(byDay).length;
    const n = list.length;
    const night = list.filter((r) => { const h = fmt(r.ts).h; return h >= 21 || h < 3; }).length;
    const photos = list.filter((r) => recFacts(r));
    const scenes = {};
    photos.forEach((r) => { const f = recFacts(r); scenes[f.scene] = (scenes[f.scene] || 0) + 1; });
    const top = Object.keys(scenes).sort((a, b) => scenes[b] - scenes[a])[0];
    if (kpi) {
      const cards = [
        ['记录天数', days + ' 天'],
        [label + '条数', n + ' 条'],
        ['21 点后记录', night + ' 条'],
        [top ? '高频地点' : '含图 / 纯文字', top || (photos.length + ' / ' + (n - photos.length))],
      ];
      kpi.innerHTML = cards.map((c) =>
        '<div class="archiveKpiCard"><span class="archiveKpiLabel">' + escapeHtml(c[0]) +
        '</span><strong class="archiveKpiValue" title="' + escapeHtml(c[1]) + '">' + escapeHtml(c[1]) + '</strong></div>'
      ).join('');
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    const lines = ['<p>' + escapeHtml(label) + '写了 <b>' + n + '</b> 条。</p>'];
    if (night) lines.push('<p>其中 ' + night + ' 条在 21 点以后。</p>');
    if (top) lines.push('<p>最常出现的地方：' + escapeHtml(top) + '。</p>');
    box.hidden = false;
    box.innerHTML = lines.join('');
  }

  /* ================= 回看：按时间 ================= */
  function reviewRange(p) {
    const now = new Date();
    if (p === 'week') {
      const wd = (now.getDay() + 6) % 7;
      const thisMon = sod(new Date(now.getTime() - wd * DAY));
      return {
        from: new Date(thisMon.getTime() - 7 * DAY),
        to: new Date(thisMon.getTime() - 1),
        label: '上周', more: '这 7 天',
      };
    }
    if (p === 'month') {
      const from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      const to = new Date(new Date(now.getFullYear(), now.getMonth(), 1).getTime() - 1);
      return { from: from, to: to, label: '上个月', more: '上个月' };
    }
    if (p === 'year') {
      return { from: new Date(now.getFullYear(), 0, 1), to: now, label: '今年', more: '今年' };
    }
    return { from: null, to: null, label: '这些日子', more: '全部' };
  }

  function renderReview() {
    $$('[data-period]').forEach((b) => b.classList.toggle('active', b.dataset.period === S.rp));
    const range = reviewRange(S.rp);
    let list = store.read().filter((r) => inRangeTs(r, range.from, range.to));
    list.sort((a, b) => new Date(b.ts) - new Date(a.ts));

    const rangeEl = $('#reviewRange');
    if (rangeEl) {
      rangeEl.textContent = range.from
        ? (md(range.from) + '–' + md(range.to) + '，共 ' + list.length + ' 条')
        : ('全部，共 ' + list.length + ' 条');
    }

    const byDay = {};
    list.forEach((r) => { const k = fmt(r.ts).key; (byDay[k] = byDay[k] || []).push(r); });
    const keys = Object.keys(byDay);

    const lead = $('#sumLead');
    const sub = $('#sumSub');
    if (!list.length) {
      if (lead) lead.innerHTML = range.label + '没有记录。';
      if (sub) sub.textContent = '换个范围，或者现在写一条。';
    } else {
      let topKey = null, topN = -1;
      keys.forEach((k) => {
        const n = byDay[k].length;
        if (n > topN || (n === topN && (!topKey || k > topKey))) { topN = n; topKey = k; }
      });
      const first = byDay[topKey][0];
      const td = new Date(topKey + 'T00:00:00');
      if (lead) lead.innerHTML = range.label + '记了 <b>' + keys.length + '</b> 天。';
      if (sub) sub.textContent = cnmd(td) + '最多，那天写的是：' + recText(first);
    }

    const moreText = $('#reviewMoreText');
    if (moreText) moreText.textContent = range.more;

    const box = $('#reviewList');
    box.innerHTML = '';
    if (!list.length) {
      box.innerHTML = emptyState('这段时间还没有记录', 'text', '写一条');
      bindEmpty(box);
      return;
    }
    list.slice(0, 8).forEach((r) => {
      const f = fmt(r.ts);
      const m = moodOf(r);
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'rrow';
      row.innerHTML =
        '<span class="rdate"><b>' + f.m + ' 月 ' + f.d + ' 日</b><span>' + f.hm + '</span></span>' +
        rowMedia(r) +
        '<span class="rtext">' + escapeHtml(recText(r)) + '</span>' +
        '<span class="dot" role="img" aria-label="心情：' + escapeHtml(m.label || '未标注') + '" title="心情：' + escapeHtml(m.label || '未标注') + '" style="background:' + m.color + '"></span>';
      row.onclick = () => openDetail(r.id);
      box.appendChild(row);
    });
  }

  /* ================= 回看：聊着找（旧版检索） ================= */
  const MOOD_WORDS = [
    { w: ['难过', '伤心', '难受', '低落', '丧', '委屈', '空落'], phi: [170, 265], r: [0.32, 1] },
    { w: ['累', '疲惫', '撑不住', '没力气'], phi: [185, 275], r: [0.35, 1] },
    { w: ['焦虑', '烦', '生气', '火大', '愤怒', '压力'], phi: [100, 200], r: [0.3, 1] },
    { w: ['开心', '高兴', '快乐', '雀跃', '爽'], phi: [8, 100], r: [0.25, 1] },
    { w: ['治愈', '放松', '轻松', '舒服', '平静', '安心'], phi: [280, 352], r: [0.1, 0.9] },
  ];

  function parseQuery(text) {
    const now = new Date();
    const day = DAY;
    let from = null, to = null, timeLabel = '';

    if (/今天/.test(text)) { from = sod(now); to = new Date(from.getTime() + day); timeLabel = '今天'; }
    else if (/昨天/.test(text)) { from = new Date(sod(now).getTime() - day); to = sod(now); timeLabel = '昨天'; }
    else if (/前天/.test(text)) { from = new Date(sod(now).getTime() - 2 * day); to = new Date(sod(now).getTime() - day); timeLabel = '前天'; }
    else if (/上周/.test(text)) {
      const wd = (now.getDay() + 6) % 7;
      to = sod(new Date(now.getTime() - wd * day));
      from = new Date(to.getTime() - 7 * day); timeLabel = '上周';
    } else if (/本周|这周/.test(text)) {
      const wd = (now.getDay() + 6) % 7;
      from = sod(new Date(now.getTime() - wd * day)); to = now; timeLabel = '本周';
    } else if (/上个月|上月/.test(text)) {
      from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      to = new Date(now.getFullYear(), now.getMonth(), 1); timeLabel = '上个月';
    } else if (/这个月|本月/.test(text)) {
      from = new Date(now.getFullYear(), now.getMonth(), 1); to = now; timeLabel = '这个月';
    } else if (/去年冬天/.test(text)) {
      from = new Date(now.getFullYear() - 1, 11, 1);
      to = new Date(now.getFullYear(), 2, 1); timeLabel = '去年冬天';
    } else if (/去年/.test(text)) {
      from = new Date(now.getFullYear() - 1, 0, 1); to = new Date(now.getFullYear(), 0, 1); timeLabel = '去年';
    } else if (/今年/.test(text)) {
      from = new Date(now.getFullYear(), 0, 1); to = now; timeLabel = '今年';
    } else {
      const m = text.match(/近\s*(\d+)\s*天/);
      if (m) { from = new Date(now.getTime() - (+m[1]) * day); to = now; timeLabel = '近' + m[1] + '天'; }
    }

    let mood = null;
    for (const mw of MOOD_WORDS) if (mw.w.some((w) => text.indexOf(w) >= 0)) { mood = mw; break; }

    let kw = text
      .replace(/今天|昨天|前天|上周|本周|这周|上个月|上月|这个月|本月|去年冬天|去年|今年|近\s*\d+\s*天|最近|的|我|在|干嘛|干什么|做了什么|是什么|那次|那阵子|的时候/g, ' ')
      .replace(/[，？！,.?!、\s]+/g, ' ');
    for (const mw of MOOD_WORDS) for (const w of mw.w) kw = kw.split(w).join(' ');
    return { from: from, to: to, timeLabel: timeLabel, mood: mood, keywords: kw.split(/\s+/).filter((x) => x.length >= 2) };
  }

  function inMoodRange(rec, mood) {
    if (!rec.mood) return false;
    const phi = ((rec.mood.phi % 360) + 360) % 360;
    const inPhi = mood.phi[0] <= mood.phi[1]
      ? (phi >= mood.phi[0] && phi <= mood.phi[1])
      : (phi >= mood.phi[0] || phi <= mood.phi[1]);
    return inPhi && rec.mood.r >= mood.r[0] && rec.mood.r <= mood.r[1];
  }

  function search(parsed, relax) {
    let list = store.read().slice();
    let usedTime = parsed.timeLabel, usedMood = parsed.mood, relaxed = '';

    if (parsed.from && relax < 2) {
      let from = parsed.from;
      const to = parsed.to || new Date();
      if (relax >= 1) {
        const span = Math.max(to - from, DAY);
        from = new Date(from.getTime() - span * 2);
        relaxed = usedTime + '没找到，范围放宽了一些';
      }
      list = list.filter((r) => {
        const t = new Date(r.ts).getTime();
        return t >= from.getTime() && t <= to.getTime();
      });
    } else if (parsed.from) {
      relaxed = '时间范围太窄，先只看心情和内容';
      usedTime = '';
    }

    if (usedMood && relax < 2) {
      const hit = list.filter((r) => inMoodRange(r, usedMood));
      if (hit.length) list = hit;
      else if (relax >= 1) relaxed = relaxed || '严格算这种心情的没有，把相近的也算上了';
      else list = hit;
    } else if (usedMood) usedMood = null;

    if (parsed.keywords.length) {
      list = list.filter((r) => {
        const blob = recBlob(r);
        return parsed.keywords.every((w) => blob.indexOf(w) >= 0);
      });
    }

    return { list: list.sort((a, b) => new Date(b.ts) - new Date(a.ts)), relaxed: relaxed, usedTime: usedTime, usedMood: usedMood };
  }

  function recallHit(r) {
    const f = fmt(r.ts);
    const m = moodOf(r);
    const yPrefix = f.y === new Date().getFullYear() ? '' : f.y + '年';
    const el = document.createElement('div');
    el.className = 'hit';
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    el.innerHTML = hitMedia(r) +
      '<div class="hm">' +
      '<div class="hd"><span class="dot" style="background:' + m.color + ';display:inline-block;vertical-align:middle;margin-right:6px"></span>' +
      yPrefix + f.m + '月' + f.d + '日 ' + f.hm + ' · ' + m.label + '</div>' +
      '<div class="ht">' + escapeHtml(recText(r)) + '</div></div>';
    el.onclick = () => openDetail(r.id);
    el.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(r.id); }
    };
    return el;
  }

  function renderRecallThread() {
    const box = $('#recallThread');
    if (!box) return;
    box.innerHTML = '';
    R.turns.forEach((t) => {
      const el = document.createElement('div');
      el.className = 'rTurn rTurn--' + (t.role === 'me' ? 'me' : 'it');
      const who = document.createElement('span');
      who.className = 'rWho';
      who.textContent = t.role === 'me' ? '你' : '它';
      const p = document.createElement('p');
      p.textContent = t.text || '';
      el.appendChild(who);
      el.appendChild(p);
      if (t.results && t.results.length) {
        const grid = document.createElement('div');
        grid.className = 'hits rHits';
        t.results.forEach((r) => grid.appendChild(recallHit(r)));
        el.appendChild(grid);
      }
      if (t.more) {
        const more = document.createElement('div');
        more.className = 'rMore';
        more.textContent = t.more;
        el.appendChild(more);
      }
      box.appendChild(el);
    });
    const last = box.lastElementChild;
    if (last && typeof last.offsetTop === 'number') {
      box.scrollTop = Math.max(0, last.offsetTop - 8);
    } else {
      box.scrollTop = box.scrollHeight || 0;
    }
  }

  function renderRecall() {
    renderSamples();
    if (!R.turns.length) {
      R.turns.push({ role: 'it', text: '想找哪段日子？说个大概就行，比如「上个月」「去年冬天」' });
    }
    renderRecallThread();
  }

  function recallAnswer(list) {
    if (!list.length) {
      return {
        text: '这段时间没有记录，没有就是没有，我不替你编，要不要把范围放宽一点，或者换个说法',
        results: [],
      };
    }
    const n = list.length;
    const hours = list.map((r) => fmt(r.ts).h);
    const night = hours.filter((h) => h >= 21 || h < 3).length;
    const photos = list.filter((r) => recFacts(r));
    const scenes = {};
    photos.forEach((r) => { const f = recFacts(r); scenes[f.scene] = (scenes[f.scene] || 0) + 1; });
    const top = Object.keys(scenes).sort((a, b) => scenes[b] - scenes[a])[0];

    const parts = [];
    parts.push((R.filters.timeLabel || '') + (R.filters.timeLabel ? '，找到 ' : '找到 ') + n + ' 条');
    if (night >= Math.ceil(n / 2)) parts.push(night + ' 条在 21 点以后');
    if (top) parts.push('最多的是「' + top + '」');
    if (n - photos.length > 0) parts.push('其中 ' + (n - photos.length) + ' 条只有文字');
    parts.push('要再往前翻翻，还是先看看这几条');
    return {
      text: parts.join('，'),
      results: list.slice(0, 4),
      more: list.length > 4 ? '还有 ' + (list.length - 4) + ' 条，没有全列出来' : '',
    };
  }

  function recallSearch() {
    const parsed = {
      from: R.filters.from, to: R.filters.to, timeLabel: R.filters.timeLabel,
      mood: R.filters.mood, keywords: R.filters.keywords,
    };
    let list = search(parsed, 0).list;
    if (R.filters.negative.length) {
      list = list.filter((r) => R.filters.negative.every((w) => recBlob(r).indexOf(w) < 0));
    }
    return list;
  }

  function resetRecallFilters() {
    R.filters = { from: null, to: null, timeLabel: '', mood: null, keywords: [], negative: [] };
  }

  function resetRecallChat() {
    R.turns = [];
    resetRecallFilters();
    const box = $('#recallThread');
    if (box) box.innerHTML = '';
    if (S.view === 'review' && S.reviewTab === 'chat') renderRecall();
  }

  function recallSend(text) {
    const q = String(text || '').trim();
    if (!q) return toast('说一句想问的');
    R.turns.push({ role: 'me', text: q });
    const inp = $('#q');
    if (inp) inp.value = '';

    if (/就这些|够了|可以了|不用了|停吧/.test(q)) {
      R.turns.push({ role: 'it', text: '好，那这些先放在这里，想写一条的话，随时' });
      renderRecallThread();
      return;
    }

    if (/重新|换个|再找一次/.test(q)) {
      resetRecallFilters();
      R.turns.push({ role: 'it', text: '好，重新来，想找哪段日子？' });
      renderRecallThread();
      return;
    }

    const isNegative = /^(不要|除了|别)/.test(q);
    const isCommand = /再早|往前|更早|放宽|再找找|只看|只要|只留|不要|除了|重新|换个/.test(q);
    let changed = false;

    if (/再早|往前|更早|放宽|再找找/.test(q)) {
      if (R.filters.from) {
        R.filters.from = new Date(R.filters.from.getTime() - 90 * DAY);
        R.filters.timeLabel = '再往前';
      } else {
        R.filters.from = new Date(Date.now() - 365 * DAY);
        R.filters.to = new Date();
        R.filters.timeLabel = '再往前';
      }
      changed = true;
    }

    if (/只看|只要|只留/.test(q)) {
      const m = q.match(/(?:只看|只要|只留)(.+)/);
      const kw = m ? m[1].replace(/那几次|那几天|的时候|的事|[的了吧呢啊了，。？！,.?!\s]+/g, '') : '';
      if (kw) {
        R.filters.keywords = unique(R.filters.keywords.concat([kw]));
        changed = true;
      }
    }

    if (isNegative) {
      const m = q.match(/(?:不要|除了|别)(.+)/);
      const kw = m ? m[1].replace(/那几次|那几天|的时候|的事|[的了吧呢啊了，。？！,.?!\s]+/g, '') : '';
      if (kw) {
        R.filters.negative = unique(R.filters.negative.concat([kw]));
        changed = true;
      }
    }

    const parsed = parseQuery(q);
    if (parsed.from || parsed.to) {
      R.filters.from = parsed.from;
      R.filters.to = parsed.to;
      R.filters.timeLabel = parsed.timeLabel;
      changed = true;
    }
    if (parsed.mood) { R.filters.mood = parsed.mood; changed = true; }
    if (!isNegative && !isCommand && parsed.keywords.length) {
      R.filters.keywords = unique(R.filters.keywords.concat(parsed.keywords));
      changed = true;
    }

    const hasAny = !!(R.filters.from || R.filters.mood || R.filters.keywords.length || R.filters.negative.length);
    if (!changed && !hasAny) {
      R.turns.push({ role: 'it', text: '想找哪段时间，或者哪种心情？给我一个大概就行' });
      renderRecallThread();
      return;
    }
    if (!changed && hasAny) {
      R.turns.push({ role: 'it', text: '还是刚才的范围，要不要放宽一点，或者换个说法' });
      renderRecallThread();
      return;
    }

    const list = recallSearch();
    const ans = recallAnswer(list);
    R.turns.push({ role: 'it', text: ans.text, results: ans.results, more: ans.more });
    renderRecallThread();
  }

  function renderSamples() {
    const box = $('#samples');
    if (!box || box.dataset.done) return;
    box.dataset.done = '1';
    ['上个月让我难过的事', '这个月开心的时候', '最近一次觉得轻松', '去年冬天我在干什么'].forEach((s) => {
      const c = document.createElement('button');
      c.className = 'chip';
      c.type = 'button';
      c.textContent = s;
      c.onclick = () => { resetRecallFilters(); recallSend(s); };
      box.appendChild(c);
    });
  }

  /* ================= 详情 ================= */
  function openDetail(id, { promptFamily = false } = {}) {
    const r = store.read().find((x) => x.id === id);
    if (!r) return;
    const f = fmt(r.ts);
    const kind = kindOf(r);
    const m = moodOf(r);
    const facts = recFacts(r);
    const isText = kind === 'text';
    const isOral = kind === 'oral';
    const factRows = facts ? [
      ['场景', facts.scene], ['光线', facts.light], ['时间', facts.time],
      ['主体', (facts.subjects || []).join('、')], ['没有', (facts.absence || []).join('、')],
    ].filter((x) => x[1]) : [];

    const media = r.thumb ? '<img class="dimg" src="' + r.thumb + '" alt="">'
      : (kind === 'photo' ? '<div class="dimg dimg--none">没有留下照片</div>' : '');

    let body = '';
    if (isOral) {
      body += '<p class="dnote">家庭口述记录：各自保留原话与日期，系统不做合并改写</p>';
    } else if (isText) {
      const said = (r.chat && r.chat.length
        ? r.chat.filter((t) => t.role === 'me').map((t) => t.text).join('\n')
        : (r.note || ''));
      body += '<div class="dsec">你说的</div><div class="dtext">' + escapeHtml(said) + '</div>';
      if (r.reply) body += '<div class="dsec">它接住的</div><div class="dtext">' + escapeHtml(r.reply) + '</div>';
      if (r.question) body += '<div class="dsec">它问的</div><div class="dtext">' + escapeHtml(r.question) + '</div>';
      if (r.final && r.final !== r.note) {
        if (r.draft && r.draft !== r.final) {
          body += '<div class="dsec">它整理的一段</div><div class="dtext">' + escapeHtml(r.draft) + '</div>';
        }
        const label = r.draft && r.draft === r.final ? '它整理的一段' : '留下来的';
        body += '<div class="dsec">' + label + '</div><div class="dtext">' + escapeHtml(r.final) + '</div>';
      } else {
        body += '<p class="dnote">按你写的原话留下</p>';
      }
    } else {
      body += '<div class="dsec">它看见的</div><div class="dfacts">' +
        factRows.map(([k, v]) => '<span class="tag">' + k + '：' + escapeHtml(String(v)) + '</span>').join('') + '</div>';
      body += '<div class="dsec">这一刻</div><div class="dtext">' + escapeHtml(r.draft || '') + '</div>';
      if (r.question) body += '<div class="dsec">它问的</div><div class="dtext">' + escapeHtml(r.question) + '</div>';
      const answerTurn = (r.chat || []).find((t) => t.role === 'me');
      if (answerTurn) body += '<div class="dsec">你答的</div><div class="dtext">' + escapeHtml(answerTurn.text) + '</div>';
      if (r.extra) body += '<div class="dsec">你补的</div><div class="dtext">' + escapeHtml(r.extra) + '</div>';
      body += '<div class="dsec">留一段</div><div class="dtext">' + escapeHtml(r.final || '') + '</div>';
      if (r.note) body += '<div class="dsec">当时写的</div><div class="dtext">' + escapeHtml(r.note) + '</div>';
    }

    const stories = Array.isArray(r.oralStories) ? r.oralStories : [];
    const oralSectionHtml = stories.length
      ? '<section class="detailOralSection" id="detailOralList">' +
        '<div class="detailOralHead"><strong>家庭口述原话录（' + stories.length + ' 段）</strong>' +
        '<span>' + (stories.length >= 2 ? '多位家人的原话并排保留，保留各自视角与日期' : '可邀请家人针对同一张回忆补充各自原话') + '</span></div>' +
        '<div class="oralStoriesGrid' + (stories.length >= 2 ? ' oralStoriesGrid--compare' : '') + '">' +
        stories.map((st) => {
          const qa = [];
          if (st.answers?.whoTook) qa.push('<li>拍摄者：' + escapeHtml(st.answers.whoTook) + '</li>');
          if (st.answers?.whoElse) qa.push('<li>同行人：' + escapeHtml(st.answers.whoElse) + '</li>');
          if (st.answers?.vivid) qa.push('<li>最清楚：' + escapeHtml(st.answers.vivid) + '</li>');
          return '<article class="oralStoryCard">' +
            '<div class="oralStoryMeta"><span class="oralSpeakerTag">' + escapeHtml(st.speaker || '家人') + '</span>' +
            '<span class="oralStoryDate">' + escapeHtml(st.recordedAt || f.key) + '</span></div>' +
            (qa.length ? '<ul class="oralStoryQA">' + qa.join('') + '</ul>' : '') +
            (st.note ? '<blockquote class="oralStoryQuote">' + escapeHtml(st.note) + '</blockquote>' : '') +
            '</article>';
        }).join('') +
        '</div></section>'
      : '';

    const oralAddBoxHtml = '<div class="detailOralAddBox" id="detailOralAddBox" hidden>' +
      '<div class="oralMetaInputs">' +
      '<input id="detailOralSpeaker" type="text" maxlength="20" value="妈妈" placeholder="输入任意讲述人称呼（如：奶奶、舅舅、伴侣、朋友…）">' +
      '<input id="detailOralDate" type="date" value="' + dayKey(new Date()) + '" aria-label="补充日期">' +
      '</div>' +
      '<div class="oralChipRow" id="detailOralSpeakers" role="group" aria-label="补充讲述人"></div>' +
      '<div class="oralVerbatimHead"><label for="detailOralText">家人各自原话（直接口述或打字，绝不覆盖前一位讲述）</label>' +
      '<button class="btn ghost sm voiceBtn" id="detailOralVoiceBtn" type="button" aria-pressed="false">🎙 语音补充</button></div>' +
      '<textarea class="detailEditTextarea" id="detailOralText" maxlength="2000" placeholder="例如：我记得那天是爸爸拿相机拍的，没下雨，你在石凳边上笑得很开心…"></textarea>' +
      '<div class="voiceStatus" id="detailOralVoiceStatus" hidden></div>' +
      '<div class="detailEditRow"><button class="btn ghost sm" type="button" id="detailOralCancel">取消</button><button class="btn primary sm" type="button" id="detailOralSave">保存这位家人的原话</button></div>' +
      '</div>';

    const moodFixes = [
      { label: '☀ 雀跃', phi: 45, r: 0.72 },
      { label: '♧ 平和', phi: 315, r: 0.14 },
      { label: '☂ 烦躁', phi: 135, r: 0.65 },
      { label: '☔ 低落', phi: 225, r: 0.72 },
    ];
    const moodFixHtml = '<div class="detailMoodFix"><div class="detailMoodFixLabel">修正当时心情（同步更新节律与主页）</div><div class="detailMoodPills">' +
      moodFixes.map((mf, i) => '<button class="detailMoodPill" type="button" data-mfix="' + i + '">' + mf.label + '</button>').join('') +
      '</div></div>';
    const editFirstStory = isOral && stories.length > 0;
    const rawNoteForEdit = editFirstStory ? stories[0].note || '' :
      String(r.note || (r.chat && r.chat.filter((t) => t.role === 'me').map((t) => t.text).join('\n')) || r.final || '');
    const editBoxHtml = '<div class="detailEditBox" id="detailEditBox" hidden>' +
      '<textarea class="detailEditTextarea" id="detailEditInput" aria-label="编辑记录正文" maxlength="2000">' + escapeHtml(rawNoteForEdit) + '</textarea>' +
      '<div class="detailEditRow"><button class="btn ghost sm" type="button" id="detailEditCancel">取消</button><button class="btn primary sm" type="button" id="detailEditSave">保存修订并刷新指纹</button></div>' +
      '</div>';

    $('#detailBody').innerHTML = media +
      '<div class="drow">' +
      '<span class="dot" role="img" aria-label="心情：' + escapeHtml(m.label || '未标注') + '" title="心情：' + escapeHtml(m.label || '未标注') + '" style="background:' + m.color + '"></span>' +
      '<span>' + f.full + ' ' + f.hm + '</span><span>·</span><span>' + m.label + '</span>' +
      (isOral ? '<span>·</span><span>家庭口述卡</span>' : isText ? '<span>·</span><span>文字记录</span>' : '') +
      (r.demo ? '<span>·</span><span>示例记录</span>' : '') +
      '</div>' + moodFixHtml + oralSectionHtml + body + oralAddBoxHtml + editBoxHtml + '<div class="detailPostcardSlot" id="detailPostcardSlot" hidden></div>' +
      '<div class="detailAct">' +
      (S.view === 'archive' ? '<button class="btn sm" type="button" id="detailBackArchive">← 返回档案</button>' : '') +
      '<button class="btn sm" type="button" id="btnAddFamilyStory">＋ 家人补充一段原话</button>' +
      '<button class="btn sm" type="button" id="btnPostcard">🎨 意象明信片</button>' +
      '<button class="btn sm" type="button" id="btnEditOriginalNote">✏ ' + (editFirstStory ? '修订首段原话' : '修订原话') + '</button>' +
      '<button class="btn sm" type="button" data-same="' + f.key + '">那天还写了什么</button>' +
      '<button class="btn sm" type="button" data-reflect="1">看看这一段</button>' +
      '<button class="danger" type="button" data-del="' + r.id + '">删除这一条</button>' +
      '</div>';
    $('#detail').hidden = false;

    const addOralToggle = $('#btnAddFamilyStory');
    const addOralBox = $('#detailOralAddBox');
    const addOralInput = $('#detailOralText');
    const addOralSpeaker = $('#detailOralSpeaker');
    if (addOralToggle && addOralBox) {
      addOralToggle.onclick = () => {
        addOralBox.hidden = !addOralBox.hidden;
        if (!addOralBox.hidden) {
          const ovBtn = $('#detailOralVoiceBtn');
          const ovStat = $('#detailOralVoiceStatus');
          if (ovBtn && addOralInput && window.LuminaVoice?.bind) {
            window.LuminaVoice.bind({ button: ovBtn, target: addOralInput, statusEl: ovStat, defaultLabel: '🎙 语音补充' });
          }
          addOralInput?.focus();
        }
      };
    }
    mountSpeakerChips($('#detailOralSpeakers'), addOralSpeaker, '妈妈', () => {});
    if (promptFamily && addOralBox && addOralInput && addOralToggle) {
      addOralBox.classList.add('sg-family-prompt');
      addOralBox.insertAdjacentHTML('afterbegin',
        '<div class="familyCardBadge">家庭追问卡 · 长辈大字模式</div><h3>邀请家人顺着这条记录补充原话</h3><ol class="familyPromptList"><li>你记得当时在哪里、大概是什么时候吗？</li><li>那天还有谁在场？天气怎么样？</li><li>哪一个细节让你印象最深？</li></ol>');
      if (addOralSpeaker) addOralSpeaker.value = '';
      addOralInput.placeholder = '从记得的细节开始，说几句或点语音口述就好。';
      if (addOralBox.hidden) addOralToggle.click();
      setTimeout(() => {
        const sheet = document.querySelector('#detail .sheet3');
        if (sheet) sheet.scrollTop = 0;
        try { addOralInput.focus({ preventScroll: true }); } catch {}
      }, 40);
    }
    const cancelOralAdd = $('#detailOralCancel');
    if (cancelOralAdd && addOralBox) cancelOralAdd.onclick = () => { addOralBox.hidden = true; };
    const saveOralAdd = $('#detailOralSave');
    if (saveOralAdd && addOralInput) {
      saveOralAdd.onclick = async () => {
        window.LuminaVoice?.stopAll?.();
        const text = addOralInput.value.trim();
        if (!text) return toast('先填一句家人的补充原话');
        const speaker = (addOralSpeaker?.value || '').trim() || '家人';
        rememberSpeaker(speaker);
        const recordedAt = ($('#detailOralDate')?.value || dayKey(new Date())).trim();
        const list = store.read();
        const target = list.find((x) => x.id === id);
        if (!target) return;
        const arr = Array.isArray(target.oralStories) ? target.oralStories.slice() : [];
        if (arr.length >= 30) return toast('每张口述卡可留存 30 段讲述，请新建一张口述卡补充');
        arr.push({
          id: 'os_' + Date.now().toString(36),
          speaker,
          recordedAt,
          answers: {},
          note: text,
        });
        target.oralStories = arr;
        if (target.kind === 'oral') target.final = window.LuminaRecords.formatOralStories(arr);
        target.updatedAt = Date.now();
        if (!await store.write(list)) return;
        window.dispatchEvent(new CustomEvent('lumina:records-changed', { detail: { origin: 'local' } }));
        openDetail(id);
        renderHome(); renderReview();
        if (S.archiveTab === 'analysis') renderAnalysis();
        else renderRecordsPane();
        toast('已补充「' + speaker + '」的独立原话');
      };
    }

    const backArch = $('#detailBackArchive');
    if (backArch) backArch.onclick = () => { $('#detail').hidden = true; };

    $('#detailBody').querySelectorAll('[data-mfix]').forEach((btn) => {
      btn.onclick = async () => {
        const spec = moodFixes[Number(btn.getAttribute('data-mfix'))];
        if (!spec) return;
        const nextMood = moodFrom(spec.phi, spec.r);
        const list = store.read();
        const target = list.find((x) => x.id === id);
        if (!target) return;
        target.mood = nextMood;
        if (!await store.write(list)) return;
        window.dispatchEvent(new CustomEvent('lumina:records-changed', { detail: { origin: 'local' } }));
        openDetail(id);
        renderHome(); renderReview();
        if (S.archiveTab === 'analysis') renderAnalysis();
        else renderRecordsPane();
        toast('已更新这条记录的心情');
      };
    });

    const editToggle = $('#btnEditOriginalNote');
    const editBox = $('#detailEditBox');
    const editInput = $('#detailEditInput');
    if (editToggle && editBox) {
      editToggle.onclick = () => {
        editBox.hidden = !editBox.hidden;
        if (!editBox.hidden && editInput) editInput.focus();
      };
    }
    const editCancel = $('#detailEditCancel');
    if (editCancel && editBox) editCancel.onclick = () => { editBox.hidden = true; };
    const editSave = $('#detailEditSave');
    if (editSave && editInput) {
      editSave.onclick = async () => {
        const nextText = editInput.value.trim();
        if (!nextText) return toast('原文内容不能为空');
        const list = store.read();
        const target = list.find((x) => x.id === id);
        if (!target) return;
        if (editFirstStory && target.oralStories?.[0]) {
          target.oralStories[0].note = nextText;
          target.note = window.LuminaRecords.formatOralStories(target.oralStories.slice(0, 1));
          target.final = window.LuminaRecords.formatOralStories(target.oralStories);
          target.updatedAt = Date.now();
        } else {
          if (!target.note) {
            const meTurn = target.chat?.find((t) => t.role === 'me');
            if (meTurn) meTurn.text = nextText;
          }
          target.note = nextText;
          if (target.final === r.note || !target.final) target.final = nextText;
        }
        if (!await store.write(list)) return;
        window.dispatchEvent(new CustomEvent('lumina:records-changed', { detail: { origin: 'local' } }));
        openDetail(id);
        renderHome(); renderReview();
        if (S.archiveTab === 'analysis') renderAnalysis();
        else renderRecordsPane();
        toast('已保存原话修订；相关回忆卡已同步复核指纹');
      };
    }

    const btnPostcard = $('#btnPostcard');
    if (btnPostcard) btnPostcard.onclick = () => { window.LuminaPostcard?.openForRecord?.(r); };
    window.LuminaPostcard?.renderDetailSlot?.($('#detailPostcardSlot'), r);
    const same = $('#detailBody').querySelector('[data-same]');
    if (same) same.onclick = () => {
      $('#detail').hidden = true;
      goDay(same.dataset.same);
    };
    const refl = $('#detailBody').querySelector('[data-reflect]');
    if (refl) refl.onclick = () => {
      $('#detail').hidden = true;
      S.rp = 'month';
      showView('review');
    };
    const del = $('#detailBody').querySelector('[data-del]');
    if (del) del.onclick = async () => {
      if (!confirm('删除后不可恢复，确定？')) return;
      if (!await store.remove(r.id)) return;
      $('#detail').hidden = true;
      renderHome(); renderReview();
      if (S.archiveTab === 'analysis') renderAnalysis();
      else renderRecordsPane();
      toast('已删除');
    };
  }

  /* ================= 示例与工具 ================= */
  function syntheticThumb(color) {
    const c = document.createElement('canvas');
    c.width = 320; c.height = 240;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 320, 240);
    g.addColorStop(0, color); g.addColorStop(1, '#dfe1e5');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 240);
    ctx.globalAlpha = .3;
    for (let k = 0; k < 10; k++) {
      ctx.beginPath();
      ctx.arc(40 + k * 28, 120 + Math.sin(k) * 50, 12 + (k % 4) * 6, 0, Math.PI * 2);
      ctx.fillStyle = k % 2 ? '#ffffff' : '#242a33';
      ctx.fill();
    }
    return c.toDataURL('image/jpeg', 0.72);
  }

  async function seed() {
    try { await store.ready(); } catch { return toast("本地数据库还未准备好"); }
    const daysAgoIso = (daysAgo, hour = 15, minute = 20) => {
      const d = new Date(Date.now() - daysAgo * 86400000);
      d.setHours(hour, minute, 0, 0);
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00+08:00`;
    };
    const dayOnly = (daysAgo) => daysAgoIso(daysAgo).slice(0, 10);

    const specs = [
      {
        id: 'seed0', iso: daysAgoIso(0, 9, 25), phi: 52, r: .64, note: '慢慢吃了一顿早饭', thumb: SEED_THUMBS.toast,
        scene: '窗边的餐桌', light: '早上的侧光', subj: ['吐司', '盘子', '热茶'], abs: [], photo: '#c9a27a',
        draft: '窗边的餐桌，盘子里放着吐司和热茶，早上的侧光落在桌面',
        final: '早上煎了吐司，坐在窗边慢慢吃完，阳光落在盘子上，不慌不忙',
      },
      {
        id: 'seed1', iso: daysAgoIso(1, 21, 15), phi: 218, r: .52, note: '下雨了，在窗边听雨', thumb: SEED_THUMBS.rain,
        scene: '窗边的室内', light: '夜雨里的一盏小灯', subj: ['雨点', '玻璃', '台灯'], abs: ['画面里没有人'], photo: '#8d9b9c',
        draft: '窗边的室内，雨点挂在玻璃上，屋里只亮着一盏小台灯',
        final: '下雨了，雨点挂在玻璃上，屋里只开了一盏暖黄小台灯，我听了很久的雨',
      },
      {
        id: 'seed_oral_osmanthus', iso: daysAgoIso(2, 15, 30), phi: 52, r: .55, kind: 'oral',
        note: '桂花树下老照片口述（外婆 · 妈妈各自保留原话）', thumb: SEED_THUMBS.leaves,
        scene: '老宅院子桂花树下', light: '秋日下午微光', subj: ['桂花', '石凳', '竹篮'], abs: [], photo: '#a85a2a',
        draft: '',
        final: `[外婆 · ${dayOnly(2)} 口述] 桂花树下这张是舅舅拿海鸥胶片机拍的，那天刚下过小雨，院子台阶上全是桂花。`,
        oralStories: [
          {
            id: 'os_seed_1',
            speaker: '外婆',
            recordedAt: dayOnly(2),
            answers: { whoTook: '舅舅拿海鸥胶片机拍的', whoElse: '妈妈也在屋檐下', vivid: '刚下过小雨，台阶上全是桂花，竹篮里是刚摘的橘子' },
            note: '桂花树下这张是舅舅拿海鸥胶片机拍的，那天刚下过小雨，院子台阶上全是桂花。',
          },
          {
            id: 'os_seed_2',
            speaker: '妈妈',
            recordedAt: dayOnly(1),
            answers: { whoTook: '爸爸拿数码相机拍的', whoElse: '外婆和妹妹在石凳旁', vivid: '那天一路是晴天、只是秋风有点凉，竹篮里装的是青苹果' },
            note: '我记得那天是爸爸拍的，没下雨只是风大，你在石凳边笑得很开心。',
          },
        ],
      },
      {
        id: 'seed3', iso: daysAgoIso(3, 22, 40), phi: 232, r: .68, note: '夜深了，有点累', thumb: SEED_THUMBS.book,
        scene: '夜里的桌面', light: '只有一处暖光', subj: ['摊开的书', '深色布面'], abs: ['画面里没有人'], photo: '#3f4a52',
        draft: '夜里的桌面，一本摊开的书放在深色布面上，画面里没有人',
        final: '今晚其实有点撑不住，书摊在桌上也没翻几页，倒杯温水坐了一会儿就睡了',
      },
      {
        id: 'seed4', iso: daysAgoIso(4, 18, 50), phi: 48, r: .58, note: '和老友吃了顿热汤面', thumb: SEED_THUMBS.dinner,
        scene: '街角小馆的餐桌', light: '暖黄色吊灯', subj: ['粗陶碗', '热汤', '白桌布'], abs: [], photo: '#d8d2c8',
        draft: '餐桌上放着两碗热汤和一碟小菜，灯光很柔',
        final: '下班和小林去老店吃了热汤面，谁都没看手机，聊了许多毕业前的小事',
      },
      {
        id: 'seed_oral_bridge', iso: daysAgoIso(6, 16, 20), phi: 305, r: .42, kind: 'oral',
        note: '城东老石桥渡口合影（爷爷 · 姑姑各自保留原话）', thumb: SEED_THUMBS.dew,
        scene: '城东老石桥渡口', light: '傍晚河面反光', subj: ['石桥', '木船', '芦苇'], abs: [], photo: '#7d8f7e',
        draft: '',
        final: `[爷爷 · ${dayOnly(6)} 口述] 一九八八年秋天，我们在城东老石桥渡口等木船过河，桥头还摆着两盆野菊花。`,
        oralStories: [
          {
            id: 'os_bridge_1',
            speaker: '爷爷',
            recordedAt: dayOnly(6),
            answers: { whoTook: '照相馆陈师傅摇着木船前拍的', whoElse: '你姑姑背着帆布书包站在最左边', vivid: '一九八八年秋天，石桥边还摆着两盆野菊花' },
            note: '一九八八年秋天，刚修完城东老石桥，我们在渡口等木船过河。',
          },
          {
            id: 'os_bridge_2',
            speaker: '姑姑',
            recordedAt: dayOnly(5),
            answers: { whoTook: '父亲借了厂里的凤凰相机拍的', whoElse: '婶婶拎着热水瓶在后面', vivid: '那年是一九九一年初夏，河边根本没有菊花' },
            note: '应该是九一年初夏拍的，当时河水涨得很高，我们是走铁索便桥过去的。',
          },
        ],
      },
      {
        id: 'seed6', iso: daysAgoIso(8, 20, 30), phi: 232, r: .45, note: '屋里很安静，点着床头灯', thumb: SEED_THUMBS.lamp,
        scene: '卧室的床头', light: '一盏暖灯', subj: ['床头灯', '白色花瓶'], abs: ['画面里没有人'], photo: '#c9b8a8',
        draft: '卧室的床头，一盏暖灯亮着，旁边有白色花瓶',
        final: '晚上只留着床头灯，屋里安静极了，翻了半章散文，心情慢慢落定下来',
      },
      {
        id: 'seed7', iso: daysAgoIso(10, 8, 20), phi: 305, r: .40, note: '早上难得清醒', thumb: SEED_THUMBS.windowPlants,
        scene: '窗台', light: '上午的阳光', subj: ['一排盆栽', '百叶窗'], abs: [], photo: '#8a9b7a',
        draft: '窗台上摆着一排盆栽，上午的阳光照在叶子上',
        final: '早上难得清醒，窗台的盆栽被太阳照着，我在那儿晒了十分钟日光',
      },
      {
        id: 'seed_oral_dumplings', iso: daysAgoIso(12, 14, 20), phi: 46, r: .54, kind: 'oral',
        note: '腊月灶台包冻饺子（奶奶 · 爸爸各自保留原话）', thumb: SEED_THUMBS.bread,
        scene: '老屋厨房面板前', light: '冬夜白炽灯暖雾', subj: ['擀面杖', '瓷盆', '水汽'], abs: [], photo: '#b08a6a',
        draft: '',
        final: `[奶奶 · ${dayOnly(12)} 口述] 腊月廿八下着小雪，我和你姑把白菜猪肉冻饺子摆满三张木盖帘。`,
        oralStories: [
          {
            id: 'os_dump_1',
            speaker: '奶奶',
            recordedAt: dayOnly(12),
            answers: { whoTook: '爷爷举着海鸥相机站在门槛外拍的', whoElse: '大姑在旁边擀饺子皮', vivid: '腊月廿八飘小雪，白菜猪肉馅里还剁了点海米' },
            note: '腊月廿八外面飘着雪，大锅水刚滚起来，屋里热气把镜片都熏模糊了。',
          },
          {
            id: 'os_dump_2',
            speaker: '爸爸',
            recordedAt: dayOnly(11),
            answers: { whoTook: '小舅拍完还吃了两碗', vivid: '那锅明明包的是酸菜猪肉馅，那天夜里吹北风没下雪' },
            note: '我最记得那晚是酸菜馅，面皮擀得厚实，出锅蘸蒜泥香得很。',
          },
        ],
      },
      {
        id: 'seed9', iso: daysAgoIso(14, 22, 40), phi: 246, r: .58, note: '又加班了，泡了壶乌龙', thumb: SEED_THUMBS.tea,
        scene: '木桌上', light: '室内偏暗', subj: ['茶壶', '杯子', '深色木纹'], abs: [], photo: '#5a4a3c',
        draft: '木桌上放着茶壶和杯子，室内偏暗，桌面是深色木纹',
        final: '又加班到十点半，茶凉了续上热水，好在明天不用早起赶方案',
      },
      {
        id: 'seed10', iso: daysAgoIso(16, 17, 45), phi: 52, r: .55, note: '和小林在河边看晚霞', thumb: SEED_THUMBS.fruit,
        scene: '河堤步道', light: '落日前的金橙光', subj: ['橘色天空', '栏杆', '冰豆浆'], abs: [], photo: '#c25a4a',
        draft: '河堤边晚霞映在水面上，晚风很柔',
        final: '和小林在河边看晚霞，风很温柔，天边烧成一整片橘粉色，走得都不想回家',
      },
      {
        id: 'seed_oral_bicycle', iso: daysAgoIso(19, 17, 10), phi: 305, r: .38, kind: 'oral',
        note: '凤凰牌二八大杠接放学（外公口述 · 待补其他人视角）', thumb: SEED_THUMBS.plant,
        scene: '小学校门口老槐树下', light: '放学时分斜阳', subj: ['老槐树', '二八大杠', '铁饭盒'], abs: [], photo: '#5a7a4a',
        draft: '',
        final: `[外公 · ${dayOnly(19)} 口述] 车大梁上绑了块红绒垫，下雨天就披着那件绿色雨衣驮你回家。`,
        oralStories: [
          {
            id: 'os_bike_1',
            speaker: '外公',
            recordedAt: dayOnly(19),
            answers: { whoTook: '校门口照相摊顺手抓拍的', vivid: '车把挂着铝制饭盒，一路叮当响' },
            note: '车大梁上缠了一圈红绒布怕磕着腿，下小雨时你躲在我墨绿色雨衣后头。',
          },
        ],
      },
      {
        id: 'seed12', iso: daysAgoIso(21, 16, 20), phi: 305, r: .33, note: '周末烤了核桃面包', thumb: SEED_THUMBS.bread,
        scene: '桌面', light: '柔和的自然光', subj: ['面包', '果酱'], abs: [], photo: '#b08a6a',
        draft: '桌面上放着一整块面包和一小碟果酱，光很柔',
        final: '烤了核桃面包，抹了杏子果酱，掰了一半给邻居，屋里都是麦子的味道',
      },
      {
        id: 'seed13', iso: daysAgoIso(23, 7, 30), phi: 305, r: .33, note: '早起在公园走了走', thumb: SEED_THUMBS.dew,
        scene: '清晨的草地', light: '刚升起的太阳', subj: ['草叶', '露水'], abs: [], photo: '#b8b06a',
        draft: '清晨的草地，草叶上都是露水，太阳刚出来',
        final: '早起去公园走了两圈，草叶上沾着露水，阳光照在长椅上，心里敞亮不少',
      },
      {
        id: 'seed14', iso: daysAgoIso(25, 22, 15), phi: 224, r: .54, note: '连续赶工有点疲惫', thumb: SEED_THUMBS.rain,
        scene: '深夜窗台', light: '冷蓝夜色微光', subj: ['水杯', '玻璃雾气'], abs: ['画面里没有人'], photo: '#6f818b',
        draft: '夜色里的玻璃窗，桌上放着半杯温水',
        final: '改完第三版材料已经凌晨，窗外静悄悄的，给自己放两首雨声慢慢平复',
      },
      {
        id: 'seed15', iso: daysAgoIso(27, 15, 40), phi: 52, r: .55, note: '午后晒着太阳翻完旧书', thumb: SEED_THUMBS.fruit,
        scene: '桌面', light: '下午的自然光', subj: ['水果盘', '旧书', '桂花茶'], abs: [], photo: '#c25a4a',
        draft: '桌面上有一盘水果、一本打开的书和一杯茶',
        final: '下午切了一盘橘子，泡了杯桂花茶晒着太阳看书，难得不赶时间',
      },
      {
        id: 'seed16', iso: daysAgoIso(28, 19, 5), phi: 305, r: .42, note: '整理阳台多肉与绿萝', thumb: SEED_THUMBS.windowPlants,
        scene: '阳台花架', light: '傍晚余晖', subj: ['绿萝', '陶盆', '喷壶'], abs: [], photo: '#7d9370',
        draft: '阳台花架上摆满绿萝和陶盆',
        final: '给绿萝剪掉几片枯叶，换了新的红陶盆，土里散发出一股清新的草木味',
      },
      {
        id: 'seed17', iso: daysAgoIso(29, 16, 0), phi: 305, r: .45, note: '窗边琴叶榕长出新叶', thumb: SEED_THUMBS.plant,
        scene: '窗边的绿植', light: '白天的柔光', subj: ['大叶植物', '白纱窗'], abs: [], photo: '#5a7a4a',
        draft: '窗边的绿植，大叶子被白天的柔光照着',
        final: '给窗边的琴叶榕浇了水，最顶上那片嫩绿色的新叶子又展开了一点',
      },
      {
        id: "seed_oral_starlight", iso: daysAgoIso(5, 20, 30), phi: 48, r: 0.52, kind: 'oral',
        note: "夏夜院子竹床摇蒲扇看银河（外婆 · 舅舅各自保留原话）", thumb: SEED_THUMBS.tea,
        scene: "老宅院子乘凉", light: "夏夜星光微芒", subj: ["竹床", "蒲扇", "老井"], abs: [], photo: "#7a8c7e",
        draft: '',
        final: `[外婆 · ${dayOnly(5)} 口述] 那年夏天巷里停电，我们都搬竹床到院子里，摇着蒲扇啃冰西瓜，我数星星数到银河都看清楚了。`,
        oralStories: [
          {
            id: "os_star_1",
            speaker: "外婆",
            recordedAt: dayOnly(5),
            answers: {"whoTook": "那年夏天巷里停电，家家都搬出来乘凉，我们坐在竹床上啃冰西瓜", "whoElse": "你舅舅小小年纪也躺着数星星，数着数着就睡着了", "vivid": "银河亮得跟撒了盐一样，蒲扇拍蚊子，老井里湃着的西瓜捞出来切开，甜津津的"},
            note: "那年夏天巷里停电，我们都搬竹床到院子里，摇着蒲扇啃冰西瓜，我数星星数到银河都看清楚了。",
          },
          {
            id: "os_star_2",
            speaker: "舅舅",
            recordedAt: dayOnly(4),
            answers: {"whoTook": "停电倒不至于，街口那盏路灯其实一直亮着，是巷子里头暗", "whoElse": "外婆摇蒲扇，我躺在竹床上听她讲牛郎织女", "vivid": "喝的是老井湃的绿豆汤，不是西瓜，凉气从喉咙一直落到心里，竹床被汗浸出一圈印子"},
            note: "街口路灯其实一直亮着，我们喝的是老井湃的绿豆汤，躺在竹床上听外婆讲牛郎织女的故事。",
          },
        ],
      },
      {
        id: "seed_oral_portrait", iso: daysAgoIso(9, 14, 45), phi: 308, r: 0.44, kind: 'oral',
        note: "老屋堂前黑白全家福（爷爷 · 奶奶各自保留原话）", thumb: SEED_THUMBS.lamp,
        scene: "老屋八仙桌前", light: "晴天天井散射光", subj: ["八仙桌", "相框", "樟木箱"], abs: [], photo: "#8b7d70",
        draft: '',
        final: `[爷爷 · ${dayOnly(9)} 口述] 这张全家福是1984年中秋拍的，大伯去省城出差没赶回来，一家人守着八仙桌照了相。`,
        oralStories: [
          {
            id: "os_port_1",
            speaker: "爷爷",
            recordedAt: dayOnly(9),
            answers: {"whoElse": "大伯去省城出差，没赶回来，相片里就缺他一个", "vivid": "八仙桌擦了三遍，樟木箱抬到桌边当背景，奶奶换了件新褂子", "whoTook": "1984年中秋，照相馆的人背着机器上门来拍的"},
            note: "这张全家福是1984年中秋拍的，大伯去省城出差没赶回来，一家人守着八仙桌照了相。",
          },
          {
            id: "os_port_2",
            speaker: "奶奶",
            recordedAt: dayOnly(8),
            answers: {"whoElse": "大伯也在，只是小姑去县里进修了，不在相片里", "vivid": "相框后来一直摆在樟木箱上头，玻璃擦得能照见人影", "whoTook": "是一九八六年春节拍的，我记得清楚，那晚饺子还没下锅"},
            note: "相片是一九八六年春节拍的，大伯也在，只是小姑去县里进修了，桌上摆着刚蒸好的枣馒头。",
          },
        ],
      },
      {
        id: "seed_oral_watchshop", iso: daysAgoIso(15, 16, 15), phi: 230, r: 0.46, kind: 'oral',
        note: "青石板巷口老修表铺（爸爸 · 姑姑各自保留原话）", thumb: SEED_THUMBS.book,
        scene: "巷口修表铺玻璃柜台", light: "微阴午后天光", subj: ["修表台", "铜放大镜", "皮表带"], abs: [], photo: "#627380",
        draft: '',
        final: `[爸爸 · ${dayOnly(15)} 口述] 那天落着春雨，我送去修的是上海牌机械表，老陈师傅夹着铜放大镜，镊子尖比针还稳。`,
        oralStories: [
          {
            id: "os_watch_1",
            speaker: "爸爸",
            recordedAt: dayOnly(15),
            answers: {"whoElse": "他一边修一边问你爷爷的身体，手上一刻不停", "vivid": "那天下着春雨，青石板泛着水光，我送去修的是上海牌机械表，玻璃柜台上有雨点味", "whoTook": "巷口修表的老陈师傅，戴铜放大镜的"},
            note: "那天落着春雨，我送去修的是上海牌机械表，老陈师傅夹着铜放大镜，镊子尖比针还稳。",
          },
          {
            id: "os_watch_2",
            speaker: "姑姑",
            recordedAt: dayOnly(14),
            answers: {"whoElse": "他收钱只收一半，说熟人巷里巷外的不好意思多要", "vivid": "是深秋晴天，风大得很，送去配表带的是海鸥牌手表，皮子味混着表油味", "whoTook": "也是老陈师傅，配的牛皮表带，边角还给他打磨圆了"},
            note: "深秋晴天风大，我拿海鸥牌手表去配皮表带，老陈师傅挑了半天皮子，还多送了根表针。",
          },
        ],
      },
      {
        id: "seed_oral_autumnhill", iso: daysAgoIso(22, 15, 10), phi: 148, r: 0.41, kind: 'oral',
        note: "重阳登高亭前合影（妈妈口述 · 待补其他人视角）", thumb: SEED_THUMBS.leaves,
        scene: "城郊石亭石阶", light: "秋高气爽斜阳", subj: ["石亭", "茱萸枝", "帆布包"], abs: [], photo: "#9c6a3e",
        draft: '',
        final: `[妈妈 · ${dayOnly(22)} 口述] 那年重阳天特别高，我们爬到石亭前照了张相，帆布包里揣着煮鸡蛋，石阶上落满了黄叶。`,
        oralStories: [
          {
            id: "os_hill_1",
            speaker: "妈妈",
            recordedAt: dayOnly(22),
            answers: {"whoElse": "你外婆走不动石阶，就在亭子里看着包", "vivid": "石亭柱子边插了枝茱萸，帆布包里装的煮鸡蛋和月饼，风一吹满山黄叶响", "whoTook": "过路的一位老师帮我们按的快门"},
            note: "那年重阳天特别高，我们爬到石亭前照了张相，帆布包里揣着煮鸡蛋，石阶上落满了黄叶。",
          },
        ],
      },
      {
        id: "seed18", iso: daysAgoIso(0, 19, 40), phi: 310, r: 0.44, note: "一壶茶配一段散文", thumb: SEED_THUMBS.lamp,
        scene: "书桌", light: "台灯暖光", subj: ["手冲茶", "散文集", "台灯"], abs: ["画面里没有人"], photo: "#6c7d78",
        draft: "书桌上一壶手冲茶冒着热气，旁边摊开一本散文集，台灯的暖光落在纸页边缘。",
        final: "晚上泡了一壶茶，随手翻开散文读了几页。灯光很暖，茶也刚好温热，这样的夜里什么都不想，只觉得踏实。",
      },
      {
        id: "seed19", iso: daysAgoIso(7, 10, 25), phi: 48, r: 0.56, note: "周六清晨逛菜场", thumb: SEED_THUMBS.fruit,
        scene: "菜场花摊", light: "上午自然光", subj: ["橙子", "雏菊", "水果摊"], abs: [], photo: "#c97b54",
        draft: "周六上午的菜场，花摊边上摆着刚到的新鲜果蔬，橙子和雏菊挨在一起，颜色很鲜亮。",
        final: "难得起个早去菜场，水果和花摆在一处，看着就高兴。买了几个橙子，顺手也带了一把雏菊回家。",
      },
      {
        id: "seed20", iso: daysAgoIso(10, 18, 10), phi: 226, r: 0.52, note: "阵雨落在书店窗上", thumb: SEED_THUMBS.rain,
        scene: "旧书店门口", light: "阴雨天散射光", subj: ["玻璃橱窗", "水珠", "旧书"], abs: ["画面里没有人"], photo: "#5e727c",
        draft: "傍晚阵雨过后，旧书店的玻璃橱窗上挂着水珠，橱窗里旧书的封面在昏暗里显得模糊。",
        final: "傍晚赶上一场阵雨，躲进书店的屋檐下。橱窗玻璃蒙着水珠，里面的旧书影影绰绰，反而有种安静的好看。",
      },
      {
        id: "seed21", iso: daysAgoIso(11, 15, 35), phi: 145, r: 0.46, note: "翻阅城南旧地方志", thumb: SEED_THUMBS.book,
        scene: "老图书馆", light: "午后窗光", subj: ["靠窗木桌", "地方志"], abs: [], photo: "#847b6a",
        draft: "城南老图书馆里，靠窗的木桌上摊着一册地方志，午后的光从窗外斜斜地照在泛黄的书页上。",
        final: "下午去城南的旧图书馆，翻了翻地方志。窗边的光斜斜落在纸页上，字迹已经发黄，读着旧时的街巷名，觉得时间慢了下来。",
      },
      {
        id: "seed22", iso: daysAgoIso(13, 16, 50), phi: 56, r: 0.58, note: "满街落叶像下雨", thumb: SEED_THUMBS.leaves,
        scene: "午后银杏道", light: "斜阳透叶", subj: ["单车", "银杏", "落叶"], abs: [], photo: "#b58645",
        draft: "骑车穿过银杏道，叶子被风卷起，斜阳里金黄一片，我放慢速度不想错过。",
        final: "今天骑车穿过银杏道，午后斜阳把满街叶子照成金色，一阵风卷起落叶纷纷扬扬落在车筐和肩上，我索性放慢速度，慢慢骑完了这条最漂亮的路。",
      },
      {
        id: "seed23", iso: daysAgoIso(17, 14, 20), phi: 302, r: 0.41, note: "茶香混着旧唱片", thumb: SEED_THUMBS.tea,
        scene: "社区老茶馆", light: "窗边柔光", subj: ["老茶馆", "黑胶", "热茶"], abs: [], photo: "#7b8a78",
        draft: "老茶馆窗边喝热茶听黑胶，午后的声音都慢了下来。",
        final: "下午躲进社区老茶馆，窗边位子有细细的柔光。老板换了张黑胶唱片，沙沙声混着茶香，我捧着热茶什么也没做，就这么听了一下午，整个人都松了下来。",
      },
      {
        id: "seed24", iso: daysAgoIso(20, 21, 45), phi: 238, r: 0.59, note: "关东煮捂热了手", thumb: SEED_THUMBS.dinner,
        scene: "冬夜便利店", light: "暖灯夜色", subj: ["便利店", "关东煮", "夜路"], abs: [], photo: "#4d5761",
        draft: "冬夜在便利店买了热关东煮，捧着一路慢慢走回家。",
        final: "冬夜快十点才出门买东西，在便利店挑了一杯热关东煮。捧着温热的杯子慢慢往家走，路灯下呼出的白气和萝卜的香气混在一起，这一段夜路走得格外踏实。",
      },
      {
        id: "seed25", iso: daysAgoIso(26, 13, 15), phi: 152, r: 0.43, note: "猫在湿气里打盹", thumb: SEED_THUMBS.windowPlants,
        scene: "雨后阳台", light: "湿润天光", subj: ["晾衣绳", "橘猫", "雨后"], abs: [], photo: "#7c9178",
        draft: "雨后把衣服晾出去，橘猫蜷在盆栽边打盹，阳台很安静。",
        final: "午后雨刚停，赶紧把积了几天的衣服晾上阳台。橘猫照旧蜷在窗边盆栽旁边打盹，空气里全是湿润的青草味，我蹲下来拍了一张，舍不得打破这份安静。",
      },
    ];

    const list = specs.map((sp, i) => {
      const m = moodFrom(sp.phi, sp.r);
      const hour = +sp.iso.slice(11, 13);
      const time = hour < 6 ? '凌晨' : hour < 11 ? '清早' : hour < 14 ? '中午' : hour < 18 ? '下午' : hour < 22 ? '夜里' : '深夜';
      const facts = {
        scene: sp.scene, light: sp.light, time: time,
        subjects: sp.subj, absence: sp.abs, text_spans: [],
        palette: [sp.photo, '#dfe1e5', '#8b9299', '#c7b299', '#242a33'],
        brightness: .45, saturation: .28, conf: .72,
      };
      return {
        id: sp.id || ('seed' + i), ts: sp.iso, kind: sp.kind || 'photo',
        thumb: sp.thumb || syntheticThumb(sp.photo),
        palette: facts.palette,
        mood: { phi: m.phi, r: m.r, valence: m.valence, arousal: m.arousal, anchor: m.anchor, label: m.label, color: m.color },
        facts: sp.kind === 'oral' ? null : facts, note: sp.note,
        reply: '', question: '',
        draft: sp.draft,
        final: sp.final,
        chat: [],
        oralStories: sp.oralStories || undefined,
        trace: { calls:0, requests:[], tools:[], synthetic:true }, demo: true,
      };
    }).sort((a, b) => new Date(b.ts) - new Date(a.ts));
    if (!await store.write(list)) return;

    // Seed 3 verifiable Recall Cards with exact FNV-1a fingerprints matching recall-cards.ts
    try {
      const fnv1a32 = (input, seedVal = 0x811c9dc5) => {
        let h = seedVal >>> 0;
        for (let i = 0; i < input.length; i++) {
          h ^= input.charCodeAt(i);
          h = Math.imul(h, 0x01000193) >>> 0;
        }
        return h.toString(16).padStart(8, '0');
      };
      const computeLocalFp = (mem) => {
        const parts = mem.sources
          .filter((s) => s.origin !== 'image_model')
          .slice()
          .sort((a, b) => a.field.localeCompare(b.field))
          .map((s) => `${s.field}=${s.text}`);
        const canonical = `${mem.date}\n${mem.title}\n${parts.join('\n')}`;
        return `${fnv1a32(canonical, 0x811c9dc5)}${fnv1a32(`${canonical.length}:${canonical}`, 0x9e3779b9)}`;
      };
      const toMemSimple = (r) => {
        const srcs = [];
        const add = (field, val, origin) => {
          if (typeof val === 'string' && val.trim()) srcs.push({ field, text: val, origin });
        };
        const stories = (r.oralStories || []).slice(0, 30);
        if (r.kind !== 'oral' || !stories.length || !/^\[[^\n]+ · \d{4}-\d{2}-\d{2} 口述\] /.test(r.note || '')) {
          add('user_note', r.note, 'user');
        }
        add('user_mood', r.mood && r.mood.label, 'user');
        const date = String(r.ts || '').slice(0, 10);
        let oralTitle = '';
        for (const st of stories) {
          const parts = [st.note, st.answers?.whoTook, st.answers?.whoElse, st.answers?.vivid].filter((x) => x && x.trim());
          if (!parts.length) continue;
          const spk = st.speaker || '家人';
          const dt = st.recordedAt || date;
          add(`oral:${spk}:${dt}`, parts.join('\n'), 'user');
          if (!oralTitle) oralTitle = parts[0];
        }
        if (date) add('record_date', date, 'metadata');
        return {
          id: r.id,
          date,
          title: (oralTitle || r.note || '一条记录').slice(0, 80),
          sources: srcs,
          generated: '',
        };
      };
      const fpFor = (r) => {
        const mem = toMemSimple(r);
        if (window.LuminaRecallCards?.computeMemoryFingerprint) {
          return window.LuminaRecallCards.computeMemoryFingerprint(mem);
        }
        return computeLocalFp(mem);
      };
      const recOsm = list.find((r) => r.id === 'seed_oral_osmanthus');
      const recBridge = list.find((r) => r.id === 'seed_oral_bridge');
      const recRain = list.find((r) => r.id === 'seed1');
      const recDump = list.find((r) => r.id === 'seed_oral_dumplings');
      const recStar = list.find((r) => r.id === 'seed_oral_starlight');
      const recSunset = list.find((r) => r.id === 'seed10');
      const cards = [];
      if (recOsm) {
        cards.push({
          id: 'rc_seed_osmanthus',
          createdAt: new Date().toISOString(),
          query: '桂花树下是谁拿胶片机拍的？当时下雨了吗？',
          corrections: [],
          demo: false,
          memoryId: recOsm.id,
          memoryDate: String(recOsm.ts).slice(0, 10),
          memoryTitle: '桂花树下老照片口述',
          fingerprint: fpFor(recOsm),
          verdictStatus: 'matched',
          resolutionNote: '外婆与妈妈原话并排对照，各自保留不同记忆视角',
          quotes: [
            { clue: '拍摄者与天气', field: `oral:外婆:${recOsm.oralStories[0].recordedAt}`, quote: '桂花树下这张是舅舅拿海鸥胶片机拍的，那天刚下过小雨，院子台阶上全是桂花。', status: 'conflict' },
            { clue: '拍摄者与天气', field: `oral:妈妈:${recOsm.oralStories[1].recordedAt}`, quote: '我记得那天是爸爸拍的，没下雨只是风大，你在石凳边笑得很开心。', status: 'conflict' },
          ],
        });
      }
      if (recBridge) {
        cards.push({
          id: 'rc_seed_bridge',
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          query: '城东老石桥渡口照片是哪一年拍的？',
          corrections: [],
          demo: false,
          memoryId: recBridge.id,
          memoryDate: String(recBridge.ts).slice(0, 10),
          memoryTitle: '城东老石桥渡口合影',
          fingerprint: fpFor(recBridge),
          verdictStatus: 'matched',
          resolutionNote: '爷爷记为 1988 年秋，姑姑记为 1991 年初夏',
          quotes: [
            { clue: '年份与季节', field: `oral:爷爷:${recBridge.oralStories[0].recordedAt}`, quote: '一九八八年秋天，刚修完城东老石桥，我们在渡口等木船过河。', status: 'conflict' },
            { clue: '年份与季节', field: `oral:姑姑:${recBridge.oralStories[1].recordedAt}`, quote: '应该是九一年初夏拍的，当时河水涨得很高，我们是走铁索便桥过去的。', status: 'conflict' },
          ],
        });
      }
      if (recRain) {
        cards.push({
          id: 'rc_seed_rain',
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          query: '最近下雨那天晚上在窗边做什么？',
          corrections: [],
          demo: false,
          memoryId: recRain.id,
          memoryDate: String(recRain.ts).slice(0, 10),
          memoryTitle: '下雨了，在窗边听雨',
          fingerprint: fpFor(recRain),
          verdictStatus: 'matched',
          resolutionNote: '近期夜雨独处静心片段',
          quotes: [
            { clue: '窗边听雨', field: 'user_note', quote: '下雨了，在窗边听雨', status: 'supported' },
          ],
        });
      }
      if (recDump) {
        cards.push({
          id: 'rc_seed_dumplings',
          createdAt: new Date(Date.now() - 10800000).toISOString(),
          query: '腊月灶台包冻饺子那天是什么馅？外面下雪了吗？',
          corrections: [],
          demo: false,
          memoryId: recDump.id,
          memoryDate: String(recDump.ts).slice(0, 10),
          memoryTitle: '腊月灶台包冻饺子',
          fingerprint: fpFor(recDump),
          verdictStatus: 'matched',
          resolutionNote: '奶奶记为腊月廿八下雪白菜猪肉馅，爸爸记为吹北风酸菜猪肉馅',
          quotes: [
            { clue: '天气与馅料', field: `oral:奶奶:${recDump.oralStories[0].recordedAt}`, quote: '腊月廿八外面飘着雪，大锅水刚滚起来，屋里热气把镜片都熏模糊了。', status: 'conflict' },
            { clue: '天气与馅料', field: `oral:爸爸:${recDump.oralStories[1].recordedAt}`, quote: '我最记得那晚是酸菜馅，面皮擀得厚实，出锅蘸蒜泥香得很。', status: 'conflict' },
          ],
        });
      }
      if (recStar) {
        cards.push({
          id: 'rc_seed_starlight',
          createdAt: new Date(Date.now() - 14400000).toISOString(),
          query: '夏夜院子竹床乘凉那天停电了吗？吃西瓜还是喝绿豆汤？',
          corrections: [],
          demo: false,
          memoryId: recStar.id,
          memoryDate: String(recStar.ts).slice(0, 10),
          memoryTitle: '夏夜院子竹床摇蒲扇看银河',
          fingerprint: fpFor(recStar),
          verdictStatus: 'matched',
          resolutionNote: '外婆记为全巷停电啃冰西瓜，舅舅记为路灯亮着喝绿豆汤',
          quotes: [
            { clue: '停电与消暑食物', field: `oral:外婆:${recStar.oralStories[0].recordedAt}`, quote: "那年夏天巷里停电，我们都搬竹床到院子里，摇着蒲扇啃冰西瓜，我数星星数到银河都看清楚了。", status: 'conflict' },
            { clue: '停电与消暑食物', field: `oral:舅舅:${recStar.oralStories[1].recordedAt}`, quote: "街口路灯其实一直亮着，我们喝的是老井湃的绿豆汤，躺在竹床上听外婆讲牛郎织女的故事。", status: 'conflict' },
          ],
        });
      }
      if (recSunset) {
        cards.push({
          id: 'rc_seed_sunset',
          createdAt: new Date(Date.now() - 18000000).toISOString(),
          query: '和小林在河边看晚霞是哪一天的记录？',
          corrections: [],
          demo: false,
          memoryId: recSunset.id,
          memoryDate: String(recSunset.ts).slice(0, 10),
          memoryTitle: '和小林在河边看晚霞',
          fingerprint: fpFor(recSunset),
          verdictStatus: 'matched',
          resolutionNote: '近期与老友同行黄昏河堤片段',
          quotes: [
            { clue: '河边晚霞', field: 'user_note', quote: '和小林在河边看晚霞', status: 'supported' },
          ],
        });
      }
      if (cards.length) {
        localStorage.setItem('lumina_recall_cards_v1', JSON.stringify(cards));
      }
    } catch {}

    resetRecallChat();
    window.dispatchEvent(new CustomEvent('lumina:records-changed', { detail: { origin: 'seed' } }));
    window.dispatchEvent(new CustomEvent('lumina:recall-cards-changed'));
    toast('已放进 30 条示例（含 8 段家庭口述与 6 张可核验回忆卡）');
    renderHome(); renderReview();
    if (S.archiveTab === 'analysis') renderAnalysis();
    else renderRecordsPane();
  }

  /* ================= 菜单动作 ================= */
  function doImport() {
    const inp = $('#importFile');
    if (inp) inp.click();
  }

  function readImport() {
    const f = $('#importFile').files && $('#importFile').files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try { await store.ready(); } catch { return toast("本地数据库还未准备好"); }
      let data;
      try { data = JSON.parse(String(reader.result)); }
      catch (e) { return toast('这个文件不是光影志的备份，请选择之前导出的备份文件'); }
      if (!Array.isArray(data)) return toast('这个文件不是光影志的备份，请选择之前导出的备份文件');
      const ok = data.filter((r) => {
        if (!r || !r.ts) return false;
        if (r.kind === 'text' || r.kind === 'oral') return true;
        if (!r.kind && !r.thumb) return true;
        return !!r.facts;
      }).map((r) => {
        r.kind = r.kind || (r.thumb ? 'photo' : 'text');
        r.note = r.note || '';
        r.reply = r.reply || '';
        r.question = r.question || '';
        r.chat = Array.isArray(r.chat) ? r.chat : [];
        return r;
      });
      if (!ok.length) return toast('备份里没有可用的记录');
      const ids = {};
      store.read().forEach((r) => { ids[r.id] = 1; });
      let skipped = ok.length;
      const merged = ok.filter((r) => {
        const id = r.id || ('imp' + Math.random().toString(36).slice(2, 9));
        if (ids[id]) return false;
        r.id = id; ids[id] = 1;
        skipped -= 1;
        return true;
      });
      if (!await store.write(store.read().concat(merged).sort((a, b2) => new Date(b2.ts) - new Date(a.ts)))) return;
      resetRecallChat();
      renderHome(); renderReview();
      if (S.archiveTab === 'analysis') renderAnalysis();
      else renderRecordsPane();
      toast('已恢复 ' + merged.length + ' 条' + (skipped ? '，跳过重复 ' + skipped + ' 条' : ''));
    };
    reader.readAsText(f);
    $('#importFile').value = '';
  }

  function doExport() {
    const blob = new Blob([JSON.stringify(store.read(), null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = '光影志备份-' + stamp + '.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('备份已保存到下载文件夹');
  }

  async function doClear() {
    const cloud = Boolean(window.LuminaSyncState && window.LuminaSyncState.enabled);
    if (!confirm(cloud
      ? '将清空本机全部记录，并在下次同步时删除云端记录。不可恢复。继续？'
      : '清空本机全部记录？不可恢复。继续？')) return;
    if (!await store.write([], store.read().map(r => r.id))) return;
    resetRecallChat();
    renderHome(); renderReview();
    if (S.archiveTab === 'analysis') renderAnalysis();
    else renderRecordsPane();
    toast(cloud ? '本机已清空，云端记录将在下次同步时删除' : '本机记录已清空');
  }

  function toggleMotion(btn) {
    document.body.classList.toggle('no-motion');
    const on = document.body.classList.contains('no-motion');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    const mState = document.getElementById('menuMotionState');
    if (mState) { mState.textContent = on ? '已开启' : '关'; mState.classList.toggle('on', on); }
    try { localStorage.setItem(MOTION_PREF_KEY, on ? '1' : '0'); } catch (e) {}
    window.dispatchEvent(new CustomEvent('lumina:motion-changed', { detail: { reduced: on } }));
    toast(on ? '已减少动效（已记住偏好）' : '已恢复动效');
  }

  function friendlyModelName(id, fallback) {
    const raw = String(id || fallback || '').trim();
    if (!raw) return fallback || '';
    const short = raw.includes('/') ? raw.split('/').pop() : raw;
    return short
      .replace(/^deepseek-v4\.1-flash(?:-1214)?$/i, 'DeepSeek V4.1 Flash')
      .replace('MiniCPM-V-4.7-35B-A3B', 'MiniCPM-V 4.7')
      .replace(/^qwen3\.8-max$/i, 'Qwen3.8 Max')
      .replace(/^qwen4-max$/i, 'Qwen4 Max')
      .replace('Qwen3-VL-8B-Instruct', 'Qwen3-VL 8B')
      .replace('SenseVoiceSmall', 'SenseVoice 语音')
      .replace('speech-2.6-turbo', 'MiniMax 语音合成')
      .replace('CosyVoice2-0.5B', 'CosyVoice2')
      .replace(/^minimax-h3-image(?:-highspeed)?$/i, 'MiniMax 水彩意象');
  }
  async function refreshLiveStatusMeta() {
    const box = document.getElementById('statusLiveMeta');
    if (!box) return;
    const detectLocalTier = () => {
      try {
        const entryMode = sessionStorage.getItem('lumina_entry_mode');
        const demoTok = sessionStorage.getItem('lumina_demo_token');
        const pBadge = document.getElementById('menuPassportState');
        const badgeText = pBadge ? (pBadge.textContent || '').trim() : '';
        const badgeSigned = Boolean(pBadge && (pBadge.classList.contains('on') || (badgeText && badgeText !== '未登录' && !badgeText.includes('游客'))));
        return Boolean((demoTok && demoTok.length >= 20) || entryMode === 'passport' || entryMode === 'demo' || badgeSigned);
      } catch (e) { return false; }
    };
    const localIsPassport = detectLocalTier();
    box.innerHTML =
      '<div class="statusMetaBar">' +
        '<span>当前版本：<b>V2.0.0</b></span>' +
        '<span>当前通道：<b>' + (localIsPassport ? '通行证 / 演示模式（30 次/分钟）' : '游客体验模式（15 次/分钟 · 80 次/日）') + '</b></span>' +
      '</div>';
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 6000) : null;
    try {
      const headers = {};
      try {
        const helperH = window.LuminaPassport?.getDeviceAuthHeader?.();
        if (helperH && helperH['X-Lumina-Device-Token']) {
          headers['X-Lumina-Device-Token'] = helperH['X-Lumina-Device-Token'];
        } else {
          const demoTok = sessionStorage.getItem('lumina_demo_token');
          if (demoTok && demoTok.length >= 20) headers['X-Lumina-Device-Token'] = demoTok;
        }
      } catch (e) {}
      const res = await fetch('/api/health', { headers, cache: 'no-store', signal: ctrl ? ctrl.signal : undefined });
      if (!res.ok) throw new Error('status_' + res.status);
      const h = await res.json();
      const isPassport = h.currentTier === 'passport';
      const tierLabel = isPassport ? '通行证 / 演示模式（30 次/分钟）' : '游客体验模式（15 次/分钟 · 80 次/日）';
      const m = h.models || {};
      const badge = (ok) => ok ? '<i class="stChip ok">正常连接</i>' : '<i class="stChip off">本机兜底</i>';
      const verText = 'V' + String(h.version || '2.0.0');
      const chatLabel = friendlyModelName(m.chat, 'DeepSeek V4.1 Flash') + (m.chatFallback ? ' · 含热备切换' : '');
      const visionLabel = friendlyModelName(m.vision, 'MiniCPM-V 4.7') + (m.visionFallback ? ' · 双路备份' : '');
      const voiceLabel = friendlyModelName(m.asr, 'SenseVoice 语音') + ' + 本机离线识别 · 自然朗读';
      const imgLabel = friendlyModelName(m.image, 'MiniMax 水彩意象') + '（6 次/分） · 加密云同步';
      box.innerHTML =
        '<div class="statusMetaBar">' +
          '<span>当前版本：<b>' + verText + '</b></span>' +
          '<span>当前通道：<b>' + tierLabel + '</b></span>' +
        '</div>' +
        '<div class="statusModelGrid">' +
          '<div><small>对话陪伴与原文核对</small><strong>' + chatLabel + '</strong>' + badge(h.aiConfigured) + '</div>' +
          '<div><small>照片画面观察</small><strong>' + visionLabel + '</strong>' + badge(h.visionDedicated || h.aiConfigured) + '</div>' +
          '<div><small>语音转写与原话朗读</small><strong>' + voiceLabel + '</strong>' + badge(h.asrConfigured && h.ttsConfigured) + '</div>' +
          '<div><small>水彩明信片与多端同步</small><strong>' + imgLabel + '</strong>' + badge(h.imageConfigured && h.syncConfigured) + '</div>' +
        '</div>';
    } catch (e) {
      box.innerHTML =
        '<div class="statusMetaBar">' +
          '<span>当前版本：<b>V2.0.0</b></span>' +
          '<span>连接状态：<b>离线 / 弱网保护中（本机记录与查找正常可用）</b></span>' +
        '</div>';
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  function openStatus() { $('#statusSheet').hidden = false; void refreshLiveStatusMeta(); }
  function closeStatus() { $('#statusSheet').hidden = true; }
  function openGuide() {
    const g = $('#guideSheet');
    if (!g) return;
    g.hidden = false;
    setTimeout(() => { $('#closeGuide')?.focus(); }, 60);
  }
  function closeGuide() {
    const g = $('#guideSheet');
    if (g) g.hidden = true;
  }

  /* ================= 绑定 ================= */
  function bind() {
    /* 封面：1 次点击即进站 */
    const enter = $('#enterCover');
    if (enter) enter.onclick = () => enterFromCover();
    if (skipBtn) skipBtn.onclick = () => enterFromCover();

    /* 主页面切换 */
    $$('.tab').forEach((t) => {
      t.onclick = () => {
        if (t.dataset.go === 'archive') {
          if (S.view !== 'archive') S.archiveTab = 'analysis';
          S.filter = 'all';
          S.day = null;
          S.scene = null;
          $$('.fchip').forEach((x) => x.classList.toggle('active', x.dataset.f === 'all'));
        }
        showView(t.dataset.go);
      };
    });
    $$('[data-goto]').forEach((el) => {
      el.onclick = () => {
        const at = el.getAttribute('data-archive-tab');
        if (at) S.archiveTab = at;
        if (el.dataset.goto === 'review') S.reviewTab = 'chat';
        showView(el.dataset.goto);
      };
    });
    const brands = {
      brandHome: () => showView('home'),
      brandRecord: () => showView('home'),
      brandReview: () => showView('home'),
      brandArchive: () => showView('home'),
    };
    Object.keys(brands).forEach((id) => {
      const b = $('#' + id);
      if (b) b.onclick = brands[id];
    });

    /* 首页入口 */
    const start = $('#startRecord');
    if (start) start.onclick = () => showView('record');
    const openOral = $('#openOralCard');
    if (openOral) openOral.onclick = () => openSheet('oral');
    window.LuminaSeedDemo = seed;
    const demo = $('#loadDemo');
    if (demo) demo.onclick = seed;

    $$('[data-start]').forEach((b) => {
      b.onclick = () => openSheet(b.dataset.start === 'text' ? 'text' : b.dataset.start === 'oral' ? 'oral' : 'photo');
    });

    /* 菜单 */
    const menu = $('#menu');
    const menuBackdrop = $('#menuBackdrop');
    const setMenuOpen = (open) => {
      if (menu) menu.hidden = !open;
      if (menuBackdrop) menuBackdrop.hidden = !open;
    };
    $$('[data-menu]').forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        setMenuOpen(menu ? menu.hidden : false);
      };
    });
    document.addEventListener('click', () => setMenuOpen(false));
    if (menuBackdrop) menuBackdrop.onclick = () => setMenuOpen(false);
    if (menu) menu.onclick = (e) => e.stopPropagation();

    $$('#menu button').forEach((b) => {
      b.onclick = () => {
        const act = b.dataset.act;
        setMenuOpen(false);
        if (act === 'guide') openGuide();
        if (act === 'cover') backToCover();
        if (act === 'seed') {
          if (window.LuminaSyncState && window.LuminaSyncState.enabled
            && !confirm('载入示例会把 30 条示例记录同步到云端，继续？')) return;
          seed();
        }
        if (act === 'import') doImport();
        if (act === 'export') doExport();
        if (act === 'clear') doClear();
        if (act === 'motion') toggleMotion(b);
        if (act === 'large-text') setLargeTextMode(!isLargeTextEnabled());
        if (act === 'privacy-mcp') window.LuminaMcpPrivacy?.open?.();
        if (act === 'status') openStatus();
      };
    });

    const importFile = $('#importFile');
    if (importFile) importFile.onchange = readImport;

    /* 回看子页签 */
    $$('[data-review]').forEach((b) => {
      b.onclick = () => setReviewTab(b.dataset.review);
    });
    $$('[data-period]').forEach((b) => {
      b.onclick = () => {
        S.rp = b.dataset.period;
        renderReview();
      };
    });

    /* 档案子页签 */
    $$('[data-archive]').forEach((b) => {
      b.onclick = () => setArchiveTab(b.dataset.archive);
    });
    $$('[data-ap]').forEach((b) => {
      b.onclick = () => {
        S.ap = b.dataset.ap;
        $$('[data-ap]').forEach((x) => x.classList.toggle('active', x === b));
        renderAnalysis();
      };
    });
    $$('[data-arc]').forEach((b) => {
      b.onclick = () => setArc(b.dataset.arc);
    });
    $$('.fchip').forEach((f) => {
      f.onclick = () => {
        $$('.fchip').forEach((x) => x.classList.remove('active'));
        f.classList.add('active');
        S.filter = f.dataset.f;
        S.day = null;
        S.scene = null;
        renderRecordsPane();
      };
    });

    /* 日历 */
    const calPrev = $('#calPrev'), calNext = $('#calNext'), calToday = $('#calToday');
    if (calPrev) calPrev.onclick = () => shiftMonth(-1);
    if (calNext) calNext.onclick = () => shiftMonth(1);
    if (calToday) calToday.onclick = () => {
      const n = new Date();
      S.cal = { y: n.getFullYear(), m: n.getMonth() };
      S.day = null;
      renderCalendar(filtered(true));
      renderRecordsPane();
    };

    /* 记录弹层 */
    $('#closeRecord').onclick = () => closeRecordOverlay(false);
    $('#closeText').onclick = () => closeRecordOverlay(false);
    if ($('#closeOral')) $('#closeOral').onclick = () => closeRecordOverlay(true);
    if ($('#oralCancel')) $('#oralCancel').onclick = () => closeRecordOverlay(true);
    if ($('#oralFile')) $('#oralFile').onchange = (e) => onOralFile(e.target.files[0]);
    if ($('#oralSave')) $('#oralSave').onclick = saveOralRecord;
    $('#record').onclick = (e) => { if (e.target.id === 'record') closeRecordOverlay(); };

    $('#file').onchange = (e) => onFile(e.target.files[0]);

    $('#photoAnswerGo').onclick = () => {
      const a = $('#photoAnswer').value.trim();
      if (!a) return toast('想答就写一句，或者直接写');
      answerPhotoQ(a);
    };
    $('#photoSkipQ').onclick = () => answerPhotoQ('');
    $('#extraGo').onclick = () => generatePhotoCands();
    if ($('#photoKeepOwnBtn')) $('#photoKeepOwnBtn').onclick = () => keepOwnPhotoWords();
    if ($('#photoKeepOwnAsk')) $('#photoKeepOwnAsk').onclick = () => keepOwnPhotoWords();

    if ($('#tDirectSave')) $('#tDirectSave').onclick = () => { saveDirectTextRecord(false); };
    if ($('#tTalkDirectSave')) $('#tTalkDirectSave').onclick = () => { saveDirectTextRecord(true); };
    $('#tNote')?.addEventListener('input', () => { writeTextDraft($('#tNote').value); });
    $('#tDraftClear')?.addEventListener('click', () => {
      clearTextDraft();
      if ($('#tNote')) $('#tNote').value = '';
      if ($('#tDraftHint')) $('#tDraftHint').hidden = true;
      $('#tNote')?.focus();
    });
    window.addEventListener('lumina:passport-changed', () => { clearTextDraft(); });
    if ($('#luminaConfirmStashClose')) {
      $('#luminaConfirmStashClose').onclick = () => {
        const draftVal = T.chat.length ? [tUserText(), ($('#tAnswer')?.value || '').trim()].filter(Boolean).join('\n') : ($('#tNote')?.value || '');
        writeTextDraft(draftVal);
        $('#luminaConfirmSheet').hidden = true;
        closeRecordOverlay(true);
        toast('草稿已暂存，再次打开可继续写');
      };
    }
    if ($('#luminaConfirmKeepEdit')) {
      $('#luminaConfirmKeepEdit').onclick = () => {
        $('#luminaConfirmSheet').hidden = true;
        ($('#tTalkPane')?.hidden ? $('#tNote') : $('#tAnswer'))?.focus();
      };
    }
    if ($('#luminaConfirmDiscard')) {
      $('#luminaConfirmDiscard').onclick = () => {
        clearTextDraft();
        if ($('#tNote')) $('#tNote').value = '';
        $('#luminaConfirmSheet').hidden = true;
        closeRecordOverlay(true);
      };
    }
    if ($('#luminaConfirmSheet')) {
      $('#luminaConfirmSheet').onclick = (e) => {
        if (e.target.id === 'luminaConfirmSheet') {
          $('#luminaConfirmSheet').hidden = true;
          ($('#tTalkPane')?.hidden ? $('#tNote') : $('#tAnswer'))?.focus();
        }
      };
    }
    $('#tSend').onclick = () => { textCatch(); };
    $('#tSendAnswer').onclick = () => { textContinue(); };
    $('#tIntegrate').onclick = () => { textIntegrate(); };
    $('#tBackWrite').onclick = () => {
      $('#tFinalPane').hidden = true;
      if (T.chat.length) { $('#tTalkPane').hidden = false; $('#tAnswer').focus(); }
      else { $('#tWritePane').hidden = false; $('#tNote').focus(); }
    };
    $('#tSave').onclick = saveTextRecord;
    $('#tNote')?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); ($('#tDirectSave') || $('#tSend')).click(); }
    });
    $('#tAnswer')?.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); $('#tSendAnswer').click(); }
    });
    $('#tAnswer').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); textContinue(); }
    });
    $$('.tCard').forEach((c) => {
      c.onclick = () => setTextPick(c.dataset.pick);
      c.onkeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setTextPick(c.dataset.pick); }
      };
    });

    const drop = $('#drop');
    ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', (e) => { const f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) onFile(f); });

    $$('[data-shape]').forEach((c) => {
      c.onclick = () => {
        $$('[data-shape]').forEach((x) => x.classList.remove('active'));
        c.classList.add('active');
        S.shape = c.dataset.shape;
        $('#ring').hidden = S.shape !== 'ring';
        $('#line').hidden = S.shape !== 'line';
        $('#shapeTip').textContent = S.shape === 'ring' ? '越靠外，心情越强' : '直线只分好坏；怒和乐，用圆环';
        if (!S.mood) $('#moodSub').textContent = S.shape === 'ring' ? '在圆环上点一下，或者拖一下' : '在直线上点一下';
        if (S.mood) setMood(S.mood.phi, S.mood.r);
      };
    });

    const ring = $('#ring');
    ring.addEventListener('pointerdown', (e) => {
      ring.setPointerCapture(e.pointerId);
      ringPointer(e);
      ring.onpointermove = ringPointer;
    });
    ring.addEventListener('pointerup', () => { ring.onpointermove = null; });

    const line = $('#line');
    line.addEventListener('pointerdown', (e) => {
      line.setPointerCapture(e.pointerId);
      linePointer(e);
      line.onpointermove = linePointer;
    });
    line.addEventListener('pointerup', () => { line.onpointermove = null; });

    /* 心情控件：键盘也能选（原先是纯指针，键盘用户走不过这一步） */
    const ringEl = $('#ring');
    if (ringEl) {
      ringEl.addEventListener('keydown', (e) => {
        const m = S.mood || { phi: 45, r: 0.35 };
        let phi = m.phi, r = m.r;
        if (e.key === 'ArrowLeft') { e.preventDefault(); phi = (phi + 15) % 360; }
        else if (e.key === 'ArrowRight') { e.preventDefault(); phi = (phi + 345) % 360; }
        else if (e.key === 'ArrowUp') { e.preventDefault(); r = Math.min(1, r + 0.1); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); r = Math.max(0, r - 0.1); }
        else if (e.key === 'Home') { e.preventDefault(); phi = 45; r = 0; }
        else return;
        const h = $('#ringHandle');
        if (h) h.style.display = '';
        setMood(phi, r);
      });
    }
    const lineEl = $('#line');
    if (lineEl) {
      lineEl.addEventListener('keydown', (e) => {
        let t = lineT();
        if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); t -= 0.06; }
        else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); t += 0.06; }
        else if (e.key === 'Home') { e.preventDefault(); t = 0; }
        else if (e.key === 'End') { e.preventDefault(); t = 1; }
        else return;
        t = Math.max(0, Math.min(1, t));
        const h = $('#lineHandle');
        if (h) h.style.display = '';
        setMood(t < 0.5 ? 225 : 45, Math.abs(t - 0.5) * 2 * 0.9);
      });
    }

    $('#btnNext').onclick = () => {
      if (S.step === 1) {
        if (S.full) { goStep(2); } else { openTextSheet(); }
        return;
      }
      if (S.step === 2) { startObserve(); return; }
      saveRecord();
    };
    $('#btnBack').onclick = () => {
      if (S.step === 1) { closeRecordOverlay(); return; }
      goStep(S.step - 1);
    };

    /* 聊着找 */
    $('#ask').onclick = () => {
      const q = $('#q').value.trim();
      if (!q) return toast('先写一句想问的');
      recallSend(q);
    };
    $('#q').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('#ask').click(); });

    /* 详情 / 状态 / 使用说明 */
    $('#closeDetail').onclick = () => { $('#detail').hidden = true; };
    $('#detail').onclick = (e) => { if (e.target.id === 'detail') $('#detail').hidden = true; };
    $('#closeStatus').onclick = closeStatus;
    $('#statusClose2').onclick = closeStatus;
    $('#statusSheet').onclick = (e) => { if (e.target.id === 'statusSheet') closeStatus(); };
    if ($('#closeGuide')) $('#closeGuide').onclick = closeGuide;
    if ($('#guideDoneBtn')) $('#guideDoneBtn').onclick = closeGuide;
    if ($('#guideSheet')) $('#guideSheet').onclick = (e) => { if (e.target.id === 'guideSheet') closeGuide(); };
    if ($('#guideSeedBtn')) $('#guideSeedBtn').onclick = () => { closeGuide(); seed(); };
    if ($('#guideOralBtn')) $('#guideOralBtn').onclick = () => { closeGuide(); openSheet('oral'); };

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      /* 只关最上面那一层，并把焦点还回去 */
      if ($('#luminaConfirmSheet') && !$('#luminaConfirmSheet').hidden) { $('#luminaConfirmKeepEdit')?.click(); return; }
      if (closeRecordOverlay()) return;
      if (!$('#detail').hidden) { $('#detail').hidden = true; return; }
      if ($('#guideSheet') && !$('#guideSheet').hidden) { closeGuide(); return; }
      if ($('#mcpPrivacySheet') && !$('#mcpPrivacySheet').hidden) { $('#mcpPrivacySheet').hidden = true; return; }
      if (!$('#statusSheet').hidden) { closeStatus(); return; }
      if (!$('#menu').hidden) { $('#menu').hidden = true; if ($('#menuBackdrop')) $('#menuBackdrop').hidden = true; }
    });

    /* 弹层里 Tab 不跑到背景：把焦点圈在当前打开的那一层 */
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const open = ['#record', '#detail', '#guideSheet', '#statusSheet', '#mcpPrivacySheet', '#cloudSheet', '#luminaConfirmSheet', '#passportSheet', '#authGate']
        .map((s) => $(s)).filter((el) => el && !el.hidden).pop();
      if (!open) return;
      const box = open.querySelector('[role="dialog"], [role="alertdialog"], .ag-card, .pp-card') || open;
      const items = Array.from(box.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
      )).filter((el) => el.offsetParent !== null || el === document.activeElement);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (!box.contains(document.activeElement)) { e.preventDefault(); first.focus(); return; }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* 统一同步打开弹层状态给悬浮胶囊与后台 Canvas 降频节流 */
  function syncOpenModalBodyClass() {
    const anyModal = Boolean(document.querySelector(
      '.overlay:not([hidden]), #authGate:not([hidden]), #passportSheet:not([hidden]), #luminaPostcardModal:not([hidden])'
    ));
    const prev = document.body.classList.contains('has-open-modal');
    if (prev !== anyModal) {
      document.body.classList.toggle('has-open-modal', anyModal);
      window.dispatchEvent(new CustomEvent('lumina:modal-state', { detail: { open: anyModal } }));
    }
  }
  if (typeof MutationObserver === 'function' && document.body) {
    new MutationObserver(syncOpenModalBodyClass).observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['hidden'],
    });
  }

  /* ================= 启动 ================= */
  try {
    if (localStorage.getItem(LARGE_TEXT_PREF_KEY) === '1') {
      setLargeTextMode(true, { silent: true });
    }
    if (localStorage.getItem(MOTION_PREF_KEY) === '1') {
      document.body.classList.add('no-motion');
      const mBtn = document.querySelector('[data-act="motion"]');
      if (mBtn) mBtn.setAttribute('aria-pressed', 'true');
      const mState = document.getElementById('menuMotionState');
      if (mState) { mState.textContent = '已开启'; mState.classList.add('on'); }
    }
  } catch (e) {}

  buildRing();
  const lh = document.createElement('div');
  lh.className = 'handle';
  lh.id = 'lineHandle';
  lh.style.display = 'none';
  $('#line').appendChild(lh);
  bind();
  $('#moodFace').innerHTML = faceSVG(0, 0, 70, '#e8e2d6');

  const skipIntroFirst = false;
  const introVideoEl = $('#introVideo');
  if (introVideoEl) {
    introVideoEl.addEventListener('ended', function () {
      arriveCover();
    });
    introVideoEl.addEventListener('timeupdate', function () {
      if (!coverArrived && introVideoEl.duration && introVideoEl.currentTime >= introVideoEl.duration - 0.7) arriveCover();
    });
    introVideoEl.addEventListener('error', coverFallback);
    if (window.__luminaPendingEnter) {
      pauseCoverVideo();
      arriveCover();
    } else if ((window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || document.body.classList.contains('no-motion')) {
      coverFallback();
    } else {
      const p = introVideoEl.play();
      if (p && p.catch) p.catch(coverFallback);
      setTimeout(function () { if (!coverArrived && introVideoEl.readyState < 2) coverFallback(); }, 5000);
    }
  } else {
    coverFallback();
  }

  renderHome();
  renderReview();
  renderAnalysis();
  setArc('timeline');
  renderTimeline();
  renderCalendar(filtered(true));
  renderSamples();
  renderDates();
  setReviewTab('chat');
    const rawPath = window.location.pathname || '/';
  const isUnknownPath = rawPath !== '/' && rawPath !== '/index.html';
  if (isUnknownPath) {
    try { history.replaceState(null, '', '/' + window.location.search + window.location.hash); } catch (e) {}
  }
  const bootScreen = window.__luminaPendingEnter ? 'home' : 'cover';
  $$('.screen').forEach((s) => { s.hidden = s.id !== ('screen-' + bootScreen); });
  document.body.dataset.screen = bootScreen;
  S.view = bootScreen;
  syncOpenModalBodyClass();
  if (isUnknownPath) { setTimeout(() => toast('未找到该页面，已为你回到光影志首页'), 400); }

  /* 框架接入：供云同步桥接层刷新界面 */
  window.LuminaUI = {
    refresh() {
      renderHome();
      renderReview();
      renderAnalysis();
      renderRecordsPane();
      renderTimeline();
      renderCalendar(filtered(true));
      renderDates();
    },
    toast,
    openDetail,
    setLargeText: setLargeTextMode,
    isLargeText: isLargeTextEnabled,
    openFamilyFollowupCard(preferredId) {
      const list = store.read();
      const target = (preferredId && list.find((r) => r.id === preferredId))
        || list.find((r) => kindOf(r) === 'oral' || (r.oralStories && r.oralStories.length))
        || list.find((r) => kindOf(r) === 'photo')
        || list[0];
      if (target) {
        openDetail(target.id, { promptFamily: true });
        return true;
      }
      openSheet('oral');
      toast('已打开家庭口述卡，可顺着 3 个温和提问记录家人原话');
      return false;
    },
    openReviewChat({ instant = false } = {}) {
      setReviewTab('chat');
      showView('review', { instant });
    },
    openCloud() {
      const status = $('#statusSheet');
      if (status) status.hidden = true;
      if (window.LuminaCloud) window.LuminaCloud.open();
    },
  };
  window.addEventListener('lumina:recall-cards-changed', () => { renderArchiveRecallCards(); renderHomeRecallCard(); });
  window.addEventListener('lumina:records-changed', () => { renderArchiveRecallCards(); renderHomeRecallCard(); });
})();

