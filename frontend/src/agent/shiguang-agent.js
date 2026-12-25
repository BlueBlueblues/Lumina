import { emotionTrajectory, findEmotionalAnchor, localDay, recordOriginals } from "./emotion-trajectory.js";
import { scanFamilyMemories } from "./memory-scanner.js";
import { getDeviceAuthHeader } from "../sync/passport.js";

const DAY = 86_400_000;
const CLINICAL_GUARD = /抑郁症?|焦虑症?|躁郁症?|双相情感障碍|精神分裂|创伤后应激|惊恐障碍|强迫症/g;
const STOP_BIGRAMS = new Set([
  "今天", "昨天", "那天", "当时", "时候", "觉得", "感觉", "一下", "一点", "有点",
  "一个", "一起", "因为", "所以", "但是", "还是", "已经", "真的", "非常", "特别",
  "自己", "我们", "他们", "什么", "怎么", "好像", "记得", "可以", "帮我", "请问",
]);

function utf8Bytes(text) {
  const str = String(text ?? "");
  if (typeof TextEncoder === "function") return new TextEncoder().encode(str).length;
  return unescape(encodeURIComponent(str)).length;
}

function localTodayIso(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function sanitizeGentleText(text) {
  return String(text ?? "").replace(CLINICAL_GUARD, "低落波动");
}

function pickRecordTitle(record) {
  const firstOral = record.oralStories?.[0];
  const oralHead = firstOral?.note || firstOral?.answers?.vivid || firstOral?.answers?.whoTook;
  const raw = oralHead || record.note || record.final || record.chat?.find((t) => t.role === "me")?.text || "那一段往事";
  return String(raw).replace(/\s+/g, " ").trim().slice(0, 32);
}

export function toEvidenceMemory(record) {
  const sources = [];
  const add = (field, value, origin) => {
    const text = String(value ?? "").trim();
    if (text) sources.push({ field, text, origin });
  };

  const oralStories = Array.isArray(record.oralStories) ? record.oralStories.slice(0, 30) : [];
  const parsed = new Date(record.ts ?? "");
  const date = Number.isFinite(parsed.getTime()) ? localTodayIso(parsed) : "日期未知";
  const oralFields = new Map();
  let oralTitle = "";
  for (const story of oralStories) {
    const parts = [story.note, story.answers?.whoTook, story.answers?.whoElse, story.answers?.vivid]
      .filter((p) => typeof p === "string" && p.trim());
    if (!parts.length) continue;
    const speaker = String(story.speaker || "家人").trim().slice(0, 20) || "家人";
    const recordedAt = /^\d{4}-\d{2}-\d{2}$/.test(story.recordedAt ?? "") ? story.recordedAt : date;
    const baseField = `oral:${speaker}:${recordedAt}`;
    const count = (oralFields.get(baseField) ?? 0) + 1;
    oralFields.set(baseField, count);
    add(count === 1 ? baseField : `${baseField}:${count}`, parts.join("\n"), "user");
    if (!oralTitle) oralTitle = parts[0];
  }

  if (!(record.kind === "oral" && oralStories.length)) {
    add("user_note", record.note, "user");
  }
  add("user_supplement", record.extra, "user");
  for (const [i, turn] of (record.chat ?? []).slice(0, 100).entries()) {
    if (turn?.role === "me") add(`user_turn_${i}`, turn.text, "user");
  }
  add("user_mood", record.mood?.label, "user");

  if (date !== "日期未知") add("record_date", date, "metadata");
  add("image_scene", record.facts?.scene, "image_model");
  add("image_light", record.facts?.light, "image_model");
  add("image_subjects", record.facts?.subjects?.join("、"), "image_model");
  add("image_text", record.facts?.text_spans?.join("\n"), "image_model");

  return {
    id: record.id,
    date,
    title: (oralTitle || record.note || record.chat?.find((t) => t.role === "me")?.text || "一条记录").slice(0, 80),
    sources,
    generated: record.kind === "oral" && oralStories.length ? "" : String(record.final || record.draft || "").slice(0, 2000),
  };
}

function extractQueryTerms(input) {
  const arr = Array.isArray(input) ? input : [String(input ?? "")];
  const terms = new Set();
  for (const raw of arr) {
    const clean = String(raw ?? "").toLowerCase().trim();
    if (!clean) continue;
    for (const token of clean.split(/[\s，。！？、,.;:：；"'“”‘’()（）]+/).filter(Boolean)) {
      if (token.length <= 4) terms.add(token);
      if (/[\u4e00-\u9fff]/.test(token) && token.length >= 2) {
        for (let i = 0; i < token.length - 1; i++) {
          const bg = token.slice(i, i + 2);
          if (!STOP_BIGRAMS.has(bg)) terms.add(bg);
        }
      }
      if (token.length > 4) {
        const cleaned = token.replace(/[？?！!。，,的了吗呢是在和与跟谁哪怎么为什么]/g, "");
        if (cleaned.length >= 2) terms.add(cleaned);
      }
    }
  }
  return [...terms].filter(Boolean);
}

export function searchLocalMemories(memories, args = {}) {
  const terms = extractQueryTerms(args.terms ?? args.query ?? "");
  const limit = Math.min(12, Math.max(1, Number(args.limit ?? 6)));
  const filtered = memories.filter(
    (m) => !(args.from && m.date < args.from) && !(args.to && m.date > args.to)
  );

  const scored = [];
  for (const mem of filtered) {
    const userSources = mem.sources.filter((s) => s.origin === "user");
    const fullUser = userSources.map((s) => s.text).join("\n").toLowerCase();
    const fullAll = mem.sources.map((s) => `${s.field} ${s.text}`).join("\n").toLowerCase();
    if (!fullAll) continue;
    let score = 0;
    const hitTerms = [];
    for (const term of terms) {
      if (fullUser.includes(term)) {
        score += term.length >= 3 ? 6 : 3.5;
        hitTerms.push(term);
      } else if (fullAll.includes(term)) {
        score += 1.8;
        hitTerms.push(term);
      }
    }
    if (!terms.length) score = 0.5;
    if (score > 0) {
      scored.push({ memory: mem, score, hitTerms });
    }
  }

  scored.sort((a, b) => b.score - a.score || b.memory.date.localeCompare(a.memory.date));
  const picked = scored.slice(0, limit);

  const pickBestSnippet = (mem, hitTerms) => {
    const userOnly = mem.sources.filter((s) => s.origin === "user");
    const nonMood = userOnly.filter((s) => s.field !== "user_mood");
    const sourcePool = nonMood.length ? nonMood : userOnly;
    const quotes = [];
    for (const src of sourcePool) {
      const lower = src.text.toLowerCase();
      const matched = hitTerms.filter((t) => lower.includes(t));
      if (matched.length || !quotes.length) {
        const speakerMatch = src.field.startsWith("oral:") ? src.field.split(":")[1] : "自己";
        const recordedAt = src.field.startsWith("oral:") ? src.field.split(":")[2] : mem.date;
        quotes.push({
          memoryId: mem.id,
          field: src.field,
          speaker: speakerMatch,
          date: recordedAt || mem.date,
          quote: src.text.slice(0, 180),
          status: "supported",
        });
      }
    }
    const combined = sourcePool.map((s) => s.text).join("\n");
    return { excerpt: combined.slice(0, 500), quotes };
  };

  return {
    matches: picked.map(({ memory, score, hitTerms }) => {
      const { excerpt, quotes } = pickBestSnippet(memory, hitTerms);
      return {
        id: memory.id,
        title: memory.title,
        date: memory.date,
        excerpt,
        quotes,
        score,
      };
    }),
    searched: memories.length,
    total: scored.length,
  };
}

function extractSecondaryRecallQuery(query) {
  const q = String(query ?? "").trim();
  if (!/记得|那次|哪天|何时|什么时候|和谁|跟谁|在哪|去了|河边|晚霞|小林|桂花|竹篮|石桥|照片|口述|外婆|爷爷|妈妈|爸爸|舅舅|姑姑|饺子|汤面/.test(q)) {
    return "";
  }
  const stripped = q
    .replace(/最近[^，。！？?,\n]*(?:情绪|心情|状态)[^，。！？?,\n]*[，。！？?,\s]*/g, " ")
    .replace(/(?:情绪|心情|状态|怎么样|如何|还记得|记得|那次|吗|呢)/g, " ")
    .trim();
  return stripped.length >= 2 ? stripped : q;
}

export function classifyIntent(query, { activeMemoryId = null, records = [] } = {}) {
  const q = String(query ?? "").trim();
  if (!q) return "chat";
  if (/追问|采访|大字卡|怎么问|问外婆|问爷爷|问妈妈|问爸爸|补录|引导题|提问|问长辈/.test(q)) {
    return "interview_prep";
  }
  if (/情绪|心情|曲线|轨迹|基线|最近状态|最近怎么样|情绪变化/.test(q)) {
    return "emotion_review";
  }
  if (/待补|扫描|盘点|孤证|未解|口述冲突|周年|还有哪段|还没讲完|没讲完的故事/.test(q)) {
    return "family_scan";
  }
  if (/好累|疲惫|睡不着|失眠|烦躁|开心|高兴|委屈|压力|打转|陪我|聊聊|你好|在吗|早安|晚安|谢谢/.test(q) &&
      !/找|查|核对|原文|记得|哪天|谁拍|吃了|吃啥|喝了|去了|写了|记了/.test(q)) {
    return "chat";
  }
  if (activeMemoryId && /^(翻开|打开|看原文|跳过去|这条|那条|补录这段)/.test(q)) {
    return "interview_prep";
  }
  if (
    /^我是(谁|你|什么|哪位)/.test(q) ||
    (/^(我是|叫我|记住|你好|嗨|wink|做个)/i.test(q) &&
      !/记得|查|找|原文|那次|哪天|照片|口述|拍的|说过|写过|桂花|竹篮|雨/.test(q))
  ) {
    return "chat";
  }
  if (
    /(?:给我|写|送我|来|想)(?:一句|一段|几句)?(?:简短的?)?(?:寄语|短句|祝福|鼓励|暖心话|书签|文案)/.test(q) &&
    !/找|查|核对|原文|哪天|何时|什么时候|谁拍|谁写|口述|外婆|爷爷|奶奶|妈妈|爸爸/.test(q)
  ) {
    return "chat";
  }
  if (/找|查|核对|原文|记得|哪天|何时|什么时候|谁拍|谁写|和谁|跟谁|在哪|去了|吃了|吃啥|晚饭|午饭|早饭|喝了|买了|做了|干了|写了|记了|记下|说过|写过|记过|刚才|刚刚|昨晚|昨天|前天|上次|雨|竹篮|照片|口述|老房子|桂花|外婆|爷爷|妈妈|小林/.test(q)) {
    return "memory_verify";
  }
  if (Array.isArray(records) && records.length && /[?？吗呢啥什么哪谁几]/.test(q)) {
    const probe = searchLocalMemories(records.map(toEvidenceMemory), { query: q, limit: 1 });
    if (probe.matches.length && probe.matches[0].score >= 2) {
      return "memory_verify";
    }
  }
  return "chat";
}

export function buildEmotionBrief(records, now = new Date()) {
  const { days, trigger } = emotionTrajectory(records, now);
  if (!days.length) {
    return {
      hasData: false,
      trigger: null,
      daysCount: 0,
      series: [],
      baseline: 0,
      latestValence: 0,
      anchor: null,
      reply: "这阵子你还没怎么留带心情印记的句子呢。想记的时候顺手拨一下心情轮盘，我慢慢就能看懂你的起伏啦。",
    };
  }

  const values = days.map((d) => d.valence);
  const baseline = values.reduce((a, b) => a + b, 0) / values.length;
  let emaVal = values[0];
  const series = days.slice(-14).map((d) => {
    emaVal = 0.35 * d.valence + 0.65 * emaVal;
    const dt = new Date(d.day * DAY);
    const label = `${dt.getUTCMonth() + 1}/${dt.getUTCDate()}`;
    return { day: d.day, label, valence: Number(d.valence.toFixed(2)), ema: Number(emaVal.toFixed(2)) };
  });

  const latest = series.at(-1);
  const anchorRaw = findEmotionalAnchor(records, now);
  const anchorValid = anchorRaw &&
    recordOriginals(anchorRaw.record).some((orig) => orig.includes(anchorRaw.excerpt))
    ? {
        memoryId: anchorRaw.record.id,
        date: localTodayIso(new Date(localDay(anchorRaw.record.ts) * DAY)),
        excerpt: sanitizeGentleText(anchorRaw.excerpt),
      }
    : null;

  let reply = `这阵子翻过你最近的 ${days.length} 篇心情，整体起落都挺平稳的。`;
  if (trigger === "sustained" || trigger === "sudden") {
    reply = "这几天看你留下的字，步子比前些日子稍微沉一点，像是心里压着事。";
  }
  if (anchorValid) {
    reply += ` 刚顺手翻旧本子时，看到你 ${anchorValid.date} 写过一句『${anchorValid.excerpt}』，想重温那一页的话，点下面卡片就行。`;
  }

  return {
    hasData: true,
    trigger,
    daysCount: days.length,
    series,
    baseline: Number(baseline.toFixed(2)),
    latestValence: latest.valence,
    emaLatest: latest.ema,
    anchor: anchorValid,
    reply: sanitizeGentleText(reply),
  };
}

export function buildElderInterviewGuide(records, { activeMemoryId = null, query = "", verifiedConflicts = new Map() } = {}) {
  let target = activeMemoryId ? records.find((r) => r.id === activeMemoryId) : null;
  if (!target && query) {
    const terms = extractQueryTerms(query);
    target = records.find((r) => {
      const text = recordOriginals(r).join(" ");
      return terms.some((t) => text.includes(t));
    }) ?? null;
  }
  if (!target) {
    const scanned = scanFamilyMemories(records, { verifiedConflicts });
    target = scanned[0]?.record ?? records.find((r) => r.kind === "oral") ?? null;
  }
  if (!target) {
    return {
      target: null,
      speakers: [],
      existingSummary: "",
      questions: [],
      reply: "眼下还没看到家里留下的老照片或口述卡片呢。等你先拉着长辈聊上几句、存第一张卡片，我再帮你把顺口的追问搭出来。",
    };
  }

  const stories = Array.isArray(target.oralStories) ? target.oralStories : [];
  const speakers = stories.map((s) => s.speaker || "家人");
  const hasConflict = stories.length >= 2;
  const first = stories[0] || {};
  const questions = [];

  if (hasConflict) {
    const spA = speakers[0];
    const spB = speakers[1];
    questions.push(`${spA}和${spB}记的有点儿不太一样的那一处，那天到底是什么光景呀？`);
    questions.push("当时屋檐下或边上，还有没有哪位亲戚顺手帮着搭了把手？");
    questions.push("拍完那一阵之后，大家伙儿又接着去干什么了？");
  } else {
    if (!first.answers?.whoTook) questions.push("这张照片当时是谁举着相机摁下的快门？");
    if (!first.answers?.whoElse) questions.push("除了镜头里的人，那天边上还有谁在旁边站着或忙活？");
    if (!first.answers?.vivid) questions.push("那天最让你忘不掉的一个小细节是什么，是风声、饭菜香，还是谁的一句话？");
    while (questions.length < 3) {
      const extras = [
        "这件旧物件或这处老地方，后来又经历过什么变化吗？",
        "要是换作那天在场的另一位家人来讲，他最容易先想起什么？",
        "还记得这张大概是哪一年的哪个季节拍下来的吗？",
      ];
      const next = extras.find((q) => !questions.includes(q));
      if (!next) break;
      questions.push(next);
    }
  }

  const title = pickRecordTitle(target);
  const existingSummary = stories
    .map((s) => `${s.speaker || "家人"}：${s.note || ""}`)
    .join("；")
    .slice(0, 320);
  const whoText = speakers.length ? `，里头已经留过${speakers.join("和")}的口述` : "";
  const reply = `顺着「${title}」${whoText}，我帮你想了 3 句闲聊式的开头。坐下来喝茶时拿大字卡对着聊聊就好，长辈怎么说我们就原样留下来。`;

  return {
    target,
    speakers,
    existingSummary,
    questions: questions.slice(0, 3),
    reply,
  };
}

async function readSseChatStream(res, onDelta) {
  const reader = res.body?.getReader?.();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8");
  let buf = "";
  let acc = "";
  let doneData = null;

  const processBlock = (block) => {
    let eventName = "message";
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (!line || line.startsWith(":")) continue;
      if (line.startsWith("event:")) eventName = line.slice(6).trim();
      else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
    }
    if (!dataLines.length) return;
    const raw = dataLines.join("\n");
    let parsed;
    try { parsed = JSON.parse(raw); } catch { return; }
    if (eventName === "delta" && typeof parsed?.text === "string") {
      acc += parsed.text;
      onDelta?.(sanitizeGentleText(acc));
    } else if (eventName === "done" && parsed) {
      doneData = parsed;
    } else if (eventName === "error") {
      throw new Error(parsed?.message || "stream error");
    }
  };

  while (true) {
    const { done, value } = await reader.read();
    if (value) buf += decoder.decode(value, { stream: !done });
    let idx;
    while ((idx = buf.search(/\r?\n\r?\n/)) >= 0) {
      const m = buf.slice(idx).match(/^\r?\n\r?\n/);
      const block = buf.slice(0, idx);
      buf = buf.slice(idx + (m ? m[0].length : 2));
      processBlock(block);
    }
    if (done) {
      if (buf.trim()) processBlock(buf);
      break;
    }
  }
  return doneData || (acc ? { reply: acc, state: "calm" } : null);
}

async function callSoulChat({
  fetchImpl,
  query,
  history = [],
  context = {},
  toolContext,
  onDelta,
  signal,
}) {
  const payload = JSON.stringify({
    message: query,
    history: history.slice(-6),
    context,
    toolContext,
  });
  const bytes = utf8Bytes(payload);
  const withTimeout = (ms) => {
    if (typeof AbortController === "undefined") return { sig: signal, clear: () => {}, isTimeout: () => false };
    const ctrl = new AbortController();
    let timedOut = false;
    const onParentAbort = () => ctrl.abort();
    if (signal) {
      if (signal.aborted) ctrl.abort();
      else signal.addEventListener("abort", onParentAbort, { once: true });
    }
    const timer = setTimeout(() => { timedOut = true; ctrl.abort(); }, ms);
    return {
      sig: ctrl.signal,
      clear: () => { clearTimeout(timer); signal?.removeEventListener?.("abort", onParentAbort); },
      isTimeout: () => timedOut,
    };
  };
  if (typeof onDelta === "function") {
    const t = withTimeout(22000);
    try {
      const streamRes = await fetchImpl("/api/lumina/shiguang/chat/stream", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...getDeviceAuthHeader() },
        body: payload,
        signal: t.sig,
      });
      const ct = String(streamRes?.headers?.get?.("content-type") || "");
      if (streamRes?.ok && ct.includes("text/event-stream") && streamRes.body?.getReader) {
        const streamed = await readSseChatStream(streamRes, onDelta);
        if (streamed) return { data: streamed, sentBytes: bytes };
      } else if (streamRes?.ok && typeof streamRes.json === "function" && !ct.includes("text/event-stream")) {
        const data = await streamRes.json();
        return { data, sentBytes: bytes };
      }
    } catch (err) {
      if (!t.isTimeout() && (err?.name === "AbortError" || signal?.aborted)) throw err;
      /* fall back to standard JSON endpoint below */
    } finally {
      t.clear();
    }
  }
  const t2 = withTimeout(18000);
  try {
    const res = await fetchImpl("/api/lumina/shiguang/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...getDeviceAuthHeader() },
      body: payload,
      signal: t2.sig,
    });
    if (!res.ok) throw new Error(`chat HTTP ${res.status}`);
    const data = await res.json();
    return { data, sentBytes: bytes };
  } finally {
    t2.clear();
  }
}

