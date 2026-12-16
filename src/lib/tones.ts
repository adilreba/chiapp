// Pinyin hecelerini ayırma, ton bulma ve cümleyi kelime kelime hizalama.
import { SYLLABLES } from "./pinyinSyllables";
import { segment, type Lex } from "./segment.mjs";

/** Ton renkleri (Pleco / Hanping tarzı): 1 kırmızı, 2 yeşil, 3 mavi, 4 mor, hafif ton gri */
export const TONE_COLOR: Record<number, string> = {
  1: "#E53935",
  2: "#2E9E4F",
  3: "#1E7AE0",
  4: "#8E24AA",
  5: "#6B7280",
};

export const TONE_INFO: { tone: number; label: string; hint: string; sample: string }[] = [
  { tone: 1, label: "1. ton", hint: "yüksek, düz", sample: "mā" },
  { tone: 2, label: "2. ton", hint: "yükselen", sample: "má" },
  { tone: 3, label: "3. ton", hint: "alçalıp yükselen", sample: "mǎ" },
  { tone: 4, label: "4. ton", hint: "sert düşen", sample: "mà" },
  { tone: 5, label: "Hafif ton", hint: "kısa, vurgusuz", sample: "ma" },
];

const TONED: Record<string, [string, number]> = {};
{
  const rows: [string, string][] = [
    ["a", "āáǎà"],
    ["e", "ēéěè"],
    ["i", "īíǐì"],
    ["o", "ōóǒò"],
    ["u", "ūúǔù"],
    ["v", "ǖǘǚǜ"],
  ];
  for (const [b, s] of rows) [...s].forEach((c, i) => (TONED[c] = [b, i + 1]));
  TONED["ü"] = ["v", 0];
}

export interface Syl {
  /** Ekranda görünecek hece (ton işaretli) */
  py: string;
  tone: number; // 1-5
}

interface Ch {
  orig: string;
  base: string;
  mark: number; // 0 = işaret yok
}

function parseChunk(chunk: string): Syl[] | null {
  const chars: Ch[] = [...chunk.normalize("NFC").toLowerCase()].map((c) => {
    const t = TONED[c];
    return t ? { orig: c, base: t[0], mark: t[1] } : { orig: c, base: c, mark: 0 };
  });
  const n = chars.length;
  const memo = new Map<number, Syl[] | null>();
  const go = (i: number): Syl[] | null => {
    if (i === n) return [];
    if (memo.has(i)) return memo.get(i)!;
    let res: Syl[] | null = null;
    for (let len = Math.min(6, n - i); len >= 1 && !res; len--) {
      const seg = chars.slice(i, i + len);
      const base = seg.map((c) => c.base).join("");
      if (!SYLLABLES.has(base) && !["n", "ng", "m"].includes(base)) continue;
      const marks = seg.filter((c) => c.mark > 0);
      if (marks.length > 1) continue;
      const rest = go(i + len);
      if (!rest) continue;
      res = [{ py: seg.map((c) => c.orig).join(""), tone: marks[0]?.mark ?? 5 }, ...rest];
    }
    memo.set(i, res);
    return res;
  };
  return go(0);
}

/** "Wǒ ài wǒ de jiārén." -> hece listesi (ton bilgisiyle). Ayrıştırılamazsa null. */
export function splitSyllables(pinyin: string): Syl[] | null {
  const chunks = pinyin.split(/[^A-Za-zÀ-ɏ]+/).filter(Boolean);
  const out: Syl[] = [];
  for (const c of chunks) {
    const r = parseChunk(c);
    if (!r) return null;
    out.push(...r);
  }
  return out;
}

const WESTERN: Record<string, string> = {
  "，": ",", "、": ",", "。": ".", "！": "!", "？": "?", "：": ":", "；": ";",
  "（": "(", "）": ")", "“": '"', "”": '"', "‘": "'", "’": "'", "《": '"', "》": '"', "…": "…",
};
/** Çince noktalama -> normal (Batı) noktalama: satır düzenini bozmasın */
export const toWestern = (s: string) => [...s].map((c) => WESTERN[c] ?? c).join("");

const HAN = /[\u4e00-\u9fff]/;
export const isHan = (s: string) => HAN.test(s);

