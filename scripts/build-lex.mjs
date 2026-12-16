// Cümle içi kelime sözlüğü (public/data/lex.json) üretir.
// Kaynaklar: ChiApp 5003 kelime (öncelikli) → HSK 2.0 + 3.0 tam liste (.work/hsk.json) → CC-CEDICT.
// Corpus (tüm örnek cümleler, hikâyeler, okuma metinleri) sözlük tabanlı DP ile bölünür;
// kullanılan her kelimeye İngilizce + Türkçe karşılık yazılır. Eksik kalan kelime sayısı raporlanır.
import fs from "node:fs";
import { segment, isHanChar } from "../src/lib/segment.mjs";

const W = ".work";
const cache = JSON.parse(fs.readFileSync(`${W}/tr-cache.json`, "utf8"));

// ---------- kaynaklar ----------
const hsk = JSON.parse(fs.readFileSync(`${W}/hsk.json`, "utf8"));
const hskMap = new Map(hsk.map((x) => [x.s, x]));

const vocab = new Map();
for (let l = 1; l <= 6; l++) for (const w of JSON.parse(fs.readFileSync(`public/data/hsk${l}.json`, "utf8"))) if (!vocab.has(w.h)) vocab.set(w.h, w);

const NUM_VOWELS = "aeiouüv";
function numToMarks(syl) {
  const m = /^([A-Za-z:ü]+?)([1-5])?$/.exec(syl);
  if (!m) return syl;
  let s = m[1].replace(/u:/gi, "ü").replace(/v/g, "ü");
  const t = Number(m[2] || 5);
  if (t === 5) return s;
  const marks = { a: "āáǎà", e: "ēéěè", i: "īíǐì", o: "ōóǒò", u: "ūúǔù", ü: "ǖǘǚǜ", A: "ĀÁǍÀ", E: "ĒÉĚÈ", O: "ŌÓǑÒ" };
  const low = s.toLowerCase();
  let idx = low.indexOf("a");
  if (idx < 0) idx = low.indexOf("e");
  if (idx < 0 && low.includes("ou")) idx = low.indexOf("ou");
  if (idx < 0) {
    for (let i = s.length - 1; i >= 0; i--) if (NUM_VOWELS.includes(low[i])) { idx = i; break; }
  }
  if (idx < 0) return s;
  const ch = s[idx];
  const table = marks[ch] || marks[ch.toLowerCase()];
  if (!table) return s;
  return s.slice(0, idx) + table[t - 1] + s.slice(idx + 1);
}
const cedPinyin = (p) => p.split(" ").map(numToMarks).join("");

// CC-CEDICT
const cedict = new Map(); // simplified -> [{py, defs}]
for (const line of fs.readFileSync(`${W}/cedict_ts.u8`, "utf8").split(/\r?\n/)) {
  if (!line || line[0] === "#") continue;
  const m = /^(\S+) (\S+) \[([^\]]+)\] \/(.+)\/$/.exec(line);
  if (!m) continue;
  const defs = cleanDefs(m[4].split("/"));
  const arr = cedict.get(m[2]) || [];
  arr.push({ py: cedPinyin(m[3]), defs });
  cedict.set(m[2], arr);
}
function cleanDefs(list) {
  const out = [];
  for (let d of list) {
    d = d.replace(/\s*\(CL:[^)]*\)/g, "").replace(/\s*\[[^\]]*\]/g, "").replace(/\s*\|[^\s,;)]*/g, "").trim();
    if (!d) continue;
    if (/^(surname|variant of|old variant|also written|erhua variant|Japanese variant|see |same as|abbr\. for|short for|used in)/i.test(d)) continue;
    if (/^\(?(Cantonese|Taiwan pr\.|dialect|archaic|literary)/i.test(d) && list.length > 1) continue;
    out.push(d.length > 70 ? d.slice(0, 67) + "…" : d);
  }
  return out;
}
const shortEn = (defs) => defs.slice(0, 3).join("; ");

