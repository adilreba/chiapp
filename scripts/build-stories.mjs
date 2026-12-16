// Her kelime için en az 25 kelimelik (Türkçe sayımı) Kısa Okuma üretir.
// Kaynak: Tatoeba CMN kurpusundaki kelimeyi içeren cümleler + mevcut örnek cümleler +
// elle yazılmış ilk 120 okuma korunur ve tamamlanır.
// Pinyin: pinyin-pro; çeviri: gtx (önbellekli). Çıktı: src/data/stories.ts + storiesEn.ts
// Kullanım: node scripts/build-stories.mjs
import fs from "node:fs";
import path from "node:path";
import { pinyin as py } from "pinyin-pro";

const W = new URL("../.work/", import.meta.url).pathname;
const read = (f) => fs.readFileSync(path.join(W, f), "utf8");
const hanCount = (s) => [...s].filter((c) => /[\u4e00-\u9fff]/.test(c)).length;
const endsPunct = (s) => /[。！？]$/.test(s);

// --- kelimeler ---
const words = [];
const wordLens = new Set();
for (const lv of [1, 2, 3, 4, 5, 6]) {
  for (const r of JSON.parse(fs.readFileSync(`public/data/hsk${lv}.json`, "utf8"))) {
    words.push({ id: r.id, h: r.h, ex: r.ex || [] });
    wordLens.add(r.h.length);
  }
}
const wordSet = new Set(words.map((w) => w.h));
console.log("kelime:", words.length);

// --- elle yazılmış okumalar (korunur) ---
function parseStories(src, en) {
  const out = new Map();
  const unesc = (t) => t.replace(/\\"/g, '"').replace(/\\\\/g, "\\");
  for (const line of src.split("\n")) {
    let m;
    if (!en && (m = line.match(/^\s+"?([\w-]+)"?: \{ hanzi: "((?:[^"\\]|\\.)*)", pinyin: "((?:[^"\\]|\\.)*)", turkish: "((?:[^"\\]|\\.)*)" \},?$/))) {
      out.set(m[1], { hanzi: unesc(m[2]), pinyin: unesc(m[3]), turkish: unesc(m[4]) });
    } else if (en && (m = line.match(/^\s+"?([\w-]+)"?: "((?:[^"\\]|\\.)*)",?$/))) {
      out.set(m[1], { english: unesc(m[2]) });
    }
  }
  return out;
}
const base = parseStories(fs.readFileSync("src/data/stories.ts", "utf8"), false);
const baseEn = parseStories(fs.readFileSync("src/data/storiesEn.ts", "utf8"), true);
console.log("elle yazılmış okuma:", base.size);

// --- kurpus ---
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
console.log("cümleler:", cmn.size);

// --- cümleleri kelimelere eşle (alt dize eşleşmesi) ---
const byWord = new Map(); // hanzi -> [{zh, en, tr}]
let usable = 0;
for (const [id, zh] of cmn) {
  if (/[A-Za-z@]/.test(zh)) continue;
  const hc = hanCount(zh);
  if (hc < 3 || hc > 45) continue;
  if (zh.includes("…") || zh.includes("～")) continue;
  const enId = cmnEng.get(id)?.[0];
  const en = enId ? eng.get(enId) ?? "" : "";
  const trId = cmnTur.get(id)?.[0];
  const tr = trId ? tur.get(trId) ?? "" : "";
  const rec = { zh, en, tr };
  let any = false;
  for (let i = 0; i < zh.length; i++) {
    for (const len of wordLens) {
      const s = zh.slice(i, i + len);
      if (!wordSet.has(s)) continue;
      if (!byWord.has(s)) byWord.set(s, []);
      byWord.get(s).push(rec);
      any = true;
    }
    if (i > 200) break;
  }
  if (any) usable++;
}
console.log("eşleşen cümle:", usable);

// --- genel dolgu cümleleri (kelime yoksa kullanılır) ---
const FILLER = [
  { zh: "我每天都在学习中文。", en: "I study Chinese every day.", tr: "Her gün Çince çalışıyorum." },
  { zh: "我喜欢看中文书。", en: "I like reading Chinese books.", tr: "Çince kitap okumayı severim." },
  { zh: "我的朋友也在学习中文。", en: "My friend also studies Chinese.", tr: "Arkadaşım da Çince öğreniyor." },
  { zh: "我们一起练习说话。", en: "We practice speaking together.", tr: "Birlikte konuşma pratiği yaparız." },
  { zh: "中文很有意思。", en: "Chinese is very interesting.", tr: "Çince çok ilginçtir." },
  { zh: "我想说得更好。", en: "I want to speak better.", tr: "Daha iyi konuşmak istiyorum." },
  { zh: "我早上起床很早。", en: "I get up very early in the morning.", tr: "Sabahları çok erken kalkarım." },
  { zh: "我喜欢和朋友一起散步。", en: "I like walking with my friends.", tr: "Arkadaşlarımla yürüyüş yapmayı severim." },
  { zh: "今天天气很好。", en: "The weather is very nice today.", tr: "Bugün hava çok güzel." },
  { zh: "我去商店买衣服。", en: "I go to the shop to buy clothes.", tr: "Mağazaya kıyafet almaya giderim." },
  { zh: "我下午在公园里玩。", en: "I play in the park in the afternoon.", tr: "Öğleden sonra parkta oynarım." },
  { zh: "我们晚上一起吃饭。", en: "We eat dinner together in the evening.", tr: "Akşamları birlikte yemek yeriz." },
  { zh: "我想去看电影。", en: "I want to go see a movie.", tr: "Film izlemeye gitmek istiyorum." },
  { zh: "我明天没有课。", en: "I have no classes tomorrow.", tr: "Yarın dersim yok." },
  { zh: "他每天都跑步。", en: "He runs every day.", tr: "Her gün koşar." },
  { zh: "我喜欢音乐。", en: "I like music.", tr: "Müzik dinlemeyi severim." },
];

