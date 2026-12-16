"use client";

// Öğrenme durumu (öğrendim / neredeyse / hâlâ öğreniyorum), kaydedilen kelime-cümleler ve ton rengi tercihi.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Status = "learned" | "almost" | "learning";

export interface SavedSent {
  hanzi: string;
  pinyin: string;
  turkish: string;
  english?: string;
  wordId?: string;
}

export const STATUS_ORDER: Status[] = ["learned", "almost", "learning"];

export const STATUS_META: Record<
  Status,
  {
    tr: string;
    en: string;
    trLong: string;
    enLong: string;
    icon: string;
    on: string; // seçili buton
    off: string; // seçili değil
    top: string; // kartın üst çizgisi
    badge: string;
    dot: string;
  }
> = {
  learned: {
    tr: "Öğrendim",
    en: "Learned",
    trLong: "Öğrendim",
    enLong: "Learned",
    icon: "✅",
    on: "bg-emerald-500 border-emerald-500 text-white shadow",
    off: "bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100",
    top: "border-t-emerald-500",
    badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
    dot: "bg-emerald-500",
  },
  almost: {
    tr: "Neredeyse",
    en: "Almost",
    trLong: "Neredeyse öğrendim",
    enLong: "Almost learned",
    icon: "🟡",
    on: "bg-amber-400 border-amber-400 text-amber-950 shadow",
    off: "bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100",
    top: "border-t-amber-400",
    badge: "bg-amber-100 text-amber-900 border-amber-300",
    dot: "bg-amber-400",
  },
  learning: {
    tr: "Öğreniyorum",
    en: "Learning",
    trLong: "Hâlâ öğreniyorum",
    enLong: "Still learning",
    icon: "🔴",
    on: "bg-rose-500 border-rose-500 text-white shadow",
    off: "bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100",
    top: "border-t-rose-500",
    badge: "bg-rose-100 text-rose-800 border-rose-300",
    dot: "bg-rose-500",
  },
};

const K_STATUS = "chiapp-status";
const K_KNOWN = "chiapp-known"; // eski sürüm: "öğrendim" listesi
const K_FAVW = "chiapp-fav-words";
const K_FAVS = "chiapp-fav-sents";
const K_TONE = "chiapp-tone";

interface StudyCtx {
  status: Record<string, Status>;
  known: Set<string>;
  setStatus: (id: string, s: Status | null) => void;
  favWords: Set<string>;
  toggleFavWord: (id: string) => void;
  favSents: SavedSent[];
  isFavSent: (hanzi: string) => boolean;
  toggleFavSent: (s: SavedSent) => void;
  tone: boolean;
  setTone: (v: boolean) => void;
}

const Ctx = createContext<StudyCtx | null>(null);

function save(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}

export function StudyProvider({ children }: { children: ReactNode }) {
  const [status, setStatusState] = useState<Record<string, Status>>({});
  const [favWords, setFavWords] = useState<Set<string>>(new Set());
  const [favSents, setFavSents] = useState<SavedSent[]>([]);
  const [tone, setToneState] = useState(true);

  useEffect(() => {
    try {
      const st: Record<string, Status> = JSON.parse(localStorage.getItem(K_STATUS) || "{}");
      // eski "öğrendim" kayıtlarını taşı
      const old: string[] = JSON.parse(localStorage.getItem(K_KNOWN) || "[]");
      for (const id of old) if (!st[id]) st[id] = "learned";
      setStatusState(st);
      setFavWords(new Set(JSON.parse(localStorage.getItem(K_FAVW) || "[]")));
      setFavSents(JSON.parse(localStorage.getItem(K_FAVS) || "[]"));
      const t = localStorage.getItem(K_TONE);
      if (t === "0") setToneState(false);
    } catch {}
  }, []);

  const setStatus = useCallback((id: string, s: Status | null) => {
    setStatusState((prev) => {
      const next = { ...prev };
      if (s) next[id] = s;
      else delete next[id];
      save(K_STATUS, next);
      // eski anahtar artık kullanılmıyor; tutarlılık için temizle
      try {
        localStorage.removeItem(K_KNOWN);
      } catch {}
      return next;
    });
  }, []);

  const toggleFavWord = useCallback((id: string) => {
    setFavWords((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      save(K_FAVW, [...next]);
      return next;
    });
  }, []);

  const toggleFavSent = useCallback((s: SavedSent) => {
    setFavSents((prev) => {
      const next = prev.some((x) => x.hanzi === s.hanzi) ? prev.filter((x) => x.hanzi !== s.hanzi) : [s, ...prev];
      save(K_FAVS, next);
      return next;
    });
  }, []);

  const setTone = useCallback((v: boolean) => {
    setToneState(v);
    try {
      localStorage.setItem(K_TONE, v ? "1" : "0");
    } catch {}
  }, []);

  const known = useMemo(() => new Set(Object.keys(status).filter((k) => status[k] === "learned")), [status]);
  const sentSet = useMemo(() => new Set(favSents.map((s) => s.hanzi)), [favSents]);
  const isFavSent = useCallback((h: string) => sentSet.has(h), [sentSet]);

  const value: StudyCtx = {
    status,
    known,
    setStatus,
    favWords,
    toggleFavWord,
    favSents,
    isFavSent,
    toggleFavSent,
    tone,
    setTone,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStudy(): StudyCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("StudyProvider eksik");
  return c;
}
