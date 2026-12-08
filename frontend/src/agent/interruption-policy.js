const DAY = 86_400_000;
const KEY = "lumina.shiguang.interruption.v1";

export function createInterruptionPolicy(storage) {
  let current = { lastShown: null, ignored: {} };
  function read() {
    try {
      const saved = JSON.parse(storage.getItem(KEY) || "null");
      if (saved?.ignored) current = saved;
    } catch { /* Private mode can restrict storage. */ }
    return current;
  }
  function write(next) {
    current = next;
    try { storage.setItem(KEY, JSON.stringify(next)); } catch { /* Keep the in-tab budget. */ }
  }
  return {
    allows({ now, force = false, state }) {
      const { lastShown } = read();
      return state !== "listen" && state !== "think" &&
        (force || lastShown === null || now - lastShown >= DAY);
    },
    choose(candidates, now) {
      const { ignored } = read();
      const count = ({ record }) => Object.hasOwn(ignored, record.id) ? ignored[record.id].count : 0;
      const rank = (candidate) => candidate.priority + (count(candidate) >= 2 ? 1 : 0);
      return candidates.filter(({ record }) => !Object.hasOwn(ignored, record.id) || now - ignored[record.id].at >= 7 * DAY)
        .sort((a, b) => rank(a) - rank(b) || a.priority - b.priority)[0];
    },
    shown(now) { write({ ...read(), lastShown: now }); },
    ignore(id, now) {
      const data = read();
      const count = Object.hasOwn(data.ignored, id) ? data.ignored[id].count : 0;
      write({ ...data, ignored: { ...data.ignored, [id]: { count: count + 1, at: now } } });
    },
  };
}