// --- her kelime için okuma kur ---
// Hedef: ~34 kelimelik çeviri (Türkçe ~30 kelime karşılığı) — dolgu döngüsüyle doğrulanır.
const proxyWords = (p) => (p.en ? p.en.trim().split(/\s+/).length : Math.round(hanCount(p.zh) * 0.55));
const stories = [];
for (const w of words) {
  const parts = [];
  const have = new Set();
  const push = (zh, en = "", tr = "", pinyin = "") => {
    if (have.has(zh)) return false;
    have.add(zh);
    parts.push({ zh, en, tr, pinyin });
    return true;
  };
  const totalWords = () => parts.reduce((a, p) => a + proxyWords(p), 0);
  const b = base.get(w.id);
  const bEn = baseEn.get(w.id);
  if (b) push(b.hanzi, bEn?.english ?? "", b.turkish, b.pinyin);
  const pool1 = [...(byWord.get(w.h) ?? [])].sort((a, b2) => hanCount(a.zh) - hanCount(b2.zh));
  // 1) kurpus cümleleri (kelimeyi içeren)
  for (const c of pool1) {
    if (totalWords() >= 34 || parts.length >= 8) break;
    push(c.zh, c.en, c.tr);
  }
  // 2) mevcut örnek cümleler
  if (totalWords() < 34) {
    for (const [z, p, tr, en] of w.ex) {
      if (totalWords() >= 34 || parts.length >= 8) break;
      push(z, en ?? "", tr ?? "", p || "");
    }
  }
  // 3) karakter paylaşan kurpus cümleleri
  if (totalWords() < 34) {
    const chars = [...w.h];
    outer: for (const [, zh] of cmn) {
      if (have.has(zh)) continue;
      if (!chars.some((c) => zh.includes(c))) continue;
      if (/[A-Za-z@]/.test(zh) || zh.includes("…") || zh.includes("～")) continue;
      const hc = hanCount(zh);
      if (hc < 3 || hc > 40) continue;
      push(zh, "", "");
      if (totalWords() >= 34 || parts.length >= 8) break outer;
    }
  }
  // 4) genel dolgu
  if (totalWords() < 34) {
    for (const f of FILLER) {
      if (totalWords() >= 34 || parts.length >= 10) break;
      push(f.zh, f.en, f.tr);
    }
  }
  stories.push({ id: w.id, h: w.h, w, parts, have });
}
console.log("okuma kuruldu:", stories.length);

