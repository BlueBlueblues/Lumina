import { accessSync, readFileSync, writeFileSync } from "node:fs";

const frontend = new URL("../", import.meta.url);
const origin = "https://lumina.invalid";
const readLocal = (url) => readFileSync(new URL("." + url.pathname, frontend), "utf8");
const start = new URL("/index.html", origin);
const html = readLocal(start);
const assets = new Set(["/", start.pathname, "/manifest.webmanifest"]);
const attrs = (tag) => Object.fromEntries(
  Array.from(tag.matchAll(/([\w:-]+)\s*=\s*["']([^"']*)["']/g), ([, key, value]) => [key, value]),
);

function add(raw, from) {
  if (!raw || !/^(?:\/|\.{1,2}\/|[\w-]+\.)/.test(raw)) return;
  const url = new URL(raw, from);
  if (url.origin !== origin || !/^\/(?:assets|recall-assets|src)\//.test(url.pathname)) return;
  const key = url.pathname + url.search;
  if (assets.has(key)) return;
  assets.add(key);
  accessSync(new URL("." + url.pathname, frontend));
  if (url.pathname.endsWith(".css")) {
    for (const [, asset, stylesheet] of readLocal(url).matchAll(/url\(\s*["']?([^\s"'()]+)["']?\s*\)|@import\s+["']([^"']+)["']/g)) add(asset ?? stylesheet, url);
  }
  if (/\.[cm]?js$/.test(url.pathname)) {
    const imports = /^\s*(?:import\s+(?:[\w*{},\s]+?\s+from\s+)?|export\s+[\w*{},\s]+?\s+from\s+)["']([./][^"']+)["']/gm;
    for (const [, asset] of readLocal(url).matchAll(imports)) add(asset, url);
  }
}

for (const [tag] of html.matchAll(/<(?:script|link|img|image|video)\b[^>]*>/gi)) {
  const { src, href, rel, poster } = attrs(tag);
  if (/^<link/i.test(tag) && !["stylesheet", "modulepreload"].includes(rel)) continue;
  add(src ?? href ?? poster, start);
}
for (const [, json] of html.matchAll(/<script\b[^>]*type="application\/json"[^>]*>(.*?)<\/script>/gs)) {
  for (const [, value] of json.matchAll(/"(\/assets\/[^"]+)"/g)) add(value, start);
}
for (const [, style] of html.matchAll(/<style\b[^>]*>(.*?)<\/style>/gs)) {
  for (const [, value] of style.matchAll(/url\(\s*["']?([^\s"'()]+)["']?\s*\)/g)) add(value, start);
}
for (const [, raw] of html.matchAll(/lazyImport\(\s*["']([^"']+)["']\s*\)/g)) add(raw, start);
add("/src/recall/recall-engine.js", start);
add("/src/whisper.worker.js?v=20261208-vad", start);
add("/assets/audio/rain.mp3", start);
add("/assets/audio/stream.mp3", start);
for (const name of ["calm", "care", "listen", "think", "verified", "stop", "offline", "badge-128", "badge-256"]) {
  add(`/assets/shiguang/shiguang-${name}.webp`, start);
}

const sw = new URL("sw.js", frontend);
const current = readFileSync(sw, "utf8");
const next = current.replace(/const CORE_SHELL = \[[\s\S]*?\];/, `const CORE_SHELL = ${JSON.stringify([...assets].sort(), null, 2)};`);
if (process.argv.includes("--check")) {
  if (current.replace(/\r\n/g, "\n") !== next.replace(/\r\n/g, "\n")) throw new Error("CORE_SHELL is out of date. Run node frontend/tools/update-shell-cache.mjs.");
} else if (current !== next) {
  writeFileSync(sw, next);
}
console.log(`Offline shell: ${assets.size} URLs`);
