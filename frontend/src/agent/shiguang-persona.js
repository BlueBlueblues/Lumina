// 拾光 3.0.0 · 光影志 Lumina Journal
// 先听清用户说了什么，再轻声回应。只提有出处的往事，把笔留给用户。
// 这些台词由功能状态和核验结果决定，可离线使用，不依赖模型。
export const shiguangStates = {
  calm: { label: "平和", message: "今天想翻翻旧记，还是留几句新的？都随你。" },
  listen: { label: "倾听", message: "我在听，慢慢说。录音会留在这台设备上。" },
  think: { label: "思考", message: "我翻翻旧记，把能对上的原话找出来。" },
  verified: { label: "核验通过", message: "这次找到了对得上的原话，可以翻回去看看。" },
  stop: { label: "拦截", message: "这句我没找到依据，怕记岔了，先不放进去了。" },
  care: { label: "关切", message: "最近还好吗？想翻翻旧记的话，可以从一条开始。" },
  offline: { label: "离线", message: "这会儿好像断网了。旧记还可以在这台设备上翻，想留几句新的也行。" },
};

export function shiguangMessage(state, { traceSummary, quoteCount, message }) {
  const { accepted = 0, rejected = 0 } = traceSummary ?? {};
  if (state === "stop" && accepted > 0 && rejected > 0) {
    return `慢一点呀，有 ${rejected} 处说法在记录里没找着出处，我先替你拦下了；另外 ${accepted} 处都稳稳对上原文了。`;
  }
  if (state === "stop" && rejected > 0) {
    return "我刚顺着你的记录仔仔细细翻了一遍，这几处实在没找着原文依据，先全部拦下来没放进去。";
  }
  if (state === "verified" && quoteCount > 0) {
    return `有 ${quoteCount} 处对上了原话。想看看当时是怎么说的，可以直接翻回去。`;
  }
  return message ?? shiguangStates[state].message;
}

export function oldNoteMessage(date, excerpt) {
  return excerpt
    ? `最近还好吗？我翻到你 ${date} 留下的这句『${excerpt}』。想看的话，我们就翻到那一页。`
    : shiguangStates.care.message;
}

export function familyReminderMessage({ record, kind, speaker }) {
  const item = record.thumb || record.kind === "photo" ? "这张老照片" : "这张口述卡";
  if (kind === "orphan") return `${item}里，${speaker}留过一段话。下次见面时，要不要请另一位家人也讲几句？`;
  if (kind === "conflict") return `家人对${item}有不同讲述。要不要先备张大字追问卡，下次见面时再慢慢问？`;
  return "又快到这条记录的日子了。想请家里人再讲上几句吗？";
}