// ---------- corpus ----------
const corpus = new Set();
for (const w of vocab.values()) for (const e of w.ex || []) corpus.add(e[0]);
for (const f of ["src/data/stories.ts", "src/data/secondExamples.ts", "src/data/words.ts"]) {
  for (const m of fs.readFileSync(f, "utf8").matchAll(/hanzi:\s*"([^"]+)"/g)) corpus.add(m[1]);
}
const reading = JSON.parse(fs.readFileSync("public/data/reading.json", "utf8"));
for (const p of reading.passages) {
  corpus.add(p.title.map((t) => t[0]).join(""));
  for (const s of p.sents) corpus.add(s.z);
  for (const e of p.expr) corpus.add(e.z);
  for (const q of p.quiz) { corpus.add(q.q); for (const a of q.a) corpus.add(a); }
}
for (const p of reading.poems) { corpus.add(p.title.map((t) => t[0]).join("")); for (const l of p.lines) corpus.add(l.z); for (const i of p.items) corpus.add(i.z); }
console.log("corpus cümle:", corpus.size);

// ---------- elle düzeltmeler (CEDICT'te anlamlı karşılığı olmayan ad/harf/kısaltmalar) ----------
const OVERRIDES = {
  莉: ["lì", "used in names (e.g. Molly, Emily); jasmine (in 茉莉)", "yabancı adlarda kullanılır (ör. Molly, Emily); yasemin (茉莉'de)"],
  萨: ["sà", "used in transliterated names (e.g. Sami); 菩萨 = bodhisattva", "yabancı adlarda kullanılır (ör. Sami); 菩萨 = bodhisattva"],
  檬: ["méng", "lemon (as in 柠檬)", "limon (柠檬 sözcüğünde)"],
  玛: ["mǎ", "used in transliterated names (e.g. Mary, Maya); agate", "yabancı adlarda kullanılır (ör. Mary, Maya); akik"],
  麟: ["lín", "female qilin (mythical beast)", "dişi qilin (efsanevi yaratık)"],
  杭: ["háng", "short for Hangzhou; to sail", "Hangzhou'nun kısaltması; yelken açmak"],
  杭州: ["Hángzhōu", "Hangzhou (capital of Zhejiang province)", "Hangzhou (Zhejiang eyaletinin başkenti)"],
  体检: ["tǐjiǎn", "physical examination; check-up", "sağlık muayenesi; check-up"],
};

// ---------- aday sözlük (DP için) ----------
// tür 0: HSK tam liste + 5003 kelime; tür 1: yalnızca CEDICT (2-4 karakter; tek karakterler de)
const cand = {};
for (const w of hskMap.keys()) cand[w] = [0];
for (const w of vocab.keys()) cand[w] = [0];
const hasUsefulDef = (w) => (cedict.get(w) || []).some((e) => e.defs.length);
for (const s of corpus) {
  const ch = [...s];
  for (let i = 0; i < ch.length; i++) {
    if (!isHanChar(ch[i])) continue;
    for (let len = 1; len <= 6 && i + len <= ch.length; len++) {
      const w = ch.slice(i, i + len).join("");
      if (!isHanChar(ch[i + len - 1])) break;
      if (!cand[w] && cedict.has(w) && hasUsefulDef(w)) cand[w] = [1];
    }
  }
}
// Bileşik görünse de tek kelime sayılması gerekenler (CEDICT'te var) → çekirdek maliyet
for (const w of ["星期一","星期二","星期三","星期四","星期五","星期六","星期日","星期天","十一月","十二月","一月","二月","三月","四月","五月","六月","七月","八月","九月","十月"]) if (cedict.has(w)) cand[w] = [0];
for (const w of Object.keys(OVERRIDES)) if (!cand[w]) cand[w] = [1];
console.log("aday kelime:", Object.keys(cand).length);

// ---------- bölütle, kullanılan kelimeleri topla ----------
const used = new Map(); // word -> count
const unknown = new Map();
for (const s of corpus) {
  for (const t of segment(s, cand)) {
    if (![...t].some(isHanChar)) continue;
    used.set(t, (used.get(t) || 0) + 1);
    if (!cand[t]) unknown.set(t, (unknown.get(t) || 0) + 1);
  }
}
// Şiirler karakter karakter gösterilir: her karakterin kendi kaydı da olmalı
for (const p of reading.poems) for (const t of [p.title.map((x) => x[0]).join(""), p.author.map((x) => x[0]).join(""), ...p.lines.map((l) => l.z), ...p.items.map((i) => i.z)]) for (const c of t) if (isHanChar(c)) used.set(c, (used.get(c) || 0) + 1);
console.log("kullanılan kelime:", used.size, "bilinmeyen karakter:", unknown.size, [...unknown.keys()].join(""));

