"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { WORDS, LEVELS, type Level, type Word } from "./words";

/** public/data/hsk{n}.json içindeki sıkıştırılmış kayıt */
interface Raw {
  id: string;
  h: string;
  p: string;
  t: string;
  e: string;
  l: number;
  c: string;
  ex: [string, string, string, string?][];
  ph?: string;
}

function expand(r: Raw): Word {
  const ex = r.ex.map(([hanzi, pinyin, turkish, english]) => ({ hanzi, pinyin, turkish, english }));
  return {
    id: r.id,
    hanzi: r.h,
    pinyin: r.p,
    turkish: r.t,
    level: r.l as Level,
    category: r.c,
    exampleHanzi: ex[0]?.hanzi ?? "",
    examplePinyin: ex[0]?.pinyin ?? "",
    exampleTurkish: ex[0]?.turkish ?? "",
    examples: ex,
    english: r.e || undefined,
    photo: r.ph || undefined,
  };
}

interface VocabState {
  words: Word[];
  byId: Record<string, Word>;
  /** Tüm HSK 1-6 verisi yüklendi mi? */
  complete: boolean;
  loadedLevels: Level[];
  countByLevel: Record<number, number>;
}

const CORE_BY_ID: Record<string, Word> = Object.fromEntries(WORDS.map((w) => [w.id, w]));
const EMPTY: VocabState = {
  words: WORDS,
  byId: CORE_BY_ID,
  complete: false,
  loadedLevels: [],
  countByLevel: {},
};

const Ctx = createContext<VocabState>(EMPTY);

export function VocabProvider({ children }: { children: ReactNode }) {
  const [parts, setParts] = useState<Partial<Record<Level, Word[]>>>({});

  useEffect(() => {
    let cancelled = false;
    // HSK 1'den 6'ya sırayla yükle; kullanıcı beklemeden ilk seviyeleri kullanabilir
    (async () => {
      for (const lv of LEVELS) {
        try {
          const res = await fetch(`/data/hsk${lv}.json`);
          if (!res.ok) throw new Error(String(res.status));
          const raw: Raw[] = await res.json();
          if (cancelled) return;
          setParts((p) => ({ ...p, [lv]: raw.map(expand) }));
        } catch {
          // ağ hatası: çekirdek kelimeler yeterli kalır
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<VocabState>(() => {
    const loadedLevels = LEVELS.filter((l) => parts[l]);
    if (!loadedLevels.length) return EMPTY;
    const words = LEVELS.flatMap((l) => parts[l] ?? []);
    const byId: Record<string, Word> = {};
    const countByLevel: Record<number, number> = {};
    for (const w of words) {
      byId[w.id] = w;
      countByLevel[w.level] = (countByLevel[w.level] || 0) + 1;
    }
    return { words, byId, complete: loadedLevels.length === LEVELS.length, loadedLevels, countByLevel };
  }, [parts]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useVocab() {
  return useContext(Ctx);
}

/** Örnek cümlesi olmayan kelimeler için: aynı karakterleri içeren ilgili HSK kelimeleri */
export function relatedWords(w: Word, all: Word[], max = 4): Word[] {
  const out: Word[] = [];
  for (const o of all) {
    if (o.id !== w.id && o.hanzi.includes(w.hanzi)) out.push(o);
    if (out.length >= max) return out;
  }
  if (out.length < 2 && w.hanzi.length > 1) {
    for (const ch of w.hanzi) {
      for (const o of all) {
        if (o.id !== w.id && o.hanzi.length > 1 && o.hanzi.includes(ch) && !out.includes(o)) out.push(o);
        if (out.length >= max) return out;
      }
    }
  }
  return out;
}