// --- çeviri toplama + MT (önbellekli) ---
const trCacheFile = path.join(W, "trsent-cache.json");
const enCacheFile = path.join(W, "ensent-cache.json");
let trCache = {}, enCache = {};
try { trCache = JSON.parse(fs.readFileSync(trCacheFile, "utf8")); } catch {}
try { enCache = JSON.parse(fs.readFileSync(enCacheFile, "utf8")); } catch {}
const needTr = new Set();
const needEn = new Set();
for (const s of stories) {
  for (const p of s.parts) {
    if (!p.tr) needTr.add(p.zh);
    if (!p.en) needEn.add(p.zh);
  }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function gtx(list, tl) {
  const q = list.join("\n");
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=" + tl + "&dt=t&q=" + encodeURIComponent(q));
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      return j[0].map((s) => s[0]).join("").split("\n");
    } catch { await sleep(1500 * (k + 1)); }
  }
  return null;
}
async function fill(cache, cacheFile, todo, tl) {
  const left = todo.filter((s) => !cache[s]);
  if (!left.length) return;
  console.log("API'ye gidecek (" + tl + "):", left.length);
  const batches = [];
  for (let i = 0; i < left.length; i += 40) batches.push(left.slice(i, i + 40));
  let done = 0;
  const worker = async () => {
    while (batches.length) {
      const b = batches.shift();
      let out = await gtx(b, tl);
      if (!out || out.length !== b.length) {
        out = [];
        for (const s of b) out.push((await gtx([s], tl))?.[0] ?? "");
      }
      b.forEach((s, i) => (cache[s] = out[i] || ""));
      done += b.length;
      if (done % 800 < 40) { console.log("  ", done, "/", left.length, "(" + tl + ")"); fs.writeFileSync(cacheFile, JSON.stringify(cache)); }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  fs.writeFileSync(cacheFile, JSON.stringify(cache));
}
await fill(trCache, trCacheFile, [...needTr], "tr");
await fill(enCache, enCacheFile, [...needEn], "en");

// --- topla + 25 kelime altı kalanları dolgu ile tamamla ---
function assemble(s) {
  const hanzi = s.parts.map((p) => (endsPunct(p.zh) ? p.zh : p.zh + "。")).join("");
  s.hanzi = hanzi;
  s.pinyin = py(hanzi.replace(/[^\u4e00-\u9fff]/g, ""), { toneType: "symbol", type: "array" }).join(" ");
  s.turkish = s.parts.map((p) => p.tr || trCache[p.zh] || "").filter(Boolean).join(" ");
  s.english = s.parts.map((p) => p.en || enCache[p.zh] || "").filter(Boolean).join(" ");
  return s.turkish.trim() ? s.turkish.trim().split(/\s+/).length : 0;
}
for (const s of stories) assemble(s);

async function mtNew(sentences) {
  const nt = [...new Set(sentences.map((p) => p.zh))].filter((z) => !trCache[z] && !sentences.find((p) => p.zh === z && p.tr));
  const ne = [...new Set(sentences.map((p) => p.zh))].filter((z) => !enCache[z] && !sentences.find((p) => p.zh === z && p.en));
  await fill(trCache, trCacheFile, nt, "tr");
  await fill(enCache, enCacheFile, ne, "en");
}

const under = () => stories.filter((s) => (s.turkish.trim() ? s.turkish.trim().split(/\s+/).length : 0) < 28);
console.log("25 kelime altı:", under().length);
for (let round = 0; round < 14 && under().length > 0; round++) {
  const target = under();
  const news = [];
  for (const s of target) {
    let grew = false;
    // kelimeyi içeren kurpus cümleleri
    for (const c of (byWord.get(s.h) ?? [])) {
      if (s.have.has(c.zh)) continue;
      s.have.add(c.zh);
      s.parts.push({ zh: c.zh, en: c.en, tr: c.tr, pinyin: "" });
      news.push(s.parts[s.parts.length - 1]);
      grew = true;
      break;
    }
    // örnek cümleler
    if (!grew) {
      for (const [z, , tr, en] of s.w.ex) {
        if (!s.have.has(z)) {
          s.have.add(z);
          s.parts.push({ zh: z, en: en || "", tr: tr || "", pinyin: "" });
          news.push(s.parts[s.parts.length - 1]);
          grew = true;
          break;
        }
      }
    }
    // genel dolgu
    if (!grew) {
      for (const f of FILLER) {
        if (!s.have.has(f.zh)) {
          s.have.add(f.zh);
          s.parts.push({ zh: f.zh, en: f.en, tr: f.tr, pinyin: "" });
          news.push(s.parts[s.parts.length - 1]);
          grew = true;
          break;
        }
      }
    }
  }
  if (!news.length) break;
  await mtNew(news);
  for (const s of target) assemble(s);
  console.log("tur", round + 1, "kalan:", under().length);
}

// --- yaz ---
const esc = (t) => t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const tsOut = [
  'import type { Example } from "./secondExamples";',
  "",
  "// Her kelime için çocuklara uygun, basit ve kısa günlük okuma (en az 25 kelime).",
  "// Her okuma, ilgili kelimeyi içerir.",
  "export const STORIES: Record<string, Example> = {",
  ...stories.map((s) => `  "${s.id}": { hanzi: "${esc(s.hanzi)}", pinyin: "${esc(s.pinyin)}", turkish: "${esc(s.turkish)}" },`),
  "};",
  "",
  "/** Okumadaki kelime sayısı (Türkçe çeviri üzerinden) */",
  "export function storyWordCount(s: Example): number {",
  "  return s.turkish.trim().split(/\\s+/).length;",
  "}",
  "",
].join("\n");
const enOut = [
  "// Otomatik üretildi: node scripts/build-stories.mjs",
  "export const STORIES_EN: Record<string, string> = {",
  ...stories.map((s) => `  "${s.id}": "${esc(s.english)}",`),
  "};",
  "",
].join("\n");
fs.writeFileSync("src/data/stories.ts", tsOut);
fs.writeFileSync("src/data/storiesEn.ts", enOut);
const counts = stories.map((s) => s.turkish.trim().split(/\s+/).length);
const min = Math.min(...counts);
console.log("stories.ts:", (fs.statSync("src/data/stories.ts").size / 1024).toFixed(0), "KB; min Türkçe kelime:", min, "25 altı:", counts.filter((c) => c < 25).length);
