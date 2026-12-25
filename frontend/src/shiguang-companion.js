import { emotionTrajectory, findEmotionalAnchor, localDay, recordOriginals } from "./agent/emotion-trajectory.js";
import { scanFamilyMemories } from "./agent/memory-scanner.js";
import { createInterruptionPolicy } from "./agent/interruption-policy.js";
import { familyReminderMessage, oldNoteMessage, shiguangMessage, shiguangStates } from "./agent/shiguang-persona.js";
import { buildEmotionBrief, runShiguangTurn } from "./agent/shiguang-agent.js";
import { recordsRepository } from "./storage/records.js";
import { iconSvg } from "./lumina-icons.js";
import { getPassportStatus, tryAutoSyncShiguang } from "./sync/passport.js";
import {
  clearAllMemories,
  clearAllSessions,
  createSession,
  deleteMemory,
  deleteSession,
  extractCandidateMemories,
  getActiveSessionId,
  getMemoryOptIn,
  listMemories,
  listSessions,
  saveSession,
  setActiveSessionId,
  setMemoryOptIn,
  toggleMemory,
  upsertMemory,
} from "./storage/shiguang-store.js";

const MODE_KEY = "lumina.shiguang.mode.v1";

const root = document.createElement("aside");
root.className = "shiguang";
root.setAttribute("aria-label", "拾光");
root.innerHTML = [
  '<button class="sg-badge" type="button" aria-label="打开拾光" title="拾光 · 个人记忆助手" aria-expanded="false" aria-controls="shiguang-panel">',
  '<span class="sg-badge-avatar" aria-hidden="true"></span><span class="sg-badge-label">拾光</span>',
  '</button>',
  '<section class="sg-panel" id="shiguang-panel" hidden>',
  '<header class="sg-hero">',
  '  <div class="sg-stage" aria-hidden="true"><span class="sg-stage-zzz"><span>z</span><span>Z</span><span>z</span></span></div>',
  '  <div class="sg-hero-info">',
  '    <div class="sg-hero-top">',
  '      <div class="sg-title-wrap"><strong class="sg-title">拾光</strong><span class="sg-state-pill" data-state-pill>平和</span></div>',
  '      <div class="sg-hero-btns">',
  '        <button class="sg-icon-btn" type="button" data-scan title="看看最近心情与家里口述">巡检</button>',
  '        <button class="sg-close" type="button" aria-label="收起拾光">收起</button>',
  '      </div>',
  '    </div>',
  '    <p class="sg-hero-summary" role="status"></p>',
  '    <div class="sg-mode-row">',
  '      <div class="sg-mode-switch" role="group" aria-label="对话方式">',
  '        <button class="sg-mode-btn" type="button" data-mode="cloud" aria-pressed="true">在线陪伴</button>',
  '        <button class="sg-mode-btn" type="button" data-mode="local" aria-pressed="false">离线模式</button>',
  '      </div>',
  '      <span class="sg-mood-pill" data-mood-pill><span class="sg-mood-dot"></span><span data-mood-label>青瓷平静</span></span>',
  '    </div>',
  '  </div>',
  '</header>',
  '<nav class="sg-tab-bar" role="tablist" aria-label="拾光工作视图">',
  `  <button class="sg-tab-btn" type="button" role="tab" data-sg-tab="chat" aria-selected="true">${iconSvg("messageCircle")}<span>陪伴对话</span></button>`,
  `  <button class="sg-tab-btn" type="button" role="tab" data-sg-tab="workshop" aria-selected="false">${iconSvg("layers")}<span>记忆工坊</span></button>`,
  '</nav>',
  '<div class="sg-stream" data-sg-view="chat" aria-live="polite">',
  '  <div class="sg-session-bar">',
  '    <select class="sg-session-select" aria-label="切换陪伴对话历史"></select>',
  '    <button class="sg-session-btn" type="button" data-sess-new>+ 新建</button>',
  '    <button class="sg-session-btn" type="button" data-sess-clear title="清空会话历史">清空</button>',
  '  </div>',
  '  <div class="sg-prompts">',
  `    <button class="sg-prompt-chip" type="button" data-prompt="我最近情绪怎么样？">${iconSvg("activity")}<span>最近心情怎么样</span></button>`,
  `    <button class="sg-prompt-chip" type="button" data-prompt="看看家里还有哪段口述还没讲完或有冲突">${iconSvg("bookOpen")}<span>看看没讲完的故事</span></button>`,
  `    <button class="sg-prompt-chip" type="button" data-prompt="帮我备几句周末问长辈的话">${iconSvg("sparkles")}<span>备几句问长辈的开头</span></button>`,
  '  </div>',
  '  <div class="sg-thread"></div>',
  '</div>',
  '<div class="sg-workshop" data-sg-view="workshop" hidden></div>',
  '<footer class="sg-composer">',
  '  <form class="sg-composer-form">',
  '    <input class="sg-input" type="text" placeholder="跟拾光聊聊，或翻翻旧记…" autocomplete="off" />',
  `    <button class="sg-mic-btn" type="button" aria-label="语音输入">${iconSvg("mic")}<span>语音</span></button>`,
  '    <button class="sg-send-btn" type="submit">发送</button>',
  '  </form>',
  '  <div class="sg-voice-status" hidden></div>',
  '  <div class="sg-foot-row"><p class="sg-privacy-foot">随时聊聊，或切到离线模式安静翻旧记</p><button class="sg-passport-link" type="button" data-passport-btn>通行证</button></div>',
  '</footer>',
  '</section>',
].join("");
document.body.append(root);

const badge = root.querySelector(".sg-badge");
const panel = root.querySelector(".sg-panel");
const stage = root.querySelector(".sg-stage");
const statePill = root.querySelector("[data-state-pill]");
const heroSummary = root.querySelector(".sg-hero-summary");
const scanButton = root.querySelector("[data-scan]");
const threadEl = root.querySelector(".sg-thread");
const streamEl = root.querySelector(".sg-stream");
const formEl = root.querySelector(".sg-composer-form");
const inputEl = root.querySelector(".sg-input");
const micBtn = root.querySelector(".sg-mic-btn");
const sendBtn = root.querySelector(".sg-send-btn");
const voiceStatusEl = root.querySelector(".sg-voice-status");
const modeButtons = [...root.querySelectorAll("[data-mode]")];
const tabButtons = [...root.querySelectorAll("[data-sg-tab]")];
const workshopEl = root.querySelector(".sg-workshop");
const composerEl = root.querySelector(".sg-composer");
const moodLabelEl = root.querySelector("[data-mood-label]");
const MOOD_THEME_LABELS = { happy: "暖杏晴光", calm: "青瓷平静", low: "烟青微雨", sad: "靛蓝暮雨" };
const sessionSelectEl = root.querySelector(".sg-session-select");
const sessionNewBtn = root.querySelector("[data-sess-new]");
const sessionClearBtn = root.querySelector("[data-sess-clear]");
let activeTab = "chat";
let activeTurnAbort = null;
let currentSession = null;
let sessionsLoaded = false;
const auditLog = [];

