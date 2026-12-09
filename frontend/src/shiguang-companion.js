import { emotionTrajectory, findEmotionalAnchor, localDay, recordOriginals } from "./agent/emotion-trajectory.js";
import { scanFamilyMemories } from "./agent/memory-scanner.js";
import { createInterruptionPolicy } from "./agent/interruption-policy.js";
import { familyReminderMessage, oldNoteMessage, shiguangMessage, shiguangStates } from "./agent/shiguang-persona.js";
import { buildEmotionBrief, runShiguangTurn } from "./agent/shiguang-agent.js";
import { recordsRepository } from "./storage/records.js";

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
  '        <button class="sg-mode-btn" type="button" data-mode="cloud" aria-pressed="true">端云陪伴</button>',
  '        <button class="sg-mode-btn" type="button" data-mode="local" aria-pressed="false">仅离线查</button>',
  '      </div>',
  '    </div>',
  '  </div>',
  '</header>',
  '<div class="sg-stream" aria-live="polite">',
  '  <div class="sg-prompts">',
  '    <button class="sg-prompt-chip" type="button" data-prompt="我最近情绪怎么样？">📈 最近心情怎么样</button>',
  '    <button class="sg-prompt-chip" type="button" data-prompt="看看家里还有哪段口述还没讲完或有冲突">🏡 看看没讲完的故事</button>',
  '    <button class="sg-prompt-chip" type="button" data-prompt="帮我备几句周末问长辈的话">👵 备几句问长辈的开头</button>',
  '  </div>',
  '  <div class="sg-thread"></div>',
  '</div>',
  '<footer class="sg-composer">',
  '  <form class="sg-composer-form">',
  '    <input class="sg-input" type="text" placeholder="跟拾光聊聊，或翻翻旧记…" autocomplete="off" />',
  '    <button class="sg-mic-btn" type="button" aria-label="语音输入">🎙 语音</button>',
  '    <button class="sg-send-btn" type="submit">发送</button>',
  '  </form>',
  '  <div class="sg-voice-status" hidden></div>',
  '  <p class="sg-privacy-foot">照片原图与录音永远不上传；切「仅离线查」全程 0 联网</p>',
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

async function seedFamilyOralDemo() {
  await recordsRepository.ready;
  const existing = recordsRepository.list();
  const hasBasket = existing.some((r) => r.id === "demo-oral-osmanthus");
  const hasBridge = existing.some((r) => r.id === "demo-oral-bridge");
  const additions = [];
  if (!hasBasket) {
    additions.push({
      id: "demo-oral-osmanthus",
      ts: new Date(Date.now() - 12 * 86_400_000).toISOString(),
      kind: "oral",
      title: "老宅院子桂花树下",
      note: "翻出老宅桂花树下的一张旧照，家里两位长辈记的细节不太一样。",
      mood: { valence: 0.35, arousal: -0.1, label: "温润" },
      oralStories: [
        {
          id: "demo-oral-s1",
          speaker: "外婆",
          recordedAt: "2026-12-01",
          answers: { whoTook: "舅舅拿胶片机拍的", vivid: "桂花落了满肩，竹篮里是刚摘的橘子" },
          note: "那天刚下过小雨，我拎着竹篮站在老宅桂花树下。",
        },
        {
          id: "demo-oral-s2",
          speaker: "妈妈",
          recordedAt: "2026-12-03",
          answers: { whoElse: "表弟也在院子里跑" },
          note: "没有下雨呀，那天一路是晴天、太阳挺大的，竹篮里装的是青苹果。",
        },
      ],
    });
  }
  if (!hasBridge) {
    additions.push({
      id: "demo-oral-bridge",
      ts: new Date(Date.now() - 28 * 86_400_000).toISOString(),
      kind: "oral",
      title: "石桥边的老合影",
      note: "石桥边那张合影目前只记下了爷爷一个人的回忆，还没听奶奶说说。",
      mood: { valence: 0.25, arousal: -0.2, label: "平和" },
      oralStories: [
        {
          id: "demo-oral-s3",
          speaker: "爷爷",
          recordedAt: "2026-11-26",
          answers: { whoTook: "照相馆老师傅拍的" },
          note: "那是刚修完石桥那年秋天，桥头还摆着两盆菊花。",
        },
      ],
    });
  }
  if (additions.length) {
    await recordsRepository.replace([...additions, ...existing], { origin: "local" });
  }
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
  turn.append(bubble);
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
        btn.textContent = "打开大字追问卡";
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

  if (res.traceSteps?.length) {
    const details = document.createElement("details");
    details.className = "sg-trace";
    const summary = document.createElement("summary");
    const ts = res.traceSummary;
    summary.textContent = ts
      ? `端云执行轨 · 扫 ${ts.scanned ?? 0} 条 · 发 ${ts.sentBytes ?? 0} B · 放行 ${ts.accepted ?? 0} / 拦 ${ts.rejected ?? 0}`
      : "端云执行步骤";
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

  turn.append(bubble);
  threadEl.append(turn);
  scrollThreadBottom();
}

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

function open() {
  if (onCover()) return;
  ensureInitialGreeting();
  window.dispatchEvent(new CustomEvent("lumina:close-poolside"));
  panel.hidden = false;
  document.body.classList.add("shiguang-open");
  badge.setAttribute("aria-expanded", "true");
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
  ensureInitialGreeting();
  appendUserBubble(clean);

  const streamTurnId = `stream-${Date.now()}`;
  busyTurn = true;
  sendBtn.disabled = true;
  setState("think", { message: "我想一想，顺手翻一下你的记录…", internalTurn: true });

  try {
    await recordsRepository.ready;
    const records = recordsRepository.list();
    const ctx = getLiveSituationalContext(records);
    const res = await runShiguangTurn({
      query: clean,
      records,
      history: chatHistory,
      context: ctx,
      activeMemoryId,
      mode: effectiveMode(),
      online: !isOffline(),
      verifiedConflicts,
      onDelta(partial) {
        if (!partial) return;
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
    setState(res.state, {
      message: res.reply,
      traceSummary: res.traceSummary,
      quoteCount: res.quotes?.length,
      internalTurn: true,
    });
    appendAgentTurn(res, { replaceId: streamTurnId });
    return res;
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "刚才走了个神，你再说一遍好吗？";
    setState("calm", { message: errMsg, internalTurn: true });
    appendAgentTurn({ state: "calm", reply: errMsg }, { replaceId: streamTurnId });
    return null;
  } finally {
    busyTurn = false;
    sendBtn.disabled = false;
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
      { label: "打开大字追问卡", type: "open_interview", memoryId: record.id },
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
    enterListen("我在听，录音只留在本机…");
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
        setState("offline", { message: "已切到仅离线查，我在本机陪你翻看旧记，全程 0 联网。", internalTurn: true });
      } else {
        stateBeforeListen = "calm";
        setState("calm", { message: "已切回端云陪伴，今天想聊点什么？", internalTurn: true });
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

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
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
      defaultLabel: "🎙 语音",
    });
  }
};
if (window.LuminaVoice) bindComposerVoice();
else window.addEventListener("DOMContentLoaded", bindComposerVoice, { once: true });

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
  void scan({ quiet: true });
});
window.addEventListener("lumina:recall-cards-changed", () => void scan({ quiet: true }));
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
