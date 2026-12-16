"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, LEVELS, LEVEL_LABEL, getExamples, type Level } from "@/data/words";
import { useVocab, relatedWords } from "@/data/vocab";
import { meaning, shortEn, useLang } from "@/lib/lang";
import { speakChinese } from "@/lib/speech";
import { STATUS_META, STATUS_ORDER, useStudy, type Status } from "@/lib/study";
import SentenceBox from "@/components/SentenceBox";
import { MenuRow, MenuSelect, MenuToneSwitch, PageMenu } from "@/components/PageMenu";
import { SpeakButton, StarButton, StatusBadge, StatusPicker, ToneHanzi, TonePinyin, statusLabel, useStatusTop } from "@/components/StudyUi";
import type { Word } from "@/data/words";

type StatusFilter = "all" | "fav" | "none" | Status;

export function WordCard({ w, all }: { w: Word; all: Word[] }) {
  const { lang } = useLang();
  const { favWords, toggleFavWord } = useStudy();
  const top = useStatusTop(w.id);
  const examples = getExamples(w);
  return (
    <div className={`relative bg-white border border-t-[6px] ${top} rounded-2xl p-4 pt-5 hover:shadow-md transition flex flex-col max-h-[calc(100dvh-5rem)]`}>
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10px] px-2 py-1 rounded-full bg-zinc-100 mt-1">{LEVEL_LABEL[w.level]}</span>
        <div className="flex items-center gap-2">
          <StarButton size="sm" on={favWords.has(w.id)} onClick={() => toggleFavWord(w.id)} title={favWords.has(w.id) ? "Kaydedilenlerden çıkar" : "Kelimeyi kaydet"} />
          <SpeakButton size="sm" onClick={() => speakChinese(w.hanzi)} title="Kelimeyi dinle" />
        </div>
      </div>
      <div className="mt-1">
        <ToneHanzi hanzi={w.hanzi} pinyin={w.pinyin} className="text-4xl font-bold" />
        <div className="text-base mt-0.5 font-medium">
          <TonePinyin pinyin={w.pinyin} className="text-zinc-500" />
        </div>
      </div>
      <div className="mt-2 text-lg font-semibold text-[#C1272D]">{lang === "en" ? shortEn(w.english, 3) || w.turkish : w.turkish}</div>
      <div className="text-xs text-zinc-500 mt-1">{w.category}</div>
      {lang === "both" && w.english && <div className="text-sm text-zinc-500 italic mt-0.5">{shortEn(w.english, 3)}</div>}
      <div className="mt-1.5">
        <StatusBadge id={w.id} />
      </div>

      <div className="mt-3 space-y-2 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 -mx-1">
        {examples.length === 0 && relatedWords(w, all).length > 0 && (
          <div className="bg-zinc-50 rounded-xl p-2.5 text-xs">
            <div className="text-zinc-400 mb-1">İlgili kelimeler</div>
            {relatedWords(w, all).map((r) => (
              <div key={r.id}>
                <span className="font-medium">{r.hanzi}</span> <span className="text-zinc-500">{r.pinyin}</span> — {meaning(r, lang)}
              </div>
            ))}
          </div>
        )}
        {examples.map((ex, i) => (
          <SentenceBox key={i} ex={ex} wordId={w.id} target={w.hanzi} variant="zinc" size="md" />
        ))}
      </div>

      <div className="mt-auto pt-3 flex items-center gap-2 shrink-0">
        <StatusPicker id={w.id} compact />
      </div>
    </div>
  );
}

export default function Dictionary() {
  const [q, setQ] = useState("");
  const [level, setLevel] = useState<Level | "all">("all");
  const [cat, setCat] = useState("Tümü");
  const [sf, setSf] = useState<StatusFilter>("all");
  const [limit, setLimit] = useState(60);
  const { words: WORDS } = useVocab();
  const { lang } = useLang();
  const { status, favWords } = useStudy();

  const list = useMemo(() => {
    let l = WORDS;
    if (level !== "all") l = l.filter((w) => w.level === level);
    if (cat !== "Tümü") l = l.filter((w) => w.category === cat);
    if (sf === "fav") l = l.filter((w) => favWords.has(w.id));
    else if (sf === "none") l = l.filter((w) => !status[w.id]);
    else if (sf !== "all") l = l.filter((w) => status[w.id] === sf);
    if (q.trim()) {
      const s = q.toLowerCase();
      l = l.filter(
        (w) =>
          w.hanzi.includes(s) ||
          w.pinyin.toLowerCase().includes(s) ||
          w.turkish.toLowerCase().includes(s) ||
          (w.english ?? "").toLowerCase().includes(s)
      );
    }
    return l;
  }, [q, level, cat, sf, WORDS, status, favWords]);
  const shown = list.slice(0, limit);

  const sfChips: { id: StatusFilter; label: string }[] = [
    { id: "all", label: "Hepsi" },
    { id: "fav", label: "⭐ Kaydedilenler" },
    ...STATUS_ORDER.map((s) => ({ id: s as StatusFilter, label: `${STATUS_META[s].icon} ${statusLabel(s, lang, true)}` })),
    { id: "none", label: "Henüz işaretlenmemiş" },
  ];

  const filtersOn = level !== "all" || cat !== "Tümü" || sf !== "all";

  return (
    <div className="max-w-5xl mx-auto">
      <PageMenu
        title="📖 Sözlük"
        portalTo="page-menu-slot"
        active={filtersOn}
        onReset={() => { setLevel("all"); setCat("Tümü"); setSf("all"); setLimit(60); }}
      >
        <MenuRow label="Seviye">
          <MenuSelect
            value={String(level)}
            onChange={(v) => { setLevel(v === "all" ? "all" : (Number(v) as Level)); setLimit(60); }}
            options={[{ value: "all", label: "Tümü" }, ...LEVELS.map((lv) => ({ value: String(lv), label: LEVEL_LABEL[lv] }))]}
          />
        </MenuRow>
        <MenuRow label="Kategori">
          <MenuSelect value={cat} onChange={(v) => { setCat(v); setLimit(60); }} options={CATEGORIES.map((c) => ({ value: c, label: c }))} />
        </MenuRow>
        <MenuRow label="Durum">
          <MenuSelect value={sf} onChange={(v) => { setSf(v as StatusFilter); setLimit(60); }} options={sfChips.map((c) => ({ value: c.id, label: c.label }))} />
        </MenuRow>
        <MenuToneSwitch />
      </PageMenu>
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setLimit(60); }}
        placeholder="Çince, Pinyin veya Türkçe ara...  (örn: 你好, hao, merhaba, hello)"
        className="w-full mb-3 px-4 py-2.5 rounded-full border outline-none focus:border-[#C1272D] bg-white"
      />

      <p className="text-sm text-zinc-500 mb-3 text-center">{list.length} kelime bulundu</p>

      <div className="grid sm:grid-cols-2 gap-3">
        {shown.map((w) => (
          <WordCard key={w.id} w={w} all={WORDS} />
        ))}
      </div>
      {list.length > limit && (
        <div className="text-center mt-6">
          <button onClick={() => setLimit((n) => n + 60)} className="px-6 py-2.5 rounded-full bg-white border font-medium">
            Daha fazla göster ({list.length - limit} kelime daha)
          </button>
        </div>
      )}
    </div>
  );
}
