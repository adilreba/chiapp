"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CATEGORIES, LEVELS, LEVEL_LABEL, shuffle, getExamples, type Level, type Word } from "@/data/words";
import { useVocab, relatedWords } from "@/data/vocab";
import { STORIES, storyWordCount } from "@/data/stories";
import { STORIES_EN } from "@/data/storiesEn";
import { meaning, shortEn, useLang } from "@/lib/lang";
import { useSrs, intervalLabel, type Rating } from "@/hooks/useSrs";
import { speakChinese, stopSpeaking } from "@/lib/speech";
import { useStudy } from "@/lib/study";
import SentenceBox from "@/components/SentenceBox";
import { MenuRow, MenuSelect, MenuSwitch, MenuToneSwitch, PageMenu } from "@/components/PageMenu";
import { SpeakButton, StarButton, StatusBadge, StatusPicker, ToneHanzi, TonePinyin, useStatusTop } from "@/components/StudyUi";

type Mode = "study" | "all" | "hard" | "unknown" | "saved";

const MODES: { id: Mode; label: string; hint: string }[] = [
  { id: "study", label: "Akıllı Çalışma", hint: "Tekrar zamanı gelenler + yeni kartlar" },
  { id: "all", label: "Tüm Kartlar", hint: "Hepsini sırayla gez" },
  { id: "unknown", label: "Öğrenilmeyenler", hint: "Henüz öğrendim demediklerin" },
  { id: "hard", label: "Zorlananlar", hint: "Tekrar / Zor dediklerin" },
  { id: "saved", label: "⭐ Kaydedilenler", hint: "Yıldızla kaydettiğin kelimeler" },
];

const NEW_PER_SESSION = 20;
const DUE_PER_SESSION = 100;

function BackHead({ word, onFlipBack, onSpeak }: { word: Word; onFlipBack: () => void; onSpeak: () => void }) {
  const { lang } = useLang();
  return (
    <div className="relative pb-4 border-b border-zinc-100 text-center">
      <div className="flex items-center justify-center gap-2">
        <span className="text-3xl sm:text-4xl font-bold text-zinc-900 leading-tight">{word.hanzi}</span>
        <span className="text-base text-zinc-500">{word.pinyin}</span>
      </div>
      <div className="mt-1 text-base font-medium text-zinc-700">
        {lang === "en" ? shortEn(word.english, 3) || word.turkish : word.turkish}
      </div>
      {lang === "both" && word.english && <div className="mt-0.5 text-xs italic text-zinc-500">{shortEn(word.english, 3)}</div>}
      <div className="absolute right-0 top-0 flex items-center gap-2">
        <SpeakButton size="sm" onClick={onSpeak} title="Kelimeyi dinle" />
        <button onClick={onFlipBack} className="px-3 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200 text-xs font-medium">
          ↺ Ön yüz
        </button>
      </div>
    </div>
  );
}

const RATINGS: { id: Rating; label: string; key: string; cls: string }[] = [
  { id: "again", label: "Tekrar", key: "1", cls: "bg-red-600 hover:bg-red-700" },
  { id: "hard", label: "Zor", key: "2", cls: "bg-amber-500 hover:bg-amber-600" },
  { id: "good", label: "İyi", key: "3", cls: "bg-emerald-600 hover:bg-emerald-700" },
  { id: "easy", label: "Kolay", key: "4", cls: "bg-sky-600 hover:bg-sky-700" },
];

