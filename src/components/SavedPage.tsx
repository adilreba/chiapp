"use client";

import { useMemo, useState } from "react";
import { useVocab } from "@/data/vocab";
import type { Word } from "@/data/words";
import { useLang } from "@/lib/lang";
import { STATUS_META, STATUS_ORDER, useStudy, type Status } from "@/lib/study";
import { WordCard } from "@/components/Dictionary";
import SentenceBox from "@/components/SentenceBox";
import { MenuRow, MenuSelect, MenuToneSwitch, PageMenu } from "@/components/PageMenu";
import { statusLabel } from "@/components/StudyUi";

export default function SavedPage() {
  const { words, byId } = useVocab();
  const { lang } = useLang();
  const { favWords, favSents, status } = useStudy();
  const [sf, setSf] = useState<Status | "all">("all");

  const saved: Word[] = useMemo(() => {
    const l = [...favWords].map((id) => byId[id]).filter(Boolean) as Word[];
    return sf === "all" ? l : l.filter((w) => status[w.id] === sf);
  }, [favWords, byId, sf, status]);

  return (
    <div className="max-w-5xl mx-auto">
      <PageMenu title="⭐ Kaydedilenler" portalTo="page-menu-slot" active={sf !== "all"} onReset={() => setSf("all")}>
        <MenuRow label="Kelime durumu">
          <MenuSelect
            value={sf}
            onChange={(v) => setSf(v as Status | "all")}
            options={[{ value: "all", label: "Hepsi" }, ...STATUS_ORDER.map((s) => ({ value: s, label: `${STATUS_META[s].icon} ${statusLabel(s, lang, true)}` }))]}
          />
        </MenuRow>
        <MenuToneSwitch />
      </PageMenu>

      <section>
        <h3 className="text-lg font-bold text-center mb-3">Kelimeler <span className="text-zinc-400 font-normal">({favWords.size})</span></h3>
        {saved.length === 0 ? (
          <div className="bg-white border rounded-2xl p-8 text-center text-sm text-zinc-500">
            {favWords.size === 0
              ? "Henüz kelime kaydetmedin. Kart veya sözlükte ⭐ simgesine dokun."
              : "Bu filtreyle kayıtlı kelime yok."}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {saved.map((w) => (
              <WordCard key={w.id} w={w} all={words} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-10">
        <h3 className="text-lg font-bold text-center mb-3">Cümleler <span className="text-zinc-400 font-normal">({favSents.length})</span></h3>
        {favSents.length === 0 ? (
          <div className="bg-white border rounded-2xl p-8 text-center text-sm text-zinc-500">Henüz cümle kaydetmedin. Cümle kutusundaki ⭐ simgesine dokun.</div>
        ) : (
          <div className="grid md:grid-cols-2 gap-3">
            {favSents.map((s) => (
              <SentenceBox key={s.hanzi} ex={s} wordId={s.wordId} variant="amber" />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
