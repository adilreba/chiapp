"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getExamples, LEVELS, LEVEL_LABEL, type Level, type Word } from "@/data/words";
import { useVocab } from "@/data/vocab";
import { LangSwitch, meaning, useLang } from "@/lib/lang";
import { useStudy } from "@/lib/study";
import { useProgress } from "@/hooks/useProgress";
import { speakChinese } from "@/lib/speech";
import FlashcardDeck from "@/components/FlashcardDeck";
import QuizGame from "@/components/QuizGame";
import MatchingGame from "@/components/MatchingGame";
import TypingGame from "@/components/TypingGame";
import Dictionary from "@/components/Dictionary";
import SpeakingTrainer from "@/components/SpeakingTrainer";
import ReadingPage from "@/components/ReadingPage";
import SavedPage from "@/components/SavedPage";
import ThemesPage from "@/components/ThemesPage";
import SongsPage from "@/components/SongsPage";
import RulesPage from "@/components/RulesPage";
import AntonymsPage from "@/components/AntonymsPage";
import SentenceBox from "@/components/SentenceBox";
import { MenuRow, MenuSelect, PageMenu } from "@/components/PageMenu";
import { SpeakButton, StarButton, StatusBadge, StatusPicker, ToneHanzi, TonePinyin } from "@/components/StudyUi";

type Tab = "home" | "cards" | "read" | "games" | "dict" | "themes" | "songs" | "rules" | "antonyms" | "saved" | "speak";
type Game = "quiz" | "match" | "type";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "home", label: "Ana Sayfa", icon: "🏠" },
  { id: "cards", label: "Kelime Kartları", icon: "🃏" },
  { id: "read", label: "Okuma", icon: "📚" },
  { id: "games", label: "Oyunlar", icon: "🎮" },
  { id: "dict", label: "Sözlük", icon: "📖" },
  { id: "themes", label: "Konular", icon: "🗂️" },
  { id: "songs", label: "Şarkılar", icon: "🎶" },
  { id: "rules", label: "Kurallar", icon: "📐" },
  { id: "antonyms", label: "Zıtlar", icon: "↔️" },
  { id: "saved", label: "Kaydedilenler", icon: "⭐" },
  { id: "speak", label: "Konuşma", icon: "🎤" },
];

function LevelRow({ value, onChange, counts }: { value: Level | "all"; onChange: (v: Level | "all") => void; counts: Record<number, number> }) {
  return (
    <MenuRow label="Seviye" hint="Bu seviyeye kadar">
      <MenuSelect
        value={String(value)}
        onChange={(v) => onChange(v === "all" ? "all" : (Number(v) as Level))}
        options={[{ value: "all", label: "HSK 1-6" }, ...LEVELS.map((lv) => ({ value: String(lv), label: `${LEVEL_LABEL[lv]}${counts[lv] ? ` (${counts[lv]})` : ""}` }))]}
      />
    </MenuRow>
  );
}

