"use client";

import { useEffect, useState } from "react";
import {
  REDUP_GROUPS,
  redupTotalCount,
  type RedupGroup,
  type RedupItem,
} from "@/data/reduplication";
import { useLang, type Lang } from "@/lib/lang";
import { playWord, prepareWord } from "@/lib/speech";
import { SpeakButton, ToneHanzi, TonePinyin } from "@/components/StudyUi";
import { MenuToneSwitch, PageMenu } from "@/components/PageMenu";

function tx(lang: Lang, tr: string, en: string) {
  return lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}`;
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

function ItemCard({ item }: { item: RedupItem }) {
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

function GroupSheet({ group, onBack }: { group: RedupGroup; onBack: () => void }) {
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
          background: `linear-gradient(135deg, ${group.accent}18, #fff8f0 55%)`,
        }}
      >
        <div className="p-3 sm:p-5 md:p-6">
          <header className="flex items-center gap-2.5 sm:gap-4 mb-3 sm:mb-4">
            <Seal text="动词重叠" onClick={onBack} title={lang === "en" ? "All patterns" : "Tüm kalıplar"} />
            <div className="min-w-0 flex-1">
              <div className="text-xl sm:text-3xl font-black text-zinc-900 tracking-tight break-words">
                <span className="mr-1">{group.emoji}</span>
                {group.pattern}
              </div>
              <div className="text-sm sm:text-base font-semibold text-zinc-700 mt-0.5">
                {tx(lang, group.titleTr, group.titleEn)}
              </div>
              <div className="text-xs sm:text-sm text-zinc-500 mt-0.5">
                {group.items.length} {lang === "en" ? "phrases" : "ifade"}
              </div>
            </div>
          </header>

          <div className="mb-4 sm:mb-5 rounded-xl sm:rounded-2xl bg-white/80 border border-zinc-100 p-3 sm:p-4 text-xs sm:text-sm text-zinc-700 leading-relaxed">
            {tx(lang, group.tipTr, group.tipEn)}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
            {group.items.map((item) => (
              <ItemCard key={`${group.id}-${item.hanzi}-${item.pinyin}`} item={item} />
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function ReduplicationPage() {
  const { lang } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const group = REDUP_GROUPS.find((g) => g.id === openId) ?? null;
  const total = redupTotalCount();

  return (
    <div className="w-full min-w-0">
      <PageMenu title="" portalTo="page-menu-slot" label="Tekrar ayarları">
        <MenuToneSwitch />
      </PageMenu>

      {group ? (
        <GroupSheet group={group} onBack={() => setOpenId(null)} />
      ) : (
        <>
          <div className="mb-4 sm:mb-5 px-1">
            <h2 className="text-2xl sm:text-4xl font-black text-zinc-900">🔁 Tekrarlar</h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
              {lang === "en"
                ? "Chinese verb reduplication (动词重叠) — 想一想, 看一看… Softens the action: short, casual, or “give it a try.”"
                : "Çince fiil tekrarı (动词重叠) — 想一想, 看一看… Eylemi yumuşatır: kısa süre, deneme veya nazik rica."}
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              {total} {lang === "en" ? "phrases" : "ifade"} · {REDUP_GROUPS.length}{" "}
              {lang === "en" ? "patterns" : "kalıp"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {REDUP_GROUPS.map((g) => (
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
                    <div className="text-lg sm:text-xl font-black text-zinc-900">{g.pattern}</div>
                    <div className="text-sm font-medium text-zinc-700 mt-0.5">
                      {tx(lang, g.titleTr, g.titleEn)}
                    </div>
                    <div className="text-xs text-zinc-500 mt-1.5 line-clamp-2">
                      {tx(lang, g.tipTr, g.tipEn)}
                    </div>
                    <div className="mt-2 text-[11px] font-semibold" style={{ color: g.accent }}>
                      {g.items.length} {lang === "en" ? "phrases →" : "ifade →"}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
