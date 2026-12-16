// Pinyin hecelerinin (tonsuz) listesini üretir -> src/lib/pinyinSyllables.ts
import { pinyin } from "pinyin-pro";
import fs from "node:fs";

const chars = new Set();
for (let i = 1; i <= 6; i++) {
  const d = JSON.parse(fs.readFileSync(`public/data/hsk${i}.json`, "utf8"));
  const arr = Array.isArray(d) ? d : d.words ?? Object.values(d);
  for (const w of arr) {
    const h = Array.isArray(w) ? w[0] : w.h ?? w.hanzi;
    if (typeof h === "string") for (const c of h) if (/[\u4e00-\u9fff]/.test(c)) chars.add(c);
  }
}
// Cümlelerde geçen karakterler
for (let i = 1; i <= 6; i++) {
  const d = JSON.parse(fs.readFileSync(`public/data/hsk${i}.json`, "utf8"));
  const arr = Array.isArray(d) ? d : d.words ?? Object.values(d);
  for (const w of arr) {
    const ex = Array.isArray(w) ? w.find(Array.isArray) : w.ex;
    if (Array.isArray(ex)) for (const e of ex) for (const c of String(e[0])) if (/[\u4e00-\u9fff]/.test(c)) chars.add(c);
  }
}
const set = new Set(["r", "er"]);
for (const c of chars) {
  const s = pinyin(c, { toneType: "none", multiple: true, type: "array" });
  for (const x of Array.isArray(s) ? s : [s]) for (const y of String(x).split(/\s+/)) if (y) set.add(y.replace(/ü/g, "v"));
}
const list = [...set].filter((x) => /^[a-z]+$/.test(x)).sort();
fs.writeFileSync(
  "src/lib/pinyinSyllables.ts",
  `// Otomatik üretildi: scripts/build-syllables.mjs\nexport const SYLLABLES = new Set<string>(${JSON.stringify(list)});\n`
);
console.log(chars.size, "chars", list.length, "syllables");
