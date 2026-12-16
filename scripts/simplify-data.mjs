// Örnek cümlelerde kalan geleneksel (Traditional) karakterleri basitleştirir (CC-CEDICT eşlemesi).
import fs from "node:fs";
const map = new Map(); const amb = new Set(); const simpChars = new Set();
for (const line of fs.readFileSync(".work/cedict_ts.u8", "utf8").split(/\r?\n/)) {
  const m = /^(\S+) (\S+) \[/.exec(line);
  if (!m || line[0] === "#") continue;
  const [t, s] = [[...m[1]], [...m[2]]];
  for (const c of s) simpChars.add(c);
  if (t.length !== s.length) continue;
  t.forEach((c, i) => {
    if (c === s[i]) return;
    if (map.has(c) && map.get(c) !== s[i]) amb.add(c);
    else map.set(c, s[i]);
  });
}
const simp = (str) => [...str].map((c) => (map.has(c) && !amb.has(c) && !simpChars.has(c) ? map.get(c) : c)).join("");
let changed = 0;
for (let l = 1; l <= 6; l++) {
  const f = `public/data/hsk${l}.json`;
  const arr = JSON.parse(fs.readFileSync(f, "utf8"));
  for (const w of arr) {
    for (const e of w.ex || []) { const n = simp(e[0]); if (n !== e[0]) { changed++; e[0] = n; } }
    const h = simp(w.h); if (h !== w.h) { console.log("kelime geleneksel:", w.h); }
  }
  fs.writeFileSync(f, JSON.stringify(arr));
}
console.log("düzeltilen cümle:", changed, "belirsiz:", [...amb].join(""));
