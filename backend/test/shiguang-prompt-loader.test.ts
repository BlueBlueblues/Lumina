import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { buildShiguangSystemPrompt } from "../src/prompts/shiguang-prompt-loader.js";

it("loads both Markdown layers with rules taking precedence", () => {
  const soul = readFileSync(new URL("../src/prompts/shiguang.soul.md", import.meta.url), "utf8").trim();
  const rules = readFileSync(new URL("../src/prompts/shiguang.rules.md", import.meta.url), "utf8").trim();
  const prompt = buildShiguangSystemPrompt();
  expect(prompt.startsWith(rules)).toBe(true);
  expect(prompt.endsWith(soul)).toBe(true);
});

it("serializes only the supported hints and preserves false offline flags", () => {
  const context = { timeOfDay: "夜里", pondWeather: "小雨", emotionSummary: "最近有低落记录", familyHint: '旧照\n"示例"', isOffline: false, rawNote: "不应进入提示词" };
  const prompt = buildShiguangSystemPrompt(context);
  expect(JSON.parse(prompt.split("\n").at(-1)!)).toEqual({
    timeOfDay: "夜里", pondWeather: "小雨", emotionSummary: "最近有低落记录", familyHint: '旧照\n"示例"', isOffline: false,
  });
  expect(prompt).not.toContain(context.rawNote);
  expect(buildShiguangSystemPrompt()).not.toContain("# 当次情境");
});
