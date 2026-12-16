"use client";

import { useEffect, useState } from "react";
import {
  REDUP_GROUPS,
  redupTotalCount,
  type RedupGroup,
  type RedupItem,
} from "@/data/reduplication";
import {
  PATTERN_RULES,
  patternRulesTotalCount,
  type PatternGroup,
  type PatternItem,
} from "@/data/patternRules";
import { useLang, type Lang } from "@/lib/lang";
import { playWord, prepareWord } from "@/lib/speech";
import { SpeakButton, ToneHanzi, TonePinyin } from "@/components/StudyUi";
import { MenuToneSwitch, PageMenu } from "@/components/PageMenu";

function tx(lang: Lang, tr: string, en: string) {
  return lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}`;
}

type Topic = "hub" | "pattern" | "redup";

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

function RedupItemCard({ item }: { item: RedupItem }) {
  const { lang } = useLang();
  function playNow() {
    void playWord(item.hanzi, 0.85);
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
      className="relative min-w-0 bg-white border border-zinc-100/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left shadow-sm select-text cursor-pointer hover:shadow-md transition active:scale-[0.99]"
    >
      <div
        className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <SpeakButton size="xs" tone="red" onClick={() => playNow()} title="Dinle" />
      </div>
      {item.base ? (
        <div className="text-[10px] sm:text-xs text-zinc-400 mb-1">
          {lang === "en" ? "from" : "fiil"} · {item.base}
        </div>
      ) : null}
      <ToneHanzi hanzi={item.hanzi} pinyin={item.pinyin} className="text-xl sm:text-2xl font-bold pr-8" />
      <div className="mt-0.5 text-[11px] sm:text-xs">
        <TonePinyin pinyin={item.pinyin} className="text-zinc-500" />
      </div>
      <div className="mt-1 text-xs sm:text-sm font-medium text-zinc-700 leading-snug">
        {tx(lang, item.tr, item.en)}
      </div>
      {item.example ? (
        <div className="mt-2 pt-2 border-t border-zinc-100 text-[11px] sm:text-xs text-zinc-600 leading-relaxed">
          <div className="font-semibold text-zinc-800">{item.example.hanzi}</div>
          <div className="text-zinc-400 mt-0.5">{item.example.pinyin}</div>
          <div className="mt-0.5">{tx(lang, item.example.tr, item.example.en)}</div>
        </div>
      ) : null}
    </div>
  );
}

/** Anahtar parçayı sarı dairede göster */
function HighlightHanzi({ hanzi, highlight }: { hanzi: string; highlight: string }) {
  const i = hanzi.indexOf(highlight);
  if (i < 0 || !highlight) {
    return <span className="text-xl sm:text-2xl font-bold text-zinc-900 pr-8">{hanzi}</span>;
  }
  return (
    <div className="flex flex-wrap items-center gap-0.5 text-xl sm:text-2xl font-bold text-zinc-900 pr-8 leading-none">
      {hanzi.slice(0, i) ? <span>{hanzi.slice(0, i)}</span> : null}
      <span className="inline-flex items-center justify-center min-w-[1.65em] h-[1.65em] mx-0.5 rounded-full bg-amber-300/90 text-zinc-900 ring-2 ring-amber-400/80 shadow-sm">
        {highlight}
      </span>
      {hanzi.slice(i + highlight.length) ? <span>{hanzi.slice(i + highlight.length)}</span> : null}
    </div>
  );
}

function PatternItemCard({ item }: { item: PatternItem }) {
  const { lang } = useLang();
  function playNow() {
    void playWord(item.hanzi, 0.85);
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
      className="relative min-w-0 bg-white border border-zinc-100/80 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-left shadow-sm select-text cursor-pointer hover:shadow-md transition active:scale-[0.99]"
    >
      <div
        className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <SpeakButton size="xs" tone="red" onClick={() => playNow()} title="Dinle" />
      </div>
      <div className="flex items-start gap-2">
        <span className="text-2xl sm:text-3xl shrink-0 leading-none mt-0.5" aria-hidden>
          {item.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <HighlightHanzi hanzi={item.hanzi} highlight={item.highlight} />
          <div className="mt-1.5 text-[11px] sm:text-xs text-zinc-500">
            <span className="font-semibold text-amber-700">{item.highlight}</span>
            <span className="mx-1 text-zinc-300">·</span>
            <TonePinyin pinyin={item.pinyin} className="text-zinc-400" />
          </div>
          <div className="mt-1 text-xs sm:text-sm font-medium text-zinc-700">{tx(lang, item.tr, item.en)}</div>
          <div className="mt-1.5 text-[11px] sm:text-xs text-zinc-500 leading-snug">
            {tx(lang, item.tipTr, item.tipEn)}
          </div>
        </div>
      </div>
    </div>
  );
}

function RedupGroupSheet({ group, onBack }: { group: RedupGroup; onBack: () => void }) {
  const { lang } = useLang();

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      const batch = group.items.slice(i, i + 6);
      if (!batch.length) {
        window.clearInterval(id);
        return;
      }
      for (const w of batch) void prepareWord(w.hanzi, 0.85);
      i += 6;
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
            <Seal text={group.pattern.replace(/[·\s]/g, "").slice(0, 4) || "重叠"} onClick={onBack} title="Geri" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold uppercase tracking-wide" style={{ color: group.accent }}>
                {group.emoji} {group.pattern}
              </div>
              <h3 className="text-xl sm:text-3xl font-black text-zinc-900 mt-0.5">
                {tx(lang, group.titleTr, group.titleEn)}
              </h3>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{tx(lang, group.tipTr, group.tipEn)}</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {group.items.map((item) => (
              <RedupItemCard key={item.hanzi} item={item} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

function PatternSheet({ group, onBack }: { group: PatternGroup; onBack: () => void }) {
  const { lang } = useLang();

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      const batch = group.items.slice(i, i + 6);
      if (!batch.length) {
        window.clearInterval(id);
        return;
      }
      for (const w of batch) void prepareWord(w.hanzi, 0.85);
      i += 6;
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
            <Seal text={group.seal} onClick={onBack} title="Geri" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold uppercase tracking-wide" style={{ color: group.accent }}>
                {group.emoji} {group.seal}
              </div>
              <h3 className="text-xl sm:text-3xl font-black text-zinc-900 mt-0.5">
                {tx(lang, group.titleTr, group.titleEn)}
              </h3>
              <div className="mt-2 inline-flex flex-wrap items-center gap-2 rounded-xl bg-white/80 border border-amber-200/80 px-3 py-2 text-sm sm:text-base font-black text-zinc-900">
                <span>{group.formula}</span>
                <span className="text-zinc-400 font-medium text-xs sm:text-sm">
                  · {tx(lang, group.formulaTr, group.formulaEn)}
                </span>
              </div>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{tx(lang, group.tipTr, group.tipEn)}</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {group.items.map((item) => (
              <PatternItemCard key={`${item.hanzi}-${item.highlight}`} item={item} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

function RedupList({ onBack, onOpen }: { onBack: () => void; onOpen: (id: string) => void }) {
  const { lang } = useLang();
  const total = redupTotalCount();

  return (
    <div className="w-full min-w-0">
      <div className="mb-4 sm:mb-5 px-1 flex items-start gap-3">
        <Seal text="重叠" onClick={onBack} title="Geri" />
        <div className="min-w-0">
          <h2 className="text-2xl sm:text-4xl font-black text-zinc-900">🔁 Fiil tekrarı</h2>
          <p className="mt-1 text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            {lang === "en"
              ? "Verb reduplication (动词重叠) — 想一想, 看一看… Softens the action."
              : "Fiil tekrarı (动词重叠) — 想一想, 看一看… Eylemi yumuşatır."}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            {total} {lang === "en" ? "phrases" : "ifade"} · {REDUP_GROUPS.length}{" "}
            {lang === "en" ? "patterns" : "kalıp"}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {REDUP_GROUPS.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => onOpen(g.id)}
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
                <div className="text-lg sm:text-xl font-black text-zinc-900">{g.pattern}</div>
                <div className="text-sm font-medium text-zinc-700 mt-0.5">{tx(lang, g.titleTr, g.titleEn)}</div>
                <div className="text-xs text-zinc-500 mt-1.5 line-clamp-2">{tx(lang, g.tipTr, g.tipEn)}</div>
                <div className="mt-2 text-[11px] font-semibold" style={{ color: g.accent }}>
                  {g.items.length} {lang === "en" ? "phrases →" : "ifade →"}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function RulesPage() {
  const { lang } = useLang();
  const [topic, setTopic] = useState<Topic>("hub");
  const [patternId, setPatternId] = useState<string | null>(null);
  const [redupId, setRedupId] = useState<string | null>(null);
  const patternGroup = PATTERN_RULES.find((g) => g.id === patternId) ?? null;
  const redupGroup = REDUP_GROUPS.find((g) => g.id === redupId) ?? null;

  return (
    <div className="w-full min-w-0">
      <PageMenu title="" portalTo="page-menu-slot" label="Kural ayarları">
        <MenuToneSwitch />
      </PageMenu>

      {topic === "hub" && (
        <>
          <div className="mb-4 sm:mb-5 px-1">
            <h2 className="text-2xl sm:text-4xl font-black text-zinc-900">📐 Kurallar</h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
              {lang === "en"
                ? "Core Chinese patterns — measure words, 的地得, comparisons, and more."
                : "Temel Çince kalıplar — ölçü sözcükleri, 的地得, karşılaştırma ve daha fazlası."}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {patternRulesTotalCount() + redupTotalCount()} {lang === "en" ? "examples" : "örnek"}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {PATTERN_RULES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setPatternId(g.id);
                  setTopic("pattern");
                }}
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
                    <div className="text-lg sm:text-xl font-black text-zinc-900">{g.seal}</div>
                    <div className="text-sm font-medium text-zinc-700 mt-0.5">
                      {tx(lang, g.titleTr, g.titleEn)}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1.5 line-clamp-2">{g.formula}</div>
                    <div className="mt-2 text-[11px] font-semibold" style={{ color: g.accent }}>
                      {g.items.length} {lang === "en" ? "examples →" : "örnek →"}
                    </div>
                  </div>
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setRedupId(null);
                setTopic("redup");
              }}
              className="min-w-0 text-left rounded-2xl sm:rounded-3xl border bg-white p-4 sm:p-5 shadow-sm hover:shadow-md transition active:scale-[0.99] border-teal-200"
            >
              <div className="flex items-start gap-3">
                <span className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0 bg-teal-100" aria-hidden>
                  🔁
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-lg sm:text-xl font-black text-zinc-900">动词重叠</div>
                  <div className="text-sm font-medium text-zinc-700 mt-0.5">
                    {lang === "en" ? "Verb reduplication" : "Fiil tekrarı"}
                  </div>
                  <div className="text-xs text-zinc-500 mt-1.5">
                    {lang === "en" ? "想一想, 看看, ABAB…" : "想一想, 看看, ABAB…"}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold text-teal-700">
                    {redupTotalCount()} {lang === "en" ? "phrases →" : "ifade →"}
                  </div>
                </div>
              </div>
            </button>
          </div>
        </>
      )}

      {topic === "pattern" && patternGroup && (
        <PatternSheet
          group={patternGroup}
          onBack={() => {
            setPatternId(null);
            setTopic("hub");
          }}
        />
      )}

      {topic === "redup" &&
        (redupGroup ? (
          <RedupGroupSheet group={redupGroup} onBack={() => setRedupId(null)} />
        ) : (
          <RedupList
            onBack={() => setTopic("hub")}
            onOpen={(id) => setRedupId(id)}
          />
        ))}
    </div>
  );
}
