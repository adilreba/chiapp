"use client";

// Örnek cümle kutusu: kelime kelime pinyin (ton renkli), okunan kelime vurgulanır,
// sol üstte kaydet, sağ üstte ses ikonu; anlam yalnızca dokununca yüzen kutuda.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Gloss, meaning, useLang } from "@/lib/lang";
import { useVocab } from "@/data/vocab";
import type { Word } from "@/data/words";
import { playChinese, playWord, prefetchSentence, prepareSentence, stopSpeaking } from "@/lib/speech";
import { useStudy } from "@/lib/study";
import { explain, useLex } from "@/lib/lex";
import { TONE_COLOR, activeToken, activeTokenAt, toWestern, tokenStartTimes, tokenize, type SentTok } from "@/lib/tones";
import { SpeakButton, StarButton } from "@/components/StudyUi";

export interface SentenceData {
  hanzi: string;
  pinyin: string;
  turkish: string;
  english?: string;
}

let globalRun = 0; // aynı anda tek cümle çalar

// Kelime -> sözlük kaydı (liste değişince bir kez kurulur)
const indexCache = new WeakMap<Word[], Map<string, Word>>();
function indexOf(words: Word[]): Map<string, Word> {
  let m = indexCache.get(words);
  if (!m) {
    m = new Map();
    for (const w of words) if (!m.has(w.hanzi)) m.set(w.hanzi, w);
    indexCache.set(words, m);
  }
  return m;
}