export default function FlashcardDeck() {
  const { lang } = useLang();
  const { known, setStatus, favWords, toggleFavWord } = useStudy();
  const srs = useSrs();
  const { words: WORDS, byId: WORD_BY_ID } = useVocab();
  const wordsRef = useRef(WORDS);

  // Ek örnek cümleler (public/data/extra.json): her kelimeye 4 cümleye tamamlama
  const [extra, setExtra] = useState<Record<string, [string, string, string, string?][]>>({});
  useEffect(() => {
    let cancelled = false;
    fetch("/data/extra.json", { cache: "force-cache" })
      .then((r) => (r.ok ? r.json() : {}))
      .then((d) => { if (!cancelled) setExtra(d); })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);
  const examplesFor = (w: Word) => {
    const base = getExamples(w);
    if (base.length >= 4) return base.slice(0, 4);
    const seen = new Set(base.map((e) => e.hanzi));
    const add = (extra[w.hanzi] ?? []).filter(([z]) => !seen.has(z)).map(([hanzi, pinyin, turkish, english]) => ({ hanzi, pinyin, turkish, english }));
    return [...base, ...add].slice(0, 4);
  };

  const [level, setLevel] = useState<Level | "all">("all");
  const [cat, setCat] = useState<string>("Tümü");
  const [mode, setMode] = useState<Mode>("study");
  const [shuffleOn, setShuffleOn] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [storyOpen, setStoryOpen] = useState(false);

  const [queue, setQueue] = useState<string[]>([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [finished, setFinished] = useState(false);
  const [sess, setSess] = useState({ again: 0, hard: 0, good: 0, easy: 0 });
  const [counts, setCounts] = useState({ due: 0, fresh: WORDS.length });

  // Güncel verileri efektlerde okumak için ref
  const cardsRef = useRef(srs.cards);
  const knownRef = useRef(known);
  const favRef = useRef(favWords);
  useEffect(() => {
    cardsRef.current = srs.cards;
    knownRef.current = known;
    favRef.current = favWords;
    wordsRef.current = WORDS;
  }, [srs.cards, known, favWords, WORDS]);

  // Sayaçlar (Date.now yalnızca efekt içinde)
  useEffect(() => {
    const now = Date.now();
    let due = 0;
    let fresh = 0;
    for (const w of WORDS) {
      const c = srs.cards[w.id];
      if (!c) fresh++;
      else if (c.due <= now) due++;
    }
    setCounts({ due, fresh });
  }, [srs.cards, WORDS]);

  // Oturum kuyruğunu kur
  const build = useCallback(() => {
    const now = Date.now();
    const cards = cardsRef.current;
    const kn = knownRef.current;
    let list = wordsRef.current.filter(
      (w) => (level === "all" || w.level === level) && (cat === "Tümü" || w.category === cat)
    );
    if (mode === "study") {
      // önce tekrar zamanı gelenler, sonra her oturumda en fazla NEW_PER_SESSION yeni kart
      const due = list.filter((w) => cards[w.id] && cards[w.id].due <= now).slice(0, DUE_PER_SESSION);
      const fresh = list.filter((w) => !cards[w.id]).slice(0, NEW_PER_SESSION);
      list = [...due, ...fresh];
    } else if (mode === "hard") {
      list = list.filter((w) => {
        const c = cards[w.id];
        return !!c && c.box <= 1;
      });
    } else if (mode === "unknown") {
      list = list.filter((w) => !kn.has(w.id));
    } else if (mode === "saved") {
      list = list.filter((w) => favRef.current.has(w.id));
    }
    if (shuffleOn) list = shuffle(list);
    setQueue(list.map((w) => w.id));
    setPos(0);
    setFlipped(false);
    setFinished(false);
    setSess({ again: 0, hard: 0, good: 0, easy: 0 });
    stopSpeaking();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level, cat, mode, shuffleOn, WORDS.length]);

  useEffect(() => {
    if (srs.loaded) build();
  }, [srs.loaded, build]);

  const current: Word | undefined = queue[pos] ? WORD_BY_ID[queue[pos]] : undefined;
  const total = queue.length;
  const topCls = useStatusTop(current?.id ?? "");
  const card = current ? srs.cards[current.id] : undefined;
  const box = card?.box ?? 0;

  const goNext = useCallback(() => {
    stopSpeaking();
    setFlipped(false);
    if (pos + 1 >= queue.length) setFinished(true);
    else setPos(pos + 1);
  }, [pos, queue.length]);

  const goPrev = useCallback(() => {
    stopSpeaking();
    setFlipped(false);
    setFinished(false);
    setPos((p) => Math.max(0, p - 1));
  }, []);

  const rateCard = useCallback(
    (rating: Rating) => {
      const id = queue[pos];
      if (!id) return;
      srs.rate(id, rating);
      if (rating === "again") setStatus(id, "learning");
      else if (rating === "hard") setStatus(id, "almost");
      else setStatus(id, "learned");
      setSess((s) => ({ ...s, [rating]: s[rating] + 1 }));
      const len = rating === "again" ? queue.length + 1 : queue.length;
      if (rating === "again") setQueue((q) => [...q, id]);
      stopSpeaking();
      setFlipped(false);
      if (pos + 1 >= len) setFinished(true);
      else setPos(pos + 1);
    },
    [queue, pos, srs, setStatus]
  );

  // Kart yüksekliği: ekrandan üst başlık ve alt şerit (puan düğmeleri + sayaçlar) çıkarılır
  const bottomRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fit = () => {
      const root = rootRef.current;
      const top = topRef.current;
      const bottom = bottomRef.current;
      if (!root || !top || !bottom) return;
      const h = window.innerHeight - top.getBoundingClientRect().bottom - bottom.getBoundingClientRect().height - 12;
      root.style.setProperty("--card-h", Math.max(300, h) + "px");
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  });

  // Sağa/sola kaydırma: önceki/sonraki kart. Düğme ve cümle kutusu kendi tıklamasını alır.
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const onSwipeStart = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onSwipeEnd = (e: React.PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current.x;
    const dy = e.clientY - swipe.current.y;
    swipe.current = null;
    if (Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else if (pos > 0) goPrev();
      return;
    }
    // Dikey kaydırma kartı çevirmesin
    if (Math.abs(dy) > 30) return;
    const raw = e.target instanceof Element ? e.target : null;
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const interactive = "button, a, input, label, [data-no-flip]";
    if (raw?.closest(interactive) || hit?.closest(interactive)) return;
    // Sol kenar önceki kart, sağ kenar sonraki kart, orta ön/arka yüz
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const zone = box.width * 0.22;
    if (e.clientX - box.left < zone) {
      if (pos > 0) goPrev();
    } else if (box.right - e.clientX < zone) goNext();
    else setFlipped((f) => !f);
  };

  // Klavye kısayolları
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
      if (e.code === "Space" && tag !== "BUTTON") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (flipped && ["1", "2", "3", "4"].includes(e.key)) rateCard(RATINGS[Number(e.key) - 1].id);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [flipped, goNext, goPrev, rateCard]);

  return (
    <div ref={rootRef} className="w-full">
      <PageMenu
        title=""
        portalTo="page-menu-slot"
        active={mode !== "study" || level !== "all" || cat !== "Tümü" || shuffleOn}
        onReset={() => { setMode("study"); setLevel("all"); setCat("Tümü"); setShuffleOn(false); }}
      >
        <MenuRow label="Çalışma modu">
          <MenuSelect value={mode} onChange={(v) => setMode(v as typeof mode)} options={MODES.map((m) => ({ value: m.id, label: m.label }))} />
        </MenuRow>
        <MenuRow label="Seviye">
          <MenuSelect
            value={String(level)}
            onChange={(v) => setLevel(v === "all" ? "all" : (Number(v) as Level))}
            options={[{ value: "all", label: "Tüm seviyeler" }, ...LEVELS.map((lv) => ({ value: String(lv), label: LEVEL_LABEL[lv] }))]}
          />
        </MenuRow>
        <MenuRow label="Kategori">
          <MenuSelect value={cat} onChange={setCat} options={CATEGORIES.map((c) => ({ value: c, label: c }))} />
        </MenuRow>
        <MenuSwitch label="Karıştır" on={shuffleOn} onChange={setShuffleOn} />
        <MenuSwitch label="Pinyin göster" on={showPinyin} onChange={setShowPinyin} />
        <MenuToneSwitch />
      </PageMenu>

      <div ref={topRef} />
      {/* İçerik */}
      {!srs.loaded ? (
        <div className="text-center py-16 text-zinc-400">Yükleniyor…</div>
      ) : total === 0 ? (
        <div className="bg-white border rounded-3xl text-center py-14 px-6">
          <div className="text-5xl mb-3">{mode === "study" ? "🎉" : "🔍"}</div>
          <h3 className="text-xl font-bold">
            {mode === "study" ? "Bugünlük tekrar bitti!" : "Bu filtreyle kart yok"}
          </h3>
          <p className="text-zinc-500 mt-2 text-sm">
            {mode === "study"
              ? "Şu an tekrar zamanı gelen kart yok. Tüm kartlara göz atabilirsin."
              : "Farklı bir seviye, kategori veya mod dene."}
          </p>
          <button onClick={() => setMode("all")} className="mt-5 px-6 py-3 rounded-full bg-[#C1272D] text-white font-semibold">
            Tüm kartları göster
          </button>
        </div>
      ) : finished ? (
        <div className="bg-white border rounded-3xl text-center py-12 px-6">
          <div className="text-6xl mb-3">🏁</div>
          <h3 className="text-2xl font-bold">Oturum tamamlandı!</h3>
          <div className="mt-4 flex justify-center gap-3 flex-wrap text-sm">
            <span className="px-3 py-1.5 rounded-full bg-red-50 text-red-700">Tekrar: {sess.again}</span>
            <span className="px-3 py-1.5 rounded-full bg-amber-50 text-amber-700">Zor: {sess.hard}</span>
            <span className="px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">İyi: {sess.good}</span>
            <span className="px-3 py-1.5 rounded-full bg-sky-50 text-sky-700">Kolay: {sess.easy}</span>
          </div>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <button onClick={build} className="px-6 py-3 rounded-full bg-[#C1272D] text-white font-semibold">Yeni oturum</button>
            <button onClick={goPrev} className="px-6 py-3 rounded-full bg-white border">← Son karta dön</button>
          </div>
        </div>
      ) : current ? (
        <div className="touch-pan-y" onPointerDown={onSwipeStart} onPointerUp={onSwipeEnd} onPointerCancel={() => (swipe.current = null)}>
          {!flipped ? (
            /* ÖN YÜZ */
            <div
              key={`front-${current.id}-${pos}`}
              className={`card-anim relative rounded-3xl bg-white border border-t-[10px] ${topCls} p-8 pb-20 h-[var(--card-h)] min-h-[420px] flex flex-col items-center justify-center text-center cursor-pointer shadow-2xl select-none`}
            >
              <span className="text-xs uppercase tracking-widest text-zinc-400 mb-4">
                {current.category} • {LEVEL_LABEL[current.level]}
              </span>
              <ToneHanzi hanzi={current.hanzi} pinyin={current.pinyin} className="text-8xl font-bold leading-tight" />
              {showPinyin && (
                <span className="mt-4 text-3xl font-medium">
                  <TonePinyin pinyin={current.pinyin} className="text-zinc-600" />
                </span>
              )}
              <span className="mt-8 text-xs text-zinc-400">Cevabı, cümleleri ve okumayı görmek için karta dokun (Boşluk)</span>
              <div className="absolute top-4 left-4" onClick={(e) => e.stopPropagation()}>
                <StarButton on={favWords.has(current.id)} onClick={() => toggleFavWord(current.id)} title={favWords.has(current.id) ? "Kaydedilenlerden çıkar" : "Kelimeyi kaydet"} />
              </div>
              <div className="absolute top-4 right-4">
                <StatusBadge id={current.id} />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-end gap-3" onClick={(e) => e.stopPropagation()}>
                <StatusPicker id={current.id} />
                <SpeakButton size="lg" onClick={() => speakChinese(current.hanzi)} title="Kelimeyi dinle" />
              </div>
            </div>
          ) : (
            /* ARKA YÜZ */
            <div
              key={`back-${current.id}-${pos}`}
              className="card-anim relative rounded-3xl bg-white border-2 border-[#C1272D]/20 shadow-2xl p-5 sm:p-7 h-[var(--card-h)] min-h-[420px] overflow-y-auto overscroll-contain"
            >
              <BackHead word={current} onFlipBack={() => setFlipped(false)} onSpeak={() => speakChinese(current.hanzi)} />

              {/* Örnek cümleler */}
              <div className="mt-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  {examplesFor(current).length === 0 && (
                    <div className="bg-zinc-50 border rounded-2xl p-4 text-sm sm:col-span-2">
                      <p className="text-zinc-500 mb-2">Bu kelime için hazır örnek cümle yok. İlgili HSK kelimeleri:</p>
                      {relatedWords(current, WORDS).map((rw) => (
                        <p key={rw.id}>
                          <span className="font-semibold text-base">{rw.hanzi}</span>{" "}
                          <span className="text-zinc-500">{rw.pinyin}</span> — {meaning(rw, lang)}
                        </p>
                      ))}
                    </div>
                  )}
                  {examplesFor(current).map((ex, i) => (
                    <SentenceBox key={i} ex={ex} wordId={current.id} target={current.hanzi} cycle />
                  ))}
                </div>
              </div>

              {/* Kısa okuma (kapalı başlar, dokununca açılır) */}
              {STORIES[current.id] && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setStoryOpen((o) => !o)}
                    aria-expanded={storyOpen}
                    className="w-full flex items-center justify-between gap-2 rounded-xl bg-sky-50 border border-sky-100 px-3 py-2 text-sm font-bold text-zinc-800 hover:bg-sky-100"
                  >
                    <span>
                      📖 Kısa Okuma <span className="font-normal text-zinc-400">({storyWordCount(STORIES[current.id])} kelime)</span>
                    </span>
                    <span className={`text-zinc-400 transition-transform ${storyOpen ? "rotate-180" : ""}`}>▾</span>
                  </button>
                  {storyOpen && (
                    <div className="mt-2">
                      <SentenceBox
                        ex={{ hanzi: STORIES[current.id].hanzi, pinyin: STORIES[current.id].pinyin, turkish: STORIES[current.id].turkish, english: STORIES_EN[current.id] }}
                        wordId={current.id}
                        target={current.hanzi}
                        variant="sky"
                        size="md"
                        rate={0.65}
                        saveable={false}
                        cycle
                        breakSentences
                      />
                    </div>
                  )}
                </div>
              )}

            </div>
          )}

        </div>
      ) : null}
      <div ref={bottomRef} className="fixed bottom-0 inset-x-0 z-20 bg-[#FFF8F0]">
        <div className="w-full mx-auto px-0">
          {/* Alt kontroller */}
          <div className="mt-2">
            {!flipped ? (
              <button
                onClick={() => setFlipped(true)}
                className="w-full py-4 rounded-2xl bg-zinc-900 text-white font-semibold text-lg shadow hover:bg-zinc-800"
              >
                Cevabı Göster <span className="opacity-60 text-sm">(Boşluk)</span>
              </button>
            ) : (
              <div>
                <div className="grid grid-cols-4 gap-1.5">
                  {RATINGS.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => rateCard(r.id)}
                      className={`py-1.5 rounded-xl text-white text-sm font-semibold shadow transition ${r.cls}`}
                    >
                      <div>{r.label}</div>
                      <div className="text-[10px] font-normal opacity-85">{intervalLabel(box, r.id)} • {r.key}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-2 border-t border-zinc-200 grid grid-cols-4 px-2 py-1.5 text-center">
              {[
                { label: "Yeni", value: counts.fresh, color: "text-sky-600" },
                { label: "Tekrar", value: counts.due, color: "text-red-600" },
                { label: "Öğrendim", value: known.size, color: "text-emerald-600" },
                { label: "Oturum", value: total ? `${Math.min(pos + 1, total)}/${total}` : "0", color: "text-zinc-800" },
              ].map((s) => (
                <div key={s.label}>
                  <div className={`text-base font-bold leading-tight ${s.color}`}>{s.value}</div>
                  <div className="text-[10px] text-zinc-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
