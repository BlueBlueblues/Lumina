<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { demoMemories, memoryRepository, searchMemoriesAsync, type Memory, type SearchArgs } from "./repository";
import { cancelBrowserOnnxEmbedder, disableBrowserOnnxEmbedder, enableBrowserOnnxEmbedder } from "./onnx-embedder";
import type { CompanionPayload, State, TraceStatus } from "./companion";
import {
  checkCardFreshness,
  computeMemoryFingerprint,
  installRecallCardsGlobal,
  listRecallCards,
  removeRecallCard,
  saveRecallCard,
  type CardFreshnessReport,
  type SavedRecallCard,
} from "./recall-cards";

type Status = "supported" | "conflict" | "unknown";
interface Comparison { memoryId: string; clueId: string; sourceField?: string; status: Status; sources: {field: string; quote: string}[] }
interface RecallResult {
  clues: {id: string; text: string}[]; comparisons: Comparison[];
  candidates: {memoryId: string; supported: number; conflicts: number; complete: boolean}[];
  status: "matched" | "uncertain" | "no_evidence";
  clarification: {question: string; options: {label: string; text: string}[]} | null;
  rejected: number; checkedQuotes: number;
}
interface ToolCall { id: string; name: string; args: Record<string, unknown> }
interface Step { sessionId?: string; phase: "tools" | "done"; calls?: ToolCall[]; result?: RecallResult }
interface Trace { name: string; args: string; result: string; time: number }
type ThinkingStepKey = "parse" | "search" | "read" | "verify";
interface ThinkingStep { key: ThinkingStepKey; label: string; detail: string; state: "pending" | "active" | "done" }

const query = ref("");
const correction = ref("");
const corrections = ref<string[]>([]);
const activeQuery = ref("");
const busy = ref(false);
const statusText = ref("说说你记得的片段，线索记不准也没关系。");
const error = ref("");
const demo = ref(false);
function readGlobalLargeText(): boolean {
  if (typeof document !== "undefined" && document.documentElement.classList.contains("lumina-large-text")) return true;
  try { return typeof localStorage !== "undefined" && localStorage.getItem("lumina_large_text_v1") === "1"; } catch { return false; }
}
const largeText = ref(readGlobalLargeText());
function toggleLargeText() {
  const next = !largeText.value;
  const ui = (window as unknown as { LuminaUI?: { setLargeText?: (on: boolean) => void } }).LuminaUI;
  if (ui?.setLargeText) {
    ui.setLargeText(next);
    largeText.value = next;
    return;
  }
  largeText.value = next;
  if (typeof document !== "undefined") document.documentElement.classList.toggle("lumina-large-text", next);
  try { localStorage.setItem("lumina_large_text_v1", next ? "1" : "0"); } catch {}
}
const onGlobalLargeTextChanged = (ev: Event) => {
  const enabled = (ev as CustomEvent<{ enabled?: boolean }>)?.detail?.enabled;
  if (typeof enabled === "boolean") largeText.value = enabled;
};
function openFamilyCard(preferredId?: string) {
  const ui = (window as unknown as { LuminaUI?: { openFamilyFollowupCard?: (id?: string) => void } }).LuminaUI;
  ui?.openFamilyFollowupCard?.(preferredId);
}
const isOnline = ref(typeof navigator === "undefined" ? true : navigator.onLine);
const localSearching = ref(false);
const localResults = ref<{ query: string; memories: Memory[] } | null>(null);
const localHeading = ref<HTMLElement | null>(null);
const result = ref<RecallResult | null>(null);
const snapshot = ref<Memory[]>([]);
const selected = ref("");
const selectedClue = ref("");
const comparing = ref<[string, string] | null>(null);
const originalPanel = ref<HTMLElement | null>(null);
const originalDetails = ref<HTMLDetailsElement | null>(null);
const trace = ref<Trace[]>([]);
const controller = ref<AbortController | null>(null);
const readIds = new Set<string>();
const onnxEnabled = ref(false);
const onnxLoading = ref(false);
const onnxProgress = ref(0);
const onnxNote = ref("");
const elapsedMs = ref(0);
const thinkingSteps = ref<ThinkingStep[]>([]);
const telemetry = ref({
  localScanned: 0,
  localMatched: 0,
  localRead: 0,
  cloudPayloadBytes: 0,
  audioUploads: 0,
  photoUploads: 0,
  engine: "BM25F + 96维词袋",
});
const savedCards = ref<SavedRecallCard[]>([]);
const freshnessMap = ref<Record<string, CardFreshnessReport>>({});
const resolutionNote = ref("");
const cardSavedNote = ref("");
const lastSavedCard = ref<SavedRecallCard | null>(null);
const reverifyingCardId = ref<string | null>(null);
const ttsState = ref<{ state: "idle" | "loading" | "playing"; id: string }>({ state: "idle", id: "" });
const reverifyBanner = ref("");
const reverifiedAtMap = ref<Record<string, string>>({});
let runId = 0;

