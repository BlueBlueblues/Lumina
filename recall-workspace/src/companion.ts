type State = "calm" | "listen" | "think" | "verified" | "stop" | "care" | "offline";
type TraceStatus = "running" | "done" | "warn" | "blocked";
interface Action { label: string; onTrigger: () => void }
interface CompanionPayload {
  message?: string;
  quoteCount?: number;
  traceSummary?: { scanned: number; hit: number; sentBytes: number; accepted: number; rejected: number };
  steps?: { id: string; label: string; detail: string; status: TraceStatus }[];
  actions?: Action[];
}
interface Companion {
  setState(state: State, payload?: CompanionPayload): void;
  collapse(options?: { preserveResult?: boolean }): void;
  getState(): State;
  rememberOralConflicts(ids: string[]): void;
}

declare global {
  interface Window { LuminaCompanion?: Companion }
}

export type { CompanionPayload, State, TraceStatus };
