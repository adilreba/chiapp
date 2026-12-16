"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { segment, type Lex, type LexReading } from "./segment.mjs";
import type { Lang } from "./lang";

export type { Lex, LexReading };

const Ctx = createContext<Lex | null>(null);

let loading: Promise<Lex> | null = null;
let loaded: Lex | null = null;

/** Cümle içi kelime sözlüğü (public/data/lex.json) — bir kez indirilir. */
export function loadLex(): Promise<Lex> {
  if (loaded) return Promise.resolve(loaded);
  if (!loading) {
    loading = fetch("/data/lex.json")
      .then((r) => r.json() as Promise<Lex>)
      .then((j) => (loaded = j));
  }
  return loading;
}

export function LexProvider({ children }: { children: ReactNode }) {
  const [lex, setLex] = useState<Lex | null>(loaded);
  useEffect(() => {
    let live = true;
    loadLex().then((l) => live && setLex(l)).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return <Ctx.Provider value={lex}>{children}</Ctx.Provider>;
}

export const useLex = () => useContext(Ctx);

const plain = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Cümledeki okunuşa (pinyin) en uygun okunuşu seç (çok okunuşlu karakterler: 将 jiāng/jiàng). */
export function pickReading(entry: Lex[string], syl?: string | null): LexReading {
  const rs = entry.slice(1) as LexReading[];
  if (!syl || rs.length === 1) return rs[0];
  const s = syl.toLowerCase();
  return rs.find((r) => r[0].toLowerCase() === s) ?? rs.find((r) => plain(r[0]) === plain(s)) ?? rs[0];
}

export interface Explained {
  zh: string;
  py: string;
  text: string;
}

const fmt = (r: LexReading, lang: Lang) => (lang === "tr" ? r[2] || r[1] : lang === "en" ? r[1] : r[2] && r[1] ? `${r[2]} · ${r[1]}` : r[2] || r[1]);

/** Bir kelimenin anlamı. Sözlükte yoksa kelimeyi alt kelimelere bölüp her birinin anlamını verir. */
export function explain(lex: Lex | null, zh: string, syl: string | null, lang: Lang): Explained | null {
  if (!lex) return null;
  const e = lex[zh];
  if (e) {
    const r = pickReading(e, syl);
    return { zh, py: syl || r[0], text: fmt(r, lang) };
  }
  const parts = segment(zh, lex);
  if (parts.length < 2) return null;
  const items: string[] = [];
  for (const p of parts) {
    const pe = lex[p];
    if (!pe) continue;
    items.push(`${p} ${fmt(pickReading(pe, null), lang)}`);
  }
  return items.length ? { zh, py: syl || "", text: items.join("  ·  ") } : null;
}