async function saveTurnTextToJournal(text) {
  const clean = String(text || "").trim();
  if (!clean) return;
  try {
    await recordsRepository.ready;
    const all = recordsRepository.list();
    const rec = {
      id: `sgj_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      ts: new Date().toISOString(),
      kind: "text",
      note: clean,
      draft: clean,
      final: clean,
      chat: [{ role: "me", text: clean }],
      mood: { phi: 305, r: 0.35, valence: 0.2, arousal: -0.1, anchor: "乐", label: "记事" },
      trace: { calls: 0, requests: [], tools: [], fromShiguangChat: true },
    };
    await recordsRepository.replace([rec, ...all], { origin: "local" });
    window.dispatchEvent(new CustomEvent("lumina:records-changed", { detail: { origin: "local" } }));
    window.LuminaUI?.toast?.("已把你的这段原话收进今天日记");
    recordAudit("对话转入日记", `收录「${clean.slice(0, 14)}…」`);
  } catch {
    window.LuminaUI?.toast?.("收入日记失败，请稍后重试");
  }
}

async function refreshSessionPicker() {
  if (!sessionSelectEl) return;
  const list = await listSessions();
  sessionSelectEl.innerHTML = "";
  if (!list.length) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "今天的新对话";
    sessionSelectEl.append(opt);
    return;
  }
  for (const s of list) {
    const opt = document.createElement("option");
    opt.value = s.id;
    const d = new Date(s.updatedAt || Date.now());
    const mmdd = `${d.getMonth() + 1}/${d.getDate()}`;
    opt.textContent = `${s.title || "陪伴对话"} (${mmdd})`;
    if (currentSession && s.id === currentSession.id) opt.selected = true;
    sessionSelectEl.append(opt);
  }
}

function renderSessionTurns(sess) {
  threadEl.innerHTML = "";
  chatHistory.length = 0;
  if (!sess?.turns?.length) {
    ensureInitialGreeting();
    return;
  }
  for (const t of sess.turns) {
    if (t.role === "user") {
      appendUserBubble(t.text);
      chatHistory.push({ role: "user", text: t.text });
    } else if (t.role === "assistant") {
      appendAgentTurn(t.payload || { state: t.state || "calm", reply: t.text });
      chatHistory.push({ role: "assistant", text: t.text });
    }
  }
  if (chatHistory.length > 10) chatHistory.splice(0, chatHistory.length - 10);
}

async function ensureSessionReady() {
  if (sessionsLoaded && currentSession) return currentSession;
  sessionsLoaded = true;
  const list = await listSessions();
  const activeId = getActiveSessionId();
  currentSession = (activeId && list.find((s) => s.id === activeId)) || list[0] || await createSession("新的陪伴对话");
  setActiveSessionId(currentSession.id);
  renderSessionTurns(currentSession);
  await refreshSessionPicker();
  return currentSession;
}

function recordAudit(label, detail) {
  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  auditLog.unshift({ time: hhmm, label, detail });
  if (auditLog.length > 8) auditLog.length = 8;
}

function syncPondMood() {
  const weather = document.getElementById("koiScene")?.dataset?.weather || "calm";
  const key = MOOD_THEME_LABELS[weather] ? weather : "calm";
  if (root.dataset.mood !== key) {
    root.dataset.mood = key;
    if (moodLabelEl) moodLabelEl.textContent = MOOD_THEME_LABELS[key];
    if (!panel.hidden && activeTab === "workshop") void renderWorkshop();
  }
}

function setActiveTab(tab) {
  activeTab = tab === "workshop" ? "workshop" : "chat";
  for (const b of tabButtons) {
    b.setAttribute("aria-selected", String(b.dataset.sgTab === activeTab));
  }
  const showChat = activeTab === "chat";
  streamEl.hidden = !showChat;
  composerEl.hidden = !showChat;
  workshopEl.hidden = showChat;
  if (!showChat) void renderWorkshop();
}

const policy = createInterruptionPolicy({
  getItem: (key) => localStorage.getItem(key),
  setItem: (key, value) => localStorage.setItem(key, value),
});

const verifiedConflicts = new Map();
const chatHistory = [];
let state = "calm";
let payload = {};
let pendingReminder = null;
let scanning = false;
let manualScan = null;
let activeMemoryId = null;
let busyTurn = false;
let preferredMode = (() => {
  try {
    return localStorage.getItem(MODE_KEY) === "local" ? "local" : "cloud";
  } catch {
    return "cloud";
  }
})();

const onCover = () => document.body.dataset.screen === "cover" || document.body.hasAttribute("data-entering");
let wasOnCover = onCover();

function isOffline() {
  return navigator.onLine === false || location.protocol === "file:" ||
    (location.protocol === "http:" && !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname));
}

function effectiveMode() {
  return isOffline() ? "local" : preferredMode;
}

function syncModeButtons() {
  const eff = effectiveMode();
  for (const btn of modeButtons) {
    const m = btn.dataset.mode;
    const active = m === eff;
    btn.setAttribute("aria-pressed", active ? "true" : "false");
    if (m === "cloud") btn.disabled = isOffline();
  }
}

function getLiveSituationalContext(records) {
  const now = new Date();
  const h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, "0");
  const period = h < 6 ? "深夜" : h < 9 ? "清晨" : h < 12 ? "上午" : h < 14 ? "午间" : h < 18 ? "午后" : h < 22 ? "傍晚" : "深夜";
  const weatherRaw = document.getElementById("koiScene")?.dataset?.weather || "calm";
  const weatherLabel = { happy: "晴光微暖", calm: "水波清平", low: "阴云微凉", sad: "夜雨绵绵" }[weatherRaw] || "水波清平";

  const emo = buildEmotionBrief(records, now);
  const emotionSummary = emo.hasData
    ? `近 ${emo.daysCount} 个记录日情绪基线 ${emo.baseline.toFixed(2)}，最新 ${emo.latestValence.toFixed(2)}${emo.trigger ? "（近日连续偏低）" : ""}`
    : "";

  const scanned = scanFamilyMemories(records, { now, verifiedConflicts });
  const familyHint = scanned.length
    ? `有 ${scanned.length} 段家里口述可待补充或对勘`
    : "";

  return {
    timeOfDay: `${period} ${String(h).padStart(2, "0")}:${m}`,
    pondWeather: weatherLabel,
    ...(emotionSummary ? { emotionSummary } : {}),
    ...(familyHint ? { familyHint } : {}),
  };
}

function scrollThreadBottom() {
  streamEl.scrollTop = streamEl.scrollHeight;
}

function moodBandLabel(v) {
  if (v >= 0.22) return "明亮";
  if (v <= -0.2) return "偏低";
  return "平稳";
}

function renderSparklineSvg(spark) {
  if (!spark?.series?.length) return null;
  const wrap = document.createElement("div");
  wrap.className = "sg-spark-wrap";
  const head = document.createElement("div");
  head.className = "sg-spark-head";
  const firstL = spark.series[0].label;
  const lastL = spark.series.at(-1).label;
  const baseBand = moodBandLabel(spark.baseline);
  head.innerHTML = `<span>近 ${spark.series.length} 天心情起伏（${firstL}–${lastL}）</span><span>近期状态：${baseBand}</span>`;
  wrap.append(head);

  const w = 310;
  const h = 72;
  const padL = 34;
  const padR = 12;
  const padT = 10;
  const padB = 10;
  const xAt = (idx) => spark.series.length === 1
    ? (padL + (w - padR)) / 2
    : padL + (idx / (spark.series.length - 1)) * (w - padL - padR);
  const yAt = (v) => padT + ((1 - Math.max(-1, Math.min(1, v))) / 2) * (h - padT - padB);

  const yHigh = yAt(0.65).toFixed(1);
  const yMid = yAt(0).toFixed(1);
  const yLow = yAt(-0.65).toFixed(1);
  const baseY = yAt(spark.baseline).toFixed(1);
  const pts = spark.series.map((d, i) => [xAt(i), yAt(d.ema)]);
  const emaPts = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const areaPts = pts.length >= 2
    ? `${pts[0][0].toFixed(1)},${(h - padB).toFixed(1)} ${emaPts} ${pts.at(-1)[0].toFixed(1)},${(h - padB).toFixed(1)}`
    : "";
  const dots = spark.series.map((d, i) => {
    const cx = xAt(i).toFixed(1);
    const cy = yAt(d.valence).toFixed(1);
    const fill = d.valence >= 0.22 ? "#2c5f4e" : d.valence <= -0.2 ? "#aa5b42" : "#7c7a5c";
    return `<circle cx="${cx}" cy="${cy}" r="3.6" fill="${fill}" stroke="#fffdf8" stroke-width="1.2"><title>${d.label} · ${moodBandLabel(d.valence)}</title></circle>`;
  }).join("");

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("class", "sg-spark-svg");
  svg.innerHTML = `
    <line x1="${padL}" y1="${yHigh}" x2="${w - padR}" y2="${yHigh}" stroke="rgba(44,95,78,0.14)" stroke-width="1"/>
    <line x1="${padL}" y1="${yMid}" x2="${w - padR}" y2="${yMid}" stroke="rgba(124,122,92,0.22)" stroke-dasharray="2 3" stroke-width="1"/>
    <line x1="${padL}" y1="${yLow}" x2="${w - padR}" y2="${yLow}" stroke="rgba(170,91,66,0.16)" stroke-width="1"/>
    <text x="2" y="${Number(yHigh) + 3}" font-size="9.5" fill="#2c5f4e">明亮</text>
    <text x="2" y="${Number(yMid) + 3}" font-size="9.5" fill="#6b7268">平稳</text>
    <text x="2" y="${Number(yLow) + 3}" font-size="9.5" fill="#aa5b42">偏低</text>
    <line x1="${padL}" y1="${baseY}" x2="${w - padR}" y2="${baseY}" stroke="#8d8a72" stroke-dasharray="4 3" stroke-width="1"/>
    ${areaPts ? `<polygon fill="rgba(44,95,78,0.09)" points="${areaPts}"/>` : ""}
    <polyline fill="none" stroke="#2c5f4e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${emaPts}"/>
    ${dots}
  `;
  wrap.append(svg);
  return wrap;
}

function dayStrOffset(daysAgo) {
  return new Date(Date.now() - daysAgo * 86_400_000).toISOString().slice(0, 10);
}

async function seedFamilyOralDemo() {
  await recordsRepository.ready;
  const existing = recordsRepository.list();
  const hasBasket = existing.some((r) => r.id === "demo-oral-osmanthus");
  const hasBridge = existing.some((r) => r.id === "demo-oral-bridge");
  const hasDumplings = existing.some((r) => r.id === "demo-oral-dumplings");
  const additions = [];
  if (!hasBasket) {
    additions.push({
      id: "demo-oral-osmanthus",
      ts: new Date(Date.now() - 2 * 86_400_000).toISOString(),
      kind: "oral",
      title: "老宅院子桂花树下",
      note: "翻出老宅桂花树下的一张旧照，家里两位长辈记的细节不太一样。",
      mood: { valence: 0.35, arousal: -0.1, label: "温润" },
      oralStories: [
        {
          id: "demo-oral-s1",
          speaker: "外婆",
          recordedAt: dayStrOffset(2),
          answers: { whoTook: "舅舅拿胶片机拍的", vivid: "桂花落了满肩，竹篮里是刚摘的橘子" },
          note: "那天刚下过小雨，我拎着竹篮站在老宅桂花树下。",
        },
        {
          id: "demo-oral-s2",
          speaker: "妈妈",
          recordedAt: dayStrOffset(1),
          answers: { whoElse: "表弟也在院子里跑" },
          note: "没有下雨呀，那天一路是晴天、太阳挺大的，竹篮里装的是青苹果。",
        },
      ],
    });
  }
  if (!hasBridge) {
    additions.push({
      id: "demo-oral-bridge",
      ts: new Date(Date.now() - 9 * 86_400_000).toISOString(),
      kind: "oral",
      title: "石桥边的老合影",
      note: "石桥边那张合影目前只记下了爷爷一个人的回忆，还没听奶奶说说。",
      mood: { valence: 0.25, arousal: -0.2, label: "平和" },
      oralStories: [
        {
          id: "demo-oral-s3",
          speaker: "爷爷",
          recordedAt: dayStrOffset(9),
          answers: { whoTook: "照相馆老师傅拍的" },
          note: "那是刚修完石桥那年秋天，桥头还摆着两盆菊花。",
        },
      ],
    });
  }
  if (!hasDumplings) {
    additions.push({
      id: "demo-oral-dumplings",
      ts: new Date(Date.now() - 14 * 86_400_000).toISOString(),
      kind: "oral",
      title: "腊月灶台包冻饺子",
      note: "翻出冬夜灶台老照片，奶奶和爸爸记的馅料和年份有些不同。",
      mood: { valence: 0.42, arousal: 0.05, label: "暖意" },
      oralStories: [
        {
          id: "demo-oral-s4",
          speaker: "奶奶",
          recordedAt: dayStrOffset(14),
          answers: { whoTook: "你爷爷举着老海鸥相机拍的", vivid: "白菜猪肉馅里还剁了点虾皮" },
          note: "腊月廿八下雪，大锅水刚滚起来，满屋都是热气。",
        },
        {
          id: "demo-oral-s5",
          speaker: "爸爸",
          recordedAt: dayStrOffset(13),
          answers: { whoElse: "大姑站在面板边擀皮" },
          note: "我记得包的是酸菜馅，那天风很大但还没下雪。",
        },
      ],
    });
  }
  if (additions.length) {
    await recordsRepository.replace([...additions, ...existing], { origin: "local" });
    recordAudit("载入家庭口述样例", `新增 ${additions.length} 段多方口述`);
  }
  if (activeTab === "workshop") void renderWorkshop();
  void ask("看看家里还有哪段口述还没讲完或有冲突");
}

function triggerAction(action) {
  if (!action) return;
  if (typeof action.onTrigger === "function") {
    action.onTrigger();
    return;
  }
  if (action.type === "open_interview") {
    collapse({ preserveResult: true });
    window.LuminaUI?.openDetail?.(action.memoryId, { promptFamily: true });
    return;
  }
  if (action.type === "load_family_demo") {
    void seedFamilyOralDemo();
    return;
  }
  if (action.type === "open_detail") {
    collapse({ preserveResult: true });
    window.LuminaUI?.openDetail?.(action.memoryId);
    return;
  }
  if (action.type === "switch_workshop") {
    setActiveTab("workshop");
    return;
  }
  if (action.type === "open_recall_card") {
    collapse({ preserveResult: true });
    window.LuminaUI?.openReviewChat?.({ instant: true });
    window.LuminaRecallCards?.openInRecall?.(action.cardId);
    return;
  }
  if (action.type === "open_recall") {
    collapse({ preserveResult: true });
    window.LuminaUI?.openReviewChat?.({ instant: true });
    const q = document.getElementById("er-query");
    if (q && action.query) {
      q.value = action.query;
      q.dispatchEvent(new Event("input", { bubbles: true }));
    }
    q?.focus();
  }
}

function appendUserBubble(text) {
  const turn = document.createElement("div");
  turn.className = "sg-turn sg-turn--user";
  const bubble = document.createElement("div");
  bubble.className = "sg-bubble";
  const p = document.createElement("p");
  p.className = "sg-bubble-text";
  p.textContent = text;
  bubble.append(p);
  const tools = document.createElement("div");
  tools.className = "sg-user-tools";
  const toJournalBtn = document.createElement("button");
  toJournalBtn.type = "button";
  toJournalBtn.className = "sg-mini-act";
  toJournalBtn.textContent = "收进今日日记";
  toJournalBtn.addEventListener("click", () => void saveTurnTextToJournal(text));
  const rememberBtn = document.createElement("button");
  rememberBtn.type = "button";
  rememberBtn.className = "sg-mini-act";
  rememberBtn.textContent = "记住这条";
  rememberBtn.addEventListener("click", async () => {
    await upsertMemory({ key: "手动记住", value: text, enabled: true, source: "manual" });
    rememberBtn.textContent = "已记住";
    rememberBtn.disabled = true;
    recordAudit("写入长期记忆", text.slice(0, 16));
    tryAutoSyncShiguang();
    if (activeTab === "workshop") void renderWorkshop();
  });
  tools.append(toJournalBtn, rememberBtn);
  turn.append(bubble, tools);
  threadEl.append(turn);
  scrollThreadBottom();
}

function appendAgentTurn(res, { replaceId = null } = {}) {
  if (replaceId) {
    threadEl.querySelector(`[data-turn-id="${replaceId}"]`)?.remove();
  }
  const turn = document.createElement("div");
  turn.className = "sg-turn sg-turn--agent";
  if (res.state) turn.dataset.state = res.state;
  if (res.turnId) turn.dataset.turnId = res.turnId;

  const bubble = document.createElement("div");
  bubble.className = "sg-bubble";

  const p = document.createElement("p");
  p.className = "sg-bubble-text";
  p.textContent = res.reply;
  bubble.append(p);

  if (res.sparkline) {
    const spark = renderSparklineSvg(res.sparkline);
    if (spark) bubble.append(spark);
  }

  if (res.cards?.length) {
    const cardsEl = document.createElement("div");
    cardsEl.className = "sg-cards";
    for (const c of res.cards) {
      const card = document.createElement("div");
      card.className = "sg-card";
      const head = document.createElement("div");
      head.className = "sg-card-head";
      const t = document.createElement("span");
      t.textContent = c.title || "家庭记忆";
      const tag = document.createElement("span");
      tag.className = "sg-card-tag";
      tag.textContent = c.tag || "";
      head.append(t, tag);
      card.append(head);

      if (c.questions?.length) {
        const ol = document.createElement("ol");
        ol.className = "sg-card-questions";
        for (const q of c.questions) {
          const li = document.createElement("li");
          li.textContent = q;
          ol.append(li);
        }
        card.append(ol);
      } else if (c.speaker) {
        const sub = document.createElement("div");
        sub.style.fontSize = "12px";
        sub.style.color = "var(--sg-muted)";
        sub.textContent = `已有讲述：${c.speaker}`;
        card.append(sub);
      }

      if (c.memoryId) {
        const btnRow = document.createElement("div");
        btnRow.className = "sg-actions";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sg-act-btn";
        btn.textContent = "打开家庭追问卡";
        btn.addEventListener("click", () => triggerAction({ type: "open_interview", memoryId: c.memoryId }));
        btnRow.append(btn);
        card.append(btnRow);
      }
      cardsEl.append(card);
    }
    bubble.append(cardsEl);
  }

  if (res.quotes?.length) {
    const quotesEl = document.createElement("div");
    quotesEl.className = "sg-quotes";
    for (const q of res.quotes) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sg-quote";
      btn.dataset.status = q.status || "supported";
      const meta = document.createElement("div");
      meta.className = "sg-quote-meta";
      const who = document.createElement("span");
      who.textContent = `${q.speaker || "自己"} · ${q.date || ""}`;
      const badgeEl = document.createElement("span");
      badgeEl.className = "sg-quote-tag";
      badgeEl.textContent = q.status === "conflict" ? "表述不同" : "原文印证";
      meta.append(who, badgeEl);
      const body = document.createElement("p");
      body.className = "sg-quote-body";
      body.textContent = `「${q.quote}」`;
      btn.append(meta, body);
      btn.addEventListener("click", () => triggerAction({ type: "open_detail", memoryId: q.memoryId }));
      quotesEl.append(btn);
    }
    bubble.append(quotesEl);
  }

  if (res.actions?.length) {
    const actRow = document.createElement("div");
    actRow.className = "sg-actions";
    for (const a of res.actions) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sg-act-btn";
      btn.textContent = a.label;
      btn.addEventListener("click", () => triggerAction(a));
      actRow.append(btn);
    }
    bubble.append(actRow);
  }

  const showTrace =
    Boolean(res.traceSteps?.length) &&
    ((res.traceSummary?.accepted ?? 0) > 0 ||
      (res.traceSummary?.rejected ?? 0) > 0 ||
      (res.quotes?.length ?? 0) > 0 ||
      (res.cards?.length ?? 0) > 0);
  if (showTrace) {
    const details = document.createElement("details");
    details.className = "sg-trace";
    const summary = document.createElement("summary");
    const ts = res.traceSummary;
    summary.textContent = ts
      ? res.modeUsed === "local" || (ts.sentBytes ?? 0) === 0
        ? `离线检索 · 查阅 ${ts.scanned ?? 0} 条 · 命中 ${ts.hit ?? 0} 条`
        : `核验轨迹 · 查阅 ${ts.scanned ?? 0} 条 · 放行 ${ts.accepted ?? 0} / 拦 ${ts.rejected ?? 0}`
      : "核验步骤";
    const ol = document.createElement("ol");
    for (const step of res.traceSteps) {
      const li = document.createElement("li");
      li.dataset.status = step.status || "done";
      const strong = document.createElement("strong");
      strong.textContent = step.label;
      li.append(strong);
      if (step.detail) li.append(`：${step.detail}`);
      ol.append(li);
    }
    details.append(summary, ol);
    bubble.append(details);
  }

  if (res.reply && String(res.reply).trim()) {
    const foot = document.createElement("div");
    foot.className = "sg-bubble-foot";
    const ttsId = res.turnId || `sg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const speakBtn = document.createElement("button");
    speakBtn.type = "button";
    speakBtn.className = "sg-tts-btn";
    speakBtn.dataset.ttsId = ttsId;
    speakBtn.innerHTML = `<svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg><span>朗读</span>`;
    speakBtn.addEventListener("click", () => {
      void window.LuminaTts?.speak?.({
        id: ttsId,
        text: res.reply,
        scene: "shiguang",
        forceOffline: effectiveMode() === "local",
      });
    });
    foot.append(speakBtn);
    bubble.append(foot);
  }

  turn.append(bubble);
  threadEl.append(turn);
  scrollThreadBottom();
}

window.addEventListener("lumina:tts-state", (ev) => {
  const { state: ttsState, id: activeTtsId } = ev?.detail || {};
  threadEl.querySelectorAll(".sg-tts-btn").forEach((btn) => {
    const isThis = btn.dataset.ttsId && btn.dataset.ttsId === activeTtsId && ttsState !== "idle";
    btn.classList.toggle("is-playing", isThis && ttsState === "playing");
    btn.classList.toggle("is-loading", isThis && ttsState === "loading");
    const span = btn.querySelector("span");
    if (span) {
      span.textContent = !isThis ? "朗读" : ttsState === "loading" ? "合成中…" : "停止";
    }
  });
});

function render() {
  const next = state === "calm" && effectiveMode() === "local" ? "offline" : state;
  if (root.dataset.state !== next) {
    root.dataset.state = next;
    if (!panel.hidden && !document.body.classList.contains("no-motion") &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.getAnimations().forEach((animation) => {
        if (animation.effect?.target === stage && !animation.animationName) animation.cancel();
      });
      stage.animate(
        [
          { opacity: 0.22, transform: "translateY(5px) scale(0.94)" },
          { opacity: 1, transform: "translateY(-1.5px) scale(1.02)", offset: 0.68 },
          { opacity: 1, transform: "translateY(0) scale(1)" },
        ],
        { duration: 220, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    }
  }
  const text = shiguangMessage(root.dataset.state, payload);
  if (heroSummary.textContent !== text) heroSummary.textContent = text;
  if (statePill) statePill.textContent = shiguangStates[root.dataset.state]?.label ?? "平和";
  badge.setAttribute("aria-label", state === "care" ? "打开拾光，有一条提醒" : "打开拾光");
  scanButton.disabled = scanning || busyTurn || state === "listen" || state === "think";
  syncModeButtons();
}

function ensureInitialGreeting() {
  if (threadEl.children.length > 0) return;
  appendAgentTurn({
    turnId: "greeting",
    state: root.dataset.state,
    reply: isOffline()
      ? "这会儿虽然断着网，不过我还在守着呢。想翻旧记、看看心情起伏，或者查查家里人留下的话，直接跟我说就行。"
      : "来坐坐吧。今天想随便聊聊，还是让我帮着翻翻旧记、理一理给长辈的话？",
  });
}

function setState(next, data = {}) {
  if (!Object.hasOwn(shiguangStates, next)) return;
  if (next !== "care") pendingReminder = null;
  state = next;
  payload = data;
  render();

  if (!data.internalTurn && (data.steps?.length || data.traceSummary || data.actionCard || data.actions?.length)) {
    const msg = shiguangMessage(root.dataset.state, data);
    const acts = [data.actionCard, ...(data.actions ?? [])].filter(Boolean);
    if (next === "verified" || next === "stop") {
      appendAgentTurn({
        turnId: data.turnId ?? null,
        state: next,
        reply: msg,
        actions: acts.slice(0, 4),
        traceSteps: data.steps,
        traceSummary: data.traceSummary,
      }, { replaceId: data.turnId ? undefined : "external-sync" });
    }
  }
}


function loadCardsSafe() {
  try {
    if (window.LuminaRecallCards?.list) return window.LuminaRecallCards.list();
    const raw = localStorage.getItem("lumina_recall_cards_v1");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function renderWorkshop() {
  if (!workshopEl) return;
  try { await recordsRepository.ready; } catch {}
  const records = recordsRepository.list();
  const moodKey = root.dataset.mood || "calm";
  const moodTitle = MOOD_THEME_LABELS[moodKey] || "青瓷平静";
  const now = new Date();
  const brief = buildEmotionBrief(records, now);
  const familyItems = scanFamilyMemories(records, { now, verifiedConflicts });
  const recallCards = loadCardsSafe();

  workshopEl.innerHTML = "";

  // Card 0: Editable Long-Term Memory Capsules (Isolated from Evidence DB)
  const memList = await listMemories();
  const optIn = getMemoryOptIn();
  const c0 = document.createElement("section");
  c0.className = "sg-wk-card";
  c0.innerHTML = `
    <div class="sg-wk-head">
      <h3 class="sg-wk-title">${iconSvg("sparkles")}<span>拾光记得的你</span></h3>
      <span class="sg-wk-pill">仅陪伴 · 不入证据库</span>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:11.5px;color:var(--sg-muted);">
      <span>${memList.filter((m) => m.enabled).length} 条生效中</span>
      <div style="display:inline-flex;align-items:center;gap:8px;">
        <label style="display:inline-flex;align-items:center;gap:4px;cursor:pointer;">
          <input type="checkbox" id="sgMemOptInChk" ${optIn ? "checked" : ""}> 自动记住
        </label>
        <button type="button" class="sg-session-btn" id="sgMemClearAllBtn" ${memList.length ? "" : "hidden"}>清空全部</button>
      </div>
    </div>`;
  c0.querySelector("#sgMemOptInChk")?.addEventListener("change", (ev) => {
    setMemoryOptIn(Boolean(ev.target.checked));
  });
  c0.querySelector("#sgMemClearAllBtn")?.addEventListener("click", async () => {
    await clearAllMemories();
    void renderWorkshop();
    tryAutoSyncShiguang(400);
  });
  const rowsBox = document.createElement("div");
  rowsBox.className = "sg-mem-rows";
  if (memList.length) {
    for (const mem of memList.slice(0, 12)) {
      const row = document.createElement("div");
      row.className = `sg-mem-row${mem.enabled ? "" : " is-disabled"}`;
      const main = document.createElement("div");
      main.className = "sg-mem-main";
      const kEl = document.createElement("span");
      kEl.className = "sg-mem-key";
      kEl.textContent = mem.key;
      const vEl = document.createElement("span");
      vEl.className = "sg-mem-val";
      vEl.textContent = mem.value;
      main.append(kEl, vEl);
      const ops = document.createElement("div");
      ops.className = "sg-mem-ops";
      const tBtn = document.createElement("button");
      tBtn.type = "button";
      tBtn.textContent = mem.enabled ? "停用" : "启用";
      tBtn.addEventListener("click", async () => {
        await toggleMemory(mem.id, !mem.enabled);
        void renderWorkshop();
      });
      const dBtn = document.createElement("button");
      dBtn.type = "button";
      dBtn.textContent = "删除";
      dBtn.addEventListener("click", async () => {
        await deleteMemory(mem.id);
        void renderWorkshop();
      });
      ops.append(tBtn, dBtn);
      row.append(main, ops);
      rowsBox.append(row);
    }
  } else {
    const emptyMem = document.createElement("p");
    emptyMem.className = "sg-wk-desc";
    emptyMem.textContent = "可以对拾光说“记住叫我XX”或在下方手动添一条；这里仅作聊天陪伴语境。";
    rowsBox.append(emptyMem);
  }
  c0.append(rowsBox);
  const addForm = document.createElement("form");
  addForm.className = "sg-mem-add";
  addForm.innerHTML = `<input type="text" maxlength="100" placeholder="手动记一条偏好或近况，例如：喜欢喝乌龙茶" /><button type="submit" class="sg-session-btn">记下</button>`;
  addForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const inp = addForm.querySelector("input");
    const val = inp?.value?.trim();
    if (!val) return;
    await upsertMemory({ key: "手动记住", value: val, enabled: true, source: "manual" });
    inp.value = "";
    void renderWorkshop();
  });
  c0.append(addForm);
  workshopEl.append(c0);

  // Card 1: Mood Pulse
  const c1 = document.createElement("section");
  c1.className = "sg-wk-card";
  c1.innerHTML = `
    <div class="sg-wk-head">
      <h3 class="sg-wk-title">${iconSvg("activity")}<span>情绪晴雨脉搏</span></h3>
      <span class="sg-wk-pill">池景共振 · ${moodTitle}</span>
    </div>`;
  if (brief.hasData) {
    const spark = renderSparklineSvg({ series: brief.series, baseline: brief.baseline });
    if (spark) c1.append(spark);
    const p = document.createElement("p");
    p.className = "sg-wk-desc";
    p.textContent = brief.reply;
    c1.append(p);
  } else {
    const p = document.createElement("p");
    p.className = "sg-wk-desc";
    p.textContent = "本子里还没有近期情绪曲线。可以从主页点「看看示例」或写一句今日记事。";
    c1.append(p);
  }
  const c1Row = document.createElement("div");
  c1Row.className = "sg-actions";
  const askMoodBtn = document.createElement("button");
  askMoodBtn.type = "button";
  askMoodBtn.className = "sg-act-btn";
  askMoodBtn.innerHTML = `${iconSvg("messageCircle")}<span>让拾光聊聊最近心情</span>`;
  askMoodBtn.addEventListener("click", () => {
    setActiveTab("chat");
    void ask("我最近情绪怎么样？");
  });
  c1Row.append(askMoodBtn);
  if (brief.anchor?.memoryId) {
    const jumpAnchor = document.createElement("button");
    jumpAnchor.type = "button";
    jumpAnchor.className = "sg-act-btn";
    jumpAnchor.textContent = `翻看暖意锚点 (${brief.anchor.date})`;
    jumpAnchor.addEventListener("click", () => triggerAction({ type: "open_detail", memoryId: brief.anchor.memoryId }));
    c1Row.append(jumpAnchor);
  }
  c1.append(c1Row);
  workshopEl.append(c1);

  // Card 2: Oral Story Workbench
  const c2 = document.createElement("section");
  c2.className = "sg-wk-card";
  c2.innerHTML = `
    <div class="sg-wk-head">
      <h3 class="sg-wk-title">${iconSvg("bookOpen")}<span>家庭口述对勘台</span></h3>
      <span class="sg-wk-pill">${familyItems.length ? `${familyItems.length} 段待续` : "暂无待续"}</span>
    </div>`;
  if (familyItems.length) {
    const list = document.createElement("div");
    list.className = "sg-wk-list";
    for (const item of familyItems.slice(0, 4)) {
      const rec = item.record;
      const stories = Array.isArray(rec.oralStories) ? rec.oralStories : [];
      const speakers = stories.map((s) => s.speaker || "家人").join(" · ");
      const excerpt = stories.map((s) => `${s.speaker}：${s.note || s.answers?.vivid || ""}`).join(" / ").slice(0, 88);
      const cardItem = document.createElement("div");
      cardItem.className = "sg-wk-item";
      const top = document.createElement("div");
      top.className = "sg-wk-item-top";
      const titleSpan = document.createElement("span");
      titleSpan.textContent = rec.title || rec.note || "家庭老照片口述";
      const badgeSpan = document.createElement("span");
      badgeSpan.className = "sg-wk-meta";
      badgeSpan.textContent = stories.length >= 2 ? `${speakers} · 说法待对勘` : `${speakers} · 单方待补`;
      top.append(titleSpan, badgeSpan);
      const ex = document.createElement("p");
      ex.className = "sg-wk-excerpt";
      ex.textContent = excerpt;
      const row = document.createElement("div");
      row.className = "sg-actions";
      const b1 = document.createElement("button");
      b1.type = "button";
      b1.className = "sg-act-btn";
      b1.textContent = "家庭追问卡";
      b1.addEventListener("click", () => triggerAction({ type: "open_interview", memoryId: rec.id }));
      const b2 = document.createElement("button");
      b2.type = "button";
      b2.className = "sg-act-btn";
      b2.textContent = "查看原记录";
      b2.addEventListener("click", () => triggerAction({ type: "open_detail", memoryId: rec.id }));
      row.append(b1, b2);
      cardItem.append(top, ex, row);
      list.append(cardItem);
    }
    c2.append(list);
  } else {
    const emptyP = document.createElement("p");
    emptyP.className = "sg-wk-desc";
    emptyP.textContent = "还没有检测到多人说法对照片段，可一键载入家庭口述演示样例体验。";
    const row = document.createElement("div");
    row.className = "sg-actions";
    const demoBtn = document.createElement("button");
    demoBtn.type = "button";
    demoBtn.className = "sg-act-btn";
    demoBtn.innerHTML = `${iconSvg("sparkles")}<span>载入家庭口述演示样例</span>`;
    demoBtn.addEventListener("click", () => {
      setActiveTab("chat");
      void seedFamilyOralDemo();
    });
    row.append(demoBtn);
    c2.append(emptyP, row);
  }
  workshopEl.append(c2);

  // Card 3: Verifiable Recall Cards Wall
  const c3 = document.createElement("section");
  c3.className = "sg-wk-card";
  c3.innerHTML = `
    <div class="sg-wk-head">
      <h3 class="sg-wk-title">${iconSvg("pin")}<span>可核验回忆卡墙</span></h3>
      <span class="sg-wk-pill">${recallCards.length} 张归档</span>
    </div>`;
  if (recallCards.length) {
    const list = document.createElement("div");
    list.className = "sg-wk-list";
    for (const rc of recallCards) {
      const fresh = window.LuminaRecallCards?.checkFreshness
        ? window.LuminaRecallCards.checkFreshness(rc, records)
        : { state: "valid", reason: "原文指纹一致" };
      const el = document.createElement("div");
      el.className = "sg-wk-item";
      const top = document.createElement("div");
      top.className = "sg-wk-item-top";
      const t = document.createElement("span");
      t.textContent = rc.memoryTitle || rc.query || "已核验回忆";
      const tag = document.createElement("span");
      tag.className = "sg-wk-meta";
      tag.textContent = `${rc.memoryDate || ""} · ${fresh.state === "valid" ? "指纹有效" : "待重核"}`;
      top.append(t, tag);
      const q = document.createElement("p");
      q.className = "sg-wk-excerpt";
      q.textContent = rc.quotes?.[0]?.quote ? `「${rc.quotes[0].quote}」` : (rc.resolutionNote || rc.query);
      const row = document.createElement("div");
      row.className = "sg-actions";
      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "sg-act-btn";
      openBtn.textContent = "去回看核验";
      openBtn.addEventListener("click", () => triggerAction({ type: "open_recall_card", cardId: rc.id }));
      row.append(openBtn);
      const rec = records.find((r) => r.id === rc.memoryId);
      if (rec && window.LuminaPostcard?.openForRecord) {
        const pcBtn = document.createElement("button");
        pcBtn.type = "button";
        pcBtn.className = "sg-act-btn";
        pcBtn.innerHTML = `${iconSvg("palette")}<span>绘明信片</span>`;
        pcBtn.addEventListener("click", () => {
          collapse({ preserveResult: true });
          window.LuminaPostcard.openForRecord(rec);
        });
        row.append(pcBtn);
      }
      el.append(top, q, row);
      list.append(el);
    }
    c3.append(list);
  } else {
    const emptyRc = document.createElement("p");
    emptyRc.className = "sg-wk-desc";
    emptyRc.textContent = "在「回看」检索后点击「收入可核验回忆卡」，或主页点击「看看示例」即可在此集中预览。";
    c3.append(emptyRc);
  }
  workshopEl.append(c3);

  // Card 4: Muse-style Activity & Edge Privacy Audit Trail
  const c4 = document.createElement("section");
  c4.className = "sg-wk-card";
  const sgTel = globalThis.__luminaSessionTelemetry || { cloudAsrCount: 0, localWhisperCount: 0 };
  const sgLocalMode = effectiveMode() === "local";
  const sgOnnxActive = Boolean(document.querySelector(".er-onnx-btn.active"));
  const sgPrivacyPill = sgLocalMode
    ? "本机离线 · 0 上传"
    : `原图 0 上传 · 云转写 ${sgTel.cloudAsrCount} 次`;
  const sgVecText = sgOnnxActive
    ? "向量检索 BGE-ONNX 已开启"
    : "BM25F+96维默认就绪（ONNX 可按需开启）";
  const sgVoiceText = sgLocalMode
    ? "端侧 Whisper 离线模式（0 音频上传）"
    : "语音联网无状态转写（不落盘）+ 端侧 Whisper 兜底";
  c4.innerHTML = `
    <div class="sg-wk-head">
      <h3 class="sg-wk-title">${iconSvg("shieldCheck")}<span>透明隐私与端侧审计</span></h3>
      <span class="sg-wk-pill">${sgPrivacyPill.replace(/[<>&"]/g, "")}</span>
    </div>
    <p class="sg-wk-desc">本地记录 ${records.length} 条 · ${sgVecText} · ${sgVoiceText}。</p>`;
  const ul = document.createElement("ul");
  ul.className = "sg-wk-audit";
  const rows = auditLog.length
    ? auditLog.slice(0, 5)
    : [{ time: "刚刚", label: "端侧静默守护", detail: `扫描 ${records.length} 条 · 0 B 上传` }];
  for (const row of rows) {
    const li = document.createElement("li");
    const left = document.createElement("span");
    left.textContent = `${row.time} · ${row.label}`;
    const right = document.createElement("span");
    right.textContent = row.detail;
    li.append(left, right);
    ul.append(li);
  }
  c4.append(ul);
  workshopEl.append(c4);
}

function open() {
  if (onCover()) return;
  void ensureSessionReady();
  ensureInitialGreeting();
  window.dispatchEvent(new CustomEvent("lumina:close-poolside"));
  panel.hidden = false;
  document.body.classList.add("shiguang-open");
  badge.setAttribute("aria-expanded", "true");
  syncPondMood();
  if (activeTab === "workshop") void renderWorkshop();
  if (effectiveMode() === "local" && state === "calm") setState("offline", { internalTurn: true });
}

function collapse({ ignored = false, focus = false, preserveResult = false } = {}) {
  if (ignored && pendingReminder) policy.ignore(pendingReminder, Date.now());
  panel.hidden = true;
  document.body.classList.remove("shiguang-open");
  badge.setAttribute("aria-expanded", "false");
  if (!preserveResult && ((state !== "think" && state !== "listen") || payload === manualScan)) {
    setState(effectiveMode() === "local" ? "offline" : "calm", { internalTurn: true });
  }
  if (focus) badge.focus({ preventScroll: true });
}

async function ask(queryText) {
  const clean = String(queryText ?? "").trim();
  if (!clean || busyTurn) return null;
  if (panel.hidden && !onCover()) open();
  if (activeTab !== "chat") setActiveTab("chat");
  await ensureSessionReady();
  ensureInitialGreeting();
  appendUserBubble(clean);

  const streamTurnId = `stream-${Date.now()}`;
  let lastPartial = "";
  busyTurn = true;
  activeTurnAbort = new AbortController();
  sendBtn.disabled = false;
  sendBtn.type = "button";
  sendBtn.classList.add("is-streaming");
  sendBtn.innerHTML = `${iconSvg("square")}<span>停止</span>`;
  setState("think", { message: "我想一想，顺手翻一下你的记录…", internalTurn: true });

  try {
    if (getMemoryOptIn()) {
      const extracted = extractCandidateMemories(clean);
      for (const cand of extracted) {
        await upsertMemory({ ...cand, enabled: true, source: "auto" });
      }
      if (extracted.length) {
        recordAudit("提取长期记忆", extracted.map((c) => `${c.key}:${c.value}`).join(" / ").slice(0, 28));
      }
    }
    const activeMemories = (await listMemories())
      .filter((m) => m.enabled)
      .slice(0, 20)
      .map(({ key, value }) => ({ key, value }));

    await recordsRepository.ready;
    const records = recordsRepository.list();
    const ctx = {
      ...getLiveSituationalContext(records),
      ...(activeMemories.length ? { userMemories: activeMemories } : {}),
    };
    const res = await runShiguangTurn({
      query: clean,
      records,
      history: chatHistory,
      context: ctx,
      activeMemoryId,
      mode: effectiveMode(),
      online: !isOffline(),
      verifiedConflicts,
      signal: activeTurnAbort.signal,
      onDelta(partial) {
        if (!partial) return;
        lastPartial = partial;
        const existing = threadEl.querySelector(`[data-turn-id="${streamTurnId}"] .sg-bubble-text`);
        if (existing) {
          existing.textContent = partial;
          scrollThreadBottom();
        } else {
          appendAgentTurn({ turnId: streamTurnId, state: "think", reply: partial });
        }
      },
    });
    chatHistory.push({ role: "user", text: clean });
    chatHistory.push({ role: "assistant", text: res.reply });
    if (chatHistory.length > 10) chatHistory.splice(0, chatHistory.length - 10);

    if (res.activeMemoryId) activeMemoryId = res.activeMemoryId;
    const ts = res.traceSummary;
    recordAudit(res.modeUsed === "local" ? "端侧本地检索" : "端云协同对话", ts ? `扫 ${ts.scanned ?? 0} 条 · 发 ${ts.sentBytes ?? 0} B` : "0 照片上传");
    const extraActions = Array.isArray(res.actions) ? [...res.actions] : [];
    const hasWorkshopPayload = Boolean(res.sparkline || res.cards?.length || res.quotes?.length);
    const isToolIntent = ["emotion_review", "family_scan", "interview_prep", "memory_verify"].includes(res.intent);
    if (isToolIntent && hasWorkshopPayload && !extraActions.some((a) => a.type === "switch_workshop")) {
      extraActions.push({ label: "切到记忆工坊看全景", type: "switch_workshop" });
    }
    const finalRes = { ...res, actions: extraActions.slice(0, 3) };

    if (currentSession) {
      if (!currentSession.turns.length) currentSession.title = clean.slice(0, 14);
      currentSession.turns.push({ role: "user", text: clean, ts: Date.now() });
      currentSession.turns.push({
        role: "assistant",
        text: finalRes.reply,
        state: finalRes.state,
        ts: Date.now(),
        payload: {
          intent: finalRes.intent,
          state: finalRes.state,
          reply: finalRes.reply,
          sparkline: finalRes.sparkline,
          quotes: finalRes.quotes,
          cards: finalRes.cards,
          actions: finalRes.actions,
          traceSteps: finalRes.traceSteps,
          traceSummary: finalRes.traceSummary,
        },
      });
      currentSession.updatedAt = Date.now();
      await saveSession(currentSession);
  tryAutoSyncShiguang();
      await refreshSessionPicker();
    }
    setState(finalRes.state, {
      message: finalRes.reply,
      traceSummary: finalRes.traceSummary,
      quoteCount: finalRes.quotes?.length,
      internalTurn: true,
    });
    appendAgentTurn(finalRes, { replaceId: streamTurnId });
    return finalRes;
  } catch (err) {
    if (err?.name === "AbortError") {
      const kept = lastPartial ? `${lastPartial}

（已停在这里，随时可以接着问。）` : "好的，我先停在这里。";
      setState(effectiveMode() === "local" ? "offline" : "calm", { message: "已暂停这一轮回复。", internalTurn: true });
      appendAgentTurn({ state: "calm", reply: kept }, { replaceId: streamTurnId });
      recordAudit("手动中断生成", "已停止本次流式响应");
      return null;
    }
    const errMsg = err instanceof Error ? err.message : "刚才走了个神，你再说一遍好吗？";
    setState("calm", { message: errMsg, internalTurn: true });
    appendAgentTurn({ state: "calm", reply: errMsg }, { replaceId: streamTurnId });
    return null;
  } finally {
    activeTurnAbort = null;
    busyTurn = false;
    sendBtn.disabled = false;
    sendBtn.type = "submit";
    sendBtn.classList.remove("is-streaming");
    sendBtn.textContent = "发送";
    render();
  }
}

function scan(options = {}) {
  return options.force || !navigator.locks
    ? scanRecords(options)
    : navigator.locks.request("lumina-shiguang-reminder", () => scanRecords(options));
}

async function scanRecords({ force = false, quiet = false } = {}) {
  const now = Date.now();
  const allowed = () => !onCover() && policy.allows({ now, state, force }) &&
    (force || (!["stop", "verified", "care"].includes(state) && document.visibilityState === "visible" &&
      document.querySelector("#detail")?.hidden !== false));
  if (scanning || !allowed()) return;
  scanning = true;
  const manualPayload = { message: "我顺手翻一翻最近的心情和家人的话…", internalTurn: true };
  if (force) {
    manualScan = manualPayload;
    setState("think", manualPayload);
  }
  try {
    await recordsRepository.ready;
    if (onCover() || (!force && !allowed()) || (force && payload !== manualPayload)) return;
    const records = recordsRepository.list();
    const knownConflicts = new Map(verifiedConflicts);
    const savedCards = window.LuminaRecallCards;
    for (const card of savedCards?.list?.() ?? []) {
      if (card.demo) continue;
      const record = records.find(({ id }) => id === card.memoryId);
      if (!record?.oralStories || savedCards.checkFreshness(card, [record]).state !== "valid") continue;
      const oral = card.quotes.filter(({ field }) => field.startsWith("oral:"));
      if (oral.some((item) => item.status === "supported" && oral.some((other) => other.status === "conflict" &&
        item.clue === other.clue && item.field.split(":")[1] !== other.field.split(":")[1]))) {
        knownConflicts.set(record.id, JSON.stringify(record.oralStories));
      }
    }
    const localStep = [{
      id: "scan",
      label: "端侧主动感知",
      detail: `已扫描 ${records.length} 条记录（0 字节上传）`,
      status: "done",
    }];
    const options = { now: new Date(now), verifiedConflicts: knownConflicts };
    const candidate = policy.choose(scanFamilyMemories(records, options), now);

    if (candidate?.priority === 1 || (force && candidate)) {
      showMemoryReminder(candidate, now, localStep, force, quiet);
    } else if (!force && emotionTrajectory(records, options.now).trigger) {
      const anchor = findEmotionalAnchor(records, options.now);
      const source = anchor && originalForExcerpt(anchor.record.id, anchor.excerpt);
      const excerpt = source ? anchor.excerpt : "";
      const date = source && new Date(localDay(source.ts) * 86_400_000).toLocaleDateString("zh-CN", { timeZone: "UTC" });
      const msg = oldNoteMessage(date, excerpt);
      activeMemoryId = source?.id ?? activeMemoryId;
      setState("care", {
        message: msg,
        memoryId: source?.id,
        verbatimExcerpt: excerpt,
        internalTurn: true,
      });
      appendAgentTurn({
        turnId: "proactive-care",
        state: "care",
        reply: msg,
        quotes: source && excerpt ? [{
          memoryId: source.id,
          field: "user_note",
          speaker: "自己",
          date,
          quote: excerpt,
          status: "supported",
        }] : [],
        actions: source ? [{ label: "翻开原记录", type: "open_detail", memoryId: source.id }] : [],
        traceSteps: localStep,
        traceSummary: { scanned: records.length, hit: source ? 1 : 0, sentBytes: 0, accepted: source ? 1 : 0, rejected: 0 },
      }, { replaceId: "proactive-care" });
      policy.shown(now);
      if (!quiet) open();
    } else if (candidate) {
      showMemoryReminder(candidate, now, localStep, force, quiet);
    } else if (force) {
      const msg = "刚翻过一轮，这阵子心情和家人口述都挺安稳，暂时没有落下的话。";
      setState("calm", { message: msg, internalTurn: true });
      appendAgentTurn({
        turnId: "proactive-care",
        state: "calm",
        reply: msg,
        traceSteps: localStep,
        traceSummary: { scanned: records.length, hit: 0, sentBytes: 0, accepted: 0, rejected: 0 },
      }, { replaceId: "proactive-care" });
    }
  } catch {
    if (force && payload === manualPayload) {
      setState("calm", { message: "刚才打不开这台设备里的记录，稍等再试一下吧。", internalTurn: true });
    }
  } finally {
    manualScan = null;
    scanning = false;
    render();
  }
}

function originalForExcerpt(id, excerpt) {
  return recordsRepository.list().find((record) => record.id === id &&
    recordOriginals(record).some((original) => original.includes(excerpt)));
}

function clearStaleExcerpt() {
  setState("care", { internalTurn: true });
  threadEl.querySelector('[data-turn-id="proactive-care"]')?.remove();
}

function showMemoryReminder(candidate, now, steps, force, quiet) {
  const { record } = candidate;
  pendingReminder = record.id;
  activeMemoryId = record.id;
  const msg = familyReminderMessage(candidate);
  setState("care", { message: msg, internalTurn: true });
  appendAgentTurn({
    turnId: "proactive-care",
    state: "care",
    reply: msg,
    actions: [
      { label: "打开家庭追问卡", type: "open_interview", memoryId: record.id },
      { label: "暂不追问", onTrigger: () => collapse({ ignored: true, focus: true }) },
    ],
    traceSteps: steps,
    traceSummary: { scanned: recordsRepository.list().length, hit: 1, sentBytes: 0, accepted: 0, rejected: 0 },
  }, { replaceId: "proactive-care" });
  if (!force) policy.shown(now);
  if (!quiet) open();
}

window.LuminaCompanion = {
  setState,
  open,
  collapse,
  ask,
  runProactiveScan: scan,
  getState: () => root.dataset.state,
  setTab: setActiveTab,
  rememberOralConflicts(ids) {
    const records = recordsRepository.list();
    for (const id of ids) {
      const record = records.find((item) => item.id === id);
      if (record?.oralStories) verifiedConflicts.set(id, JSON.stringify(record.oralStories));
    }
  },
};

badge.addEventListener("click", () => (panel.hidden ? open() : collapse({ ignored: true, focus: true })));
root.querySelector(".sg-close").addEventListener("click", () => collapse({ ignored: true, focus: true }));
panel.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.stopPropagation();
    collapse({ ignored: true, focus: true });
  }
});