export default function Home() {
  const [tab, setTab] = useState<Tab>("home");
  const [themesNavKey, setThemesNavKey] = useState(0);
  const [songsNavKey, setSongsNavKey] = useState(0);
  const [rulesNavKey, setRulesNavKey] = useState(0);
  const [antonymsNavKey, setAntonymsNavKey] = useState(0);
  const goTab = (id: Tab) => {
    if (id === "themes") setThemesNavKey((k) => k + 1);
    if (id === "songs") setSongsNavKey((k) => k + 1);
    if (id === "rules") setRulesNavKey((k) => k + 1);
    if (id === "antonyms") setAntonymsNavKey((k) => k + 1);
    setTab(id);
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const away = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [menuOpen]);
  const [game, setGame] = useState<Game>("quiz");
  const { setBestScore, incPlayed } = useProgress();
  const { favWords, toggleFavWord } = useStudy();

  const { words: WORDS, countByLevel } = useVocab();
  const { lang } = useLang();
  const [gameLevel, setGameLevel] = useState<Level | "all">("all");
  const pool: Word[] = useMemo(() => {
    const l = gameLevel === "all" ? WORDS : WORDS.filter((w) => w.level <= gameLevel);
    return l.length >= 8 ? l : WORDS;
  }, [WORDS, gameLevel]);

  const [mounted, setMounted] = useState(false);
  const [dayNo, setDayNo] = useState(0);
  const [navId, setNavId] = useState<string | null>(null);
  // Günün kelimesi: client'ta hesapla (prerender hatasını önlemek için effect)
  useEffect(() => {
    setDayNo(Math.floor(new Date().getTime() / 86400000));
    setMounted(true);
  }, []);
  const dailyIndex = WORDS.length ? (dayNo * 7) % WORDS.length : 0;
  const dailyWord = useMemo(() => {
    if (!WORDS.length) return undefined;
    if (navId) {
      const found = WORDS.find((w) => w.id === navId);
      if (found) return found;
    }
    return WORDS[dailyIndex];
  }, [WORDS, navId, dailyIndex]);
  const stepWord = (delta: number) => {
    if (!dailyWord || WORDS.length < 2) return;
    const i = WORDS.findIndex((w) => w.id === dailyWord.id);
    const next = WORDS[(i + delta + WORDS.length) % WORDS.length];
    setNavId(next.id);
  };
  const onWordEdge = (e: React.MouseEvent<HTMLElement>) => {
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest("button, a, input, label, [data-no-flip]")) return;
    const box = e.currentTarget.getBoundingClientRect();
    const zone = box.width * 0.22;
    if (e.clientX - box.left < zone) stepWord(-1);
    else if (box.right - e.clientX < zone) stepWord(1);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F0]">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
        <div className="max-w-5xl mx-auto px-4 py-2 flex items-center gap-2 sm:gap-3">
          <button onClick={() => goTab("home")} className="flex items-center gap-2 shrink-0" title="Ana Sayfa">
            <span className="w-9 h-9 rounded-xl bg-[#C1272D] text-white flex items-center justify-center text-xl font-bold">中</span>
            <span className="font-bold text-lg hidden sm:inline">ChiApp</span>
          </button>
          <nav className="flex-1 min-w-0 flex items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => goTab(t.id)}
                title={t.label}
                className={`shrink-0 px-2.5 py-1.5 rounded-full text-sm font-medium transition whitespace-nowrap ${
                  tab === t.id ? "bg-[#C1272D] text-white shadow" : "hover:bg-zinc-100"
                }`}
              >
                {t.icon} <span className={tab === t.id ? "inline" : "hidden xl:inline"}>{t.label}</span>
              </button>
            ))}
          </nav>
          <div id="page-menu-slot" className="relative shrink-0 -mr-1" />
          <div ref={menuRef} className="relative shrink-0">
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Çeviri dili"
              aria-expanded={menuOpen}
              title="Çeviri dili"
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition ${menuOpen ? "bg-zinc-900 text-white border-zinc-900" : "bg-white hover:bg-zinc-100"}`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden>
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-2 rounded-2xl border bg-white shadow-2xl p-2 flex justify-center animate-[fadeIn_.12s_ease-out]">
                <LangSwitch />
              </div>
            )}
          </div>
        </div>
      </header>

      <main
        className={
          tab === "cards"
            ? "mx-auto px-1 pt-2 pb-0"
            : tab === "themes" || tab === "songs" || tab === "rules" || tab === "antonyms"
              ? "max-w-6xl mx-auto px-2 sm:px-3 pt-2 pb-16"
              : "max-w-5xl mx-auto px-4 py-8 pb-20"
        }
      >
        {tab === "home" && (
          <div>
            {/* Hero */}
            <section className="rounded-3xl bg-gradient-to-br from-[#C1272D] to-[#8B1A1F] text-white p-8 md:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute right-4 top-2 text-[140px] opacity-10 font-bold select-none hidden md:block">中文</div>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">Çince öğrenmek<br />kartlarla ve oyunlarla çok kolay</h1>
              <div className="flex gap-3 mt-6 flex-wrap">
                <button onClick={() => goTab("cards")} className="px-6 py-3 rounded-full bg-white text-[#C1272D] font-bold shadow">🃏 Kartlarla Başla</button>
                <button onClick={() => goTab("games")} className="px-6 py-3 rounded-full bg-black/25 text-white font-semibold">🎮 Oyun Oyna</button>
                <button onClick={() => goTab("speak")} className="px-6 py-3 rounded-full bg-white/15 text-white font-semibold">🎤 Konuşma Pratiği</button>
              </div>
            </section>

            {/* Günün kelimesi */}
            <section className="mt-6 bg-white border rounded-3xl p-6 relative" onClick={onWordEdge}>
              {mounted && dailyWord && (
                <>
                  <div className="absolute top-4 left-4 z-10">
                    <StarButton size="sm" on={favWords.has(dailyWord.id)} onClick={() => toggleFavWord(dailyWord.id)} title={favWords.has(dailyWord.id) ? "Kaydedilenlerden çıkar" : "Kelimeyi kaydet"} />
                  </div>
                  <div className="absolute top-4 right-4 z-10">
                    <SpeakButton size="sm" onClick={() => speakChinese(dailyWord.hanzi)} title="Kelimeyi dinle" />
                  </div>
                </>
              )}
              {mounted && dailyWord ? (
                <>
                  <ToneHanzi hanzi={dailyWord.hanzi} pinyin={dailyWord.pinyin} className="block text-6xl font-bold mt-6 text-center" />
                  <div className="text-xl mt-1 font-medium text-center">
                    <TonePinyin pinyin={dailyWord.pinyin} className="text-zinc-600" /> <span className="text-zinc-600">• {meaning(dailyWord, lang)}</span>
                  </div>
                  <div className="mt-2 text-center"><StatusBadge id={dailyWord.id} /></div>
                  <div className="mt-4 grid md:grid-cols-2 gap-3 text-left">
                    {getExamples(dailyWord).map((ex, i) => (
                      <SentenceBox key={i} ex={ex} wordId={dailyWord.id} target={dailyWord.hanzi} />
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-3 flex-wrap justify-between">
                    <button onClick={() => goTab("dict")} className="px-5 py-2.5 rounded-full bg-white border text-sm">Sözlükte gör →</button>
                    <div className="flex items-center gap-2 flex-1 min-w-[220px] max-w-md ml-auto">
                      <StatusPicker id={dailyWord.id} />
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-5xl font-bold mt-2">中文<div className="text-xl text-zinc-600 mt-1 font-normal">Çince öğrenmeye hazır mısın?</div></div>
              )}
            </section>

          </div>
        )}

        {tab === "cards" && (
          <div>
            <FlashcardDeck />
          </div>
        )}

        {tab === "read" && <ReadingPage />}

        {tab === "games" && (
          <div>
            <PageMenu title="🎮 Kelime Oyunları" portalTo="page-menu-slot" active={gameLevel !== "all"} onReset={() => setGameLevel("all")}>
              <MenuRow label="Oyun">
                <MenuSelect
                  value={game}
                  onChange={(v) => setGame(v as Game)}
                  options={[
                    { value: "quiz", label: "Çoktan Seçmeli" },
                    { value: "match", label: "Eşleştirme" },
                    { value: "type", label: "Pinyin Yazma" },
                  ]}
                />
              </MenuRow>
              <LevelRow value={gameLevel} onChange={setGameLevel} counts={countByLevel} />
            </PageMenu>
            {game === "quiz" && <QuizGame pool={pool} onBest={setBestScore} onPlayed={incPlayed} />}
            {game === "match" && <MatchingGame pool={pool} onBest={setBestScore} onPlayed={incPlayed} />}
            {game === "type" && <TypingGame pool={pool} onBest={setBestScore} onPlayed={incPlayed} />}
          </div>
        )}

        {tab === "dict" && <Dictionary />}

        {tab === "themes" && <ThemesPage key={themesNavKey} />}

        {tab === "songs" && <SongsPage key={songsNavKey} />}

        {tab === "rules" && <RulesPage key={rulesNavKey} />}

        {tab === "antonyms" && <AntonymsPage key={antonymsNavKey} />}

        {tab === "saved" && <SavedPage />}

        {tab === "speak" && (
          <div>
            <PageMenu title="🎤 Konuşma" portalTo="page-menu-slot" active={gameLevel !== "all"} onReset={() => setGameLevel("all")}>
              <LevelRow value={gameLevel} onChange={setGameLevel} counts={countByLevel} />
            </PageMenu>
            <SpeakingTrainer pool={pool} />
          </div>
        )}
      </main>

      <footer className="border-t bg-white mt-10">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center text-xs text-zinc-400">
          ChiApp — Türkçe konuşanlar için Çince öğrenme • Kartlar • Oyunlar • Sözlük • Konular • Şarkılar • Kurallar • Zıtlar • Konuşma
        </div>
      </footer>
    </div>
  );
}
