"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Çeviri dili: Türkçe, İngilizce ya da ikisi birden */
export type Lang = "tr" | "en" | "both";

const KEY = "chiapp-lang";
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: "both", setLang: () => {} });

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("both");
  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v === "tr" || v === "en" || v === "both") setLangState(v);
    } catch {}
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(KEY, l);
    } catch {}
  };
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export function useLang() {
  return useContext(Ctx);
}

/** İngilizce karşılığın ilk iki anlamı */
export function shortEn(english?: string, max = 2): string {
  if (!english) return "";
  return english.split(";").map((s) => s.trim()).filter(Boolean).slice(0, max).join("; ");
}

/** Kısa anlam metni (oyunlar, listeler): dile göre */
export function meaning(w: { turkish: string; english?: string }, lang: Lang): string {
  const en = shortEn(w.english);
  if (lang === "tr" || !en) return w.turkish;
  if (lang === "en") return en;
  return `${w.turkish} · ${en}`;
}

/** Çeviri satırı/satırları: seçilen dile göre Türkçe ve/veya İngilizce */
export function Gloss({
  tr,
  en,
  className = "",
  enClassName,
}: {
  tr?: string;
  en?: string;
  className?: string;
  enClassName?: string;
}) {
  const { lang } = useLang();
  const showTr = (lang !== "en" || !en) && !!tr;
  const showEn = lang !== "tr" && !!en;
  return (
    <>
      {showTr && <p className={className}>{tr}</p>}
      {showEn && <p className={enClassName ?? `${className} ${showTr ? "text-zinc-500 italic" : ""}`}>{en}</p>}
    </>
  );
}

/** Üst menüde dil seçici */
export function LangSwitch() {
  const { lang, setLang } = useLang();
  const opts: { id: Lang; label: string }[] = [
    { id: "tr", label: "TR" },
    { id: "en", label: "EN" },
    { id: "both", label: "TR+EN" },
  ];
  return (
    <div className="flex items-center gap-1 text-xs bg-zinc-100 rounded-full p-1" title="Çeviri dili / Translation language">
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => setLang(o.id)}
          className={`px-2.5 py-1 rounded-full font-semibold ${lang === o.id ? "bg-zinc-900 text-white" : "text-zinc-600"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