scanButton.addEventListener("click", () => void scan({ force: true }));

let stateBeforeListen = null;
function enterListen(msg = "我在听，慢慢说就好。") {
  if (busyTurn) return;
  if (state !== "listen") stateBeforeListen = state;
  setState("listen", { message: msg, internalTurn: true });
}
function leaveListen() {
  if (busyTurn || state !== "listen") return;
  if (micBtn.classList.contains("recording")) return;
  if (inputEl.value.trim()) return;
  const fallback = effectiveMode() === "local" ? "offline" : "calm";
  const target = stateBeforeListen && stateBeforeListen !== "listen" ? stateBeforeListen : fallback;
  stateBeforeListen = null;
  setState(target, { internalTurn: true });
}

inputEl.addEventListener("focus", () => enterListen("我在听，写好了发给我就好。"));
inputEl.addEventListener("input", () => {
  if (inputEl.value.trim()) enterListen("我在听，写好了发给我就好。");
});
inputEl.addEventListener("blur", () => {
  setTimeout(() => {
    if (document.activeElement !== inputEl) leaveListen();
  }, 120);
});

new MutationObserver(() => {
  if (micBtn.classList.contains("recording")) {
    enterListen("我在听，慢慢说就好…");
  } else if (!micBtn.classList.contains("cancelling")) {
    leaveListen();
  }
}).observe(micBtn, { attributes: true, attributeFilter: ["class"] });