function companionCloud(state: State, { accepted = 0, rejected = 0, actions, message }:
  { accepted?: number; rejected?: number; actions?: CompanionPayload["actions"]; message?: string } = {}) {
  const { localScanned, localMatched, cloudPayloadBytes, engine } = telemetry.value;
  const matchState = thinkingSteps.value.find((step) => step.key === "search")?.state;
  const status: TraceStatus = state === "think" ? "running" : "done";
  window.LuminaCompanion?.setState(state, {
    message,
    quoteCount: accepted,
    actions,
    traceSummary: { scanned: localScanned, hit: localMatched, sentBytes: cloudPayloadBytes, accepted, rejected },
    steps: [
      { id: "scan", label: "本机扫描 IndexedDB", detail: demo.value ? "合成案例 · " + localScanned + " 条" : localScanned + " 条", status: "done" },
      { id: "search", label: "端侧混合检索", detail: matchState === "pending" ? (state === "think" ? "等待检索请求" : "本次未执行") : engine + " · 命中 " + localMatched + " 条", status: matchState === "done" ? "done" : matchState === "active" ? "running" : "warn" },
      { id: "cloud", label: "云端推理工具链", detail: cloudPayloadBytes + " 字节 · 0 原图 / 0 音频", status },
      { id: "gate", label: "逐字引文硬闸门", detail: "放行 " + accepted + " 条 / 拦截 " + rejected + " 条", status: rejected ? "blocked" : status },
    ],
  });
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function resetThinkingSteps() {
  thinkingSteps.value = [
    { key: "parse", label: "1. 理解线索与拆词", detail: "等待开始", state: "pending" },
    { key: "search", label: "2. 端侧本地检索", detail: onnxEnabled.value ? "BM25F + ONNX" : "BM25F + 96维", state: "pending" },
    { key: "read", label: "3. 精读候选原文", detail: "按需读取 ≤ 6 条", state: "pending" },
    { key: "verify", label: "4. 三重逐字与语义核验", detail: "来源隔离 + 规则 + 审批", state: "pending" },
  ];
}

function setThinkingState(key: ThinkingStepKey, state: "pending" | "active" | "done", detail?: string) {
  const step = thinkingSteps.value.find((s) => s.key === key);
  if (!step) return;
  step.state = state;
  if (detail !== undefined) step.detail = detail;
}

const chosen = computed(() => snapshot.value.find((m) => m.id === selected.value));
const cards = computed(() => (result.value?.candidates ?? []).map((c) => ({ ...c, memory: snapshot.value.find((m) => m.id === c.memoryId)! })).filter((c) => c.memory));
const canCompare = computed(() => cards.value.length >= 2 && Boolean(result.value?.clues.length));
const compareMemories = computed(() => (comparing.value?.map((id) => snapshot.value.find((m) => m.id === id)).filter((m): m is Memory => Boolean(m))) ?? []);
const statusLabel: Record<Status, string> = { supported: "原文支持", conflict: "明确冲突", unknown: "没有足够证据" };
function fieldName(field: string) {
  const oral = /^oral:(.+):((?:\d{4}-\d{2}-\d{2})|日期未知)(?::(\d+))?(?:_part_(\d+))?$/.exec(field);
  if (oral) return `${oral[1]} · ${oral[2]}${oral[3] ? ` · 第 ${oral[3]} 段` : ""}${oral[4] ? ` · 片段 ${Number(oral[4]) + 1}` : ""}`;
  return { user_note: "用户原话", user_supplement: "用户补充", user_mood: "自选心情", record_date: "记录日期", image_scene: "图像分析·场景", image_light: "图像分析·光线", image_subjects: "图像分析·主体", image_text: "图像分析·文字" }[field] ?? (field.startsWith("oral_story_") ? "家庭口述原话" : field.startsWith("user_turn_") ? "用户对话原话" : field);
}
const verdict = computed(() => {
  const current = result.value;
  if (!current) return "";
  if (current.status === "matched") return "一条记录与当前线索吻合";
  if (current.status === "uncertain") {
    const disagrees = current.candidates.some((candidate) =>
      current.clues.some((clue) => oralDisagreement(candidate.memoryId, clue.id)));
    return disagrees ? "同一张口述卡有相反讲述，暂无法确认" : "有相关记录，暂时无法确认是哪一次";
  }
  return "现有记录无法确认这段经历";
});
function oralDisagreement(memoryId: string, clueId: string) {
  const accounts = result.value?.comparisons.filter((item) =>
    item.sourceField && item.memoryId === memoryId && item.clueId === clueId) ?? [];
  const speaker = (field?: string) => /^oral:(.+?):(?:\d{4}-\d{2}-\d{2}|日期未知)/.exec(field ?? "")?.[1];
  return accounts.some((item) => item.status === "supported" && speaker(item.sourceField) &&
    accounts.some((other) => other.status === "conflict" && speaker(other.sourceField) &&
      speaker(item.sourceField) !== speaker(other.sourceField)));
}
const evidence = computed(() => (result.value?.comparisons ?? []).filter((c) => c.memoryId === selected.value && (!selectedClue.value || c.clueId === selectedClue.value)));
const highlightedQuote = ref<{ memoryId: string; field: string; quote: string } | null>(null);
const quickClues = computed(() => demo.value ? [
  { tag: "精准命中", text: "去年9月和小林在河边看晚霞，全程晴天", switchDemo: false },
  { tag: "冲突核验", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: false },
  { tag: "家族口述分歧", text: "桂花树下那张老照片是谁拍的，当时下雨了吗？", switchDemo: false },
  { tag: "AI防污染", text: "10月20号晚上我是不是去海边看烟花了？", switchDemo: false },
  { tag: "诚实拒答", text: "上周和小林去海边看日出吃烧烤", switchDemo: false },
] : [
  { tag: "家族口述对照", text: "桂花树下是谁拿胶片机拍的？当时下雨了吗？", switchDemo: false },
  { tag: "场景回想", text: "最近一次和老友吃热汤面或看晚霞是什么时候", switchDemo: false },
  { tag: "情绪线索", text: "前阵子有点累的那个晚上写了什么", switchDemo: false },
  { tag: "试用冲突沙盒", text: "我记得去年有次和小林在河边看晚霞，好像还下雨了", switchDemo: true },
]);
const shouldSuggestOnnx = computed(() => Boolean(
  result.value && !onnxEnabled.value && !onnxLoading.value && !busy.value
  && (cards.value.length === 0 || cards.value.every((c) => c.supported === 0))
));

function autoGrowQuery(el?: HTMLTextAreaElement | null) {
  const target = el ?? (typeof document !== "undefined" ? (document.getElementById("er-query") as HTMLTextAreaElement | null) : null);
  if (!target) return;
  target.style.height = "auto";
  target.style.height = `${Math.min(136, Math.max(46, target.scrollHeight || 46))}px`;
}

function applyQuickClue(item: { text: string; switchDemo?: boolean }) {
  if (busy.value || localSearching.value) return;
  if (item.switchDemo && !demo.value) setDemo(true);
  query.value = item.text;
  error.value = "";
  void nextTick(() => {
    const q = document.getElementById("er-query") as HTMLTextAreaElement | null;
    autoGrowQuery(q);
    q?.focus();
  });
  void (isOnline.value ? run(false) : findLocal());
}

function openDemoFromHome() {
  if (busy.value || localSearching.value) return;
  setDemo(true);
}

async function findLocal() {
  if (busy.value || localSearching.value) return;
  const clue = query.value.trim();
  if (!clue) { error.value = "先写一句你记得的片段。"; return; }
  window.LuminaCompanion?.setState("think", { steps: [
    { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" },
  ] });
  localSearching.value = true;
  error.value = "";
  statusText.value = "";
  result.value = null;
  trace.value = [];
  localResults.value = null;
  try {
    const rows = demo.value ? demoMemories() : await memoryRepository.list();
    const localSteps = [{ id: "scan", label: demo.value ? "读取合成案例" : "本机扫描 IndexedDB", detail: rows.length + " 条 · 0 字节上传", status: "done" as const }];
    const originals = rows.map((memory) => ({
      ...memory,
      sources: memory.sources.filter((source) => source.origin === "user"),
      generated: "",
    })).filter((memory) => memory.sources.length);
    if (!originals.length) {
      statusText.value = "这台设备还没有可查的原文。可以先记一条，或打开合成案例。";
      window.LuminaCompanion?.setState("calm", { message: statusText.value, steps: localSteps });
      return;
    }
    const { matches, searched, total } = await searchMemoriesAsync(originals, { terms: [clue], limit: 5 });
    const byId = new Map(originals.map((memory) => [memory.id, memory]));
    localResults.value = { query: clue, memories: matches.map(({ id }) => byId.get(id)!) };
    statusText.value = `已在本机查找 ${searched} 条原文。`;
    window.LuminaCompanion?.setState("calm", {
      message: "本机查找完成，命中 " + total + " 条记录。",
      steps: [...localSteps, { id: "search", label: "端侧混合检索", detail: "命中 " + total + " 条", status: "done" }],
    });
    await nextTick();
    const smallScreen = window.matchMedia("(max-width: 720px)").matches;
    localHeading.value?.focus({ preventScroll: !smallScreen });
  } catch {
    error.value = "本机数据暂时无法读取，请联网刷新一次。";
    window.LuminaCompanion?.setState("calm", { message: error.value });
    statusText.value = "";
  } finally {
    localSearching.value = false;
  }
}

function splitHighlight(text: string, field: string): Array<{ text: string; hit: boolean }> {
  const target = highlightedQuote.value;
  if (!target || target.memoryId !== selected.value || target.field !== field || !target.quote) {
    return [{ text, hit: false }];
  }
  const idx = text.indexOf(target.quote);
  if (idx === -1) return [{ text, hit: false }];
  const parts: Array<{ text: string; hit: boolean }> = [];
  if (idx > 0) parts.push({ text: text.slice(0, idx), hit: false });
  parts.push({ text: text.slice(idx, idx + target.quote.length), hit: true });
  const rest = idx + target.quote.length;
  if (rest < text.length) parts.push({ text: text.slice(rest), hit: false });
  return parts;
}

async function jumpToQuote(memoryId: string, field: string, quote: string) {
  pickMemory(memoryId);
  highlightedQuote.value = { memoryId, field, quote };
  await nextTick();
  if (originalDetails.value) originalDetails.value.open = true;
  await nextTick();
  const mark = originalPanel.value?.querySelector<HTMLElement>(".er-quote-hl");
  if (mark && typeof mark.scrollIntoView === "function") {
    mark.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    originalPanel.value?.focus();
    originalPanel.value?.scrollIntoView({ block: "start" });
  }
}

async function enableOnnxAndRerun() {
  if (busy.value || onnxLoading.value) return;
  if (!onnxEnabled.value) {
    await toggleOnnx();
  }
  if (onnxEnabled.value && query.value.trim()) {
    void run(Boolean(corrections.value.length));
  }
}

function cancelOnnx() {
  if (!onnxLoading.value) return;
  cancelBrowserOnnxEmbedder();
  onnxLoading.value = false;
  onnxEnabled.value = false;
  onnxProgress.value = 0;
  onnxNote.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。";
}

async function toggleOnnx() {
  if (busy.value || onnxLoading.value) return;
  if (onnxEnabled.value) {
    disableBrowserOnnxEmbedder();
    onnxEnabled.value = false;
    onnxProgress.value = 0;
    onnxNote.value = "已切回零模型极速混合检索（BM25F + 96 维概念轴）。";
    return;
  }
  onnxLoading.value = true;
  onnxProgress.value = 5;
  onnxNote.value = "正在准备端侧 ONNX 语义增强模型（~24 MB）…";
  try {
    await enableBrowserOnnxEmbedder((pct, msg) => {
      if (!onnxLoading.value) return;
      onnxProgress.value = pct;
      onnxNote.value = msg;
    });
    onnxEnabled.value = true;
  } catch (err) {
    onnxEnabled.value = false;
    if (err instanceof DOMException && err.name === "AbortError") {
      if (!onnxNote.value.includes("已取消")) {
        onnxNote.value = "已取消 ONNX 模型加载，继续使用本机极速检索（BM25F + 96 维概念轴）。";
      }
    } else {
      onnxNote.value = `${err instanceof Error ? err.message : "ONNX 模型加载失败"}（已自动保留 BM25F + 96 维检索）。`;
    }
  } finally {
    onnxLoading.value = false;
  }
}

function recallAuthHeaders(): Record<string, string> {
  try {
    const helper = (window as unknown as { LuminaPassport?: { getDeviceAuthHeader?: () => Record<string, string> } }).LuminaPassport;
    const h = helper?.getDeviceAuthHeader?.();
    if (h && h["X-Lumina-Device-Token"]) return { "X-Lumina-Device-Token": h["X-Lumina-Device-Token"] };
  } catch {}
  try {
    const demoTok = sessionStorage.getItem("lumina_demo_token");
    if (demoTok && demoTok.length >= 20) return { "X-Lumina-Device-Token": demoTok };
  } catch {}
  return {};
}

async function post(path: string, body: unknown, signal: AbortSignal): Promise<Step> {
  const payload = JSON.stringify(body);
  const bytes = new TextEncoder().encode(payload).length;
  if (bytes > 16 * 1024 * 1024) throw new Error("本次核验资料超过请求大小上限，请缩小查找范围。");
  const timeout = new AbortController();
  const abort = () => timeout.abort();
  signal.addEventListener("abort", abort, { once: true });
  if (signal.aborted) timeout.abort();
  let timedOut = false;
  const timer = window.setTimeout(() => { timedOut = true; timeout.abort(); }, 25_000);
  try {
    if (timeout.signal.aborted) throw new DOMException("Aborted", "AbortError");
    telemetry.value.cloudPayloadBytes += bytes;
    companionCloud("think");
    const response = await fetch(`/api/recall/${path}`, { method: "POST", headers: { "Content-Type": "application/json", ...recallAuthHeaders() }, body: payload, signal: timeout.signal });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || `请求失败（${response.status}）`);
    return data;
  } catch (err) {
    if (timedOut && !signal.aborted) {
      throw new Error("云端核验响应超时，请点击重试或先用「本机查找（离线）」。");
    }
    throw err;
  } finally { clearTimeout(timer); signal.removeEventListener("abort", abort); }
}
function stop() {
  const wasBusy = busy.value;
  runId++; controller.value?.abort(); controller.value = null; busy.value = false;
  if (reverifyingCardId.value) {
    reverifyingCardId.value = null;
    reverifyBanner.value = "已停止重新核验，保留原有核验状态。";
  }
  statusText.value = "已停止。可以调整线索后重新查找。";
  if (wasBusy) window.LuminaCompanion?.setState("calm", { message: statusText.value });
}
function comparisonFor(memoryId: string, clueId: string) { return result.value?.comparisons.find((c) => !c.sourceField && c.memoryId === memoryId && c.clueId === clueId); }
function comparisonLabel(memoryId: string, clueId: string) {
  return oralDisagreement(memoryId, clueId) ? "讲述相反" : statusLabel[comparisonFor(memoryId, clueId)?.status ?? "unknown"];
}
function pickMemory(id: string) { if (selected.value !== id) highlightedQuote.value = null; selected.value = id; }
function pickClue(id: string) { selectedClue.value = selectedClue.value === id ? "" : id; }
function toggleCompare() {
  if (comparing.value) { comparing.value = null; return; }
  const [first, second] = cards.value;
  if (first && second) comparing.value = [first.memoryId, second.memoryId];
}
function pickCompare(index: number, event: Event) {
  if (!comparing.value) return;
  const val = (event.target as HTMLSelectElement).value;
  if (val !== comparing.value[1 - index]) comparing.value[index] = val;
}
async function showSource(id: string) {
  pickMemory(id);
  selectedClue.value = "";
  await nextTick();
  if (originalDetails.value) originalDetails.value.open = true;
  originalPanel.value?.focus();
  originalPanel.value?.scrollIntoView({ block: "start" });
}

function bindWorkspaceVoice() {
  const lv = (window as unknown as { LuminaVoice?: { bind: (o: unknown) => void; bindRecallVoice?: () => void } }).LuminaVoice;
  if (!lv) return;
  const qBtn = document.getElementById("erVoiceBtn");
  const qInput = document.getElementById("er-query");
  const qStat = document.getElementById("erVoiceStatus");
  if (qBtn && qInput) lv.bind({ button: qBtn, target: qInput, statusEl: qStat, defaultLabel: "语音说线索" });
  const rBtn = document.getElementById("erRefineVoiceBtn");
  const rInput = document.getElementById("er-correction");
  const rStat = document.getElementById("erRefineVoiceStatus");
  if (rBtn && rInput) lv.bind({ button: rBtn, target: rInput, statusEl: rStat, defaultLabel: "语音纠正" });
}
async function refreshSavedCards() {
  const cardsList = listRecallCards();
  savedCards.value = cardsList;
  let livePool: Memory[] = [];
  try {
    livePool = await memoryRepository.list();
  } catch {
    livePool = [];
  }
  if (!livePool.length && !demo.value && snapshot.value.length && !snapshot.value[0]?.id?.startsWith("synthetic-")) {
    livePool = snapshot.value;
  }
  const map: Record<string, CardFreshnessReport> = {};
  for (const card of cardsList) {
    map[card.id] = checkCardFreshness(card, livePool);
  }
  freshnessMap.value = map;
}

function saveCurrentRecallCard() {
  const mem = chosen.value;
  const res = result.value;
  if (!mem || !res) return;
  const memComparisons = res.comparisons.filter((c) => c.memoryId === mem.id);
  const quotes = memComparisons.flatMap((comp) => {
    const clue = res.clues.find((c) => c.id === comp.clueId)?.text ?? "";
    if (comp.sources.length) {
      return comp.sources.map((src) => ({
        clue,
        field: src.field,
        quote: src.quote,
        status: comp.status,
      }));
    }
    return comp.status === "unknown"
      ? []
      : [{ clue, field: "user_note", quote: "", status: comp.status }];
  });
  const card: SavedRecallCard = {
    id: `rc_${mem.id}_${Date.now()}`,
    createdAt: new Date().toISOString(),
    query: activeQuery.value || query.value.trim(),
    corrections: [...corrections.value],
    demo: demo.value,
    memoryId: mem.id,
    memoryDate: mem.date,
    memoryTitle: mem.title,
    fingerprint: computeMemoryFingerprint(mem),
    verdictStatus: res.status,
    resolutionNote: resolutionNote.value.trim(),
    quotes,
  };
  saveRecallCard(card);
  lastSavedCard.value = card;
  resolutionNote.value = "";
  cardSavedNote.value = "已存入「可核验回忆卡」（已绑定原文指纹）";
  void refreshSavedCards();
}

function openPostcardForCard(card: SavedRecallCard) {
  (window as { LuminaPostcard?: { openForRecallCard?: (c: SavedRecallCard) => void } }).LuminaPostcard?.openForRecallCard?.(card);
}

function reopenSavedCard(card: SavedRecallCard) {
  if (busy.value) return;
  if (demo.value !== card.demo) {
    setDemo(card.demo);
  }
  reverifyingCardId.value = card.id;
  const msg = `⟳ 正在重新核验《${card.memoryTitle}》的原文指纹与逐字引文…`;
  reverifyBanner.value = msg;
  const ui = (window as unknown as { LuminaUI?: { toast?: (m: string) => void } }).LuminaUI;
  ui?.toast?.(`正在重新核验《${card.memoryTitle}》…`);
  if (!isOnline.value) {
    void (async () => {
      await refreshSavedCards();
      await new Promise((r) => setTimeout(r, 320));
      reverifyingCardId.value = null;
      reverifiedAtMap.value = { ...reverifiedAtMap.value, [card.id]: "刚刚复核" };
      const reason = freshnessMap.value[card.id]?.reason ?? "原文指纹一致 · 引文有效";
      reverifyBanner.value = `✓ 已完成本机离线指纹复核：《${card.memoryTitle}》${reason}`;
      ui?.toast?.(`本机复核完成：${reason}`);
    })();
    return;
  }
  query.value = card.query;
  corrections.value = [...card.corrections];
  void run(true);
}

function openOriginalFromCard(card: SavedRecallCard) {
  if (card.demo) {
    reopenSavedCard(card);
    return;
  }
  const ui = (window as unknown as { LuminaUI?: { openDetail?: (id: string) => void } }).LuminaUI;
  ui?.openDetail?.(card.memoryId);
}

function speakQuoteText(id: string, text: string) {
  const clean = text.trim();
  if (!clean) return;
  const tts = (window as { LuminaTts?: { speak?: (opts: { id: string; text: string; scene: string; forceOffline: boolean }) => unknown } }).LuminaTts;
  void tts?.speak?.({ id, text: clean, scene: "recall", forceOffline: !isOnline.value });
}

function ttsButtonLabel(id: string, fallback = "听原文"): string {
  if (ttsState.value.id !== id || ttsState.value.state === "idle") return fallback;
  return ttsState.value.state === "loading" ? "合成中…" : "停止朗读";
}

const onTtsStateChanged = (ev: Event) => {
  const detail = (ev as CustomEvent<{ state?: "idle" | "loading" | "playing"; id?: string }>)?.detail;
  if (!detail) return;
  ttsState.value = {
    state: detail.state ?? "idle",
    id: detail.id ?? "",
  };
};

function deleteSavedCard(id: string) {
  removeRecallCard(id);
  void refreshSavedCards();
}

const onExternalRecordsOrCardsChanged = () => {
  void refreshSavedCards();
};

const onPassportChanged = () => {
  void refreshSavedCards();
  window.setTimeout(() => void refreshSavedCards(), 180);
};

let reviewVisObserver: MutationObserver | null = null;

const syncOnlineFlag = () => {
  isOnline.value = typeof navigator === "undefined" ? true : navigator.onLine;
};

onMounted(() => {
  bindWorkspaceVoice();
  syncOnlineFlag();
  document.getElementById("openRecallDemo")?.addEventListener("click", openDemoFromHome);
  installRecallCardsGlobal(reopenSavedCard);
  void refreshSavedCards();
  window.addEventListener("online", syncOnlineFlag);
  window.addEventListener("offline", syncOnlineFlag);
  window.addEventListener("lumina:records-changed", onExternalRecordsOrCardsChanged);
  window.addEventListener("lumina:recall-cards-changed", onExternalRecordsOrCardsChanged);
  window.addEventListener("lumina:passport-changed", onPassportChanged);
  window.addEventListener("lumina:tts-state", onTtsStateChanged);
  window.addEventListener("lumina:large-text-changed", onGlobalLargeTextChanged);
  const reviewScreen = document.getElementById("screen-review");
  if (reviewScreen && typeof MutationObserver === "function") {
    reviewVisObserver = new MutationObserver(() => {
      if (!reviewScreen.hidden) void refreshSavedCards();
    });
    reviewVisObserver.observe(reviewScreen, { attributes: true, attributeFilter: ["hidden"] });
  }
});

onUnmounted(() => {
  document.getElementById("openRecallDemo")?.removeEventListener("click", openDemoFromHome);
  reviewVisObserver?.disconnect();
  reviewVisObserver = null;
  window.removeEventListener("online", syncOnlineFlag);
  window.removeEventListener("offline", syncOnlineFlag);
  window.removeEventListener("lumina:records-changed", onExternalRecordsOrCardsChanged);
  window.removeEventListener("lumina:recall-cards-changed", onExternalRecordsOrCardsChanged);
  window.removeEventListener("lumina:passport-changed", onPassportChanged);
  window.removeEventListener("lumina:tts-state", onTtsStateChanged);
  window.removeEventListener("lumina:large-text-changed", onGlobalLargeTextChanged);
});
watch(result, async () => { await nextTick(); bindWorkspaceVoice(); });

async function run(keepCorrections = false) {
  if (busy.value || localSearching.value) return;
  (window as unknown as { LuminaVoice?: { stopAll?: () => void } }).LuminaVoice?.stopAll?.();
  const text = query.value.trim();
  if (!text) { error.value = "先写一句你记得的片段。"; return; }
  if (!keepCorrections) corrections.value = [];
  localResults.value = null;
  busy.value = true;
  const currentRun = ++runId;
  window.LuminaCompanion?.setState("think", { steps: [
    { id: "scan", label: "本机扫描 IndexedDB", detail: "", status: "running" },
  ] });
  let rows: Memory[];
  try { rows = demo.value ? demoMemories() : await memoryRepository.list(); }
  catch {
    if (currentRun !== runId) return;
    busy.value = false; error.value = "本机数据暂时无法读取，请联网刷新一次。";
    window.LuminaCompanion?.setState("calm", { message: error.value });
    return;
  }
  if (currentRun !== runId) return;
  if (!rows.length) {
    busy.value = false; error.value = "这台设备还没有记录。先记一条，或试用合成案例。";
    window.LuminaCompanion?.setState("calm", { message: error.value });
    return;
  }
  snapshot.value = rows;
  busy.value = true; error.value = ""; result.value = null; trace.value = []; selected.value = ""; selectedClue.value = ""; highlightedQuote.value = null; readIds.clear(); comparing.value = null;
  cardSavedNote.value = "";
  telemetry.value = {
    localScanned: rows.length,
    localMatched: 0,
    localRead: 0,
    cloudPayloadBytes: 0,
    audioUploads: 0,
    photoUploads: 0,
    engine: onnxEnabled.value ? "BM25F + 端侧 ONNX" : "BM25F + 96维词袋",
  };
  activeQuery.value = text;
  resetThinkingSteps();
  setThinkingState("parse", "active", "正在拆解人物/地点/时间线索");
  elapsedMs.value = 0;
  const aborter = new AbortController(); controller.value = aborter;
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  const started = performance.now();
  const ticker = window.setInterval(() => {
    if (currentRun === runId) elapsedMs.value = Math.round(performance.now() - started);
  }, 200);
  try {
    statusText.value = "正在理解线索，决定检索条件…";
    let step = await post("start", { query: text, corrections: corrections.value, today }, aborter.signal);
    setThinkingState("parse", "done", "线索条件已拆解");
    for (let round = 0; step.phase === "tools"; round++) {
      if (round >= 4) throw new Error("已到检索轮数上限，请减少或调整线索后重试。");
      const outputs = await Promise.all((step.calls ?? []).map(async (call) => {
        let output: unknown;
        let summary: string;
        if (call.name === "search_memories") {
          const args = call.args as unknown as SearchArgs;
          statusText.value = "正在本机查找相关记录…";
          setThinkingState("search", "active", onnxEnabled.value ? "BM25F + ONNX 语义计算中" : "BM25F + 96维融合中");
          companionCloud("think");
          const fragmentRecall = new URLSearchParams(window.location.search).get("fragment-recall") === "1";
          const found = await searchMemoriesAsync(snapshot.value, args, "hybrid", fragmentRecall); output = found;
          if (currentRun !== runId) return { callId: call.id, result: null };
          telemetry.value.localScanned = Math.max(telemetry.value.localScanned, found.searched);
          telemetry.value.localMatched = Math.max(telemetry.value.localMatched, found.total);
          summary = `检索 ${found.searched} 条，命中 ${found.total} 条，返回 ${found.matches.length} 条`;
          setThinkingState("search", "done", `${found.matches.length} 条候选（${onnxEnabled.value ? "ONNX" : "BM25F+96d"}）`);
        } else if (call.name === "get_memory") {
          statusText.value = "正在读取候选原文…";
          setThinkingState("read", "active", `正在读取第 ${readIds.size + 1} 条`);
          const memory = snapshot.value.find((m) => m.id === call.args.id) ?? null;
          if (memory) readIds.add(memory.id);
          telemetry.value.localRead = readIds.size;
          output = { memory: memory ? { ...memory, generated: "" } : null }; summary = memory ? `已读取 ${memory.date} 的记录及 ${memory.sources.length} 个来源字段` : "原始记录不存在";
          setThinkingState("read", "done", `已精读 ${readIds.size} 条原文`);
        } else throw new Error("模型请求了不支持的工具。");
        trace.value.push({ name: call.name, args: JSON.stringify(call.args), result: summary, time: Math.round(performance.now()-started) });
        return { callId: call.id, result: output };
      }));
      if (currentRun !== runId) return;
      statusText.value = "正在对照原文，并检查引用和语义…";
      setThinkingState("verify", "active", "逐字核验 + 独立零温审批中");
      step = await post("continue", { sessionId: step.sessionId, results: outputs }, aborter.signal);
    }
    if (currentRun !== runId) return;
    if (!step.result) throw new Error("没有收到完整的证据结果，请重试。");
    // 以渲染前的本机原文为准，处理核验期间删除或编辑记录的情况。
    const currentRows = new Map((demo.value ? rows : await memoryRepository.list()).map((row) => [row.id, row]));
    if (currentRun !== runId) return;
    let locallyRejected = 0;
    for (const item of step.result.comparisons) {
      const memory = currentRows.get(item.memoryId);
      if (!readIds.has(item.memoryId) || !memory ||
          (item.sourceField && !memory.sources.some((s) => s.field === item.sourceField && s.origin === "user")) ||
          item.sources.some((quote) => !quote.quote.trim() || (item.sourceField && quote.field !== item.sourceField) ||
            !memory.sources.some((s) => s.field === quote.field &&
              (s.origin === "user" || (s.field === "record_date" && s.origin === "metadata" && s.text === quote.quote)) &&
              s.text.includes(quote.quote)))) locallyRejected++;
    }
    if (locallyRejected) {
      companionCloud("stop", { rejected: step.result.rejected + locallyRejected });
      throw new Error("证据与本地原文不一致，本次结果未展示。请重新查找。");
    }
    setThinkingState("parse", "done");
    if (readIds.size) setThinkingState("read", "done", `已精读 ${readIds.size} 条`);
    setThinkingState("verify", "done", `放行 ${step.result.checkedQuotes} 处 / 拦截 ${step.result.rejected} 项`);
    result.value = step.result;
    snapshot.value = rows.map((row) => currentRows.get(row.id) ?? row);
    selected.value = step.result.candidates[0]?.memoryId ?? "";
    if (reverifyingCardId.value) {
      const targetCard = savedCards.value.find((c) => c.id === reverifyingCardId.value);
      if (targetCard) {
        const matchedMem = currentRows.get(targetCard.memoryId) ?? (selected.value ? currentRows.get(selected.value) : undefined);
        if (matchedMem) {
          const nextFp = computeMemoryFingerprint(matchedMem);
          const refreshedQuotes = step.result.comparisons
            .filter((comp) => comp.memoryId === matchedMem.id)
            .flatMap((comp) => {
              const clue = step.result!.clues.find((c) => c.id === comp.clueId)?.text ?? "";
              return comp.sources.map((s) => ({ clue, field: s.field, quote: s.quote, status: comp.status }));
            });
          saveRecallCard({
            ...targetCard,
            memoryId: matchedMem.id,
            memoryDate: matchedMem.date,
            memoryTitle: matchedMem.title,
            fingerprint: nextFp,
            verdictStatus: step.result.status,
            quotes: refreshedQuotes.length ? refreshedQuotes : targetCard.quotes,
          });
          void refreshSavedCards();
        }
        reverifiedAtMap.value = { ...reverifiedAtMap.value, [targetCard.id]: "刚刚复核" };
        const finalReason = freshnessMap.value[targetCard.id]?.reason ?? "原文指纹一致 · 引文有效";
        reverifyBanner.value = `✓ 重新核验完成：《${targetCard.memoryTitle}》${finalReason}`;
        (window as unknown as { LuminaUI?: { toast?: (m: string) => void } }).LuminaUI?.toast?.(`重新核验完成：${finalReason}`);
      }
    }
    const { checkedQuotes: accepted, rejected } = step.result;
    const actionKeys = new Set<string>();
    const actions: NonNullable<CompanionPayload["actions"]> = [];
    const comparisons = [...step.result.comparisons].sort((a, b) => Number(Boolean(b.sourceField)) - Number(Boolean(a.sourceField)));
    for (const item of comparisons) for (const { field, quote } of item.sources) {
      if (field === "record_date") continue;
      const key = JSON.stringify([item.memoryId, field, quote]);
      if (actionKeys.has(key)) continue;
      actionKeys.add(key);
      const label = item.sourceField
        ? fieldName(field) + (item.status === "supported" ? " · 原话支持" : " · 另有说法")
        : "定位原话 · " + fieldName(field);
      actions.push({ label, onTrigger: () => {
        window.LuminaCompanion?.collapse({ preserveResult: true });
        (window as { LuminaUI?: { openReviewChat?: (options: { instant: boolean }) => void } }).LuminaUI?.openReviewChat?.({ instant: true });
        void jumpToQuote(item.memoryId, field, quote);
      } });
    }
    companionCloud(rejected ? "stop" : accepted ? "verified" : "calm", {
      accepted, rejected, actions, message: !rejected && !accepted ? "我翻了一遍，这次还没找到能对上这条线索的原话。" : undefined,
    });
    if (!demo.value) {
      const conflicts = step.result.candidates.filter(({ memoryId }) =>
        step.result!.clues.some(({ id }) => oralDisagreement(memoryId, id))).map(({ memoryId }) => memoryId);
      window.LuminaCompanion?.rememberOralConflicts(conflicts);
    }
    statusText.value = `已完成 ${trace.value.length} 次本地工具执行；${( (performance.now()-started)/1000 ).toFixed(1)} 秒。`;
  } catch (cause) {
    if (currentRun !== runId) return;
    error.value = aborter.signal.aborted ? "已停止检索。" : cause instanceof DOMException && cause.name === "AbortError" ? "请求超时，请稍后重试。" : cause instanceof Error ? cause.message : "检索失败，请稍后重试。";
    if (window.LuminaCompanion?.getState() === "think") window.LuminaCompanion.setState("calm", { message: error.value });
    statusText.value = "这次没有生成结论，也没有修改日记。";
  } finally {
    window.clearInterval(ticker);
    if (currentRun === runId) {
      elapsedMs.value = Math.round(performance.now() - started);
      busy.value = false;
      controller.value = null;
      reverifyingCardId.value = null;
    }
  }
}
function refine(text: string) {
  if (corrections.value.length >= 8) { error.value = "已达到本轮澄清上限，请开启一次新查询。"; return; }
  corrections.value.push(text); correction.value = ""; void run(true);
}
function setDemo(nextDemo: boolean) {
  if (demo.value === nextDemo) return;
  localResults.value = null;
  stop(); demo.value = nextDemo; result.value = null; trace.value = []; corrections.value = []; snapshot.value = []; selected.value = ""; selectedClue.value = ""; highlightedQuote.value = null; error.value = ""; comparing.value = null; activeQuery.value = ""; correction.value = ""; thinkingSteps.value = [];
  query.value = demo.value ? "我记得去年有次和小林在河边看晚霞，好像还下雨了。" : "";
  statusText.value = demo.value ? "当前使用六条合成日记（含跨代家庭口述与防污染陷阱）；点击查找后将真实执行模型和本地工具。" : "已切回这台设备的记录。";
}
defineExpose({ openDemo: () => setDemo(true) });
</script>

<template>
  <section class="er-workspace" :class="{ 'er-workspace--large': largeText }" aria-label="证据回忆工作台">
    <div class="er-intro">
      <div>
        <h2>找回当时的原话。</h2>
        <p>想起一个人、一个地方，或一句话，就从那里找起。</p>
      </div>
      <div class="er-intro-actions">
        <button class="er-link er-onnx-btn" :class="{ active: onnxEnabled }" type="button" :disabled="busy || localSearching || onnxLoading" :aria-pressed="onnxEnabled" title="本地 bge-small-zh ONNX 向量检索，零数据上传，适合换词表述回想" @click="toggleOnnx">
          {{ onnxLoading ? `加载 ONNX 向量 ${onnxProgress}%（首次下载缓存后秒开）…` : onnxEnabled ? '已启用 ONNX 语义 · 关闭' : '端侧 ONNX 语义增强 (~24MB)' }}
        </button>
        <button v-if="onnxLoading" class="er-link er-onnx-cancel" type="button" @click="cancelOnnx">取消</button>
        <button class="er-link er-reader" type="button" :aria-pressed="largeText" @click="toggleLargeText"><span aria-hidden="true">Aa</span> 大字阅读</button>
        <button class="er-link er-family-btn" type="button" @click="openFamilyCard()">家庭追问卡</button>
        <button class="er-link" type="button" :disabled="busy || localSearching" @click="setDemo(!demo)">{{ demo ? '返回我的记录' : '试用合成案例' }}</button>
      </div>
    </div>
    <p v-if="onnxNote" class="er-onnx-note" role="status">{{ onnxNote }}</p>
    <p v-if="demo" class="er-demo" role="note">合成案例 · 现在查找的是样例日记。</p>
    <form class="er-search" @submit.prevent="isOnline ? run(false) : findLocal()">
      <div class="er-query-head">
        <div class="er-query-title-wrap">
          <label for="er-query">回忆线索</label>
          <span class="er-engine-pill" :class="{ onnx: onnxEnabled }">{{ onnxEnabled ? '端侧 BM25F + 512维 ONNX 神经语义已启用' : '默认已启用：端侧 BM25F + 96维概念混合检索' }}</span>
        </div>
        <button id="erVoiceBtn" class="er-link er-voice-btn" type="button" :disabled="busy || localSearching" aria-pressed="false" title="端侧语音转写，音频只留在本机"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg> <span>语音说线索</span></button>
      </div>
      <textarea id="er-query" v-model="query" :disabled="busy || localSearching" maxlength="1000" rows="1" placeholder="例如：去年和小林在河边看晚霞那次" aria-describedby="er-data-note" @input="autoGrowQuery($event.target as HTMLTextAreaElement)" @keydown.ctrl.enter.prevent="isOnline ? run(false) : findLocal()" @keydown.meta.enter.prevent="isOnline ? run(false) : findLocal()"></textarea>
      <div id="erVoiceStatus" class="er-voice-status" hidden role="status" aria-live="polite"></div>
      <div class="er-search-bar">
        <div class="er-search-btns">
          <button id="erAiSearchBtn" :class="isOnline ? 'er-primary' : 'er-link er-cloud-btn'" type="submit" :disabled="busy || localSearching">{{ busy ? '正在核对…' : isOnline ? 'AI 查找并核对' : 'AI 核对（当前离线）' }}</button>
          <button id="erLocalSearchBtn" :class="isOnline ? 'er-link er-local-btn' : 'er-primary'" type="button" :disabled="busy || localSearching || onnxLoading" @click="findLocal">{{ localSearching ? '正在本机查找…' : isOnline ? '本机查找（离线）' : '本机查找（断网可用）' }}</button>
          <button v-if="busy" class="er-link" type="button" @click="stop">停止</button>
        </div>
        <p id="er-data-note">{{ isOnline ? 'AI 核对会发送查询线索及命中候选的文字字段，可能含原文。照片原图与音频均不上传。也可选择「本机查找」。' : '当前离线，可用「本机查找」读取这台设备上的原文。' }}</p>
      </div>
      <div class="er-quick-clues" aria-label="快捷示例线索">
        <span class="er-quick-label">试试问</span>
        <button v-for="(item, idx) in quickClues" :key="idx" class="er-quick-pill" type="button" :disabled="busy || localSearching" :title="item.text" @click="applyQuickClue(item)"><b>{{ item.tag }}</b></button>
      </div>
    </form>
    <p class="er-stage" role="status" aria-live="polite">{{ statusText }}</p>
    <section v-if="localResults" class="er-panel er-local-results" aria-labelledby="er-local-results-title">
      <h3 id="er-local-results-title" ref="localHeading" tabindex="-1">本机候选原文 <span>{{ localResults.memories.length }} 条</span></h3>
      <p class="er-hint">线索「{{ localResults.query }}」 · 由你阅读并判断。</p>
      <p v-if="!localResults.memories.length">没找到相关原文。试试换成人名、地点或记得的短句。</p>
      <details v-for="(memory, index) in localResults.memories" :key="memory.id" :open="index === 0" class="er-local-record">
        <summary><time :datetime="memory.date">{{ memory.date }}</time><strong>{{ memory.title }}</strong></summary>
        <div v-for="source in memory.sources" :key="source.field">
          <h4>{{ fieldName(source.field) }}</h4>
          <p>{{ source.text }}</p>
        </div>
      </details>
    </section>
    <div v-if="(busy || result) && thinkingSteps.length" class="er-thinking" aria-label="AI 思考与核验状态">
      <div class="er-thinking-head">
        <span>{{ busy ? '实时思考与端侧执行进度' : '本次检索与核验步骤' }}</span>
        <span class="er-thinking-time">{{ (elapsedMs / 1000).toFixed(1) }}s</span>
      </div>
      <ol class="er-thinking-steps">
        <li v-for="step in thinkingSteps" :key="step.key" class="er-step" :class="step.state">
          <span class="er-step-dot" aria-hidden="true"></span>
          <div class="er-step-body">
            <strong>{{ step.label }}</strong>
            <span>{{ step.detail }}</span>
          </div>
        </li>
      </ol>
      <div class="er-boundary-strip" aria-label="端云协同与数据边界明细">
        <div class="er-bcard">
          <small>端侧检索 ({{ telemetry.engine }})</small>
          <strong>本机扫描 {{ telemetry.localScanned }} 条 · 命中 {{ telemetry.localMatched }} 条 · 精读 {{ telemetry.localRead }} 条</strong>
        </div>
        <div class="er-bcard">
          <small>云端请求数据</small>
          <strong>{{ formatBytes(telemetry.cloudPayloadBytes) }} · 本次核对请求</strong>
        </div>
        <div class="er-bcard er-bcard--ok">
          <small>多模态隐私边界</small>
          <strong>音频上传 {{ telemetry.audioUploads }} 次 · 原图上传 {{ telemetry.photoUploads }} 张</strong>
        </div>
        <div class="er-bcard">
          <small>逐字引文校验</small>
          <strong v-if="result">放行 {{ result.checkedQuotes }} 处 · 拦截 {{ result.rejected }} 项</strong>
          <strong v-else>等待核验裁决</strong>
        </div>
      </div>
    </div>
    <p v-if="error" class="er-error" role="alert">{{ error }}</p>
    <div v-if="shouldSuggestOnnx" class="er-onnx-suggest" role="status">
      <div><strong>没找到完全对上的原词？</strong><span>如果当时换了说法（比如把“拔智齿”记成了“阻生齿”），可开启本机 ONNX 语义向量重检。</span></div>
      <button class="er-link" type="button" @click="enableOnnxAndRerun">开启端侧语义并重检</button>
    </div>
    <div v-if="result" class="er-verdict"><div><h3>{{ verdict }}</h3><p>这是记录与线索的吻合情况，不能证明当时实际发生了什么。{{ result.rejected ? `有 ${result.rejected} 项判断未通过核验，已按未知处理。` : '' }}</p></div><button v-if="canCompare" class="er-link" type="button" aria-controls="er-compare" :aria-expanded="Boolean(comparing)" @click="toggleCompare">{{ comparing ? '收起对照' : '对照两条记录' }}</button></div>
    <details v-if="trace.length" class="er-trace" open><summary>为什么这样判断 · 查看真实工具执行（{{ trace.length }} 次<template v-if="result"> · 放行 {{ result.checkedQuotes }} 处引文 / 拦截 {{ result.rejected }} 项未过审断言</template>）</summary><ol><li v-for="(entry,i) in trace" :key="i"><strong>Step {{ i + 1 }} · {{ entry.name }}</strong><span>{{ entry.result }} · {{ entry.time }}ms</span><code>{{ entry.args }}</code></li></ol><p>轨迹来自本次模型请求及浏览器实际执行，不是预设步骤。逐字引用校验与语义核验在结论展示前执行。</p></details>
    <section v-if="result && canCompare" v-show="comparing" id="er-compare" class="er-compare er-panel" aria-labelledby="er-compare-title">
      <h3 id="er-compare-title">两条记录对照</h3>
      <div v-if="comparing" class="er-compare-pickers">
        <div v-for="index in [0, 1]" :key="index" class="er-compare-picker">
          <label :for="`er-compare-record-${index}`">{{ index === 0 ? '第一条记录' : '第二条记录' }}</label>
          <select :id="`er-compare-record-${index}`" :value="comparing[index]" @change="pickCompare(index, $event)">
            <option v-for="card in cards" :key="card.memoryId" :value="card.memoryId" :disabled="card.memoryId === comparing[1 - index]">{{ card.memory.date }} · {{ card.memory.title }}</option>
          </select>
        </div>
      </div>
      <div class="er-compare-clues" role="group" aria-label="对照线索">
        <button v-for="clue in result.clues" :key="clue.id" class="er-clue" :class="{ active: selectedClue === clue.id }" type="button" :aria-pressed="selectedClue === clue.id" @click="pickClue(clue.id)">{{ clue.text }}</button>
      </div>
      <article v-for="clue in result.clues" :key="clue.id" class="er-compare-row" :class="{ 'er-compare-row-active': selectedClue === clue.id }">
        <h4>{{ clue.text }}</h4>
        <div v-for="memory in compareMemories" :key="memory.id" class="er-proof er-compare-side">
          <div class="er-compare-meta">
            <span class="er-date">{{ memory.date }}</span>
            <span class="er-tag" :data-status="comparisonFor(memory.id, clue.id)?.status ?? 'unknown'">{{ comparisonLabel(memory.id, clue.id) }}</span>
          </div>
          <blockquote v-for="(source, i) in (comparisonFor(memory.id, clue.id)?.sources ?? [])" :key="i" class="er-quote-clickable" @click="jumpToQuote(memory.id, source.field, source.quote)">
            <span class="er-ink-quote" :data-status="comparisonFor(memory.id, clue.id)?.status">{{ source.quote }}</span>
            <cite>{{ fieldName(source.field) }} · 已核对逐字引用 <button class="er-quote-jump" type="button" @click.stop="jumpToQuote(memory.id, source.field, source.quote)">定位原文 ↗</button></cite>
          </blockquote>
          <p v-if="!comparisonFor(memory.id, clue.id)?.sources.length" class="er-hint">这条记录没有可引用的原文依据。</p>
          <button class="er-source-link" type="button" :aria-label="`查看 ${memory.date} ${memory.title} 的原文`" @click="showSource(memory.id)">查看原文 <span aria-hidden="true">→</span></button>
        </div>
      </article>
    </section>
    <div v-if="result" class="er-grid">
      <aside class="er-panel er-clues"><h3>你的线索</h3><p class="er-hint">点选一条，查看候选与原文如何对应。</p><button v-for="clue in result.clues" :key="clue.id" class="er-clue" :class="{active:selectedClue===clue.id}" :aria-pressed="selectedClue===clue.id" @click="pickClue(clue.id)">{{ clue.text }}</button><div v-if="corrections.length" class="er-corrections"><h4>本轮纠正</h4><p v-for="(item,i) in corrections" :key="i">{{ item }}</p></div></aside>
      <section class="er-panel er-candidates"><h3>候选记忆 <span>{{ cards.length }}</span></h3><p v-if="!cards.length" class="er-hint">没有读到可用候选。可以删除不确定的日期或换一个场景词。</p><button v-for="card in cards" :key="card.memoryId" class="er-memory" :class="{active:selected===card.memoryId}" :aria-pressed="selected===card.memoryId" @click="pickMemory(card.memoryId)"><span class="er-date">{{ card.memory.date }}</span><strong>{{ card.memory.title }}</strong><span class="er-hint">{{ card.supported }} 条线索有支持 · {{ card.conflicts }} 条明确冲突<template v-if="result.clues.some(clue => oralDisagreement(card.memoryId, clue.id))"> · 有相反讲述</template></span><span v-for="clue in result.clues.filter(c=>!selectedClue||c.id===selectedClue)" :key="clue.id" class="er-matrix"><span>{{ clue.text }}</span><span class="er-tag" :data-status="comparisonFor(card.memoryId,clue.id)?.status ?? 'unknown'">{{ comparisonLabel(card.memoryId, clue.id) }}</span></span></button></section>
      <section ref="originalPanel" class="er-panel er-evidence" tabindex="-1"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h3 style="margin:0">原始证据</h3><button v-if="chosen && !demo" class="er-link" type="button" @click="openFamilyCard(chosen.id)">家庭追问卡</button></div><template v-if="chosen"><p class="er-date">{{ chosen.date }} · {{ chosen.id }}</p><article v-for="item in evidence" :key="JSON.stringify([item.clueId, item.sourceField])" class="er-proof"><h4>{{ result.clues.find(c=>c.id===item.clueId)?.text }}<template v-if="item.sourceField"> · {{ fieldName(item.sourceField) }}</template></h4><span class="er-tag" :data-status="item.status">{{ item.sourceField ? statusLabel[item.status] : comparisonLabel(item.memoryId, item.clueId) }}</span><p v-if="!item.sourceField && oralDisagreement(item.memoryId, item.clueId)" class="er-hint">两段原话对同一线索的说法相反，可分别查看下方引用。</p><p v-else-if="item.status==='unknown'" class="er-hint">没有找到足够的原文依据。未提及，不代表没有发生。</p><blockquote v-for="(source,i) in item.sources" :key="i" class="er-quote-clickable" @click="jumpToQuote(chosen.id, source.field, source.quote)"><span>{{ source.quote }}</span><cite>{{ fieldName(source.field) }} · 已核对逐字引用 <button class="er-quote-jump" type="button" @click.stop="jumpToQuote(chosen.id, source.field, source.quote)">定位原文 ↗</button> <button class="er-link er-tts-btn" :class="{ active: ttsState.id === `ev-${chosen.id}-${i}` && ttsState.state !== 'idle' }" type="button" @click.stop="speakQuoteText(`ev-${chosen.id}-${i}`, source.quote)">{{ ttsButtonLabel(`ev-${chosen.id}-${i}`) }}</button></cite></blockquote></article><details ref="originalDetails" class="er-original"><summary>查看这条记录的完整来源</summary><div v-for="source in chosen.sources" :key="source.field"><h4>{{ fieldName(source.field) }} <small v-if="source.origin==='image_model'">未核对的 AI 观察</small></h4><p><template v-for="(part, pi) in splitHighlight(source.text, source.field)" :key="pi"><mark v-if="part.hit" class="er-quote-hl">{{ part.text }}</mark><template v-else>{{ part.text }}</template></template></p></div><div v-if="chosen.generated"><h4>AI 整理 / 保存正文 <small>不作为用户原话证据</small></h4><p>{{ chosen.generated }}</p></div><p v-if="!chosen.sources.some(s=>s.origin==='user')" class="er-hint">此记录缺少可用的用户原话，不能仅凭 AI 整理内容确认细节。</p></details><div class="er-save-card-box"><label for="erResolutionNote">裁决或补充备注（可选）</label><div class="er-search-row"><input id="erResolutionNote" v-model="resolutionNote" maxlength="200" placeholder="例如：已确认是秋天看晚霞那次"><button id="erSaveCardBtn" class="er-link er-save-card-btn" type="button" @click="saveCurrentRecallCard"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg> <span>收入可核验回忆卡</span></button></div><p v-if="cardSavedNote" class="er-save-note" role="status">{{ cardSavedNote }} <button v-if="lastSavedCard" class="er-link" type="button" @click="openPostcardForCard(lastSavedCard)"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg> <span>绘意象明信片</span></button></p></div></template><p v-else class="er-hint">选一条候选记录查看证据。</p></section>
    </div>
    <section v-if="result" class="er-refine"><h3>{{ result.clarification?.question || '有什么线索需要调整？' }}</h3><div class="er-options"><button v-for="(option,i) in result.clarification?.options ?? []" :key="i" class="er-option" :disabled="busy" @click="refine(option.text)">{{ option.label }}</button></div><form @submit.prevent="correction.trim()&&refine(correction.trim())"><label for="er-correction">补充或纠正线索</label><div class="er-search-row"><input id="er-correction" v-model="correction" :disabled="busy" maxlength="500" placeholder="例如：更确定是小林，下雨这条先不算"><button id="erRefineVoiceBtn" class="er-link er-voice-btn" type="button" :disabled="busy" aria-pressed="false" title="离线语音补充或纠正线索"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg> <span>语音纠正</span></button><button class="er-primary" :disabled="busy||!correction.trim()">调整后重新查找</button></div><div id="erRefineVoiceStatus" class="er-voice-status" hidden role="status" aria-live="polite"></div></form><p class="er-hint">每次调整都会重新执行检索；原始日记不会改变。</p></section>
    <section v-if="savedCards.length" id="erSavedCards" class="er-saved-cards" aria-label="已保存的可核验回忆卡">
      <div class="er-saved-head">
        <h3>已保存的可核验回忆卡 <span>{{ savedCards.length }}</span></h3>
        <span class="er-hint">自动校验原文内容指纹；若原始记录被修订或删除，旧引文会实时标红提示复核。</span>
      </div>
      <p v-if="reverifyBanner" class="er-reverify-note" role="status">{{ reverifyBanner }}</p>
      <div class="er-saved-grid">
        <article v-for="card in savedCards" :key="card.id" class="er-saved-card" :data-freshness="freshnessMap[card.id]?.state ?? 'valid'">
          <div class="er-saved-top">
            <span class="er-date">{{ card.memoryDate }} · {{ card.memoryTitle }}</span>
            <span class="er-fresh-tag" :data-state="reverifyingCardId === card.id ? 'verifying' : (freshnessMap[card.id]?.state ?? 'valid')">{{ reverifyingCardId === card.id ? '⟳ 正在重新核验原文与引文…' : ((freshnessMap[card.id]?.reason ?? '原文指纹一致 · 引文有效') + (reverifiedAtMap[card.id] ? ' · ' + reverifiedAtMap[card.id] : '')) }}</span>
          </div>
          <p class="er-saved-query">线索：{{ card.query }}</p>
          <p v-if="card.resolutionNote" class="er-saved-note">备注：{{ card.resolutionNote }}</p>
          <blockquote v-for="(q, qi) in card.quotes.filter(x => x.quote).slice(0, 2)" :key="qi" class="er-saved-quote">“{{ q.quote }}”</blockquote>
          <div class="er-saved-actions">
            <button v-if="card.quotes.some(x => x.quote)" class="er-link er-tts-btn" :class="{ active: ttsState.id === `rc-${card.id}` && ttsState.state !== 'idle' }" type="button" @click="speakQuoteText(`rc-${card.id}`, `${card.memoryDate} ${card.memoryTitle}。` + card.quotes.filter(x => x.quote).slice(0, 2).map(x => x.quote).join('。'))">{{ ttsButtonLabel(`rc-${card.id}`) }}</button>
            <button class="er-link" type="button" :disabled="busy" @click="reopenSavedCard(card)">{{ reverifyingCardId === card.id ? "核验中…" : "重新核验" }}</button>
            <button class="er-link" type="button" @click="openPostcardForCard(card)"><svg class="lm-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg> <span>绘意象明信片</span></button>
            <button v-if="!card.demo" class="er-link" type="button" @click="openOriginalFromCard(card)">查看原文</button>
            <button class="er-link" type="button" @click="deleteSavedCard(card.id)">删除</button>
          </div>
        </article>
      </div>
    </section>
    <p v-if="activeQuery&&!result&&!busy&&!error" class="er-hint">上次线索：{{ activeQuery }}</p>
  </section>
</template>
