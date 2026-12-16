"use client";

import { useEffect, useRef, useState } from "react";
import { arrowKeys, useEdgeNav } from "@/lib/edgeNav";
import { SpeakIcon } from "@/components/StudyUi";
import { shuffle, getExamples, type Word } from "@/data/words";
import { speakChinese, GRADING_TIPS } from "@/lib/speech";
import { Gloss, meaning, useLang } from "@/lib/lang";

// Web Speech API tipleri (TypeScript'in DOM tiplerinde yok)
interface SpeechResultEvent {
  results?: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface SR {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechResultEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}
type SRConstructor = new () => SR;
type SpeechWindow = Window & {
  SpeechRecognition?: SRConstructor;
  webkitSpeechRecognition?: SRConstructor;
};

function similarity(a: string, b: string): number {
  const x = a.toLowerCase().replace(/[^\u4e00-\u9fff]/g, "");
  const y = b.toLowerCase().replace(/[^\u4e00-\u9fff]/g, "");
  if (!x || !y) return 0;
  if (x === y) return 100;
  // basit karakter bazlı puan
  const max = Math.max(x.length, y.length);
  let match = 0;
  for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] === y[i]) match++;
  return Math.round((match / max) * 100);
}

export default function SpeakingTrainer({ pool }: { pool: Word[] }) {
  const { lang } = useLang();
  const [word, setWord] = useState<Word>(() => shuffle(pool)[0]);
  const [listening, setListening] = useState(false);
  const [heard, setHeard] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const recRef = useRef<SR | null>(null);

  const [history, setHistory] = useState<Word[]>([]);

  function newWord() {
    setHistory((h) => [...h, word]);
    setWord(shuffle(pool)[0]);
    setHeard("");
    setScore(null);
  }

  function prevWord() {
    const prev = history[history.length - 1];
    if (!prev) return;
    setHistory((h) => h.slice(0, -1));
    setWord(prev);
    setHeard("");
    setScore(null);
  }

  const nav = useEdgeNav({ onPrev: history.length ? prevWord : undefined, onNext: newWord });
  useEffect(() => {
    const h = (e: KeyboardEvent) => arrowKeys(e, prevWord, newWord);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [history, word, pool]);

  function startListening() {
    const w = window as SpeechWindow;
    const SRClass = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SRClass) {
      setSupported(false);
      return;
    }
    setSupported(true);
    try {
      const rec = new SRClass();
      recRef.current = rec;
      rec.lang = "zh-CN";
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setListening(true);
      setHeard("");
      setScore(null);
      rec.onresult = (e) => {
        const text = e.results?.[0]?.[0]?.transcript ?? "";
        setHeard(text);
        setScore(similarity(text, word.hanzi));
      };
      rec.onerror = () => setListening(false);
      rec.onend = () => setListening(false);
      rec.start();
    } catch {
      setListening(false);
    }
  }

  function stopListening() {
    try { recRef.current?.stop(); } catch {}
    setListening(false);
  }

  return (
    <div className="max-w-2xl mx-auto" {...nav}>
      <div className="bg-white rounded-3xl border p-8 text-center shadow-sm">
        <span className="text-xs uppercase tracking-widest text-zinc-400">{word.category} • {meaning(word, lang)}</span>
        <div className="text-6xl font-bold mt-3">{word.hanzi}</div>
        <div className="text-xl text-zinc-500 mt-2">{word.pinyin}</div>

        <div className="flex flex-wrap gap-2 justify-center mt-5">
          <button onClick={() => speakChinese(word.hanzi)} className="px-5 py-2.5 rounded-full bg-amber-100 text-sm font-medium inline-flex items-center gap-1.5"><SpeakIcon className="w-4 h-4" /> Dinle</button>
          {getExamples(word).map((ex, i) => (
            <button key={i} onClick={() => speakChinese(ex.hanzi, 0.8)} className="px-5 py-2.5 rounded-full bg-zinc-900 text-white text-sm">Cümle {i + 1}</button>
          ))}
          <button onClick={newWord} className="px-5 py-2.5 rounded-full bg-white border text-sm">Yeni kelime</button>
        </div>

        <div className="mt-5 space-y-2 text-left max-w-lg mx-auto">
          {getExamples(word).map((ex, i) => (
            <div key={i} className="bg-amber-50 border border-amber-100 rounded-xl p-3 text-sm">
              <p className="text-2xl font-medium leading-snug">{ex.hanzi}</p>
              <p className="text-zinc-500 mt-0.5">{ex.pinyin}</p>
              <Gloss tr={ex.turkish} en={ex.english} className="text-zinc-700 mt-0.5" />
            </div>
          ))}
        </div>

        <div className="mt-8">
          {!listening ? (
            <button onClick={startListening} className="px-8 py-3 rounded-full bg-[#C1272D] text-white font-semibold shadow">
              🎙️ Söylemeye Başla
            </button>
          ) : (
            <button onClick={stopListening} className="px-8 py-3 rounded-full bg-red-600 text-white font-semibold animate-pulse">
              ⏹ Durdur (dinleniyor...)
            </button>
          )}
          {supported === false && (
            <p className="mt-4 text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3 max-w-md mx-auto">
              Tarayıcın konuşma tanımayı desteklemiyor (Chrome önerilir). Yine de Dinle + tekrar et moduyla pratik yapabilirsin — puanlama için Chrome kullan.
            </p>
          )}
        </div>

        {heard && (
          <div className="mt-6 text-left bg-zinc-50 rounded-2xl p-4">
            <p className="text-sm text-zinc-500">Sistem şöyle duydu:</p>
            <p className="text-lg font-medium mt-1">{heard}</p>
            <p className="text-sm text-zinc-500 mt-1">Beklenen: {word.hanzi}</p>
            {score !== null && (
              <div className="mt-3">
                <div className="flex justify-between text-sm mb-1">
                  <span>Telaffuz puanı</span>
                  <b className={score >= 80 ? "text-emerald-600" : score >= 50 ? "text-amber-600" : "text-red-600"}>{score}/100</b>
                </div>
                <div className="h-3 bg-zinc-200 rounded-full overflow-hidden">
                  <div className={`h-full ${score >= 80 ? "bg-emerald-500" : score >= 50 ? "bg-amber-500" : "bg-red-500"}`} style={{ width: `${score}%` }} />
                </div>
                <p className="text-xs text-zinc-500 mt-2">
                  {score >= 90 ? "Harika! Neredeyse mükemmel." : score >= 60 ? "İyi gidiyorsun, tonlara dikkat et." : "Tekrar dinle ve yavaş yavaş söyle. Tonlar Türkçe'den farklı!"}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 bg-amber-50 border border-amber-100 rounded-2xl p-4">
        <h3 className="font-semibold text-sm mb-2">🎯 Telaffuz ipuçları</h3>
        <ul className="list-disc pl-5 text-sm text-zinc-600 space-y-1">
          {GRADING_TIPS.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </div>
  );
}
