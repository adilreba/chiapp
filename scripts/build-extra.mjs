// Kelime kartlarındaki örnek cümleleri 4'e tamamlamak için ek cümle üretir.
// public/data/extra.json: { "爸爸": [[çince, pinyin, türkçe, ingilizce], ...] }
// Kullanım: node scripts/build-extra.mjs
import fs from "node:fs";
import path from "node:path";
import { pinyin as py } from "pinyin-pro";
import { segment } from "../src/lib/segment.mjs";

const W = new URL("../.work/", import.meta.url).pathname;
const read = (f) => fs.readFileSync(path.join(W, f), "utf8");
const LEX = JSON.parse(fs.readFileSync("public/data/lex.json", "utf8"));
const isHan = (s) => /[\u4e00-\u9fff]/.test(s);
const hanCount = (s) => [...s].filter((c) => /[\u4e00-\u9fff]/.test(c)).length;

// --- mevcut kelimeler ve örnek sayıları ---
const wordSet = new Set();
const existing = new Map(); // hanzi -> Set(existing zh)
for (const lv of [1, 2, 3, 4, 5, 6]) {
  const arr = JSON.parse(fs.readFileSync(`public/data/hsk${lv}.json`, "utf8"));
  for (const r of arr) {
    wordSet.add(r.h);
    if (!existing.has(r.h)) existing.set(r.h, new Set());
    for (const e of r.ex || []) existing.get(r.h).add(e[0]);
  }
}
console.log("kelime:", wordSet.size);

// --- TSV okuma: id -> text ---
function loadSentences(file) {
  const m = new Map();
  for (const line of read(file).split("\n")) {
    if (!line) continue;
    const p = line.split("\t");
    if (p.length < 3) continue;
    m.set(p[0], p.slice(2).join("\t"));
  }
  return m;
}
function loadPairs(file) {
  const m = new Map();
  for (const line of read(file).split("\n")) {
    if (!line) continue;
    const [a, b] = line.split("\t");
    if (!a || !b) continue;
    if (!m.has(a)) m.set(a, []);
    m.get(a).push(b);
  }
  return m;
}
const cmn = loadSentences("cmn_sentences.tsv");
const eng = loadSentences("eng_sentences.tsv");
const tur = loadSentences("tur_sentences.tsv");
const cmnEng = loadPairs("cmn-eng.tsv");
const cmnTur = loadPairs("cmn-tur.tsv");
console.log("cümleler:", cmn.size, "en link:", cmnEng.size, "tr link:", cmnTur.size);

// --- cümleleri kelimelere eşle ---
const cand = new Map(); // hanzi -> Map(zh -> {pinyin, en, tr})
let kept = 0;
for (const [id, zh] of cmn) {
  if (/[A-Za-z]/.test(zh)) continue;
  const hc = hanCount(zh);
  if (hc < 2 || hc > 45) continue;
  if (zh.includes("…") || zh.includes("～")) continue;
  const enId = cmnEng.get(id)?.[0];
  const en = enId ? eng.get(enId) ?? "" : "";
  const trId = cmnTur.get(id)?.[0];
  const tr = trId ? tur.get(trId) ?? "" : "";
  if (!en && !tr) continue;
  const parts = segment(zh, LEX);
  const syl = py(zh.replace(/[^\u4e00-\u9fff]/g, ""), { toneType: "symbol", type: "array" });
  if (syl.length !== hc) continue;
  // pinyin: token başına dilimle
  const toks = [];
  let k = 0;
  for (const w of parts) {
    if (!isHan(w)) { toks.push([w, ""]); continue; }
    const n = [...w].length;
    toks.push([w, syl.slice(k, k + n).join(" ")]);
    k += n;
  }
  const pinyin = toks.map((t) => t[1]).filter(Boolean).join(" ");
  let any = false;
  for (const w of parts) {
    if (!wordSet.has(w)) continue;
    if (existing.get(w)?.has(zh)) continue;
    if (!cand.has(w)) cand.set(w, new Map());
    const m = cand.get(w);
    if (!m.has(zh)) m.set(zh, { pinyin, en, tr });
    any = true;
  }
  if (any) kept++;
}
console.log("eşleşen cümle:", kept);

// --- kelime başına eksik kadar seç (kısa önce) ---
const out = {};
const needTr = new Set();
let total = 0;
for (const [h, m] of cand) {
  const need = Math.min(4, 4 - (existing.get(h)?.size ?? 0));
  if (need <= 0) continue;
  const arr = [...m.entries()]
    .sort((a, b) => hanCount(a[0]) - hanCount(b[0]))
    .slice(0, need)
    .map(([zh, v]) => {
      if (!v.tr) needTr.add(zh);
      return [zh, v.pinyin, v.tr, v.en];
    });
  if (arr.length) { out[h] = arr; total += arr.length; }
}
console.log("kelime:", Object.keys(out).length, "ek cümle:", total, "türkçesi eksik:", needTr.size);

// --- Türkçe çeviri (gtx, önbellekli) ---
const cacheFile = path.join(W, "trsent-cache.json");
let cache = {};
try { cache = JSON.parse(fs.readFileSync(cacheFile, "utf8")); } catch { cache = {}; }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function gtx(list) {
  const q = list.join("\n");
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=tr&dt=t&q=" + encodeURIComponent(q));
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      return j[0].map((s) => s[0]).join("").split("\n");
    } catch { await sleep(1500 * (k + 1)); }
  }
  return null;
}
const todo = [...needTr].filter((s) => cache[s] === undefined);
if (todo.length) {
  console.log("API'ye gidecek:", todo.length);
  const batches = [];
  for (let i = 0; i < todo.length; i += 40) batches.push(todo.slice(i, i + 40));
  let done = 0;
  const worker = async () => {
    while (batches.length) {
      const b = batches.shift();
      let outT = await gtx(b);
      if (!outT || outT.length !== b.length) {
        outT = [];
        for (const s of b) outT.push((await gtx([s]))?.[0] ?? "");
      }
      b.forEach((s, i) => (cache[s] = outT[i] || ""));
      done += b.length;
      if (done % 400 < 40) { console.log("  ", done, "/", todo.length); fs.writeFileSync(cacheFile, JSON.stringify(cache)); }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  fs.writeFileSync(cacheFile, JSON.stringify(cache));
}

// --- yaz ---
let filled = 0;
for (const [h, arr] of Object.entries(out)) {
  for (const e of arr) if (!e[2] && cache[e[0]]) { e[2] = cache[e[0]]; filled++; }
}
fs.writeFileSync("public/data/extra.json", JSON.stringify(out));
console.log("extra.json:", (fs.statSync("public/data/extra.json").size / 1024).toFixed(0), "KB; MT ile doldurulan Türkçe:", filled);