for (const btn of modeButtons) {
  btn.addEventListener("click", () => {
    const next = btn.dataset.mode === "local" ? "local" : "cloud";
    preferredMode = next;
    try { localStorage.setItem(MODE_KEY, next); } catch {}
    syncModeButtons();
    if (!busyTurn) {
      if (effectiveMode() === "local") {
        stateBeforeListen = "offline";
        setState("offline", { message: "已切到离线模式，断网也能翻看旧记。", internalTurn: true });
      } else {
        stateBeforeListen = "calm";
        setState("calm", { message: "已切回在线陪伴，今天想聊点什么？", internalTurn: true });
      }
    }
  });
}

root.querySelectorAll("[data-prompt]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const q = btn.getAttribute("data-prompt");
    if (q) void ask(q);
  });
});

sendBtn.addEventListener("click", (e) => {
  if (busyTurn && activeTurnAbort) {
    e.preventDefault();
    activeTurnAbort.abort();
  }
});

for (const b of tabButtons) {
  b.addEventListener("click", () => setActiveTab(b.dataset.sgTab));
}

sessionSelectEl?.addEventListener("change", async () => {
  const id = sessionSelectEl.value;
  const list = await listSessions();
  const target = list.find((s) => s.id === id);
  if (target) {
    currentSession = target;
    setActiveSessionId(target.id);
    renderSessionTurns(target);
  }
});

