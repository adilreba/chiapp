// Kelime kartları için Wikipedia fotoğraflarını önceden toplar -> public/data/photos.json
// Kullanım: node scripts/build-photos.mjs   (HSK JSON'ları önce build-vocab.mjs ile üretilmiş olmalı)
import fs from "node:fs";

const UA = { "User-Agent": "ChiApp/1.0 (language learning app; contact: local)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const queries = new Set();
for (let l = 1; l <= 6; l++)
  for (const w of JSON.parse(fs.readFileSync(`public/data/hsk${l}.json`, "utf8"))) if (w.ph) queries.add(w.ph);
console.log("sorgu:", queries.size);

function gerunds(verb) {
  const out = [verb + "ing"];
  if (verb.endsWith("e")) out.unshift(verb.slice(0, -1) + "ing");
  if (/[^aeiou][aeiou][^aeiouwxy]$/.test(verb)) out.unshift(verb + verb.slice(-1) + "ing");
  return out;
}
function candidates(q) {
  const verb = q.match(/^to ([a-z]+)$/i);
  const list = verb ? gerunds(verb[1].toLowerCase()) : [q.replace(/^(a|an|the) /i, "")];
  return list.map((t) => t.charAt(0).toUpperCase() + t.slice(1));
}

const allTitles = new Set();
const qToTitles = new Map();
for (const q of queries) {
  const c = candidates(q);
  qToTitles.set(q, c);
  c.forEach((t) => allTitles.add(t));
}

const CACHE = ".work/photo-cache.json";
const done = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, "utf8")) : {}; // title -> {u,t} | null
const found = new Map(Object.entries(done).filter(([, v]) => v));
const titles = [...allTitles].filter((t) => !(t in done));
console.log("işlenecek başlık:", titles.length);
for (let i = 0; i < titles.length; i += 40) {
  const batch = titles.slice(i, i + 40);
  const url =
    "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=pageimages|pageprops&piprop=thumbnail&pithumbsize=640&ppprop=disambiguation&titles=" +
    encodeURIComponent(batch.join("|"));
  let j = null;
  for (let k = 0; k < 5 && !j; k++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) j = await r.json();
    else await sleep(2000 * (k + 1));
  }
  if (!j) {
    console.log("batch başarısız", i);
    continue;
  }
  const norm = new Map((j.query.normalized || []).map((x) => [x.from, x.to]));
  const redir = new Map((j.query.redirects || []).map((x) => [x.from, x.to]));
  const byTitle = new Map(Object.values(j.query.pages || {}).map((p) => [p.title, p]));
  for (const t of batch) {
    let r = norm.get(t) ?? t;
    r = redir.get(r) ?? r;
    const p = byTitle.get(r);
    // yönlendirme anlam kaymasına yol açar (örn. Hoping -> Heping County): yalnızca aynı başlıkları kabul et
    if (r.toLowerCase() !== t.toLowerCase()) {
      done[t] = null;
      continue;
    }
    if (!p || p.pageprops?.disambiguation !== undefined || !p.thumbnail?.source || /\.svg\.png|\.svg\//i.test(p.thumbnail.source)) {
      done[t] = null;
      continue;
    }
    const u = p.thumbnail.source.split("?")[0];
    found.set(t, { u, t: p.title });
    done[t] = { u, t: p.title };
  }
  fs.writeFileSync(CACHE, JSON.stringify(done));
  process.stdout.write(`\r${Math.min(i + 40, titles.length)}/${titles.length}`);
  await sleep(600);
}
console.log();

const out = {};
for (const [q, cs] of qToTitles) {
  for (const c of cs) {
    const f = found.get(c);
    if (f) {
      out[q] = [f.u, f.t];
      break;
    }
  }
}
fs.writeFileSync("public/data/photos.json", JSON.stringify(out));
console.log("fotoğraf bulunan sorgu:", Object.keys(out).length, "/", queries.size);
