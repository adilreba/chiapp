"use client";

import { useState } from "react";
import { shuffle, pickDistractors, type Word } from "@/data/words";
import { speakChinese } from "@/lib/speech";
import { meaning, useLang, type Lang } from "@/lib/lang";
import { useEdgeNav } from "@/lib/edgeNav";
import { SpeakIcon } from "@/components/StudyUi";

type Mode = "hanzi-tr" | "tr-hanzi" | "hanzi-pinyin" | "pinyin-tr";

const MODES: { id: Mode; label: string; desc: string }[] = [
  { id: "hanzi-tr", label: "Çince → Türkçe", desc: "Hanzi'yi gör, Türkçe anlamı seç" },
  { id: "tr-hanzi", label: "Türkçe → Çince", desc: "Türkçe'yi gör, doğru Hanzi'yi seç" },
  { id: "hanzi-pinyin", label: "Çince → Pinyin", desc: "Hanzi'yi gör, Pinyin'i seç" },
  { id: "pinyin-tr", label: "Pinyin → Türkçe", desc: "Pinyin'i gör, Türkçe anlamı seç" },
];

type Q = { word: Word; options: Word[]; answerId: string };

function makeQuestions(all: Word[], count = 10): Q[] {
  const picked = shuffle(all).slice(0, count);
  return picked.map((w) => {
    const distractors = pickDistractors(w, 3, all);
    const opts = shuffle([w, ...distractors]);
    return { word: w, options: opts, answerId: w.id };
  });
}

function promptFor(mode: Mode, w: Word, lang: Lang) {
  switch (mode) {
    case "hanzi-tr": return { big: w.hanzi, sub: w.pinyin, hint: "Bu kelimenin anlamı nedir?" };
    case "tr-hanzi": return { big: meaning(w, lang), sub: "", hint: "Bu kelimenin Çince yazılışı hangisi?" };
    case "hanzi-pinyin": return { big: w.hanzi, sub: "", hint: "Bu kelimenin Pinyin'i hangisi?" };
    case "pinyin-tr": return { big: w.pinyin, sub: "", hint: "Bu Pinyin hangi anlama gelir?" };
  }
}
function optionLabel(mode: Mode, w: Word, lang: Lang) {
  switch (mode) {
    case "hanzi-tr": return meaning(w, lang);
    case "tr-hanzi": return `${w.hanzi} (${w.pinyin})`;
    case "hanzi-pinyin": return w.pinyin;
    case "pinyin-tr": return meaning(w, lang);
  }
}