sessionNewBtn?.addEventListener("click", async () => {
  currentSession = await createSession("新的陪伴对话");
  renderSessionTurns(currentSession);
  await refreshSessionPicker();
});

sessionClearBtn?.addEventListener("click", async () => {
  if (!confirm("确定彻底清空拾光的全部历史对话与已记住的个人偏好？（日记正文不受影响）")) return;
  await clearAllSessions();
  await clearAllMemories();
  currentSession = await createSession("新的陪伴对话");
  renderSessionTurns(currentSession);
  await refreshSessionPicker();
  if (!panel.hidden && activeTab === "workshop") void renderWorkshop();
  tryAutoSyncShiguang(400);
});

window.addEventListener("lumina:shiguang-changed", async () => {
  sessionsLoaded = false;
  await ensureSessionReady();
  if (!panel.hidden && activeTab === "workshop") void renderWorkshop();
});

const koiSceneEl = document.getElementById("koiScene");
if (koiSceneEl && typeof MutationObserver === "function") {
  new MutationObserver(() => syncPondMood()).observe(koiSceneEl, { attributes: true, attributeFilter: ["data-weather"] });
}
syncPondMood();

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
    e.preventDefault();
    if (!busyTurn && inputEl.value.trim()) {
      formEl.requestSubmit();
    }
  }
});

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  if (busyTurn) return;
  const q = inputEl.value.trim();
  if (!q) return;
  inputEl.value = "";
  void ask(q);
});

