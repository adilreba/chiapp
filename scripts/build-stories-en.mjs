// Kısa Okuma hikâyelerinin İngilizce çevirisini üretir -> src/data/storiesEn.ts
import fs from "node:fs";
const src = fs.readFileSync("src/data/stories.ts", "utf8");
const items = [...src.matchAll(/(w\d+): \{ hanzi: "([^"]+)"/g)].map((m) => [m[1], m[2]]);
const out = {};
async function tr(list) {
  const q = list.join("\n");
  for (let k = 0; k < 4; k++) {
    try {
      const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=en&dt=t&q=" + encodeURIComponent(q));
      if (!r.ok) throw new Error(r.status);
      const j = await r.json();
      return j[0].map((s) => s[0]).join("").split("\n");
    } catch {
      await new Promise((r) => setTimeout(r, 1500 * (k + 1)));
    }
  }
  return null;
}
for (let i = 0; i < items.length; i += 20) {
  const b = items.slice(i, i + 20);
  let res = await tr(b.map((x) => x[1]));
  if (!res || res.length !== b.length) {
    res = [];
    for (const x of b) res.push((await tr([x[1]]))?.[0] ?? "");
  }
  b.forEach((x, k) => (out[x[0]] = res[k]));
}
const body = Object.entries(out).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},`).join("\n");
fs.writeFileSync("src/data/storiesEn.ts", `// Otomatik üretildi: node scripts/build-stories-en.mjs\nexport const STORIES_EN: Record<string, string> = {\n${body}\n};\n`);
console.log("hikâye:", Object.keys(out).length);
