"use client";

// Ortak küçük arayüz parçaları: ses ikonu, kaydet yıldızı, öğrenme durumu, ton renkleri.
import { useLang } from "@/lib/lang";
import { STATUS_META, STATUS_ORDER, useStudy, type Status } from "@/lib/study";
import { TONE_COLOR, TONE_INFO, isHan, splitSyllables } from "@/lib/tones";

/* ---------- Hoparlör ikonu ---------- */
export function SpeakIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" stroke="none" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

export function SpeakButton({
  onClick,
  active = false,
  title = "Dinle",
  size = "md",
  tone = "dark",
}: {
  onClick: () => void;
  active?: boolean;
  title?: string;
  size?: "xs" | "sm" | "md" | "lg";
  tone?: "dark" | "red" | "light";
}) {
  const dim = size === "lg" ? "w-12 h-12" : size === "sm" ? "w-8 h-8" : size === "xs" ? "w-7 h-7" : "w-10 h-10";
  const ico = size === "lg" ? "w-6 h-6" : size === "sm" ? "w-4 h-4" : size === "xs" ? "w-3.5 h-3.5" : "w-5 h-5";
  const color =
    tone === "light"
      ? "bg-white/90 text-[#C1272D] hover:bg-white"
      : tone === "red"
        ? "bg-[#C1272D] text-white hover:bg-[#a31f24]"
        : "bg-sky-100 text-sky-600 hover:bg-sky-200 border border-sky-200";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={title}
      aria-label={title}
      className={`shrink-0 ${dim} rounded-full inline-flex items-center justify-center shadow-sm transition ${color} ${active ? "ring-4 ring-yellow-300 animate-pulse" : ""}`}
    >
      <SpeakIcon className={ico} />
    </button>
  );
}

/* ---------- Kaydet (yıldız) ---------- */
export function StarButton({ on, onClick, title, size = "md" }: { on: boolean; onClick: () => void; title?: string; size?: "xs" | "sm" | "md" }) {
  const dim = size === "sm" ? "w-8 h-8" : size === "xs" ? "w-7 h-7" : "w-10 h-10";
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={title ?? (on ? "Kaydedilenlerden çıkar" : "Kaydet")}
      aria-label={title ?? (on ? "Kaydedilenlerden çıkar" : "Kaydet")}
      aria-pressed={on}
      className={`shrink-0 ${dim} rounded-full inline-flex items-center justify-center border transition ${
        on ? "bg-yellow-300 border-yellow-400 text-yellow-900" : "bg-white border-zinc-200 text-zinc-400 hover:text-yellow-600 hover:border-yellow-300"
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden>
        <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />
      </svg>
    </button>
  );
}

/* ---------- Öğrenme durumu seçici ---------- */
export function statusLabel(s: Status, lang: "tr" | "en" | "both", long = false) {
  const m = STATUS_META[s];
  if (lang === "en") return long ? m.enLong : m.en;
  return long ? m.trLong : m.tr;
}

export function StatusPicker({ id, compact = false }: { id: string; compact?: boolean }) {
  const { status, setStatus } = useStudy();
  const { lang } = useLang();
  const cur = status[id];
  return (
    <div className="grid grid-cols-3 gap-1.5 w-full" role="group" aria-label="Öğrenme durumu">
      {STATUS_ORDER.map((s) => {
        const m = STATUS_META[s];
        const on = cur === s;
        return (
          <button
            key={s}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setStatus(id, on ? null : s);
            }}
            title={`${m.trLong} / ${m.enLong}`}
            aria-pressed={on}
            className={`rounded-xl border px-1.5 ${compact ? "py-1" : "py-1.5"} leading-tight transition ${on ? m.on : m.off}`}
          >
            <span className="block text-[11px] sm:text-xs font-semibold">
              <span className="mr-0.5">{m.icon}</span>
              {statusLabel(s, lang)}
            </span>
            {lang === "both" && <span className="block text-[9px] opacity-80">{m.en}</span>}
          </button>
        );
      })}
    </div>
  );
}

export function StatusBadge({ id }: { id: string }) {
  const { status } = useStudy();
  const { lang } = useLang();
  const s = status[id];
  if (!s) return null;
  const m = STATUS_META[s];
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${m.badge}`}>
      {m.icon} {statusLabel(s, lang, true)}
    </span>
  );
}

/** Kartın üstündeki renkli çizgi için sınıf */
export function useStatusTop(id: string): string {
  const { status } = useStudy();
  const s = status[id];
  return s ? STATUS_META[s].top : "border-t-zinc-200";
}

/* ---------- Ton renkleri ---------- */
export function ToneLegend({ className = "" }: { className?: string }) {
  const { tone, setTone } = useStudy();
  return (
    <div className={`flex flex-wrap items-center justify-center gap-1.5 text-[11px] ${className}`}>
      <button
        type="button"
        onClick={() => setTone(!tone)}
        className={`px-3 py-1 rounded-full border font-semibold ${tone ? "bg-zinc-900 text-white border-zinc-900" : "bg-white text-zinc-600"}`}
        title="Ton renklerini aç/kapat"
      >
        🎨 Ton renkleri: {tone ? "açık" : "kapalı"}
      </button>
      {tone &&
        TONE_INFO.map((t) => (
          <span
            key={t.tone}
            className="px-2.5 py-1 rounded-full bg-white border font-semibold"
            style={{ color: TONE_COLOR[t.tone], borderColor: `${TONE_COLOR[t.tone]}55` }}
            title={t.hint}
          >
            {t.sample} · {t.label}
          </span>
        ))}
    </div>
  );
}

/** Kelimedeki her karakteri tonuna göre renklendir */
export function ToneHanzi({ hanzi, pinyin, className = "" }: { hanzi: string; pinyin: string; className?: string }) {
  const { tone } = useStudy();
  const syl = tone ? splitSyllables(pinyin) : null;
  const chars = [...hanzi];
  const han = chars.filter((c) => isHan(c)).length;
  if (!syl || syl.length !== han) return <span className={className}>{hanzi}</span>;
  let k = 0;
  return (
    <span className={className}>
      {chars.map((c, i) => (isHan(c) ? <span key={i} style={{ color: TONE_COLOR[syl[k++].tone] }}>{c}</span> : <span key={i}>{c}</span>))}
    </span>
  );
}

/** Pinyin hecelerini tonuna göre renklendir */
export function TonePinyin({ pinyin, className = "" }: { pinyin: string; className?: string }) {
  const { tone } = useStudy();
  const syl = tone ? splitSyllables(pinyin) : null;
  if (!syl || syl.length === 0) return <span className={className}>{pinyin}</span>;
  // Orijinal boşluk/noktalamayı koru: heceleri sırayla bul
  const parts: { t: string; tone?: number }[] = [];
  let rest = pinyin;
  for (const s of syl) {
    const idx = rest.toLowerCase().indexOf(s.py);
    if (idx < 0) return <span className={className}>{pinyin}</span>;
    if (idx > 0) parts.push({ t: rest.slice(0, idx) });
    parts.push({ t: rest.slice(idx, idx + s.py.length), tone: s.tone });
    rest = rest.slice(idx + s.py.length);
  }
  if (rest) parts.push({ t: rest });
  return (
    <span className={className}>
      {parts.map((p, i) => (p.tone ? <span key={i} style={{ color: TONE_COLOR[p.tone] }}>{p.t}</span> : <span key={i}>{p.t}</span>))}
    </span>
  );
}