export default function SentenceBox({
  ex,
  wordId,
  target,
  variant = "amber",
  size = "lg",
  rate = 0.7,
  showPinyin = true,
  showGloss = true,
  saveable = true,
  cycle = false,
  breakSentences = false,
}: {
  ex: SentenceData;
  wordId?: string;
  /** Çalışılan kelime: cümlede altı çizilir */
  target?: string;
  variant?: "amber" | "zinc" | "white" | "sky";
  size?: "md" | "lg";
  rate?: number;
  showPinyin?: boolean;
  showGloss?: boolean;
  saveable?: boolean;
  /** Dokununca: çeviri kapanır, sonra okunuş, sonra ikisi de geri gelir */
  cycle?: boolean;
  /** true ise nokta/ünlem/soru işaretinden sonraki cümle yeni satırdan başlar ve çevirisi aynı satırda yanına yazılır (Kısa Okuma) */
  breakSentences?: boolean;
}) {
  const { tone, isFavSent, toggleFavSent } = useStudy();
  const lex = useLex();
  const { toks, aligned } = tokenize(ex.hanzi, ex.pinyin, lex);
  const { words } = useVocab();
  const { lang } = useLang();
  const [f, setF] = useState<number | null>(null);
  const [sec, setSec] = useState(0);
  const [starts, setStarts] = useState<number[] | null>(null);
  const [wordHi, setWordHi] = useState(-1);
  const alive = useRef(true);
  const playing = useRef(false);
  const mine = useRef(0); // bu kutudaki oynatma sayacı

  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (playing.current) stopSpeaking();
    };
  }, []);

  // Ekrana girince sesi arka planda hazırla: tıklayınca anında çalsın
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    let cancel: (() => void) | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.some((e) => e.isIntersecting);
        if (vis && !cancel) cancel = prefetchSentence(ex.hanzi, rate, toks.filter((t) => t.han).map((t) => t.zh));
        else if (!vis && cancel) {
          cancel();
          cancel = null;
        }
      },
      { rootMargin: "150px" }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancel?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex.hanzi, rate]);

  /** Tüm cümleyi çal */
  const play = async () => {
    if (playing.current && f !== null) {
      mine.current++;
      globalRun++;
      stopSpeaking();
      playing.current = false;
      setF(null);
      setWordHi(-1);
      return;
    }
    const my = ++globalRun;
    const id = ++mine.current;
    playing.current = true;
    setWordHi(-1);
    setStarts(null);
    setF(0);
    setSec(0);
    const prep = await prepareSentence(ex.hanzi, rate);
    if (!alive.current || mine.current !== id) return;
    if (globalRun !== my) {
      playing.current = false;
      setF(null);
      return;
    }
    if (!prep) {
      await playChinese(ex.hanzi, { rate });
      if (mine.current === id) playing.current = false;
      if (alive.current && mine.current === id) setF(null);
      return;
    }
    setStarts(tokenStartTimes(toks, prep.timings));
    await playChinese(ex.hanzi, {
      rate,
      src: prep.url,
      onProgress: (x) => {
        if (alive.current && globalRun === my) setF(x);
      },
      onTime: (t) => {
        if (alive.current && globalRun === my) setSec(t);
      },
    });
    if (mine.current === id) playing.current = false;
    if (alive.current && mine.current === id) setF(null);
  };

  /** Tek kelimeyi bağımsız (doğal) telaffuzla hemen oku */
  const playTok = async (i: number) => {
    const my = ++globalRun;
    const id = ++mine.current;
    stopSpeaking();
    playing.current = true;
    setF(null);
    setWordHi(i);
    await playWord(toks[i].zh, 0.8);
    if (mine.current === id && globalRun === my) {
      playing.current = false;
      if (alive.current) setWordHi(-1);
    }
  };

  const cur = wordHi >= 0 ? wordHi : f === null ? -1 : starts ? activeTokenAt(starts, toks, sec) : f > 0 ? activeToken(toks, f) : -1;
  const bg = variant === "amber" ? "bg-amber-50 border-amber-100" : variant === "sky" ? "bg-sky-50 border-sky-100" : variant === "white" ? "bg-white border-zinc-200" : "bg-zinc-50 border-zinc-100";
  const zh = size === "lg" ? "text-xl sm:text-2xl" : "text-base sm:text-lg";
  const py = size === "lg" ? "text-xs sm:text-sm" : "text-[11px] sm:text-xs";
  const saved = isFavSent(ex.hanzi);

  // 0: çeviri + okunuş, 1: yalnız okunuş, 2: yalnız Çince. Yeni cümlede başa döner.
  const [step, setStep] = useState(0);
  useEffect(() => setStep(0), [ex.hanzi]);
  const pinyinOn = showPinyin && step < 2;
  const glossOn = showGloss && step === 0;
  const onCycle = (e: React.MouseEvent) => {
    if (!cycle) return;
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest("button, a, input, label")) return;
    setStep((s) => (s + 1) % 3);
  };

  // Kelime anlamı: yalnızca kullanıcı bir kelimeye dokununca, sayfa düzenini bozmayan yüzen kutuda gösterilir
  const [pop, setPop] = useState(-1);
  const popRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showPop = (i: number) => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    setPop(i);
    hideTimer.current = setTimeout(() => setPop(-1), 4500);
  };
  useEffect(
    () => () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    },
    []
  );
  useEffect(() => {
    if (pop < 0) return;
    const away = (e: PointerEvent) => {
      const n = e.target as Node;
      if (root.current?.contains(n) || popRef.current?.contains(n)) return;
      setPop(-1);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [pop]);

  const gloss = (t: SentTok | undefined): { zh: string; py: string; text: string } | null => {
    if (!t || !t.han) return null;
    const py = t.syl ? t.syl.map((x) => x.py).join("") : "";
    const fromLex = explain(lex, t.zh, py || null, lang);
    if (fromLex) return fromLex;
    // Yedek: sözlük henüz yüklenmediyse ana kelime listesi
    const idx = indexOf(words);
    const w = idx.get(t.zh);
    const extra: Record<string, [string, string]> = { 他们: ["onlar", "they"], 她们: ["onlar (kadınlar)", "they (women)"], 它们: ["onlar (nesneler)", "they (things)"] };
    if (!w && extra[t.zh]) {
      const [tr, en] = extra[t.zh];
      return { zh: t.zh, py, text: lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}` };
    }
    if (w) return { zh: t.zh, py: py || w.pinyin, text: meaning(w, lang) };
    const parts = [...t.zh]
      .map((c) => idx.get(c))
      .filter((x): x is Word => !!x)
      .map((x) => `${x.hanzi} ${meaning(x, lang)}`);
    return parts.length ? { zh: t.zh, py, text: parts.join("  ·  ") } : { zh: t.zh, py, text: "" };
  };
  const info = pop >= 0 ? gloss(toks[pop]) : null;

  // Noktalama kendi başına bir kutu olmasın: kendisinden önceki kelimenin
  // satırına yapışık normal Batı noktalaması olarak dursun.
  const merged = toks.reduce<{ i: number; t: SentTok; p: string }[]>((acc, t, i) => {
    if (t.han || acc.length === 0) acc.push({ i, t, p: "" });
    else acc[acc.length - 1].p += t.zh;
    return acc;
  }, []);
  // breakSentences: nokta/ünlem/soru işaretinden sonraki cümle yeni satırdan başlar;
  // çeviri de aynı cümlede yanına yazılır.
  const SENT_END = /[。！？.!?]/;
  const groups: typeof merged[] = [];
  if (breakSentences) {
    let g: typeof merged = [];
    for (const e of merged) {
      g.push(e);
      if (SENT_END.test(e.p) || (!e.t.han && SENT_END.test(e.t.zh))) {
        groups.push(g);
        g = [];
      }
    }
    if (g.length) groups.push(g);
  } else groups.push(merged);
  const splitSent = (s?: string) =>
    (s ?? "").split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
  const trs = breakSentences ? splitSent(ex.turkish) : [];
  const ens = breakSentences ? splitSent(ex.english) : [];
  const renderTok = ({ i, t, p }: { i: number; t: SentTok; p: string }) => {
    const isCur = i === cur;
    const hit = !!target && t.han && (t.zh === target || target.includes(t.zh) || t.zh.includes(target));
    const sylOk = tone && t.syl && t.syl.length === [...t.zh].length;
    return (
      <span
        key={i}
        onClick={t.han ? () => { showPop(i); void playTok(i); } : undefined}
        title={t.han ? "Kelimeyi dinle" : undefined}
        className={`inline-flex flex-col items-center rounded-lg px-1 transition-all duration-150 ${t.han ? "cursor-pointer hover:bg-black/5" : ""} ${
          isCur ? "bg-yellow-300 shadow-[0_0_0_3px_rgba(253,224,71,0.9)] scale-110 z-10" : ""
        }`}
      >
        {pinyinOn && aligned && t.han && (
          <span className={`${py} leading-5 whitespace-nowrap font-semibold`}>
            {t.syl!.map((s, k) => (
              <span key={k} style={{ color: tone ? TONE_COLOR[s.tone] : "#71717a" }}>
                {s.py}
              </span>
            ))}
          </span>
        )}
        <span className={`${zh} font-medium leading-tight ${hit ? "underline decoration-4 decoration-amber-400 underline-offset-4" : ""}`}>
          {[...t.zh].map((c, k) => (
            <span key={k} style={{ color: sylOk ? TONE_COLOR[t.syl![k].tone] : "#18181b" }}>
              {c}
            </span>
          ))}
          {p && <span style={{ color: "#18181b" }}>{toWestern(p)}</span>}
        </span>
      </span>
    );
  };

  return (
    <div ref={root} data-no-flip onClick={onCycle} className={`relative rounded-2xl border p-3 sm:p-4 ${bg} ${cycle ? "cursor-pointer" : ""}`}>
      {saveable && (
        <div className="absolute top-1.5 left-1.5 z-20">
          <StarButton
            size="xs"
            on={saved}
            onClick={() => toggleFavSent({ hanzi: ex.hanzi, pinyin: ex.pinyin, turkish: ex.turkish, english: ex.english, wordId })}
            title={saved ? "Cümleyi kaydedilenlerden çıkar" : "Cümleyi kaydet"}
          />
        </div>
      )}
      <div className="absolute top-1.5 right-1.5 z-20">
        <SpeakButton size="xs" onClick={() => void play()} active={f !== null} title="Cümleyi dinle (okunan kelime renkli görünür)" />
      </div>
      {breakSentences ? (
        /* Kısa Okuma: her cümle + çevirisi aynı satırda, ortada */
        groups.map((g, gi) => (
          <div key={gi} className="flex items-center justify-center gap-3 mb-2 last:mb-0 px-7">
            <div className="flex flex-wrap items-end justify-center gap-x-1 gap-y-2 leading-none">
              {g.map(renderTok)}
            </div>
            {glossOn && (trs[gi] || ens[gi]) && (
              <div className="max-w-[45%] text-sm sm:text-base text-zinc-800">
                <Gloss tr={trs[gi]} en={ens[gi]} className="text-sm sm:text-base text-zinc-800" />
              </div>
            )}
          </div>
        ))
      ) : (
        <div className="flex flex-wrap items-end justify-center gap-x-1 gap-y-2 leading-none px-7">
          {merged.map(renderTok)}
        </div>
      )}
      {info &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={popRef}
            role="status"
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,460px)] rounded-2xl border-2 border-yellow-300 bg-yellow-50 px-4 py-2.5 shadow-2xl flex items-center justify-center gap-x-2 gap-y-0.5 flex-wrap text-sm animate-[fadeIn_.15s_ease-out]"
          >
            <span className="text-2xl font-bold leading-none">{info.zh}</span>
            {info.py && <span className="font-semibold text-zinc-600">{info.py}</span>}
            <span className="text-zinc-400">→</span>
            <span className="font-semibold text-[#C1272D]">{info.text || (lex ? "—" : "yükleniyor…")}</span>
          </div>,
          document.body
        )}
      {pinyinOn && !aligned && <p className="text-sm text-zinc-500 mt-2">{ex.pinyin}</p>}
      {!breakSentences && glossOn && (
        <div className="mt-2">
          <Gloss tr={ex.turkish} en={ex.english} className="text-sm sm:text-base text-zinc-800" />
        </div>
      )}
    </div>
  );
}