export default function QuizGame({ pool, onBest, onPlayed }: { pool: Word[]; onBest: (g: string, s: number) => void; onPlayed: () => void }) {
  const { lang } = useLang();
  const [mode, setMode] = useState<Mode>("hanzi-tr");
  const [qs, setQs] = useState<Q[]>([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  // Cevap verildikten sonra sağ kenara dokun = sonraki soru
  const nav = useEdgeNav({ onNext: picked && started && !finished ? nextQ : undefined });

  function start() {
    setQs(makeQuestions(pool));
    setIdx(0);
    setPicked(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
    setStarted(true);
    onPlayed();
  }

  function pick(id: string) {
    if (picked) return;
    setPicked(id);
    const correct = id === qs[idx]?.answerId;
    if (correct) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
    } else setStreak(0);
    if (correct) speakChinese(qs[idx].word.hanzi);
  }

  function nextQ() {
    if (idx + 1 >= qs.length) {
      setFinished(true);
      onBest(`quiz-${mode}`, score);
    } else {
      setIdx(idx + 1);
      setPicked(null);
    }
  }

  if (!started) {
    return (
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-2">🎮 Çoktan Seçmeli Test</h2>
        <p className="text-center text-zinc-500 mb-6">10 soru • Her soru için 4 şık • Doğru bildikçe puan + seri bonusu hissi!</p>
        <div className="grid sm:grid-cols-2 gap-4">
          {MODES.map((m) => (
            <button key={m.id} onClick={() => { setMode(m.id); start(); }} className="text-left p-5 rounded-2xl bg-white border hover:border-[#C1272D] hover:shadow-lg transition group">
              <div className="font-bold text-lg group-hover:text-[#C1272D]">{m.label}</div>
              <div className="text-sm text-zinc-500 mt-1">{m.desc}</div>
              <div className="mt-3 text-sm font-semibold text-[#C1272D]">Başla →</div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((score / qs.length) * 100);
    return (
      <div className="max-w-md mx-auto text-center py-10">
        <div className="text-6xl mb-4">{pct >= 80 ? "🏆" : pct >= 50 ? "👍" : "💪"}</div>
        <h2 className="text-3xl font-bold">{score}/{qs.length} doğru</h2>
        <p className="text-zinc-500 mt-2">{pct >= 80 ? "Muhteşem! Kelimeler oturuyor." : "Güzel çaba! Kartlarla tekrar edip yeniden dene."}</p>
        <div className="mt-6 flex gap-3 justify-center">
          <button onClick={() => start()} className="px-6 py-3 rounded-full bg-[#C1272D] text-white font-semibold">Tekrar Oyna</button>
          <button onClick={() => setStarted(false)} className="px-6 py-3 rounded-full bg-white border">Mod Değiştir</button>
        </div>
      </div>
    );
  }

  const q = qs[idx];
  if (!q) return null;
  const p = promptFor(mode, q.word, lang);

  return (
    <div className="max-w-2xl mx-auto" {...nav}>
      <div className="flex justify-between items-center mb-4 text-sm">
        <span className="font-medium">{MODES.find((m) => m.id === mode)?.label}</span>
        <span>Soru {idx + 1}/{qs.length} • Skor: {score} • Seri: {streak} 🔥</span>
      </div>
      <div className="h-2 bg-zinc-100 rounded-full mb-6 overflow-hidden">
        <div className="h-full bg-[#C1272D] transition-all" style={{ width: `${((idx + 1) / qs.length) * 100}%` }} />
      </div>

      <div className="bg-white rounded-3xl border p-8 text-center shadow-sm mb-6">
        <p className="text-xs uppercase tracking-widest text-zinc-400">{p.hint}</p>
        <div className="text-5xl font-bold mt-4">{p.big}</div>
        {p.sub && <div className="text-xl text-zinc-500 mt-2">{p.sub}</div>}
        <button onClick={() => speakChinese(q.word.hanzi)} className="mt-4 px-4 py-2 rounded-full bg-amber-100 text-sm inline-flex items-center gap-1.5"><SpeakIcon className="w-4 h-4" /> Dinle</button>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {q.options.map((opt) => {
          const isAnswer = opt.id === q.answerId;
          const isPicked = picked === opt.id;
          let cls = "bg-white border hover:border-[#C1272D]";
          if (picked) {
            if (isAnswer) cls = "bg-emerald-50 border-emerald-500 text-emerald-800 font-semibold";
            else if (isPicked) cls = "bg-red-50 border-red-400 text-red-700";
            else cls = "bg-zinc-50 border opacity-60";
          }
          return (
            <button key={opt.id} onClick={() => pick(opt.id)} disabled={!!picked} className={`p-4 rounded-2xl border text-left transition ${cls}`}>
              <span className="font-medium">{optionLabel(mode, opt, lang)}</span>
              {picked && isAnswer && <span className="float-right">✓</span>}
              {picked && isPicked && !isAnswer && <span className="float-right">✗</span>}
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-6 text-center">
          <p className="text-sm text-zinc-600 mb-3">
            {picked === q.answerId ? "✅ Doğru!" : `❌ Doğru cevap: ${q.word.hanzi} (${q.word.pinyin}) = ${meaning(q.word, lang)}`}
          </p>
          <button onClick={nextQ} className="px-8 py-3 rounded-full bg-zinc-900 text-white font-semibold">
            {idx + 1 >= qs.length ? "Sonucu Gör" : "Sonraki Soru →"}
          </button>
        </div>
      )}
    </div>
  );
}