const bindComposerVoice = () => {
  if (window.LuminaVoice?.bindOne) {
    window.LuminaVoice.bindOne({
      button: micBtn,
      target: inputEl,
      statusEl: voiceStatusEl,
      defaultLabel: "语音",
    });
  }
};
if (window.LuminaVoice) bindComposerVoice();
else {
  window.addEventListener("DOMContentLoaded", bindComposerVoice, { once: true });
  window.addEventListener("lumina:voice-ready", bindComposerVoice, { once: true });
}

if (new URLSearchParams(location.search).get("shiguang_debug") === "1") {
  const debug = document.createElement("div");
  debug.className = "sg-debug";
  for (const [key, { label }] of Object.entries(shiguangStates)) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    btn.addEventListener("click", () => setState(key, {
      quoteCount: key === "verified" ? 3 : undefined,
      traceSummary: key === "stop" ? { accepted: 3, rejected: 1 } : undefined,
      internalTurn: true,
    }));
    debug.append(btn);
  }
  const lgBtn = document.createElement("button");
  lgBtn.type = "button";
  lgBtn.textContent = "模拟大字";
  lgBtn.addEventListener("click", () => root.classList.toggle("sg-debug-large"));
  debug.append(lgBtn);
  panel.append(debug);
}

window.addEventListener("online", render);
window.addEventListener("offline", render);
window.addEventListener("lumina:records-changed", () => {
  if (state === "care" && payload.verbatimExcerpt && !originalForExcerpt(payload.memoryId, payload.verbatimExcerpt)) {
    clearStaleExcerpt();
  }
  if (!panel.hidden && activeTab === "workshop") void renderWorkshop();
  void scan({ quiet: true });
});
window.addEventListener("lumina:recall-cards-changed", () => {
  if (!panel.hidden && activeTab === "workshop") void renderWorkshop();
  void scan({ quiet: true });
});
document.addEventListener("visibilitychange", () => void scan({ quiet: true }));
new MutationObserver(() => {
  const showingCover = onCover();
  if (showingCover === wasOnCover) return;
  wasOnCover = showingCover;
  if (showingCover) collapse({ preserveResult: payload !== manualScan });
  else void scan({ quiet: true });
}).observe(document.body, { attributes: true, attributeFilter: ["data-screen", "data-entering"] });

render();
void scan({ quiet: true });

const passportLinkBtn = root.querySelector("[data-passport-btn]");
async function refreshPassportFoot() {
  if (!passportLinkBtn) return;
  try {
    const st = await getPassportStatus();
    passportLinkBtn.textContent = st.signedIn
      ? `@${st.username}`
      : st.demoMode
        ? "演示账号 · 切换"
        : st.guestMode
          ? "游客临时 · 登录"
          : "通行证登录";
    passportLinkBtn.classList.toggle("is-signed", Boolean(st.signedIn || st.demoMode));
  } catch {
    passportLinkBtn.textContent = "通行证登录";
  }
}
passportLinkBtn?.addEventListener("click", () => {
  window.LuminaPassport?.open?.();
});
window.addEventListener("lumina:passport-changed", () => {
  void refreshPassportFoot();
});
void refreshPassportFoot();
