import { demoMemories, toMemory, type Memory, type RecordInput } from "./repository";

export type CardFreshness = "valid" | "modified" | "deleted";

export interface SavedRecallQuote {
  clue: string;
  field: string;
  quote: string;
  status: "supported" | "conflict" | "unknown";
}

export interface SavedRecallCard {
  id: string;
  createdAt: string;
  query: string;
  corrections: string[];
  demo: boolean;
  memoryId: string;
  memoryDate: string;
  memoryTitle: string;
  fingerprint: string;
  verdictStatus: "matched" | "uncertain" | "no_evidence";
  resolutionNote: string;
  quotes: SavedRecallQuote[];
}

export interface CardFreshnessReport {
  state: CardFreshness;
  reason: string;
  missingQuotes: string[];
}

export const RECALL_CARDS_KEY = "lumina_recall_cards_v1";

let ephemeralMode =
  typeof window !== "undefined" &&
  (() => {
    try {
      return window.sessionStorage.getItem("lumina_entry_mode") === "guest";
    } catch {
      return false;
    }
  })();
let ephemeralCards: SavedRecallCard[] = [];

export function setRecallCardsEphemeral(enabled: boolean): void {
  ephemeralMode = Boolean(enabled);
  ephemeralCards = [];
  emitChanged();
}

function fnv1a32(input: string, seed = 0x811c9dc5): string {
  let h = seed >>> 0;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

export function computeMemoryFingerprint(memory: Memory): string {
  const parts = memory.sources
    .filter((s) => s.origin !== "image_model")
    .slice()
    .sort((a, b) => a.field.localeCompare(b.field))
    .map((s) => `${s.field}=${s.text}`);
  const canonical = `${memory.date}\n${memory.title}\n${parts.join("\n")}`;
  return `${fnv1a32(canonical, 0x811c9dc5)}${fnv1a32(`${canonical.length}:${canonical}`, 0x9e3779b9)}`;
}

function normalizeLiveMemories(items: readonly (Memory | RecordInput)[]): Memory[] {
  return items.map((item) => ("sources" in item && Array.isArray(item.sources) ? item : toMemory(item)));
}

export function checkCardFreshness(
  card: SavedRecallCard,
  liveItems: readonly (Memory | RecordInput)[],
): CardFreshnessReport {
  const pool = card.demo ? demoMemories() : normalizeLiveMemories(liveItems);
  const memory = pool.find((m) => m.id === card.memoryId);
  if (!memory) {
    return {
      state: "deleted",
      reason: "原始记录已被删除 · 旧引文已失效",
      missingQuotes: card.quotes.map((q) => q.quote),
    };
  }
  const missingQuotes = card.quotes
    .map((q) => q.quote)
    .filter((quote) => quote && !memory.sources.some((s) => s.origin !== "image_model" && s.text.includes(quote)));
  const currentFp = computeMemoryFingerprint(memory);
  if (missingQuotes.length > 0 || currentFp !== card.fingerprint) {
    return {
      state: "modified",
      reason: missingQuotes.length ? "原文已修订 · 旧引文待复核" : "记录内容有更新 · 建议一键重核",
      missingQuotes,
    };
  }
  return {
    state: "valid",
    reason: "原文指纹一致 · 引文有效",
    missingQuotes: [],
  };
}

function emitChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("lumina:recall-cards-changed"));
  }
}

export function listRecallCards(): SavedRecallCard[] {
  if (ephemeralMode) {
    return ephemeralCards.slice();
  }
  try {
    const raw = window.localStorage.getItem(RECALL_CARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SavedRecallCard[]) : [];
  } catch {
    return [];
  }
}

export function saveRecallCard(card: SavedRecallCard): SavedRecallCard[] {
  const existing = listRecallCards().filter((item) => item.id !== card.id);
  const next = [card, ...existing].slice(0, 60);
  if (ephemeralMode) {
    ephemeralCards = next;
    emitChanged();
    return next;
  }
  try {
    window.localStorage.setItem(RECALL_CARDS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
  emitChanged();
  return next;
}

export function removeRecallCard(id: string): SavedRecallCard[] {
  const next = listRecallCards().filter((item) => item.id !== id);
  if (ephemeralMode) {
    ephemeralCards = next;
    emitChanged();
    return next;
  }
  try {
    window.localStorage.setItem(RECALL_CARDS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
  emitChanged();
  return next;
}

export function installRecallCardsGlobal(onOpenCard?: (card: SavedRecallCard) => void) {
  (window as unknown as Record<string, unknown>).LuminaRecallCards = {
    list: listRecallCards,
    save: saveRecallCard,
    remove: removeRecallCard,
    setEphemeral: setRecallCardsEphemeral,
    computeMemoryFingerprint,
    checkFreshness: checkCardFreshness,
    openInRecall: (cardOrId: SavedRecallCard | string) => {
      const card = typeof cardOrId === "string"
        ? listRecallCards().find((c) => c.id === cardOrId)
        : cardOrId;
      if (card && onOpenCard) onOpenCard(card);
    },
  };
}
