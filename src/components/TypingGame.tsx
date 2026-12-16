"use client";

import { useState } from "react";
import { shuffle, type Word } from "@/data/words";
import { speakChinese } from "@/lib/speech";
import { SpeakIcon } from "@/components/StudyUi";
import { meaning, useLang } from "@/lib/lang";

function normalize(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ü/g, "u").replace(/[\s'’]+/g, "");
}

export default function TypingGame({ pool, onBest, onPlayed }: { pool: Word[]; onBest: (g: string, s: number) => void; onPlayed: () => void }) {
  const { lang } = useLang();
  const [queue, setQueue] = useState<Word[]>([]);
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"" | "ok" | "no">("");
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  function start() {
    setQueue(shuffle(pool).slice(0, 10));
    setIdx(0);
    setInput("");
    setFeedback("");
    setScore(0);
    setStarted(true);
    setFinished(false);
    onPlayed();
  }

  function submit(e?: React.FormEvent) {
    e?.preventDefault();
    const w = queue[idx];
    if (!w) return;
    const ok = normalize(input) === normalize(w.pinyin);
    setFeedback(ok ? "ok" : "no");
    if (ok) {
      setScore((s) => s + 1);
      speakChinese(w.hanzi);
    }
    setTimeout(() => {
      if (idx + 1 >= queue.length) {
        setFinished(true);
        onBest("typing", score + (ok ? 1 : 0));
      } else {
        setIdx(idx + 1);
        setInput("");
        setFeedback("");
      }
    }, ok ? 600 : 1400);
  }

  if (!started) {
    return (
      <div className="max-w-xl mx-auto text-center py-10">
        <div className="text-5xl mb-3">⌨️</div>
        <h2 className="text-2xl font-bold">Pinyin Yazma Oyunu</h2>
        <p className="text-zinc-500 mt-2 mb-6">Çince karakteri gör, Pinyin&apos;ini klavyeyle yaz. Örn: 你好 → nǐ hǎo (ton işaretlerini yazmak zorunda değilsin, ama dene!).</p>
        <button onClick={start} className="px-8 py-3 rounded-full bg-[#C1272D] text-white font-semibold">Başla</button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-md mx-auto text-center py-10">
        <div className="text-6xl mb-3">{score >= 7 ? "🏆" : "💪"}</div>
        <h2 className="text-3xl font-bold">{score}/{queue.length} doğru yazdın</h2>
        <p className="text-zinc-500 mt-2">Pinyin yazmak kalıcı öğrenmeyi sağlar.</p>
        <button onClick={start} className="mt-6 px-8 py-3 rounded-full bg-[#C1272D] text-white font-semibold">Tekrar Oyna</button>
      </div>
    );
  }

  const w = queue[idx];

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex justify-between text-sm mb-4">
        <span>{idx + 1}/{queue.length}</span>
        <span>Puan: {score}</span>
      </div>
      <div className="bg-white rounded-3xl border p-8 text-center shadow-sm">
        <p className="text-xs uppercase tracking-widest text-zinc-400">Bu kelimenin Pinyin&apos;ini yaz</p>
        <div className="text-6xl font-bold mt-4">{w.hanzi}</div>
        <button onClick={() => speakChinese(w.hanzi)} className="mt-3 px-4 py-2 rounded-full bg-amber-100 text-sm inline-flex items-center gap-1.5"><SpeakIcon className="w-4 h-4" /> Dinle (ipucu)</button>
        <p className="text-sm text-zinc-500 mt-2">Anlamı: {meaning(w, lang)}</p>

        <form onSubmit={submit} className="mt-6 flex gap-2 max-w-sm mx-auto">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="örn: nǐ hǎo"
            autoFocus
            className={`flex-1 px-4 py-3 rounded-full border-2 outline-none text-center text-lg ${
              feedback === "ok" ? "border-emerald-500 bg-emerald-50" : feedback === "no" ? "border-red-400 bg-red-50" : "border-zinc-200 focus:border-[#C1272D]"
            }`}
          />
          <button type="submit" className="px-6 py-3 rounded-full bg-zinc-900 text-white font-semibold">Kontrol</button>
        </form>
        {feedback === "ok" && <p className="mt-3 text-emerald-600 font-medium">✅ Doğru! {w.pinyin}</p>}
        {feedback === "no" && (
          <p className="mt-3 text-red-600">
            ❌ Doğru cevap: <b>{w.pinyin}</b> — {meaning(w, lang)}
          </p>
        )}
      </div>
    </div>
  );
}