export interface SentTok {
  zh: string;
  han: boolean;
  /** Karakter başına hece; hizalanamadıysa null */
  syl: Syl[] | null;
}

let seg: Intl.Segmenter | null = null;
function segmenter() {
  if (!seg) seg = new Intl.Segmenter("zh", { granularity: "word" });
  return seg;
}

const cache = new Map<string, { toks: SentTok[]; aligned: boolean }>();

/** Cümleyi kelimelere böl, her kelimeye pinyin hecelerini ata. */
export function tokenize(hanzi: string, pinyin: string, lex?: Lex | null): { toks: SentTok[]; aligned: boolean } {
  const key = (lex ? "L|" : "I|") + hanzi + "|" + pinyin;
  const hit = cache.get(key);
  if (hit) return hit;
  const parts = lex ? segment(hanzi, lex) : [...segmenter().segment(hanzi)].map((s) => s.segment);
  const hanCount = [...hanzi].filter((c) => isHan(c)).length;
  const syls = splitSyllables(pinyin);
  const aligned = !!syls && syls.length === hanCount;
  let k = 0;
  const toks: SentTok[] = parts.map((p) => {
    const han = isHan(p);
    if (!han) return { zh: p, han: false, syl: null };
    const n = [...p].filter((c) => isHan(c)).length;
    const syl = aligned ? syls!.slice(k, k + n) : null;
    k += n;
    return { zh: p, han: true, syl };
  });
  const r = { toks, aligned };
  cache.set(key, r);
  return r;
}

const PAUSE = /[，、；：。！？,.;:!?…]/;

/** Ses ilerlemesine (0-1) göre şu an okunan token indeksi (-1: yok) */
export function activeToken(toks: SentTok[], f: number): number {
  const w = toks.map((t) => (t.han ? [...t.zh].length : PAUSE.test(t.zh) ? 0.7 : 0.1));
  const total = w.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  for (let i = 0; i < toks.length; i++) {
    acc += w[i];
    if (f * total < acc) return i;
  }
  return toks.length - 1;
}

/** Sesin kelime zamanlamalarından (sunucu) her token'ın başlama saniyesini bul. Eşleşmezse null. */
export function tokenStartTimes(toks: SentTok[], timings: { o: number; d: number; t: string }[] | null): number[] | null {
  if (!timings || !timings.length) return null;
  const text = toks.map((t) => t.zh).join("");
  const charTime: (number | undefined)[] = new Array([...text].length).fill(undefined);
  const chars = [...text];
  // karakter indeksi -> UTF-16 değil, kod noktası bazlı çalış
  const joined = (from: number, s: string) => {
    const target = [...s];
    outer: for (let i = from; i + target.length <= chars.length; i++) {
      for (let k = 0; k < target.length; k++) if (chars[i + k] !== target[k]) continue outer;
      return i;
    }
    return -1;
  };
  let cursor = 0;
  let hits = 0;
  for (const w of timings) {
    const idx = joined(cursor, w.t);
    if (idx < 0) continue;
    const len = [...w.t].length;
    for (let k = 0; k < len; k++) charTime[idx + k] = w.o + (w.d * k) / len;
    cursor = idx + len;
    hits++;
  }
  if (!hits) return null;
  // token başlangıcı = içindeki ilk zamanı bilinen karakter
  const starts: number[] = [];
  let pos = 0;
  let last = 0;
  for (const t of toks) {
    const n = [...t.zh].length;
    let st: number | undefined;
    for (let k = 0; k < n; k++) {
      if (charTime[pos + k] !== undefined) {
        st = charTime[pos + k];
        break;
      }
    }
    if (st === undefined) st = last; // noktalama: önceki kelimeyle birlikte
    starts.push(st);
    last = st;
    pos += n;
  }
  return starts;
}

/** Zamana göre (sn) aktif token; henüz başlamadıysa -1 */
export function activeTokenAt(starts: number[], toks: SentTok[], sec: number): number {
  let cur = -1;
  for (let i = 0; i < starts.length; i++) {
    if (!toks[i].han) continue; // noktalamayı vurgulama
    if (starts[i] <= sec + 0.03) cur = i;
    else break;
  }
  return cur;
}
