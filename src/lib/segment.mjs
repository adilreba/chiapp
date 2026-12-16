// Sözlük tabanlı Çince kelime bölütleme (hem derleme betikleri hem tarayıcı kullanır).
// lex: { [kelime]: [tür, ...okunuşlar] }  tür 0 = HSK/çekirdek, 1 = yalnızca CC-CEDICT
const HAN = /[\u3400-\u9fff\uf900-\ufaff]/;
export const isHanChar = (c) => HAN.test(c);

/** Bir kelimenin DP maliyeti: düşük = tercih edilir */
export function wordCost(word, kind) {
  if (kind === 0) return 1;
  const n = [...word].length;
  if (n === 1) return 1.2;
  if (n === 2) return 1.9;
  return 3.2;
}

const UNKNOWN_CHAR = 3;
const MAX_LEN = 10;

function segmentHan(chars, lex) {
  const n = chars.length;
  const best = new Array(n + 1).fill(Infinity);
  const next = new Array(n + 1).fill(1);
  best[n] = 0;
  for (let i = n - 1; i >= 0; i--) {
    for (let len = Math.min(MAX_LEN, n - i); len >= 1; len--) {
      const w = chars.slice(i, i + len).join("");
      const e = lex[w];
      let c;
      if (e) c = wordCost(w, e[0]);
      else if (len === 1) c = UNKNOWN_CHAR;
      else continue;
      const total = c + best[i + len];
      if (total < best[i] - 1e-9) {
        best[i] = total;
        next[i] = len;
      }
    }
  }
  const out = [];
  for (let i = 0; i < n; ) {
    out.push(chars.slice(i, i + next[i]).join(""));
    i += next[i];
  }
  return out;
}

/** Metni kelimelere böl; Han olmayan kısımlar (noktalama, rakam, Latin) ayrı parçalar olur. */
export function segment(text, lex) {
  const out = [];
  const chars = [...text];
  let i = 0;
  while (i < chars.length) {
    if (isHanChar(chars[i])) {
      let j = i;
      while (j < chars.length && isHanChar(chars[j])) j++;
      out.push(...segmentHan(chars.slice(i, j), lex));
      i = j;
    } else if (/[A-Za-z0-9]/.test(chars[i])) {
      let j = i;
      while (j < chars.length && /[A-Za-z0-9]/.test(chars[j])) j++;
      out.push(chars.slice(i, j).join(""));
      i = j;
    } else {
      out.push(chars[i]);
      i++;
    }
  }
  return out;
}
