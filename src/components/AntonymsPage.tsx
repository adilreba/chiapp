"use client";

import { useEffect, useRef, useState } from "react";
import { ANTONYM_GROUPS, antonymPairCount, type AntonymGroup, type AntonymPair, type AntonymSide } from "@/data/antonyms";
import { useLang, type Lang } from "@/lib/lang";
import { playWord, prepareWord } from "@/lib/speech";
import { SpeakButton, ToneHanzi, TonePinyin } from "@/components/StudyUi";
import { MenuToneSwitch, PageMenu } from "@/components/PageMenu";

function tx(lang: Lang, tr: string, en: string) {
  return lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}`;
}

let speakGen = 0;

function bumpSpeak() {
  speakGen += 1;
  return speakGen;
}

async function playPair(a: string, b: string, gen: number) {
  await playWord(a, 0.85);
  if (gen !== speakGen) return;
  await playWord(b, 0.85);
}

function Seal({ text, onClick, title }: { text: string; onClick?: () => void; title?: string }) {
  const chars = [...text].slice(0, 4);
  while (chars.length < 4) chars.push("·");
  const inner = (
    <span
      className="w-11 h-11 sm:w-14 sm:h-14 rounded-md border-2 border-[#C1272D] bg-[#C1272D] text-white grid grid-cols-2 grid-rows-2 place-items-center font-black text-xs sm:text-base leading-none shadow-sm"
      aria-hidden={!onClick}
    >
      {chars.map((c, i) => (
        <span key={i}>{c}</span>
      ))}
    </span>
  );
  if (!onClick) return <span className="shrink-0">{inner}</span>;
  return (
    <button
      type="button"
      onClick={onClick}
      title={title ?? "Geri"}
      aria-label={title ?? "Geri"}
      className="shrink-0 rounded-md hover:brightness-110 active:scale-95 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1272D]/60"
    >
      {inner}
    </button>
  );
}

function Side({ side, tone, onPlay }: { side: AntonymSide; tone: "a" | "b"; onPlay: () => void }) {
  const { lang } = useLang();
  function playNow() {
    onPlay();
    void playWord(side.hanzi, 0.85);
  }
  return (
    <div
      role="button"
      tabIndex={0}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        if (e.target instanceof Element && e.target.closest("button")) return;
        playNow();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          playNow();
        }
      }}
      className={`relative min-w-0 flex-1 rounded-xl p-2.5 sm:p-3 cursor-pointer ${
        tone === "a" ? "bg-rose-50/80" : "bg-sky-50/80"
      }`}
    >
      <div
        className="absolute top-1 right-1"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <SpeakButton size="xs" tone="red" onClick={() => playNow()} title="Dinle" />
      </div>
      <div className="flex flex-col gap-0.5 px-7 sm:px-8 text-center">
        <ToneHanzi hanzi={side.hanzi} pinyin={side.pinyin} className="block text-center text-xl sm:text-2xl font-black leading-tight" />
        <TonePinyin pinyin={side.pinyin} className="block text-center text-[11px] leading-tight text-zinc-500" />
        <div className="text-center text-xs sm:text-sm font-medium text-zinc-700 leading-snug">
          {tx(lang, side.tr, side.en)}
        </div>
      </div>
    </div>
  );
}

function PairCard({ pair }: { pair: AntonymPair }) {
  const { lang } = useLang();
  const genRef = useRef(0);
  const [playing, setPlaying] = useState(false);

  function interruptPair() {
    bumpSpeak();
    genRef.current = speakGen;
    setPlaying(false);
  }

  async function playBoth() {
    const gen = bumpSpeak();
    genRef.current = gen;
    setPlaying(true);
    try {
      await playPair(pair.a.hanzi, pair.b.hanzi, gen);
    } finally {
      if (genRef.current === gen) setPlaying(false);
    }
  }

  const bothLabel = lang === "en" ? "Play both words" : "İkisini de dinle";

  return (
    <div className="min-w-0 bg-white border border-zinc-100/80 rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-sm">
      <div className="flex items-stretch gap-1.5 sm:gap-2">
        <Side side={pair.a} tone="a" onPlay={interruptPair} />
        <button
          type="button"
          onClick={() => void playBoth()}
          title={bothLabel}
          aria-label={bothLabel}
          className={`shrink-0 self-stretch min-w-10 sm:min-w-12 flex items-center justify-center rounded-xl px-1 text-lg sm:text-xl font-black text-[#C1272D] cursor-pointer transition hover:bg-[#C1272D]/10 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1272D]/50 ${
            playing ? "bg-[#C1272D]/12" : ""
          }`}
        >
          ↔
        </button>
        <Side side={pair.b} tone="b" onPlay={interruptPair} />
      </div>
    </div>
  );
}

function GroupSheet({ group, onBack }: { group: AntonymGroup; onBack: () => void }) {
  const { lang } = useLang();

  useEffect(() => {
    let i = 0;
    const words = group.pairs.flatMap((p) => [p.a.hanzi, p.b.hanzi]);
    const id = window.setInterval(() => {
      const batch = words.slice(i, i + 8);
      if (!batch.length) {
        window.clearInterval(id);
        return;
      }
      for (const h of batch) void prepareWord(h, 0.85);
      i += 8;
    }, 40);
    return () => window.clearInterval(id);
  }, [group]);

  return (
    <div className="w-full min-w-0">
      <article
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border shadow-xl"
        style={{
          background: `linear-gradient(135deg, ${group.accent}14, white 42%)`,
          borderColor: `${group.accent}33`,
        }}
      >
        <div className="p-4 sm:p-6 md:p-8">
          <div className="flex items-start gap-3 sm:gap-4">
            <Seal text="反义" onClick={onBack} title="Geri" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold uppercase tracking-wide" style={{ color: group.accent }}>
                {group.emoji} 反义词
              </div>
              <h3 className="text-xl sm:text-3xl font-black text-zinc-900 mt-0.5">
                {tx(lang, group.titleTr, group.titleEn)}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{tx(lang, group.tipTr, group.tipEn)}</p>
              <p className="mt-1 text-xs text-zinc-400">
                {group.pairs.length} {lang === "en" ? "pairs" : "çift"}
              </p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-2.5 sm:gap-3">
            {group.pairs.map((p, idx) => (
              <PairCard key={`${group.id}-${idx}-${p.a.hanzi}-${p.b.hanzi}`} pair={p} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

function sideHits(side: AntonymSide, q: string) {
  return (
    side.hanzi.includes(q) ||
    side.pinyin.toLowerCase().includes(q) ||
    side.tr.toLowerCase().includes(q) ||
    side.en.toLowerCase().includes(q)
  );
}

function pairHits(p: AntonymPair, q: string) {
  return sideHits(p.a, q) || sideHits(p.b, q);
}

export default function AntonymsPage() {
  const { lang } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const group = ANTONYM_GROUPS.find((g) => g.id === openId) ?? null;
  const total = antonymPairCount();
  const q = query.trim().toLowerCase();
  const searchHits = q
    ? ANTONYM_GROUPS.flatMap((g) =>
        g.pairs
          .filter((p) => pairHits(p, q) || g.titleTr.toLowerCase().includes(q) || g.titleEn.toLowerCase().includes(q))
          .map((p) => ({ group: g, pair: p })),
      )
    : [];

  return (
    <div className="w-full min-w-0">
      <PageMenu title="" portalTo="page-menu-slot" label="Zıt anlam ayarları">
        <MenuToneSwitch />
      </PageMenu>

      {group ? (
        <GroupSheet group={group} onBack={() => setOpenId(null)} />
      ) : (
        <>
          <div className="mb-4 sm:mb-5 px-1">
            <h2 className="text-2xl sm:text-4xl font-black text-zinc-900">↔️ Zıt anlamlılar</h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
              {lang === "en"
                ? "Chinese antonyms (反义词) — 大↔小, 来↔去… Tap a word, or tap ↔ to hear both."
                : "Çince zıt anlamlılar (反义词) — 大↔小, 来↔去… Tek kelime için karta, ikisini birden için ortadaki ↔ işaretine dokun."}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {total} {lang === "en" ? "pairs" : "çift"} · {ANTONYM_GROUPS.length}{" "}
              {lang === "en" ? "groups" : "grup"}
            </p>
            <label className="mt-3 block">
              <span className="sr-only">{lang === "en" ? "Search antonyms" : "Zıt anlamlı ara"}</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === "en" ? "Search hanzi, pinyin, meaning…" : "Hanzi, pinyin veya anlam ara…"}
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-[#C1272D]/50 focus:ring-2 focus:ring-[#C1272D]/20"
              />
            </label>
          </div>

          {q ? (
            <div>
              <p className="mb-3 px-1 text-xs text-zinc-400">
                {searchHits.length} {lang === "en" ? "matches" : "eşleşme"}
              </p>
              {searchHits.length === 0 ? (
                <p className="px-1 text-sm text-zinc-500">
                  {lang === "en" ? "No antonym pairs match." : "Eşleşen zıt çift yok."}
                </p>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5 sm:gap-3">
                  {searchHits.map(({ group: g, pair: p }, idx) => (
                    <div key={`${g.id}-${idx}-${p.a.hanzi}-${p.b.hanzi}`}>
                      <div className="mb-1 px-1 text-[11px] font-semibold text-zinc-400">
                        {g.emoji} {tx(lang, g.titleTr, g.titleEn)}
                      </div>
                      <PairCard pair={p} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
              {ANTONYM_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setOpenId(g.id)}
                  className="min-w-0 text-left rounded-2xl sm:rounded-3xl border bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition active:scale-[0.99]"
                  style={{ borderColor: `${g.accent}33` }}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                      style={{ backgroundColor: `${g.accent}18` }}
                      aria-hidden
                    >
                      {g.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-lg sm:text-xl font-black text-zinc-900">
                        {tx(lang, g.titleTr, g.titleEn)}
                      </div>
                      <div className="text-xs text-zinc-500 mt-1.5 line-clamp-2">{tx(lang, g.tipTr, g.tipEn)}</div>
                      <div className="mt-2 flex flex-wrap gap-1.5 text-sm font-bold text-zinc-800">
                        {g.pairs.slice(0, 3).map((p) => (
                          <span key={`${p.a.hanzi}-${p.b.hanzi}`} className="rounded-full bg-zinc-50 px-2 py-0.5 border border-zinc-100">
                            {p.a.hanzi}
                            <span className="mx-0.5 text-[#C1272D]">↔</span>
                            {p.b.hanzi}
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 text-[11px] font-semibold" style={{ color: g.accent }}>
                        {g.pairs.length} {lang === "en" ? "pairs →" : "çift →"}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
