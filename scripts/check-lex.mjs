// Kapsam testi: tüm cümlelerdeki her kelimenin sözlükte (TR + EN) karşılığı var mı?
import fs from "node:fs";
import { segment, isHanChar } from "../src/lib/segment.mjs";
const lex = JSON.parse(fs.readFileSync("public/data/lex.json", "utf8"));
const sents = [];
for (let l = 1; l <= 6; l++) for (const w of JSON.parse(fs.readFileSync(`public/data/hsk${l}.json`, "utf8"))) for (const e of w.ex || []) sents.push(e[0]);
for (const f of ["src/data/stories.ts", "src/data/secondExamples.ts", "src/data/words.ts"]) for (const m of fs.readFileSync(f, "utf8").matchAll(/hanzi:\s*"([^"]+)"/g)) sents.push(m[1]);
const rd = JSON.parse(fs.readFileSync("public/data/reading.json", "utf8"));
for (const p of rd.passages) { for (const s of p.sents) sents.push(s.z); for (const t of p.sents.flatMap((s) => s.t)) if (t[0] && [...t[0]].some(isHanChar) && !lex[t[0]]) console.log("okuma token eksik:", t[0]); }
for (const p of rd.poems) for (const l of p.lines) for (const c of l.z) if (isHanChar(c) && !lex[c]) console.log("şiir karakteri eksik:", c);
let toks = 0; const bad = new Set();
for (const s of sents) for (const t of segment(s, lex)) {
  if (![...t].some(isHanChar)) continue;
  toks++;
  const e = lex[t];
  if (!e || !e.slice(1).some((r) => r[1] && r[2])) bad.add(t);
}
console.log("cümle:", sents.length, "token:", toks, "eksik/çevirisiz:", bad.size, [...bad].slice(0, 30));