export async function runShiguangTurn({
  query,
  records = [],
  history = [],
  context = {},
  activeMemoryId = null,
  mode = "cloud",
  online = true,
  verifiedConflicts = new Map(),
  now = new Date(),
  onDelta = null,
  signal = undefined,
  fetchImpl = typeof fetch === "function" ? fetch.bind(globalThis) : null,
} = {}) {
  const cleanQuery = String(query ?? "").trim();
  const intent = classifyIntent(cleanQuery, { activeMemoryId, records });
  const totalRecords = records.length;
  const shouldUseCloud = mode === "cloud" && online && typeof fetchImpl === "function";

  // 1. Warm Companionship Chat
  if (intent === "chat") {
    let reply = "我在这儿陪着你呢，刚刚好像不太连得上网。有什么心里话想倒一倒，或者想翻翻哪天的旧记，我都听着。";
    let finalState = online ? "calm" : "offline";
    let sentBytes = 0;

    if (shouldUseCloud) {
      try {
        const { data, sentBytes: b } = await callSoulChat({
          fetchImpl,
          onDelta,
          signal,
          query: cleanQuery,
          history,
          context,
          toolContext: { intent: "chat", rejectedCount: 0 },
        });
        reply = sanitizeGentleText(data.reply);
        finalState = data.state || "calm";
        sentBytes = b;
      } catch {
        reply = "我在这儿听着呢。累了或心里闷的话，别急着找答案，慢慢说几句也好。";
      }
    }

    return {
      intent,
      state: finalState,
      reply,
      sparkline: null,
      quotes: [],
      cards: [],
      traceSteps: [{
        id: "soul",
        label: shouldUseCloud ? "拾光对话响应" : "离线温和陪伴",
        detail: `仅传当次对话与情境提示（${sentBytes} 字节 · 0 原图 / 0 音频）`,
        status: "done",
      }],
      traceSummary: { scanned: 0, hit: 0, sentBytes, accepted: 0, rejected: 0 },
      actions: [],
      activeMemoryId,
      modeUsed: sentBytes > 0 ? "cloud" : "local",
    };
  }

  // 2. Emotion Trajectory Review (with compound memory-clause recall)
  if (intent === "emotion_review") {
    const brief = buildEmotionBrief(records, now);
    const secondaryClause = extractSecondaryRecallQuery(cleanQuery);
    const extraSearch = secondaryClause && records.length
      ? searchLocalMemories(records.map(toEvidenceMemory), { query: secondaryClause, limit: 2 })
      : null;
    const extraQuotes = (extraSearch?.matches ?? [])
      .flatMap((m) => m.quotes || [])
      .filter((q) => q.quote && (!brief.anchor || q.memoryId !== brief.anchor.memoryId))
      .slice(0, 2);
    let reply = brief.reply;
    if (extraQuotes.length) {
      reply += " 另外你问起的那件事，翻到 " + extraQuotes[0].date + " 的原话写着：『" + sanitizeGentleText(extraQuotes[0].quote) + "』。";
    }
    let finalState = brief.trigger ? "care" : (extraQuotes.length ? "verified" : (online ? "calm" : "offline"));
    let sentBytes = 0;

    if (shouldUseCloud) {
      try {
        const { data, sentBytes: b } = await callSoulChat({
          fetchImpl,
          onDelta,
          signal,
          query: cleanQuery,
          history,
          context,
          toolContext: {
            intent: "emotion_review",
            emotion: {
              daysCount: brief.daysCount,
              baseline: brief.baseline,
              latestValence: brief.latestValence,
              trigger: brief.trigger,
              anchor: brief.anchor ? { date: brief.anchor.date, excerpt: brief.anchor.excerpt } : null,
            },
            verifiedQuotes: extraQuotes.map((q) => ({
              memoryId: q.memoryId,
              date: q.date,
              speaker: q.speaker,
              quote: q.quote,
            })),
            rejectedCount: 0,
          },
        });
        reply = sanitizeGentleText(data.reply);
        finalState = brief.trigger ? "care" : (extraQuotes.length ? "verified" : (data.state || "calm"));
        sentBytes = b;
      } catch (err) { if (err?.name === "AbortError" || signal?.aborted) throw err; /* retain gentle local reply */ }
    }

    const combinedQuotes = [
      ...(brief.anchor ? [{
        memoryId: brief.anchor.memoryId,
        field: "user_note",
        speaker: "自己",
        date: brief.anchor.date,
        quote: brief.anchor.excerpt,
        status: "supported",
      }] : []),
      ...extraQuotes,
    ];
    const traceSummary = { scanned: totalRecords, hit: brief.daysCount + (extraSearch?.total ?? 0), sentBytes, accepted: combinedQuotes.length, rejected: 0 };
    const traceSteps = [
      {
        id: "scan",
        label: "端侧情绪轨迹分析",
        detail: sentBytes > 0
          ? `扫描 ${totalRecords} 条记录 → ${brief.daysCount} 个有效情绪日（仅发摘要 ${sentBytes} 字节）`
          : `扫描 ${totalRecords} 条记录 → ${brief.daysCount} 个有效情绪日（0 字节上传）`,
        status: "done",
      },
      ...(extraQuotes.length ? [{ id: "compound_recall", label: "复合记忆线索检索", detail: `同步命中 ${extraQuotes.length} 条相关原话（${extraQuotes[0].date}）`, status: "done" }] : []),
      ...(brief.anchor ? [{ id: "anchor", label: "逐字锚点校验", detail: `已在「${brief.anchor.date}」原文中核实句子存在，已放行`, status: "done" }] : []),
    ];
    return {
      intent,
      state: finalState,
      reply,
      sparkline: brief.series.length ? { series: brief.series, baseline: brief.baseline, trigger: brief.trigger } : null,
      quotes: combinedQuotes,
      cards: [],
      traceSteps,
      traceSummary,
      actions: brief.anchor ? [{ label: "翻开这篇旧记", memoryId: brief.anchor.memoryId, type: "open_detail" }] : [],
      activeMemoryId: brief.anchor?.memoryId ?? activeMemoryId,
      modeUsed: sentBytes > 0 ? "cloud" : "local",
    };
  }

  // 3. Family Memory Scan
  if (intent === "family_scan") {
    const candidates = scanFamilyMemories(records, { now, verifiedConflicts });
    const hasAnyOral = records.some((r) => Array.isArray(r?.oralStories) && r.oralStories.length > 0);
    const cards = candidates.slice(0, 3).map((c) => ({
      memoryId: c.record.id,
      kind: c.kind,
      title: pickRecordTitle(c.record),
      speaker: c.speaker || (c.record.oralStories ?? []).map((s) => s.speaker || "家人").join(" · "),
      tag: c.kind === "conflict" ? "两人说法不同" : c.kind === "orphan" ? "等待家人补充" : "日子快到了",
    }));

    if (!candidates.length && !hasAnyOral) {
      return {
        intent,
        state: online && mode !== "local" ? "calm" : "offline",
        reply: "翻了一圈，你现在的记录里还没有收进家人的口述片段。想先体验多人说法对照和家庭追问卡的话，可以点下方直接载入一段家庭口述演示样例。",
        sparkline: null,
        quotes: [],
        cards: [],
        traceSteps: [{ id: "scan", label: "端侧家庭口述巡检", detail: `扫描 ${totalRecords} 条记录 → 暂无家庭口述，已本地提供演示样例引导（0 字节上传）`, status: "done" }],
        traceSummary: { scanned: totalRecords, hit: 0, sentBytes: 0, accepted: 0, rejected: 0 },
        actions: [{ type: "load_family_demo", label: "载入家庭口述演示样例" }],
        activeMemoryId,
        modeUsed: "local",
      };
    }

    let reply = cards.length
      ? `翻了一遍家里留下的记忆，有 ${candidates.length} 段还值得跟长辈再聊聊，比如「${cards[0].title}」那一回。点下面卡片就能直接打开大字追问页。`
      : "刚顺手翻过一遍最近的记录，这阵子家里人的口述都挺完整的，暂时没有落下一半没讲完的故事。";
    let finalState = cards.length ? "care" : (online && mode !== "local" ? "calm" : "offline");
    let sentBytes = 0;

    if (shouldUseCloud) {
      try {
        const { data, sentBytes: b } = await callSoulChat({
          fetchImpl,
          onDelta,
          signal,
          query: cleanQuery,
          history,
          context,
          toolContext: {
            intent: "family_scan",
            familyCandidates: cards.map(({ title, kind, speaker }) => ({ title, kind, speaker })),
            rejectedCount: 0,
          },
        });
        reply = sanitizeGentleText(data.reply);
        if (!cards.length && data.state) finalState = data.state;
        sentBytes = b;
      } catch (err) { if (err?.name === "AbortError" || signal?.aborted) throw err; /* retain gentle local reply */ }
    }

    return {
      intent,
      state: finalState,
      reply,
      sparkline: null,
      quotes: [],
      cards,
      traceSteps: [{ id: "scan", label: "端侧家庭口述巡检", detail: `扫描 ${totalRecords} 条记录 → 找出 ${candidates.length} 段可补充或对照的故事`, status: "done" }],
      traceSummary: { scanned: totalRecords, hit: candidates.length, sentBytes, accepted: 0, rejected: 0 },
      actions: [],
      activeMemoryId: candidates[0]?.record.id ?? activeMemoryId,
      modeUsed: sentBytes > 0 ? "cloud" : "local",
    };
  }

  // 4. Elder Interview Prep
  if (intent === "interview_prep") {
    const guide = buildElderInterviewGuide(records, { activeMemoryId, query: cleanQuery, verifiedConflicts });
    let reply = guide.reply;
    let questions = guide.questions;
    let sentBytes = 0;

    if (shouldUseCloud && guide.target) {
      try {
        const { data, sentBytes: b } = await callSoulChat({
          fetchImpl,
          onDelta,
          signal,
          query: cleanQuery,
          history,
          context,
          toolContext: {
            intent: "interview_prep",
            interviewTarget: {
              title: pickRecordTitle(guide.target),
              speakers: guide.speakers,
              existingSummary: guide.existingSummary,
            },
            rejectedCount: 0,
          },
        });
        reply = sanitizeGentleText(data.reply);
        if (Array.isArray(data.questions) && data.questions.length === 3) {
          questions = data.questions;
        }
        sentBytes = b;
      } catch (err) { if (err?.name === "AbortError" || signal?.aborted) throw err; /* retain deterministic warm questions */ }
    }

    const cards = guide.target && questions.length ? [{
      memoryId: guide.target.id,
      kind: "interview_guide",
      title: `给长辈看的 3 个话题 · ${pickRecordTitle(guide.target)}`,
      tag: "大字访谈提纲",
      questions,
    }] : [];

    return {
      intent,
      state: guide.target ? "care" : (online ? "calm" : "offline"),
      reply,
      sparkline: null,
      quotes: [],
      cards,
      traceSteps: [{ id: "prep", label: "端侧口述结构整理", detail: `结合已有口述内容梳理 3 句顺口提问（0 原图 / 0 音频）`, status: "done" }],
      traceSummary: { scanned: totalRecords, hit: guide.target ? 1 : 0, sentBytes, accepted: 0, rejected: 0 },
      actions: [],
      activeMemoryId: guide.target?.id ?? activeMemoryId,
      modeUsed: sentBytes > 0 ? "cloud" : "local",
    };
  }

  // 5. Memory Retrieval & Verifiable Evidence Check
  const memories = records.map(toEvidenceMemory);
  if (!memories.length) {
    return {
      intent,
      state: online ? "calm" : "offline",
      reply: "这儿还空着呢，你还没留过日记或家里人的口述。先留上几句，回头咱们再一起慢慢翻看。",
      sparkline: null,
      quotes: [],
      cards: [],
      traceSteps: [{ id: "scan", label: "端侧记录检查", detail: "当前 0 条记录（0 字节上传）", status: "done" }],
      traceSummary: { scanned: 0, hit: 0, sentBytes: 0, accepted: 0, rejected: 0 },
      actions: [],
      activeMemoryId: null,
      modeUsed: "local",
    };
  }

  if (shouldUseCloud) {
    try {
      let sentBytes = 0;
      const readIds = new Set();
      let scannedCount = memories.length;
      let hitCount = 0;

      const post = async (endpoint, body) => {
        const raw = JSON.stringify(body);
        sentBytes += utf8Bytes(raw);
        const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
        let timedOut = false;
        const onParentAbort = () => ctrl?.abort();
        if (ctrl && signal) {
          if (signal.aborted) ctrl.abort();
          else signal.addEventListener("abort", onParentAbort, { once: true });
        }
        const timer = ctrl ? setTimeout(() => { timedOut = true; ctrl.abort(); }, 22000) : null;
        try {
          const res = await fetchImpl(`/api/recall/${endpoint}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", ...getDeviceAuthHeader() },
            body: raw,
            signal: ctrl?.signal ?? signal,
          });
          if (!res.ok) throw new Error(`核验服务返回 ${res.status}`);
          return await res.json();
        } catch (err) {
          if (timedOut) throw new Error("核验响应超时");
          throw err;
        } finally {
          if (timer) clearTimeout(timer);
          signal?.removeEventListener?.("abort", onParentAbort);
        }
      };

      let step = await post("start", { query: cleanQuery, corrections: [], today: localTodayIso(now) });
      for (let round = 0; step.phase === "tools" && round < 4; round++) {
        const results = [];
        for (const call of step.calls ?? []) {
          if (call.name === "search_memories") {
            const found = searchLocalMemories(memories, call.args);
            scannedCount = Math.max(scannedCount, found.searched);
            hitCount = Math.max(hitCount, found.total ?? found.matches.length);
            results.push({ callId: call.id, result: { matches: found.matches.map(({ id, title, date, excerpt }) => ({ id, title, date, excerpt })), total: found.total, searched: found.searched } });
          } else if (call.name === "get_memory") {
            const mem = memories.find((m) => m.id === call.args?.id) ?? null;
            if (mem) readIds.add(mem.id);
            results.push({ callId: call.id, result: { memory: mem ? { ...mem, generated: "" } : null } });
          }
        }
        step = await post("continue", { sessionId: step.sessionId, results });
      }

      const ev = step.result;
      if (!ev) throw new Error("核验未返回完整结构");

      const byId = new Map(memories.map((m) => [m.id, m]));
      let localRejected = 0;
      const quotes = [];
      const quoteKeys = new Set();
      const sorted = [...(ev.comparisons ?? [])].sort((a, b) => Number(Boolean(b.sourceField)) - Number(Boolean(a.sourceField)));

      for (const item of sorted) {
        if (item.status === "unknown") continue;
        const mem = byId.get(item.memoryId);
        if (!mem || !readIds.has(mem.id)) {
          if (item.sources?.length) localRejected++;
          continue;
        }
        for (const src of item.sources ?? []) {
          if (src.field === "record_date") continue;
          const exactSrc = mem.sources.find((s) => s.field === src.field && s.origin === "user" && s.text.includes(src.quote));
          if (!exactSrc || (item.sourceField && src.field !== item.sourceField)) {
            localRejected++;
            continue;
          }
          const key = `${mem.id}|${src.field}|${src.quote}`;
          if (quoteKeys.has(key)) continue;
          quoteKeys.add(key);
          const speaker = src.field.startsWith("oral:") ? src.field.split(":")[1] : "自己";
          const qDate = src.field.startsWith("oral:") ? src.field.split(":")[2] : mem.date;
          quotes.push({
            memoryId: mem.id,
            field: src.field,
            speaker,
            date: qDate || mem.date,
            quote: src.quote,
            status: item.status,
          });
        }
      }

      const rejected = (ev.rejected ?? 0) + localRejected;
      const accepted = quotes.length;
      const finalState = rejected > 0 ? "stop" : accepted > 0 ? "verified" : "calm";

      let reply;
      if (rejected > 0 && accepted > 0) {
        reply = `慢一点呀，有 ${rejected} 处说法我在旧记里没找着出处，先替你拦下来没放进去；另外这 ${accepted} 处都稳稳对上原文了，点一下就能翻回那天：`;
      } else if (rejected > 0) {
        reply = "我顺着你的旧记仔仔细细翻了一遍，这几句实在没找着原文依据，怕记串了，就先没往里放。";
      } else if (accepted > 0) {
        const speakers = [...new Set(quotes.map((q) => q.speaker).filter(Boolean))];
        const hasConflictQuote = quotes.some((q) => q.status === "conflict");
        reply = hasConflictQuote && speakers.length >= 2
          ? `把${speakers.join("和")}当年留下的原话放在一块儿对了一遍（一共对上 ${accepted} 处），不同的细节标在下面啦：`
          : `翻到了 ${accepted} 处能印证的原话，点下面就能直接回到那一页看看：`;
      } else {
        reply = "顺着现有记录翻了一圈，这一句暂时没找到对得上的地方。要不要换个记得的人名或物件再找找？";
      }

      try {
        const { data: soulData, sentBytes: b } = await callSoulChat({
          fetchImpl,
          onDelta,
          signal,
          query: cleanQuery,
          history,
          context,
          toolContext: {
            intent: "memory_verify",
            verifiedQuotes: quotes.slice(0, 6).map(({ speaker, date, quote, status }) => ({ speaker, date, quote, status })),
            rejectedCount: rejected,
          },
        });
        sentBytes += b;
        reply = sanitizeGentleText(soulData.reply);
      } catch (err) { if (err?.name === "AbortError" || signal?.aborted) throw err; /* retain gentle reply above */ }

      const traceSummary = { scanned: scannedCount, hit: hitCount, sentBytes, accepted, rejected };
      const traceSteps = [
        { id: "scan", label: "端侧检索与精读", detail: `扫描 ${scannedCount} 条 → 命中 ${hitCount} 条 · 读取 ${readIds.size} 条原文`, status: "done" },
        { id: "cloud", label: "端云脱敏边界核对", detail: `发送线索与命中文本共 ${sentBytes.toLocaleString()} 字节（0 原图 / 0 音频）`, status: "done" },
        { id: "gate", label: "逐字引文硬闸门", detail: `放行 ${accepted} 处 · 拦截 ${rejected} 处`, status: rejected > 0 ? "blocked" : "done" },
      ];

      const topId = quotes[0]?.memoryId ?? ev.candidates?.[0]?.memoryId ?? activeMemoryId;
      return {
        intent,
        state: finalState,
        reply: sanitizeGentleText(reply),
        sparkline: null,
        quotes: quotes.slice(0, 6),
        cards: [],
        traceSteps,
        traceSummary,
        actions: topId ? [
          { label: "翻开相关记录", memoryId: topId, type: "open_detail" },
          { label: "在回看页对比", memoryId: topId, type: "open_recall", query: cleanQuery },
        ] : [],
        activeMemoryId: topId,
        modeUsed: "cloud",
      };
    } catch (err) {
      if (err?.name === "AbortError" || signal?.aborted) throw err;
      // Fall through cleanly to offline / local search
    }
  }

  const localFound = searchLocalMemories(memories, { query: cleanQuery, limit: 4 });
  const localQuotes = localFound.matches.flatMap((m) => m.quotes).slice(0, 5);
  const traceSummary = { scanned: memories.length, hit: localFound.total, sentBytes: 0, accepted: localQuotes.length, rejected: 0 };
  const traceSteps = [
    { id: "local", label: online ? "纯端侧检索模式" : "离线检索", detail: `扫描 ${memories.length} 条 → 命中 ${localFound.total} 条（0 字节上传）`, status: "done" },
  ];

  const reply = localQuotes.length
    ? !online
      ? `这会儿虽然没连上网，不过我还在守着呢。顺手帮你翻到 ${localQuotes.length} 处沾边的原话，点开就能看：`
      : `不走云端也帮你找到了 ${localQuotes.length} 处对得上的原话，点卡片就能翻回去看看：`
    : !online
      ? `这会儿断着网，我帮你把存下来的记忆翻了一遍，好像没见着带「${cleanQuery}」的片段，换个人名或物件试试？`
      : `刚把存下来的记忆翻了一遍，没找着「${cleanQuery}」，换个常提的物件或人名再试一下？`;

  const topId = localQuotes[0]?.memoryId ?? activeMemoryId;
  return {
    intent,
    state: !online ? "offline" : localQuotes.length ? "verified" : "calm",
    reply,
    sparkline: null,
    quotes: localQuotes,
    cards: [],
    traceSteps,
    traceSummary,
    actions: topId ? [{ label: "翻开相关记录", memoryId: topId, type: "open_detail" }] : [],
    activeMemoryId: topId,
    modeUsed: "local",
  };
}
