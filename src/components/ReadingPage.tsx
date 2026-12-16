"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useVocab } from "@/data/vocab";
import { LEVEL_LABEL, shuffle, type Word } from "@/data/words";
import { Gloss, meaning, useLang, type Lang } from "@/lib/lang";
import { VOICE_OPTIONS, getVoice, setVoice, playChinese, fetchTimings, speakChinese, stopSpeaking, type Timing } from "@/lib/speech";
import { TONE_COLOR, splitSyllables, toWestern, tokenStartTimes } from "@/lib/tones";
import { useStudy } from "@/lib/study";
import { arrowKeys, useEdgeNav } from "@/lib/edgeNav";
import { explain, useLex } from "@/lib/lex";
import { MenuRow, MenuSelect, MenuSwitch, MenuToneSwitch, PageMenu } from "@/components/PageMenu";
import { SpeakButton } from "@/components/StudyUi";

type Tok = [string, string];
interface Sent {
  z: string;
  t: Tok[];
  tr: string;
  en?: string;
}

/** Dile göre tek satır metin */
function tx(lang: Lang, tr: string, en?: string) {
  if (!en) return tr;
  return lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}`;
}
interface Passage {
  id: string;
  band: string;
  /** Konu kategorisi (Alışveriş, Hava, Atasözü …) */
  cat?: string;
  emoji: string;
  title: Tok[];
  titleTr: string;
  titleEn?: string;
  sents: Sent[];
  expr: { z: string; p: string; tr: string; en?: string }[];
  quiz: { q: string; a: string[]; c: number; qe?: string; ae?: string[] }[];
}
interface Poem {
  id: string;
  title: Tok[];
  titleTr: string;
  titleEn?: string;
  author: Tok[];
  authorTr: string;
  authorEn?: string;
  gradient: string;
  lines: Sent[];
  items: { e: string; z: string; tr: string; en?: string; p: string }[];
  cloze: { line: number; ch: string }[];
}
interface ReadingData {
  passages: Passage[];
  poems: Poem[];
}

const isHan = (s: string) => /[\u4e00-\u9fff]/.test(s);

/** Kategori simgeleri (sıra = düğme sırası) */
const CAT_ICON: Record<string, string> = {
  "Alışveriş": "🛍️",
  Giyim: "👗",
  Market: "🥬",
  Hava: "⛅",
  "Doğa": "🌳",
  Sinema: "🎬",
  Yemek: "🍜",
  Uygulama: "📲",
  "Arkadaş": "👫",
  "Hikâye": "📖",
  "Çocuk Hikâyesi": "🧸",
  "Çiçek": "🌸",
  Nasihat: "💡",
  "Atasözü": "🏮",
};
const CATS = Object.keys(CAT_ICON);

/** Seviye kartları: HSK 1 … 7 */
const LEVEL_CARDS = [
  { band: "HSK 1", sub: "Başlangıç", grad: "from-rose-200 to-orange-100" },
  { band: "HSK 2", sub: "Temel", grad: "from-amber-200 to-yellow-100" },
  { band: "HSK 3", sub: "Gelişen", grad: "from-lime-200 to-emerald-100" },
  { band: "HSK 4", sub: "Orta", grad: "from-teal-200 to-cyan-100" },
  { band: "HSK 5", sub: "İleri-orta", grad: "from-sky-200 to-blue-100" },
  { band: "HSK 6", sub: "İleri", grad: "from-indigo-200 to-violet-100" },
  { band: "HSK 7", sub: "Uzman · deyimler", grad: "from-fuchsia-200 to-pink-100" },
];

/** Parçadaki Çince kelime sayısı */
const wordCount = (p: Passage) => p.sents.reduce((a, s) => a + s.t.filter((t) => isHan(t[0])).length, 0);

/* Okuma parçası kartları için dönen pastel degrade paleti */
const STORY_CARD_COLORS = [
  "from-amber-100 to-orange-50",
  "from-sky-100 to-cyan-50",
  "from-emerald-100 to-teal-50",
  "from-violet-100 to-purple-50",
  "from-pink-100 to-rose-50",
  "from-lime-100 to-green-50",
];

/* ---------- Karaoke: sesin ilerlemesine göre hangi tokenların vurgulanacağı ---------- */
interface ActiveState {
  i: number;
  f: number;
  t: number;
  tm: Timing[] | null;
}

/** Aktif cümlede şimdiye kadar okunan token sayısı: gerçek kelime zamanlaması varsa onunla, yoksa orantıyla */
function litFor(tokens: Tok[], a: ActiveState): number {
  if (a.tm) {
    const toks = tokens.map((t) => ({ zh: t[0], han: isHan(t[0]), syl: null }));
    const st = tokenStartTimes(toks, a.tm);
    if (st) {
      let n = 0;
      for (let k = 0; k < st.length; k++) if (toks[k].han ? st[k] <= a.t + 0.03 : n === k) n = k + 1;
      return n;
    }
  }
  return a.f > 0 ? litCount(tokens, a.f) : 0;
}

function litCount(tokens: Tok[], f: number): number {
  const w = tokens.map((t) => (isHan(t[0]) ? [...t[0]].length : 0.5));
  const total = w.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  let n = 0;
  for (const x of w) {
    if (acc / total < f) n++;
    acc += x;
  }
  return n;
}

/* ---------- Sıralı oynatıcı (cümle cümle) ---------- */
function useSequencePlayer() {
  const tokenRef = useRef(0);
  const [active, setActive] = useState<ActiveState | null>(null);

  const stop = useCallback(() => {
    tokenRef.current++;
    stopSpeaking();
    setActive(null);
  }, []);

  const play = useCallback(async (texts: string[], start = 0, rate = 0.85, single = false) => {
    stopSpeaking();
    const my = ++tokenRef.current;
    for (let i = start; i < texts.length; i++) {
      if (tokenRef.current !== my) return;
      setActive({ i, f: 0, t: 0, tm: null });
      if (!single && i + 1 < texts.length) void fetchTimings(texts[i + 1], rate);
      const tm = await fetchTimings(texts[i], rate);
      if (tokenRef.current !== my) return;
      setActive({ i, f: 0, t: 0, tm });
      await playChinese(texts[i], {
        rate,
        onProgress: (f) => {
          if (tokenRef.current === my) setActive((p) => (p && p.i === i ? { ...p, f } : p));
        },
        onTime: (t) => {
          if (tokenRef.current === my) setActive((p) => (p && p.i === i ? { ...p, t } : p));
        },
      });
      if (single) break;
    }
    if (tokenRef.current === my) setActive(null);
  }, []);

  useEffect(
    () => () => {
      tokenRef.current++;
      stopSpeaking();
    },
    []
  );

  return { active, play, stop };
}

/* ---------- Üstte çıkan "kelime kartı" paneli ---------- */
interface Lookup {
  zh: string;
  py: string;
}

function WordPanel({ sel, byHanzi, onClose }: { sel: Lookup; byHanzi: Map<string, Word>; onClose: () => void }) {
  const { lang } = useLang();
  const lex = useLex();
  const whole = byHanzi.get(sel.zh);
  const info = !whole ? explain(lex, sel.zh, sel.py || null, lang) : null;
  return (
    <div data-no-nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[min(92vw,520px)] bg-white border-2 border-[#C1272D]/30 rounded-2xl shadow-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="text-3xl font-bold">{sel.zh}</span>
            <span className="text-zinc-500">{whole?.pinyin ?? (sel.py || info?.py)}</span>
            {whole && <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-100">{LEVEL_LABEL[whole.level]}</span>}
          </div>
          {whole ? (
            <div className="mt-1 text-lg font-medium text-[#C1272D]">{meaning(whole, lang)}</div>
          ) : info ? (
            <div className="mt-1 text-lg font-medium text-[#C1272D]">{info.text}</div>
          ) : (
            <div className="mt-1 text-sm text-zinc-500">{lex ? "—" : "Sözlük yükleniyor…"}</div>
          )}
        </div>
        <div className="flex gap-2 shrink-0">
          <SpeakButton size="md" tone="red" onClick={() => speakChinese(sel.zh, 0.8)} title="Dinle" />
          <button onClick={onClose} className="w-10 h-10 rounded-full border" title="Kapat">
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Ruby (pinyin üstte, karakter altta) token'ları ---------- */
function Ruby({
  tokens,
  lit,
  showPinyin,
  size,
  onPick,
}: {
  tokens: Tok[];
  lit: number;
  showPinyin: boolean;
  size: "md" | "lg" | "xl";
  onPick?: (t: Tok) => void;
}) {
  const { tone } = useStudy();
  const zhCls = size === "xl" ? "text-5xl sm:text-6xl" : size === "lg" ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl";
  const pyCls = size === "xl" ? "text-sm sm:text-base" : "text-[11px] sm:text-xs";
  // Noktalama kendi kutusu olmasın: önceki kelimeye normal (Batı) noktalama olarak yapışsın
  const merged: { i: number; t: Tok; pre: string; post: string }[] = [];
  let pre = "";
  tokens.forEach((t, i) => {
    if (isHan(t[0])) {
      merged.push({ i, t, pre, post: "" });
      pre = "";
    } else if (merged.length === 0) pre += toWestern(t[0]);
    else merged[merged.length - 1].post += toWestern(t[0]);
  });
  return (
    <span className="inline-flex flex-wrap items-end justify-center">
      {merged.map(({ i, t, pre, post }) => {
        const on = i < lit;
        const chars = [...t[0]];
        const syl = tone ? splitSyllables(t[1]) : null;
        const colored = !!syl && syl.length === chars.length;
        return (
          <span
            key={i}
            data-no-flip
            onClick={onPick ? () => onPick(t) : undefined}
            className={`inline-flex flex-col items-center px-[2px] rounded-md transition-colors ${onPick ? "cursor-pointer hover:bg-amber-100" : ""} ${
              on && colored ? "bg-yellow-200" : ""
            }`}
          >
            {showPinyin && (
              <span className={`${pyCls} leading-4 h-4 whitespace-nowrap font-semibold ${on && !colored ? "text-[#C1272D]" : "text-zinc-500"}`}>
                {colored ? syl!.map((x, k) => <span key={k} style={{ color: TONE_COLOR[x.tone] }}>{x.py}</span>) : t[1]}
              </span>
            )}
            <span className={`${zhCls} font-medium leading-snug ${on && !colored ? "text-[#C1272D]" : "text-zinc-900"}`}>
              {pre}
              {colored ? chars.map((c, k) => <span key={k} style={{ color: TONE_COLOR[syl![k].tone] }}>{c}</span>) : t[0]}
              {post && <span className="text-zinc-900">{post}</span>}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/* ---------- Üst menüdeki (⋮) okuma ayarları: hız, ses, pinyin, çeviri, ton rengi ---------- */
function ReaderMenu({
  rate,
  setRate,
  showPinyin,
  setShowPinyin,
  showTr,
  setShowTr,
}: {
  rate: number;
  setRate: (r: number) => void;
  showPinyin: boolean;
  setShowPinyin: (v: boolean) => void;
  showTr: boolean;
  setShowTr: (v: boolean) => void;
}) {
  const [voice, setVoiceState] = useState(VOICE_OPTIONS[0].id as string);
  useEffect(() => setVoiceState(getVoice()), []);
  return (
    <PageMenu title="" portalTo="page-menu-slot" label="Okuma ayarları">
      <MenuRow label="Okuma hızı">
        <MenuSelect
          value={String(rate)}
          onChange={(v) => setRate(Number(v))}
          options={[{ value: "0.65", label: "🐢 Yavaş" }, { value: "0.85", label: "Normal" }, { value: "1", label: "🐇 Hızlı" }]}
        />
      </MenuRow>
      <MenuRow label="Ses">
        <MenuSelect
          value={voice}
          onChange={(v) => { setVoice(v); setVoiceState(v); }}
          options={VOICE_OPTIONS.map((v) => ({ value: v.id, label: `🎙 ${v.label}` }))}
        />
      </MenuRow>
      <MenuSwitch label="Pinyin" on={showPinyin} onChange={setShowPinyin} />
      <MenuSwitch label="Çeviri" on={showTr} onChange={setShowTr} />
      <MenuToneSwitch />
    </PageMenu>
  );
}

/* ---------- Tümünü oku / Durdur ---------- */
function PlayAllButton({ playing, onPlayAll, onStop, label }: { playing: boolean; onPlayAll: () => void; onStop: () => void; label: string }) {
  return playing ? (
    <button onClick={onStop} className="px-6 py-2.5 rounded-full bg-zinc-900 text-white font-semibold">
      ⏹ Durdur
    </button>
  ) : (
    <button onClick={onPlayAll} className="px-6 py-2.5 rounded-full bg-[#C1272D] text-white font-semibold shadow">
      ▶ {label}
    </button>
  );
}

/* =====================  OKUMA PARÇASI  ===================== */
function PassageReader({ p, byHanzi, onBack, onPrev, onNext }: { p: Passage; byHanzi: Map<string, Word>; onBack: () => void; onPrev?: () => void; onNext?: () => void }) {
  const { lang } = useLang();
  const { active, play, stop } = useSequencePlayer();
  const [rate, setRate] = useState(0.85);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTr, setShowTr] = useState(true);
  const [sel, setSel] = useState<Lookup | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const texts = useMemo(() => p.sents.map((s) => s.z), [p]);

  // Anahtar kelimeler: bu parçadaki HSK kelimeleri (bandın seviyesi ve üstü)
  const keyVocab = useMemo(() => {
    const min = Number(p.band.replace(/\D/g, "")) || 1;
    const seen = new Set<string>();
    const all: Word[] = [];
    for (const s of p.sents)
      for (const t of s.t) {
        if (!isHan(t[0]) || seen.has(t[0])) continue;
        seen.add(t[0]);
        const w = byHanzi.get(t[0]);
        if (w && w.hanzi.length > 1) all.push(w);
      }
    const hi = all.filter((w) => w.level >= min);
    return (hi.length >= 4 ? hi : all).sort((a, b) => b.level - a.level).slice(0, 12);
  }, [p, byHanzi]);

  const go = (fn?: () => void) => () => { stop(); fn?.(); };
  const nav = useEdgeNav({ onPrev: onPrev && go(onPrev), onNext: onNext && go(onNext) });
  useEffect(() => {
    const h = (e: KeyboardEvent) => arrowKeys(e, onPrev && go(onPrev), onNext && go(onNext));
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPrev, onNext]);

  // Okurken aktif cümle ekranın ortasına kayar (karaoke takibi)
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (!active) return;
    const el = rowRefs.current[active.i];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = el.getBoundingClientRect();
    const target = r.top - (window.innerHeight - r.height) / 2;
    if (Math.abs(target) > 40) window.scrollBy({ top: target, behavior: reduce ? "auto" : "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.i]);

  return (
    <div className="max-w-3xl mx-auto" {...nav}>
      <ReaderMenu rate={rate} setRate={setRate} showPinyin={showPinyin} setShowPinyin={setShowPinyin} showTr={showTr} setShowTr={setShowTr} />
      <button onClick={() => { stop(); onBack(); }} className="text-sm text-zinc-500 hover:text-zinc-900 mb-3">
        ← Tüm parçalar
      </button>

      <article className="bg-white rounded-3xl border shadow-xl overflow-hidden">
        <div className="p-6 sm:p-10">
          <div className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-400">{p.band.replace(" ", "").replace("HSK", "HSK ")}</div>
          <h2 className="mt-2 text-4xl sm:text-6xl font-black leading-tight text-zinc-900">
            <Ruby tokens={p.title} lit={0} showPinyin={showPinyin} size="xl" onPick={(t) => setSel({ zh: t[0], py: t[1] })} />
          </h2>
          <div className="mt-3 h-2.5 w-28 rounded-full bg-yellow-400 mx-auto" />
          <p className="mt-3 text-zinc-500">
            {p.emoji} {tx(lang, p.titleTr, p.titleEn)}
          </p>

          <div className="mt-6 flex justify-center">
            <PlayAllButton playing={!!active} onPlayAll={() => play(texts, 0, rate)} onStop={stop} label="Tümünü oku" />
          </div>

          {/* Metin */}
          <div className="mt-8 space-y-4">
            {p.sents.map((s, i) => {
              const isActive = active?.i === i;
              return (
                <div key={i} ref={(el) => { rowRefs.current[i] = el; }} className={`rounded-2xl p-3 sm:p-4 transition-colors ${isActive ? "bg-yellow-50 ring-2 ring-yellow-300" : "hover:bg-zinc-50"}`}>
                  <div className="flex items-start gap-3">
                    <SpeakButton size="sm" tone="red" active={isActive} onClick={() => play(texts, i, rate, true)} title="Bu cümleyi dinle" />
                    <div className="flex-1">
                      <Ruby
                        tokens={s.t}
                        lit={isActive ? litFor(s.t, active!) : 0}
                        showPinyin={showPinyin}
                        size="md"
                        onPick={(t) => setSel({ zh: t[0], py: t[1] })}
                      />
                      {showTr && <Gloss tr={s.tr} en={s.en} className="mt-1.5 text-sm text-zinc-600 leading-relaxed" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Faydalı ifadeler */}
        <div className="border-t-8 border-yellow-400 bg-yellow-50/60 p-6 sm:p-10">
          <h3 className="text-xl sm:text-2xl font-black text-zinc-900">Useful Expressions <span className="text-base font-semibold text-zinc-500">· Faydalı İfadeler</span></h3>
          <ul className="mt-4 grid sm:grid-cols-2 gap-3">
            {p.expr.map((x, i) => (
              <li key={i} className="bg-white rounded-2xl border border-yellow-200 p-4 flex items-start gap-3">
                <div className="flex-1">
                  <div className="text-xl font-bold">{x.z}</div>
                  <div className="text-sm text-zinc-500">{x.p}</div>
                  <Gloss tr={x.tr} en={x.en} className="text-sm text-zinc-800 mt-1" />
                </div>
                <SpeakButton size="sm" tone="red" onClick={() => speakChinese(x.z, 0.8)} title="Bu ifadeyi dinle" />
              </li>
            ))}
          </ul>

          {keyVocab.length > 0 && (
            <>
              <h3 className="mt-8 text-xl sm:text-2xl font-black text-zinc-900">Key Vocabulary <span className="text-base font-semibold text-zinc-500">· Anahtar Kelimeler</span></h3>
              <div className="mt-4 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {keyVocab.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setSel({ zh: w.hanzi, py: w.pinyin })}
                    className="text-left flex items-baseline gap-2 border-b border-yellow-200 py-1.5 hover:bg-yellow-100/70 rounded"
                  >
                    <span className="text-lg font-bold">{w.hanzi}</span>
                    <span className="text-sm text-zinc-500">{w.pinyin}</span>
                    <span className="text-sm text-zinc-800 ml-auto text-right">{meaning({ turkish: w.turkish.split(";").slice(0, 2).join(";"), english: w.english }, lang)}</span>
                    <span className="text-[10px] px-1.5 rounded bg-white border">{LEVEL_LABEL[w.level]}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Anlama soruları */}
        {p.quiz.length > 0 && (
        <div className="p-6 sm:p-10">
          <h3 className="text-xl font-black">✅ Anlama Soruları</h3>
          <div className="mt-4 space-y-5">
            {p.quiz.map((q, qi) => (
              <div key={qi}>
                <p className="font-medium">{qi + 1}. {tx(lang, q.q, q.qe)}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {q.a.map((opt, oi) => {
                    const picked = answers[qi] === oi;
                    const answered = answers[qi] !== undefined;
                    const cls = !answered
                      ? "bg-white hover:border-zinc-900"
                      : oi === q.c
                        ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                        : picked
                          ? "bg-red-50 border-red-400 text-red-700"
                          : "bg-white opacity-60";
                    return (
                      <button
                        key={oi}
                        disabled={answered}
                        onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                        className={`px-4 py-2 rounded-full border text-sm ${cls}`}
                      >
                        {tx(lang, opt, q.ae?.[oi])}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        )}
      </article>

      {sel && <WordPanel sel={sel} byHanzi={byHanzi} onClose={() => setSel(null)} />}
    </div>
  );
}

/* =====================  ŞİİR (KLASİKLER)  ===================== */
function PoemReader({ p, byHanzi, onBack, onPrev, onNext }: { p: Poem; byHanzi: Map<string, Word>; onBack: () => void; onPrev?: () => void; onNext?: () => void }) {
  const { lang } = useLang();
  const { active, play, stop } = useSequencePlayer();
  const [rate, setRate] = useState(0.65);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showTr, setShowTr] = useState(true);
  const [sel, setSel] = useState<Lookup | null>(null);
  const texts = useMemo(() => p.lines.map((l) => l.z), [p]);

  // Bul ve Göster
  const [order, setOrder] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [found, setFound] = useState<Set<number>>(new Set());
  useEffect(() => {
    setOrder(shuffle(p.items.map((_, i) => i)));
    setStep(0);
    setFound(new Set());
    setWrong(null);
  }, [p]);
  const target = order[step];

  function pickItem(i: number) {
    if (target === undefined) return;
    if (i === target) {
      speakChinese(p.items[i].z, 0.8);
      setFound((f) => new Set(f).add(i));
      setWrong(null);
      setStep((s) => s + 1);
    } else setWrong(i);
  }

  // Boşluğu doldur
  const [clozeAns, setClozeAns] = useState<Record<number, string>>({});
  const [clozeOpts, setClozeOpts] = useState<Record<number, string[]>>({});
  useEffect(() => {
    const all = [...new Set([...p.lines.map((l) => l.z).join("")].filter(isHan))];
    const o: Record<number, string[]> = {};
    p.cloze.forEach((c, i) => {
      const others = shuffle(all.filter((x) => x !== c.ch)).slice(0, 2);
      o[i] = shuffle([c.ch, ...others]);
    });
    setClozeOpts(o);
    setClozeAns({});
  }, [p]);

  const go = (fn?: () => void) => () => { stop(); fn?.(); };
  const nav = useEdgeNav({ onPrev: onPrev && go(onPrev), onNext: onNext && go(onNext) });
  useEffect(() => {
    const h = (e: KeyboardEvent) => arrowKeys(e, onPrev && go(onPrev), onNext && go(onNext));
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPrev, onNext]);

  // Okurken aktif dize ekranın ortasına kayar
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (!active) return;
    const el = rowRefs.current[active.i];
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = el.getBoundingClientRect();
    const target = r.top - (window.innerHeight - r.height) / 2;
    if (Math.abs(target) > 40) window.scrollBy({ top: target, behavior: reduce ? "auto" : "smooth" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.i]);

  return (
    <div className="max-w-3xl mx-auto" {...nav}>
      <ReaderMenu rate={rate} setRate={setRate} showPinyin={showPinyin} setShowPinyin={setShowPinyin} showTr={showTr} setShowTr={setShowTr} />
      <button onClick={() => { stop(); onBack(); }} className="text-sm text-zinc-500 hover:text-zinc-900 mb-3">
        ← Tüm şiirler
      </button>

      <article className="bg-white rounded-3xl border shadow-xl overflow-hidden">
        <div className="p-6 sm:p-10">
          <div className="text-2xl font-black text-zinc-400">Tiny Chinese Classics · 唐诗</div>
          <h2 className="mt-2 text-5xl sm:text-7xl font-black">
            <Ruby tokens={p.title} lit={0} showPinyin={showPinyin} size="xl" onPick={(t) => setSel({ zh: t[0], py: t[1] })} />
          </h2>
          <div className="mt-3 h-2.5 w-28 rounded-full bg-yellow-400 mx-auto" />
          <p className="mt-3 text-zinc-600">
            {tx(lang, p.titleTr, p.titleEn)} — <span className="font-medium">{tx(lang, p.authorTr, p.authorEn)}</span>
          </p>

          {/* İllüstrasyon */}
          <div className={`mt-6 rounded-3xl bg-gradient-to-br ${p.gradient} p-5 sm:p-8`}>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
              {p.items.map((it, i) => (
                <span
                  key={i}
                  className="text-6xl sm:text-7xl drop-shadow select-none"
                  style={{ transform: `rotate(${(i % 3) * 6 - 6}deg) translateY(${(i % 2) * 8}px)` }}
                >
                  {it.e}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <PlayAllButton playing={!!active} onPlayAll={() => play(texts, 0, rate)} onStop={stop} label="Şiiri oku" />
          </div>

          {/* Dizeler (karaoke) */}
          <div className="mt-8 space-y-5">
            {p.lines.map((l, i) => {
              const isActive = active?.i === i;
              return (
                <div key={i} ref={(el) => { rowRefs.current[i] = el; }} className={`text-center rounded-2xl p-3 transition-colors ${isActive ? "bg-yellow-50 ring-2 ring-yellow-300" : ""}`}>
                  <div className="flex items-center justify-center gap-3">
                    <Ruby
                      tokens={l.t}
                      lit={isActive ? litFor(l.t, active!) : 0}
                      showPinyin={showPinyin}
                      size="lg"
                      onPick={(t) => setSel({ zh: t[0], py: t[1] })}
                    />
                    <SpeakButton size="sm" tone="red" active={isActive} onClick={() => play(texts, i, rate, true)} title="Bu dizeyi dinle" />
                  </div>
                  {showTr && <Gloss tr={l.tr} en={l.en} className="mt-1 text-sm text-zinc-600" />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Etkinlikler */}
        <div className="border-t-8 border-yellow-400 bg-yellow-50/60 p-6 sm:p-10 space-y-10">
          <section>
            <h3 className="text-xl sm:text-2xl font-black">🔎 Find &amp; Point <span className="text-base font-semibold text-zinc-500">· Bul ve Göster</span></h3>
            {step < p.items.length && target !== undefined ? (
              <>
                <p className="mt-3">
                  Bul: <span className="text-3xl font-bold align-middle">{p.items[target].z}</span>{" "}
                  <span className="text-zinc-500">{p.items[target].p}</span>
                  <SpeakButton size="sm" tone="red" onClick={() => speakChinese(p.items[target].z, 0.8)} title="Dinle" />
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {p.items.map((it, i) => (
                    <button
                      key={i}
                      onClick={() => pickItem(i)}
                      disabled={found.has(i)}
                      className={`text-5xl w-20 h-20 rounded-2xl bg-white border-2 transition ${
                        found.has(i) ? "opacity-30 border-emerald-400" : wrong === i ? "border-red-400 animate-pulse" : "border-yellow-200 hover:border-[#C1272D]"
                      }`}
                    >
                      {it.e}
                    </button>
                  ))}
                </div>
                {wrong !== null && <p className="mt-2 text-sm text-red-600">Bu değil, tekrar dene! (Bu: {p.items[wrong].z} = {tx(lang, p.items[wrong].tr, p.items[wrong].en)})</p>}
                <p className="mt-2 text-xs text-zinc-500">{step}/{p.items.length} bulundu</p>
              </>
            ) : (
              <div className="mt-3 bg-white rounded-2xl border p-4">
                <p className="font-semibold text-emerald-700">🎉 Hepsini buldun!</p>
                <div className="mt-2 flex flex-wrap gap-3 text-sm">
                  {p.items.map((it, i) => (
                    <span key={i} className="bg-yellow-50 border border-yellow-200 rounded-xl px-3 py-1.5">
                      {it.e} <b>{it.z}</b> {it.p} — {tx(lang, it.tr, it.en)}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setOrder(shuffle(p.items.map((_, i) => i)));
                    setStep(0);
                    setFound(new Set());
                  }}
                  className="mt-3 px-4 py-2 rounded-full bg-zinc-900 text-white text-sm"
                >
                  Tekrar oyna
                </button>
              </div>
            )}
          </section>

          <section>
            <h3 className="text-xl sm:text-2xl font-black">✏️ Boşluğu Doldur <span className="text-base font-semibold text-zinc-500">· Fill in the Blank</span></h3>
            <div className="mt-4 space-y-4">
              {p.cloze.map((c, ci) => {
                const line = p.lines[c.line];
                const ans = clozeAns[ci];
                return (
                  <div key={ci} className="bg-white rounded-2xl border p-4">
                    <div className="flex flex-wrap items-end gap-1 text-3xl">
                      {line.t.map((t, ti) =>
                        t[0] === c.ch ? (
                          <span
                            key={ti}
                            className={`inline-block min-w-[2.2rem] text-center border-b-4 ${
                              ans === undefined ? "border-zinc-300 text-transparent" : ans === c.ch ? "border-emerald-500 text-emerald-700" : "border-red-400 text-red-600"
                            }`}
                          >
                            {ans ?? "＿"}
                          </span>
                        ) : (
                          <span key={ti}>{t[0]}</span>
                        )
                      )}
                    </div>
                    <Gloss tr={line.tr} en={line.en} className="text-sm text-zinc-500 mt-1" />
                    <div className="mt-3 flex gap-2">
                      {(clozeOpts[ci] ?? []).map((o) => (
                        <button
                          key={o}
                          disabled={ans === c.ch}
                          onClick={() => setClozeAns((a) => ({ ...a, [ci]: o }))}
                          className="w-14 h-14 text-2xl rounded-xl bg-white border-2 border-yellow-200 hover:border-[#C1272D] disabled:opacity-60"
                        >
                          {o}
                        </button>
                      ))}
                      {ans !== undefined && (
                        <span className="self-center text-sm ml-2">{ans === c.ch ? "✅ Doğru!" : "❌ Tekrar dene"}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section>
            <h3 className="text-xl sm:text-2xl font-black">📚 Kelimeler <span className="text-base font-semibold text-zinc-500">· Şiirdeki nesneler</span></h3>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {p.items.map((it, i) => (
                <button
                  key={i}
                  onClick={() => speakChinese(it.z, 0.8)}
                  className="bg-white rounded-2xl border border-yellow-200 p-3 text-center hover:shadow"
                >
                  <div className="text-4xl">{it.e}</div>
                  <div className="text-2xl font-bold mt-1">{it.z}</div>
                  <div className="text-xs text-zinc-500">{it.p}</div>
                  <div className="text-sm">{tx(lang, it.tr, it.en)}</div>
                </button>
              ))}
            </div>
          </section>
        </div>
      </article>

      {sel && <WordPanel sel={sel} byHanzi={byHanzi} onClose={() => setSel(null)} />}
    </div>
  );
}

/* =====================  LİSTE / ANA SAYFA  ===================== */
export default function ReadingPage() {
  const { words } = useVocab();
  const { lang } = useLang();
  const [data, setData] = useState<ReadingData | null>(null);
  const [error, setError] = useState(false);
  const [section, setSection] = useState<"stories" | "poems">("stories");
  // band: "" = seviye kartları ekranı, "Hepsi" = tüm parçalar, "HSK n" = o seviyenin parçaları
  const [band, setBand] = useState<string>("");
  const [cat, setCat] = useState<string>("Hepsi");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/data/reading.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setError(true));
  }, []);

  const byHanzi = useMemo(() => {
    const m = new Map<string, Word>();
    for (const w of words) {
      const prev = m.get(w.hanzi);
      if (!prev || w.level < prev.level) m.set(w.hanzi, w);
    }
    return m;
  }, [words]);

  if (error) return <div className="text-center py-16 text-zinc-500">Okuma içeriği yüklenemedi.</div>;
  if (!data) return <div className="text-center py-16 text-zinc-400">Yükleniyor…</div>;

  // Düğme şeridi sayıları: seçili seviyeye göre her kategoride kaç parça var
  const inBand = data.passages.filter((p) => band === "Hepsi" || p.band === band);
  const catCount = (c: string) => inBand.filter((p) => p.cat === c).length;
  const list = inBand.filter((p) => cat === "Hepsi" || p.cat === cat);

  const passage = section === "stories" ? data.passages.find((p) => p.id === openId) : undefined;
  const poem = section === "poems" ? data.poems.find((p) => p.id === openId) : undefined;
  // Sağ/sol kenar: listedeki sonraki/önceki parça (şiirlerde sonraki/önceki şiir)
  const stepTo = (ids: string[], d: number) => {
    const j = ids.indexOf(openId ?? "") + d;
    return j >= 0 && j < ids.length ? () => { setOpenId(ids[j]); window.scrollTo({ top: 0 }); } : undefined;
  };
  if (passage) {
    const ids = list.some((x) => x.id === passage.id) ? list.map((x) => x.id) : data.passages.map((x) => x.id);
    return <PassageReader key={passage.id} p={passage} byHanzi={byHanzi} onBack={() => setOpenId(null)} onPrev={stepTo(ids, -1)} onNext={stepTo(ids, 1)} />;
  }
  if (poem) {
    const ids = data.poems.map((x) => x.id);
    return <PoemReader key={poem.id} p={poem} byHanzi={byHanzi} onBack={() => setOpenId(null)} onPrev={stepTo(ids, -1)} onNext={stepTo(ids, 1)} />;
  }
  const filtersOn = band !== "" || cat !== "Hepsi";
  const levelCount = (b: string) => data.passages.filter((p) => p.band === b).length;
  const levelCats = (b: string) => [...new Set(data.passages.filter((p) => p.band === b).map((p) => p.cat ?? ""))].filter(Boolean);

  return (
    <div className="max-w-5xl mx-auto">
      <PageMenu
        title="📚 Okuma"
        portalTo="page-menu-slot"
        active={section === "stories" && filtersOn}
        onReset={() => { setBand(""); setCat("Hepsi"); }}
      >
        <MenuRow label="Bölüm">
          <MenuSelect
            value={section}
            onChange={(v) => setSection(v as "stories" | "poems")}
            options={[{ value: "stories", label: "📖 Okuma Parçaları" }, { value: "poems", label: "🏮 Klasik Şiirler" }]}
          />
        </MenuRow>
        {section === "stories" && (
          <>
            <MenuRow label="Seviye">
              <MenuSelect
                value={band}
                onChange={(v) => { setBand(v); setCat("Hepsi"); }}
                options={[{ value: "", label: "Seviye kartları" }, { value: "Hepsi", label: "Hepsi" }, ...LEVEL_CARDS.map((l) => ({ value: l.band, label: l.band }))]}
              />
            </MenuRow>
            <MenuRow label="Kategori">
              <MenuSelect
                value={cat}
                onChange={setCat}
                options={[{ value: "Hepsi", label: "Hepsi" }, ...CATS.map((c) => ({ value: c, label: `${CAT_ICON[c]} ${c}` }))]}
              />
            </MenuRow>
          </>
        )}
        <MenuToneSwitch />
      </PageMenu>

      {section === "stories" && band === "" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LEVEL_CARDS.map((l) => {
            const n = levelCount(l.band);
            const cats = levelCats(l.band);
            return (
              <button
                key={l.band}
                onClick={() => { setBand(l.band); setCat("Hepsi"); }}
                className={`text-left bg-gradient-to-br ${l.grad} rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition p-6 relative overflow-hidden group`}
              >
                <div className="text-4xl font-black text-zinc-900">{l.band}</div>
                <div className="mt-1 text-sm font-semibold text-zinc-600">{l.sub}</div>
                <div className="mt-3 h-2 w-14 rounded-full bg-yellow-400 group-hover:w-24 transition-all mx-auto" />
                <div className="mt-3 text-sm font-bold text-zinc-800">{n} parça</div>
                <div className="mt-1 text-lg leading-snug">{cats.map((c) => CAT_ICON[c]).join(" ")}</div>
              </button>
            );
          })}
          <button
            onClick={() => { setBand("Hepsi"); setCat("Hepsi"); }}
            className="text-left bg-gradient-to-br from-zinc-200 to-zinc-50 rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition p-6"
          >
            <div className="text-4xl font-black text-zinc-900">✨ Hepsi</div>
            <div className="mt-1 text-sm font-semibold text-zinc-600">Tüm seviyeler</div>
            <div className="mt-3 h-2 w-14 rounded-full bg-yellow-400 mx-auto" />
            <div className="mt-3 text-sm font-bold text-zinc-800">{data.passages.length} parça</div>
          </button>
        </div>
      )}

      {section === "stories" && band !== "" && (
        <>
          <button onClick={() => { setBand(""); setCat("Hepsi"); }} className="text-sm text-zinc-500 hover:text-zinc-900 mb-3">
            ← Seviyeler
          </button>
          {band !== "Hepsi" && <h2 className="text-3xl font-black text-zinc-900 mb-4">{band}</h2>}
          {/* Kategori düğmeleri */}
          <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="Kategori">
            {["Hepsi", ...CATS].map((c) => {
              const n = c === "Hepsi" ? inBand.length : catCount(c);
              if (c !== "Hepsi" && n === 0) return null;
              const on = cat === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCat(c)}
                  className={`px-3.5 py-1.5 rounded-full border text-sm font-semibold transition whitespace-nowrap ${
                    on ? "bg-[#C1272D] border-[#C1272D] text-white shadow" : "bg-white border-zinc-200 hover:border-zinc-400 text-zinc-700"
                  }`}
                >
                  {c === "Hepsi" ? "✨" : CAT_ICON[c]} {c} <span className={on ? "text-white/80" : "text-zinc-400"}>{n}</span>
                </button>
              );
            })}
          </div>
          {list.length === 0 && <div className="text-center py-12 text-zinc-400">Bu seçimde parça yok. Seviye veya kategoriyi değiştir.</div>}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {list.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setOpenId(p.id)}
                className={`text-left bg-gradient-to-br ${STORY_CARD_COLORS[i % STORY_CARD_COLORS.length]} rounded-3xl border shadow-sm hover:shadow-xl transition p-6 relative overflow-hidden group`}
              >
                <span className="absolute right-3 top-3 text-5xl opacity-80">{p.emoji}</span>
                <div className="text-xl font-black text-zinc-400">{p.band.replace(" ", "").replace("HSK", "HSK ")}</div>
                <div className="mt-4 text-3xl font-black leading-tight text-zinc-900">{toWestern(p.title.map((t) => t[0]).join(""))}</div>
                <div className="mt-3 h-2 w-16 rounded-full bg-yellow-400 group-hover:w-24 transition-all mx-auto" />
                <div className="mt-3 text-sm text-zinc-600">{tx(lang, p.titleTr, p.titleEn)}</div>
                <div className="mt-1 text-xs text-zinc-500">
                  {p.cat ? `${CAT_ICON[p.cat] ?? ""} ${p.cat} • ` : ""}{wordCount(p)} kelime • {p.sents.length} cümle
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {section === "poems" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {data.poems.map((p) => (
            <button
              key={p.id}
              onClick={() => setOpenId(p.id)}
              className={`text-left rounded-3xl border shadow-sm hover:shadow-xl transition p-6 bg-gradient-to-br ${p.gradient} relative overflow-hidden group`}
            >
              <div className="text-sm font-bold text-zinc-600">Tiny Chinese Classics</div>
              <div className="mt-3 text-5xl font-black text-zinc-900">{toWestern(p.title.map((t) => t[0]).join(""))}</div>
              <div className="mt-3 h-2 w-16 rounded-full bg-yellow-400 group-hover:w-24 transition-all mx-auto" />
              <div className="mt-3 text-sm text-zinc-700">{tx(lang, p.titleTr, p.titleEn)}</div>
              <div className="text-xs text-zinc-600">{tx(lang, p.authorTr, p.authorEn)}</div>
              <div className="mt-3 text-2xl">{p.items.map((i) => i.e).join(" ")}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
