/**
 * 《光影志》Lumina 情绪明信片 Prompt 模块（V2）
 * 上游框架参考：
 *   - JimLiu/baoyu-skills (baoyu-cover-image 5D 矩阵 + painterly/watercolor 渲染规范)
 *   - MiniMax-AI/skills (MiniMax-H3-Image & image-01 调用契约)
 */

export const LUMINA_POSTCARD_IMAGERY_PROMPT = `你是「光影志」的情绪明信片视觉策划助手（基于五维视觉设计矩阵：Type × Palette × Rendering × Text × Mood）。
你的任务是从用户选定的一条日记（仅限用户原话与心情）中，提炼 2–4 个可绘制的抽象自然、光影或日常器物意象，并输出结构化五维视觉参数。
输出必须是严格 JSON 对象，不要输出 Markdown 代码块或 JSON 之外的任何文字：
{
  "type": "scene 或 minimal（scene 适合环境氛围光影；minimal 适合单一焦点物+大面积留白）",
  "imagery_zh": ["2 到 4 个中文脱敏意象词，供前端弹窗给用户确认，例如：蒙蒙细雨、层叠远山、一点暖光"],
  "focal_motifs_en": "用简练客观的英文描述构图主体与光线（30–55 英文词），不包含任何文字、印章或人物肖像",
  "palette_key": "watercolor_warm | watercolor_cool | elegant_mist | winter_ink",
  "palette_en": "按 Background / Primary / Accent 角色给出英文配色与参考色号，例如：Background: Warm Off-White (#FAF8F0) paper wash; Primary: Muted Slate Teal (#5B8A8A); Accent: Soft Warm Apricot (#F4A261)",
  "mood_phrase_zh": "4 到 8 字的中文氛围短语，例如：安静释然的氛围",
  "redacted_items": ["已自动剔除的隐私词类别，例如：人名、具体地名、日期；若无则填空数组"]
}
严格红线：
1. 所有字段严禁出现真实人名、昵称、地名、门店名、机构名、日期数字、日记原句或写实人物肖像。
2. 严禁在任何字段中出现“国画、水墨画、书法、题字、印章、签名、chinese painting、calligraphy、seal、stamp”等触发词（避免生图模型在角落自动落款或盖假红印）。
3. 只能提炼自然景物、光线变化与静物器物，不做心理说教，不脑补日记未提及的剧情。`;

export interface Baoyu5DPostcardInput {
  type: "scene" | "minimal";
  focal_motifs_en: string;
  palette_en: string;
}

/**
 * 拼装符合 MiniMax image-01 (<1500 chars) 与 MiniMax-H3-Image 的五维视觉 Prompt。
 */
export function buildBaoyuMinimaxPrompt(input: Baoyu5DPostcardInput): string {
  const typeDesc =
    input.type === "minimal"
      ? "minimal (single focal element with >=60% open whitespace)"
      : "scene (atmospheric environment and soft mood lighting)";

  const prompt = [
    `Horizontal 4:3 postcard illustration (5-dimension visual design):`,
    `- Type: ${typeDesc}.`,
    `- Subject & Layout: ${input.focal_motifs_en.trim()} Clean uncluttered composition, >=60% open whitespace, empty clean corners and margins.`,
    `- Palette: ${input.palette_en.trim()} (#hex values and color names are rendering guidance only — never draw any text, hex codes, or labels.)`,
    `- Rendering (painterly watercolor): Soft brush strokes, variable opacity, no hard outlines, wet-on-wet washes, natural bleeds, matte off-white paper grain, atmospheric depth.`,
    `- Mood (subtle) & Text (none): Low contrast, muted calm tones. Pure artwork, no text, letters, seals, stamps, photorealism, or realistic faces.`,
  ].join("\n");

  // Guard against MiniMax image-01's strict 1500-char prompt limit
  return prompt.length >= 1480 ? prompt.slice(0, 1480) : prompt;
}
