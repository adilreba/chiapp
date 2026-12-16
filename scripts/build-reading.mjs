// Okuma içeriğini (pinyin dahil) public/data/reading.json dosyasına yazar.
// Kullanım: node scripts/build-reading.mjs
import fs from "node:fs";
import { pinyin as py } from "pinyin-pro";
import { PASSAGES, POEMS } from "./reading-source.mjs";
import { EN } from "./reading-en.mjs";
import { HSK1_A } from "./reading-hsk1-a.mjs";
import { HSK1_B } from "./reading-hsk1-b.mjs";
import { HSK1_C } from "./reading-hsk1-c.mjs";
import { HSK2_4 } from "./reading-hsk2-4.mjs";
import { HSK5_7 } from "./reading-hsk5-7.mjs";
import { EXTRA_2_3 } from "./reading-extra-2.mjs";
import { EXTRA_4_7 } from "./reading-extra-3.mjs";

const missing = [];
const en = (k) => {
  if (EN[k] === undefined) missing.push(k);
  return EN[k] ?? "";
};

import { segment } from "../src/lib/segment.mjs";
const isHan = (s) => /[\u4e00-\u9fff]/.test(s);
const LEX = JSON.parse(fs.readFileSync("public/data/lex.json", "utf8"));

/** Kelime bazlı token: [çince, pinyin] — sözlük tabanlı bölütleme (scripts/build-lex.mjs), cümle bağlamlı pinyin */
function wordTokens(text) {
  const parts = segment(text, LEX);
  const syl = py(text.replace(/[^\u4e00-\u9fff]/g, ""), { toneType: "symbol", type: "array" });
  let k = 0;
  return parts.map((w) => {
    if (!isHan(w)) return [w, ""];
    const n = [...w].length;
    const p = syl.slice(k, k + n).join("");
    k += n;
    return [w, p];
  });
}
/** Karakter bazlı token (şiir) */
function charTokens(text) {
  const arr = py(text, { toneType: "symbol", type: "array" });
  const chars = [...text];
  if (arr.length !== chars.length) throw new Error("pinyin uzunluğu uyuşmuyor: " + text);
  return chars.map((c, i) => [c, isHan(c) ? arr[i] : ""]);
}
const plain = (t) => t.map((x) => x[0]).join("");

/* Eski parçaların kategorisi */
const OLD_CAT = { r01: "Giyim", r02: "Hikâye", r03: "Yemek", r04: "Alışveriş", r05: "Sinema", r06: "Doğa", r07: "Uygulama", r08: "Yemek", r09: "Nasihat" };

/* Eski parçaların tam seviyesi (HSK 1 … 7) */
const OLD_BAND = { r01: "HSK 2", r02: "HSK 2", r03: "HSK 2", r04: "HSK 3", r05: "HSK 3", r06: "HSK 4", r07: "HSK 5", r08: "HSK 5", r09: "HSK 6" };

const oldPassages = PASSAGES.map((p) => ({
  id: p.id,
  band: OLD_BAND[p.id] ?? p.band,
  cat: OLD_CAT[p.id] ?? "Hikâye",
  emoji: p.emoji,
  title: wordTokens(p.title),
  titleTr: p.titleTr,
  titleEn: en(p.title),
  sents: p.sents.map(([z, tr]) => ({ z, t: wordTokens(z), tr, en: en(z) })),
  expr: p.expr.map(([z, tr]) => ({ z, p: charTokens(z).map((x) => x[1]).filter(Boolean).join(" "), tr, en: en(z) })),
  quiz: p.quiz.map((q) => ({ ...q, qe: en(q.q), ae: q.a.map(en) })),
}));

/* HSK 1 parçaları: çeviriler kaynak dosyada ([çince, tr, en]); ifadeler otomatik seçilir */
const hanLen = (s) => [...s].filter(isHan).length;
const hsk1Passages = [...HSK1_A, ...HSK1_B, ...HSK1_C, ...HSK2_4, ...HSK5_7, ...EXTRA_2_3, ...EXTRA_4_7].map((p) => {
  const sents = p.sents.map(([z, tr, e]) => ({ z, t: wordTokens(z), tr, en: e }));
  // Atasözü: ifade olarak atasözünün kendisi; diğerleri: en kısa 3 cümle (4-10 karakter), özgün sırada
  let exprSrc;
  if (p.cat === "Atasözü") {
    exprSrc = [{ z: p.title[0], tr: p.title[1], en: p.title[2] }];
  } else {
    const all = sents.map((s, i) => ({ s, i, n: hanLen(s.z) }));
    let pick = all.filter((x) => x.n >= 4 && x.n <= 10 && !/[：:]/.test(x.s.z)).sort((a, b) => a.n - b.n).slice(0, 3);
    // Üst seviyelerde cümleler uzundur: en kısa 3 cümleyi al
    if (pick.length < 2) pick = [...all].sort((a, b) => a.n - b.n).slice(0, 3);
    exprSrc = pick.sort((a, b) => a.i - b.i).map((x) => ({ z: x.s.z, tr: x.s.tr, en: x.s.en }));
  }
  const expr = exprSrc.map((x) => ({
    z: x.z,
    p: wordTokens(x.z).map((t) => t[1]).filter(Boolean).join(" "),
    tr: x.tr,
    en: x.en,
  }));
  return {
    id: p.id,
    band: p.band,
    cat: p.cat,
    emoji: p.emoji,
    title: wordTokens(p.title[0]),
    titleTr: p.title[1],
    titleEn: p.title[2],
    sents,
    expr,
    quiz: [],
  };
});

const lvl = (p) => Number(p.band.replace(/\D/g, ""));
const passages = [...hsk1Passages, ...oldPassages].sort((a, b) => lvl(a) - lvl(b));

const poems = POEMS.map((p) => ({
  id: p.id,
  title: charTokens(p.title),
  titleTr: p.titleTr,
  titleEn: en(p.title),
  author: charTokens(p.author),
  authorTr: p.authorTr,
  authorEn: en(p.author.replace(/\s.*$/, "")),
  gradient: p.gradient,
  lines: p.lines.map(([z, tr]) => ({ z, t: charTokens(z), tr, en: en(z) })),
  items: p.items.map((i) => ({ ...i, en: en(i.z), p: charTokens(i.z).map((x) => x[1]).join("") })),
  cloze: p.cloze,
}));

fs.mkdirSync("public/data", { recursive: true });
if (missing.length) console.log("EKSİK İNGİLİZCE:", missing);
fs.writeFileSync("public/data/reading.json", JSON.stringify({ passages, poems }));
console.log("parça:", passages.length, "şiir:", poems.length);
for (const p of poems) {
  console.log(plain(p.title), "|", p.lines.map((l) => l.t.map((x) => x[1]).filter(Boolean).join(" ")).join(" / "));
}
console.log(passages[3].sents[0].t.map((x) => x[1] || x[0]).join(" "));
