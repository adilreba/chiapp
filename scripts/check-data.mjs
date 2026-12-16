import fs from "node:fs";

const words = fs.readFileSync("src/data/words.ts", "utf8");
const stories = fs.readFileSync("src/data/stories.ts", "utf8");
const second = fs.readFileSync("src/data/secondExamples.ts", "utf8");

const W = {};
for (const m of words.matchAll(/id: "(w\d+)", hanzi: "([^"]+)", pinyin: "([^"]+)"/g)) W[m[1]] = { hanzi: m[2], pinyin: m[3] };

const S = {};
for (const m of stories.matchAll(/(w\d+): \{ hanzi: "([^"]+)", pinyin: "([^"]+)", turkish: "([^"]+)" \}/g)) S[m[1]] = { hanzi: m[2], pinyin: m[3], turkish: m[4] };

const E = {};
for (const m of second.matchAll(/(w\d+): \{ hanzi: "([^"]+)", pinyin: "([^"]+)", turkish: "([^"]+)" \}/g)) E[m[1]] = m[2];

const han = (s) => (s.match(/[\u4e00-\u9fff]/g) || []).length;
const problems = [];
const ids = Object.keys(W);
let maxTr = 0, maxZh = 0;
for (const id of ids) {
  const s = S[id];
  if (!s) { problems.push(`${id} ${W[id].hanzi}: HİKÂYE YOK`); continue; }
  if (!s.hanzi.includes(W[id].hanzi)) problems.push(`${id} ${W[id].hanzi}: hikâye kelimeyi içermiyor`);
  const tr = s.turkish.trim().split(/\s+/).length;
  const zh = han(s.hanzi);
  maxTr = Math.max(maxTr, tr); maxZh = Math.max(maxZh, zh);
  if (tr > 30) problems.push(`${id} ${W[id].hanzi}: Türkçe ${tr} kelime (>30)`);
  if (!E[id]) problems.push(`${id}: ikinci cümle yok`);
}
console.log("kelime:", ids.length, "| hikâye:", Object.keys(S).length, "| ikinci cümle:", Object.keys(E).length);
console.log("en uzun Türkçe okuma:", maxTr, "kelime | en uzun Çince okuma:", maxZh, "karakter");
console.log(problems.length ? "SORUNLAR:\n" + problems.join("\n") : "TÜM KONTROLLER GEÇTİ ✓");
