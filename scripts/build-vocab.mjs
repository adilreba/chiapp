// HSK 1-6 (HSK 2.0, 4991 kelime) sözlüğünü üretir -> public/data/hsk{1..6}.json
// Kaynaklar (.work/ altına indirilmiş):
//   hsk.json                : drkameleon/complete-hsk-vocabulary
//   *_sentences / *.tsv     : Tatoeba (cmn, tur, eng) cümle ve bağlantı dosyaları
// Türkçe karşılıklar: elle yazılan 120 kelime korunur, diğerleri Google çeviri (gtx) ile İngilizceden üretilir.
// Kullanım: node scripts/build-vocab.mjs
import fs from "node:fs";
import path from "node:path";
import { pinyin as py } from "pinyin-pro";

const W = ".work";
const OUT = "public/data";
fs.mkdirSync(OUT, { recursive: true });

// ---------- 1) HSK verisi ----------
const raw = JSON.parse(fs.readFileSync(`${W}/hsk.json`, "utf8"));
const byHanzi = new Map();
for (const e of raw) {
  const lv = e.l.filter((x) => /^o[1-6]$/.test(x)).map((x) => +x[1]);
  if (!lv.length) continue;
  const level = Math.min(...lv);
  if (byHanzi.has(e.s)) continue;
  byHanzi.set(e.s, { hanzi: e.s, level, pos: e.p || [], forms: e.f || [], q: e.q || 0 });
}
console.log("HSK 2.0 kelime:", byHanzi.size);

// ---------- 2) Elle yazılmış (curated) kelimeler ----------
const wordsSrc = fs.readFileSync("src/data/words.ts", "utf8");
const secondSrc = fs.readFileSync("src/data/secondExamples.ts", "utf8");
const second = {};
for (const m of secondSrc.matchAll(/(w\d+): \{ hanzi: "([^"]+)", pinyin: "([^"]+)", turkish: "([^"]+)" \}/g))
  second[m[1]] = [m[2], m[3], m[4]];
const curated = new Map();
for (const m of wordsSrc.matchAll(
  /id: "(w\d+)", hanzi: "([^"]+)", pinyin: "([^"]+)", turkish: "([^"]+)", level: (\d), category: "([^"]+)", exampleHanzi: "([^"]+)", examplePinyin: "([^"]+)", exampleTurkish: "([^"]+)"/g
)) {
  curated.set(m[2], {
    id: m[1], hanzi: m[2], pinyin: m[3], turkish: m[4], level: +m[5], category: m[6],
    ex: [[m[7], m[8], m[9]], ...(second[m[1]] ? [second[m[1]]] : [])],
  });
}
console.log("curated:", curated.size);

// ---------- 3) Tatoeba ----------
const readTsv = (f) => fs.readFileSync(`${W}/${f}`, "utf8").split("\n").filter(Boolean).map((l) => l.split("\t"));
const TRAD = new Set("們個這說時會學對過發為國來還見現點開問間長與從邊經書語話麼樣裡買賣讓謝歲電車飛頭長東馬鳥魚貓龍門聽讀寫愛親聲氣廣處備師幾極終給當總網號麗體機關讓許變該請課熱氣兒導願歡戲識藥親顏樂難題難場報紙擔鐘錢鐵銀隨雖雙雞離雲響項顧飯館鄉鬧".split(""));
const cmn = new Map();
for (const [id, , t] of readTsv("cmn_sentences.tsv")) {
  if ([...t].some((c) => TRAD.has(c))) continue;
  cmn.set(id, t);
}
const engLinks = new Map();
for (const [a, b] of readTsv("cmn-eng.tsv")) if (!engLinks.has(a)) engLinks.set(a, b);
const turLinks = new Map();
for (const [a, b] of readTsv("cmn-tur.tsv")) if (!turLinks.has(a)) turLinks.set(a, b);
const needEng = new Set(engLinks.values());
const needTur = new Set(turLinks.values());
const eng = new Map();
const tur = new Map();
for (const l of fs.readFileSync(`${W}/eng_sentences.tsv`, "utf8").split("\n")) {
  const [id, , t] = l.split("\t");
  if (needEng.has(id)) eng.set(id, t);
}
for (const l of fs.readFileSync(`${W}/tur_sentences.tsv`, "utf8").split("\n")) {
  const [id, , t] = l.split("\t");
  if (needTur.has(id)) tur.set(id, t);
}
// çevirisi olan cümleler
const sents = [];
for (const [id, t] of cmn) {
  const en = eng.get(engLinks.get(id));
  const tr = tur.get(turLinks.get(id));
  if (!/^[\u4e00-\u9fff，。！？、；：“”‘’… ]+$/.test(t)) continue; // Latin/rakam içermeyen temiz cümleler
  const hz = [...t].filter((c) => /[\u4e00-\u9fff]/.test(c));
  if (hz.length < 3 || hz.length > 28) continue;
  sents.push({ id, t, hz: hz.length, en, tr });
}
console.log("kullanılabilir cümle:", sents.length);