// ---------- okunuşlar ----------
const hskReadings = (x) => {
  const seen = new Set();
  const out = [];
  for (const f of x.f) {
    const py = f.i.y.replace(/\s+/g, "");
    const defs = cleanDefs(f.m);
    if (!defs.length || seen.has(py)) continue;
    seen.add(py);
    out.push({ py, en: shortEn(defs) });
  }
  return out;
};
const cedReadings = (w) => {
  const seen = new Set();
  const out = [];
  for (const e of cedict.get(w) || []) {
    if (!e.defs.length || seen.has(e.py)) continue;
    seen.add(e.py);
    out.push({ py: e.py, en: shortEn(e.defs) });
  }
  return out;
};

const lex = {}; // word -> [kind, {py,en,tr?}...]
const needTr = new Set();
for (const w of used.keys()) {
  const kind = cand[w]?.[0] ?? 1;
  const rs = [];
  if (OVERRIDES[w]) { const [py, en, tr] = OVERRIDES[w]; rs.push({ py, en, tr }); }
  const v = vocab.get(w);
  if (v && !rs.length) rs.push({ py: v.p.replace(/\s+/g, ""), en: v.e.split(/\s*;\s*/).slice(0, 3).join("; "), tr: v.t });
  const hx = hskMap.get(w);
  const extra = hx ? hskReadings(hx) : cedReadings(w);
  for (const r of extra) {
    if (rs.some((q) => q.py.toLowerCase() === r.py.toLowerCase())) continue;
    if (rs.length >= 3) break;
    rs.push(r);
  }
  if (!rs.length) for (const r of cedReadings(w).slice(0, 2)) rs.push(r);
  if (!rs.length) { unknown.set(w, 1); continue; }
  for (const r of rs) if (r.tr === undefined) needTr.add(r.en);
  lex[w] = [kind, rs];
}
console.log("sözlüğe girecek:", Object.keys(lex).length, "çevrilecek:", needTr.size);

// ---------- çeviri (gtx) ----------
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function gtx(list) {
  const q = list.join("\n");
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=tr&dt=t&q=" + encodeURIComponent(q));
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      return j[0].map((s) => s[0]).join("").split("\n");
    } catch {
      await sleep(1500 * (k + 1));
    }
  }
  return null;
}
{
  const todo = [...needTr].filter((s) => cache[s] === undefined);
  console.log("API'ye gidecek:", todo.length);
  const batches = [];
  for (let i = 0; i < todo.length; i += 40) batches.push(todo.slice(i, i + 40));
  let done = 0;
  const worker = async () => {
    while (batches.length) {
      const b = batches.shift();
      let out = await gtx(b);
      if (!out || out.length !== b.length) {
        out = [];
        for (const s of b) out.push((await gtx([s]))?.[0] ?? "");
      }
      b.forEach((s, i) => (cache[s] = out[i] || ""));
      done += b.length;
      if (done % 400 < 40) { console.log("  ", done, "/", todo.length); fs.writeFileSync(`${W}/tr-cache.json`, JSON.stringify(cache)); }
    }
  };
  await Promise.all(Array.from({ length: 4 }, worker));
  fs.writeFileSync(`${W}/tr-cache.json`, JSON.stringify(cache));
}

// ---------- yaz ----------
const out = {};
let noTr = 0;
for (const [w, [kind, rs]] of Object.entries(lex)) {
  out[w] = [kind, ...rs.map((r) => {
    const tr = r.tr ?? cache[r.en] ?? "";
    if (!tr) noTr++;
    return [r.py, r.en, tr];
  })];
}
fs.writeFileSync("public/data/lex.json", JSON.stringify(out));
console.log("lex.json:", Object.keys(out).length, "kelime,", (fs.statSync("public/data/lex.json").size / 1024).toFixed(0), "KB; çevirisiz okunuş:", noTr);
console.log("bilinmeyen:", [...unknown.entries()].slice(0, 40));
