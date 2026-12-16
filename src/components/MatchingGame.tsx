"use client";

import { useEffect, useState } from "react";
import { shuffle, type Word } from "@/data/words";
import { speakChinese } from "@/lib/speech";
import { meaning, useLang } from "@/lib/lang";

export default function MatchingGame({ pool, onBest, onPlayed }: { pool: Word[]; onBest: (g: string, s: number) => void; onPlayed: () => void }) {
  const { lang } = useLang();
  const [pairs, setPairs] = useState<Word[]>([]);
  const [left, setLeft] = useState<Word[]>([]);
  const [right, setRight] = useState<Word[]>([]);
  const [selLeft, setSelLeft] = useState<string | null>(null);
  const [selRight, setSelRight] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);

  function start() {
    const p = shuffle(pool).slice(0, 6);
    setPairs(p);
    setLeft(shuffle(p));
    setRight(shuffle(p));
    setSelLeft(null);
    setSelRight(null);
    setMatched(new Set());
    setMoves(0);
    setSeconds(0);
    setStarted(true);
    onPlayed();
  }

  useEffect(() => {
    if (!started || matched.size === pairs.length) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [started, matched.size, pairs.length]);

  useEffect(() => {
    if (started && pairs.length > 0 && matched.size === pairs.length) {
      const score = Math.max(0, 100 - seconds - moves * 2);
      onBest("matching", score);
    }
  }, [matched.size, pairs.length, started, seconds, moves, onBest]);

  function handleLeft(id: string) {
    if (matched.has(id)) return;
    setSelLeft(id);
    const w = pairs.find((x) => x.id === id);
    if (w) speakChinese(w.hanzi);
    if (selRight) checkPair(id, selRight);
  }
  function handleRight(id: string) {
    if (matched.has(id)) return;
    setSelRight(id);
    if (selLeft) checkPair(selLeft, id);
  }
  function checkPair(lid: string, rid: string) {
    setMoves((m) => m + 1);
    if (lid === rid) {
      setMatched((prev) => new Set(prev).add(lid));
      setSelLeft(null);
      setSelRight(null);
    } else {
      // yanlış: seçimleri sıfırla (kısa gecikmeyle görsün diye hemen)
      setTimeout(() => { setSelLeft(null); setSelRight(null); }, 450);
    }
  }

  if (!started) {
    return (
      <div className="max-w-xl mx-auto text-center py-10">
        <div className="text-5xl mb-3">🧩</div>
        <h2 className="text-2xl font-bold">Eşleştirme Oyunu</h2>
        <p className="text-zinc-500 mt-2 mb-6">Sol taraftaki Çince kelimeyle sağ taraftaki anlamı (Türkçe/İngilizce) eşleştir. 6 çift var. Süre ve hamle sayın tutulur — en iyi puan kaydedilir.</p>
        <button onClick={start} className="px-8 py-3 rounded-full bg-[#C1272D] text-white font-semibold">Oyuna Başla</button>
      </div>
    );
  }

  const done = matched.size === pairs.length;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  if (done) {
    return (
      <div className="max-w-md mx-auto text-center py-10">
        <div className="text-6xl mb-3">🎉</div>
        <h2 className="text-3xl font-bold">Tamamlandı!</h2>
        <p className="text-zinc-500 mt-2">Süre: {mm}:{ss} • Hamle: {moves}</p>
        <button onClick={start} className="mt-6 px-8 py-3 rounded-full bg-[#C1272D] text-white font-semibold">Tekrar Oyna</button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-4 text-sm">
        <span>⏱ {mm}:{ss}</span>
        <span>Eşleşen: {matched.size}/{pairs.length}</span>
        <span>Hamle: {moves}</span>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-zinc-400 text-center mb-2">Çince (Hanzi)</p>
          <div className="space-y-2">
            {left.map((w) => (
              <button
                key={w.id}
                onClick={() => handleLeft(w.id)}
                disabled={matched.has(w.id)}
                className={`w-full p-3 rounded-xl border text-center font-medium transition ${
                  matched.has(w.id) ? "bg-emerald-50 border-emerald-300 opacity-50 line-through" :
                  selLeft === w.id ? "bg-[#C1272D] text-white border-[#C1272D]" : "bg-white hover:border-[#C1272D]"
                }`}
              >
                <span className="text-xl">{w.hanzi}</span> <span className="text-xs opacity-70">({w.pinyin})</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-zinc-400 text-center mb-2">{lang === "en" ? "English" : lang === "both" ? "Türkçe · English" : "Türkçe"}</p>
          <div className="space-y-2">
            {right.map((w) => (
              <button
                key={w.id}
                onClick={() => handleRight(w.id)}
                disabled={matched.has(w.id)}
                className={`w-full p-3 rounded-xl border text-center font-medium transition ${
                  matched.has(w.id) ? "bg-emerald-50 border-emerald-300 opacity-50 line-through" :
                  selRight === w.id ? "bg-zinc-900 text-white border-zinc-900" : "bg-white hover:border-zinc-900"
                }`}
              >
                {meaning(w, lang)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-zinc-400 mt-4">İpucu: Sola tıklayınca kelimeyi dinlersin, sonra doğru Türkçe karşılığı seç.</p>
    </div>
  );
}