// HSK karakter kümesi
const vocabChars = new Set();
for (const h of byHanzi.keys()) for (const c of h) vocabChars.add(c);
for (const h of curated.keys()) for (const c of h) vocabChars.add(c);

const seg = new Intl.Segmenter("zh", { granularity: "word" });
const segCache = new Map();
const tokens = (t) => {
  if (!segCache.has(t)) segCache.set(t, new Set([...seg.segment(t)].map((s) => s.segment)));
  return segCache.get(t);
};

// ---------- 4) Kelime başına cümle seç ----------
const SENSITIVE = /死|杀|癌|去世|强奸|自杀|毒品|性交|色情|战争|恐怖|炸弹|枪|尸|葬|血|监狱|犯罪|逝世|妓|裸|醉|酒鬼|打人|暴力/;
const usedSent = new Map(); // cümle kaç kelimede kullanıldı
const picks = new Map();
const entries = [...byHanzi.values()].sort((a, b) => a.level - b.level);
for (const w of entries) {
  const cands = [];
  for (const s of sents) {
    if (!s.t.includes(w.hanzi)) continue;
    if (SENSITIVE.test(s.t) && !SENSITIVE.test(w.hanzi)) continue; // çocuklara/öğrencilere uygun olmayan içerik
    const unknown = [...s.t].filter((c) => /[\u4e00-\u9fff]/.test(c) && !vocabChars.has(c)).length;
    let score = -Math.abs(s.hz - 9) * 0.35 - unknown * 2 + (s.tr ? 4 : s.en ? 0 : -3) - (usedSent.get(s.id) || 0) * 3;
    if (w.hanzi.length === s.hz) score -= 3; // cümle sadece kelimenin kendisi
    cands.push({ s, score });
  }
  cands.sort((a, b) => b.score - a.score);
  const top = cands.slice(0, 25);
  for (const c of top) if (tokens(c.s.t).has(w.hanzi)) c.score += 7;
  top.sort((a, b) => b.score - a.score);
  const chosen = top.slice(0, 2).map((c) => c.s);
  chosen.forEach((s) => usedSent.set(s.id, (usedSent.get(s.id) || 0) + 1));
  picks.set(w.hanzi, chosen);
}
console.log("cümlesi olan kelime:", [...picks.values()].filter((p) => p.length).length, "/", picks.size);

// ---------- 5) Çeviri (gtx) ----------
const CACHE_F = `${W}/tr-cache.json`;
const cache = fs.existsSync(CACHE_F) ? JSON.parse(fs.readFileSync(CACHE_F, "utf8")) : {};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function gtx(list, sl = "en", tl = "tr") {
  const q = list.join("\n");
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl="+sl+"&tl="+tl+"&dt=t&q=" + encodeURIComponent(q));
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      return j[0].map((s) => s[0]).join("").split("\n");
    } catch {
      await sleep(1500 * (k + 1));
    }
  }
  return null;
}
const ck = (s, tl) => (tl === "en" ? "E|" + s : s);
async function translateAll(strs, sl = "en", tl = "tr") {
  const todo = [...new Set(strs)].filter((s) => s && cache[ck(s, tl)] === undefined);
  console.log("çevrilecek:", todo.length);
  const B = 40;
  const batches = [];
  for (let i = 0; i < todo.length; i += B) batches.push(todo.slice(i, i + B));
  let done = 0;
  const worker = async () => {
    while (batches.length) {
      const b = batches.shift();
      let out = await gtx(b, sl, tl);
      if (!out || out.length !== b.length) {
        out = [];
        for (const s of b) out.push((await gtx([s], sl, tl))?.[0] ?? "");
      }
      b.forEach((s, i) => (cache[ck(s, tl)] = out[i] || ""));
      done += b.length;
      if (done % 400 < B) {
        console.log("  ", done, "/", todo.length);
        fs.writeFileSync(CACHE_F, JSON.stringify(cache));
      }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  fs.writeFileSync(CACHE_F, JSON.stringify(cache));
}

// Kelime anlamı seçimi
function glossOf(w) {
  const ms = [];
  for (const f of w.forms.slice(0, 3))
    for (const m of f.m || []) {
      if (/(surname|variant of|see |abbr\.|erhua variant|also written|used in|Taiwan pr\.|\[|\bCL:)/i.test(m)) continue;
      if (/^CL:/.test(m)) continue;
      const c = m.replace(/\s*\((?:[^()]*)\)/g, "").replace(/\s+/g, " ").trim();
      if (c && c.length <= 45 && !ms.includes(c)) ms.push(c);
      if (ms.length >= 3) break;
    }
  if (!ms.length) for (const f of w.forms.slice(0, 1)) for (const m of (f.m || []).slice(0, 1)) ms.push(m.slice(0, 60));
  return ms;
}

const allEnglish = [];
for (const w of entries) {
  if (curated.has(w.hanzi)) continue;
  w.gloss = glossOf(w);
  allEnglish.push(w.gloss.join("; "));
}
const allZh = [];
for (const p of picks.values()) for (const s of p) { if (!s.tr && s.en) allEnglish.push(s.en); else if (!s.tr) allZh.push(s.t); }
await translateAll(allEnglish);
await translateAll(allZh, "zh-CN");
// İngilizce: Tatoeba'da İngilizce çevirisi olmayan cümleler, elle yazılan örnekler ve İngilizcesi olmayan kelimeler
const needEn = [];
for (const p of picks.values()) for (const s of p) if (!s.en) needEn.push(s.t);
for (const c of curated.values()) for (const e of c.ex) needEn.push(e[0]);
await translateAll(needEn, "zh-CN", "en");
const needEnWord = [];
for (const c of curated.values()) needEnWord.push(c.turkish);
await translateAll(needEnWord, "tr", "en");

// ---------- 6) Çıktı ----------
const POS_TR = { n: "İsim", v: "Fiil", a: "Sıfat", d: "Zarf", m: "Sayı", q: "Ölçü sözcüğü", r: "Zamir", p: "Edat", c: "Bağlaç", u: "Edat/Parçacık", t: "Zaman", f: "Yön", s: "Yer", i: "Deyim", l: "Deyim", y: "Edat/Parçacık", e: "Ünlem", o: "Ünlem", w: "Diğer", b: "Sıfat", j: "Kısaltma", h: "Diğer", k: "Diğer", g: "Diğer", x: "Diğer", z: "Diğer" };
const posTr = (p) => {
  const first = (p && p[0]) || "x";
  return POS_TR[first[0]] || "Diğer";
};
const pinyinSent = (t) =>
  [...seg.segment(t)]
    .map((x) =>
      /[\u4e00-\u9fff]/.test(x.segment)
        ? py(x.segment, { toneType: "symbol", type: "array" }).join("")
        : x.segment.trim()
    )
    .filter(Boolean)
    .join(" ")
    .replace(/\s+([，。！？、；：”’…])/g, "$1")
    .replace(/([“‘])\s+/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
function cleanTr(tr, gloss) {
  const toCount = gloss.filter((g) => /^to /i.test(g)).length;
  let parts = tr.toLowerCase().split(/\s*;\s*/);
  if (toCount) parts = parts.map((x) => x.replace(/\s+için$/, "").replace(/\s+için,/g, ","));
  parts = parts.filter((x, i) => x && parts.indexOf(x) === i);
  return parts.slice(0, 3).join("; ");
}
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

const curEx = (c) => c.ex.map((e) => [e[0], e[1], e[2], cache["E|" + e[0]] || ""]);
const perLevel = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
const seenCurated = new Set();
let counter = {};
for (const w of entries) {
  const c = curated.get(w.hanzi);
  const sents2 = picks.get(w.hanzi) || [];
  const exs = sents2
    .map((s) => [s.t, pinyinSent(s.t), cap(s.tr || (s.en ? cache[s.en] : cache[s.t]) || ""), s.en || cache["E|" + s.t] || ""])
    .filter((x) => x[2]);
  counter[w.level] = (counter[w.level] || 0) + 1;
  const eng1 = glossOf(w);
  const o = c
    ? { id: c.id, h: w.hanzi, p: c.pinyin, t: c.turkish, e: eng1.join("; ") || cache["E|" + c.turkish] || "", l: w.level, c: c.category, pos: posTr(w.pos), ex: curEx(c) }
    : {
        id: `h${w.level}-${String(counter[w.level]).padStart(4, "0")}`,
        h: w.hanzi,
        p: w.forms[0]?.i?.y || py(w.hanzi, { toneType: "symbol" }),
        t: cleanTr(cache[w.gloss.join("; ")] || w.gloss.join("; "), w.gloss),
        e: eng1.join("; "),
        l: w.level,
        c: posTr(w.pos),
        pos: posTr(w.pos),
        ex: exs,
      };
  // Fotoğraf sorgusu: ilk uygun (tek/iki sözcüklü) İngilizce karşılık; yalnızca isim ve fiiller
  const posKey = (w.pos[0] || "")[0] || "";
  if (posKey === "n" || posKey === "v") {
    for (const g of eng1.slice(0, 2)) {
      const m = g.replace(/^(a |an |the )/i, "");
      const verb = /^to [a-z]+$/i.test(m);
      if ((verb && posKey === "v") || (!verb && /^[a-z][a-z' -]{2,28}$/i.test(m) && !/^to /i.test(m))) {
        o.ph = m;
        break;
      }
    }
  }
  if (c) seenCurated.add(w.hanzi);
  perLevel[w.level].push(o);
}
// HSK 2.0 listesinde olmayan elle yazılmış kelimeler -> kendi seviyelerinde (en fazla 6) tutulur
for (const [h, c] of curated) {
  if (seenCurated.has(h)) continue;
  console.log("HSK listesinde yok, elle kelime korunuyor:", h, c.level);
  perLevel[Math.min(6, c.level)].push({ id: c.id, h, p: c.pinyin, t: c.turkish, e: cache["E|" + c.turkish] || "", l: Math.min(6, c.level), c: c.category, pos: "", ex: curEx(c) });
}
for (const lv of Object.keys(perLevel)) {
  fs.writeFileSync(path.join(OUT, `hsk${lv}.json`), JSON.stringify(perLevel[lv]));
  const noEx = perLevel[lv].filter((x) => x.ex.length === 0).length;
  const one = perLevel[lv].filter((x) => x.ex.length === 1).length;
  console.log(`HSK ${lv}: ${perLevel[lv].length} kelime | 0 cümle: ${noEx} | 1 cümle: ${one}`);
}
