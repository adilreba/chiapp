"use client";

// Sayfa başlığı + sağda dikey üç nokta (⋮) menüsü: ayar/filtre paneli.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useStudy } from "@/lib/study";
import { TONE_COLOR, TONE_INFO } from "@/lib/tones";

export function PageMenu({
  title,
  children,
  active = false,
  onReset,
  label = "Ayarlar ve filtreler",
  portalTo,
}: {
  title: ReactNode;
  children: ReactNode;
  /** Menüde aktif bir filtre varsa simge üzerinde nokta göster */
  active?: boolean;
  /** Verilirse ve filtre aktifse panel başlığında "Sıfırla" görünür */
  onReset?: () => void;
  label?: string;
  /** Verilirse menü simgesi + panel bu id'li elemanın içine taşınır (başlık yok) */
  portalTo?: string;
}) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (portalTo) setTarget(document.getElementById(portalTo));
  }, [portalTo]);
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const menu = (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={label}
        aria-expanded={open}
        title={label}
        className={`relative w-8 h-8 rounded-lg flex items-center justify-center transition ${open ? "bg-zinc-900 text-white" : "hover:bg-zinc-100"}`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5" aria-hidden style={{ width: 18, height: 18 }}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="12" cy="19" r="2" />
        </svg>
        {active && !open && <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-[#C1272D] border-2 border-white" />}
      </button>
      {open && (
        <div className="absolute right-0 z-30 mt-2 w-[min(92vw,340px)] max-h-[78vh] overflow-y-auto rounded-2xl border border-zinc-200 bg-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.25)] animate-[fadeIn_.12s_ease-out]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-100">
            <span className="text-sm font-semibold text-zinc-900">Ayarlar</span>
            {onReset && active && (
              <button type="button" onClick={onReset} className="text-xs font-medium text-[#C1272D] hover:underline">
                Sıfırla
              </button>
            )}
          </div>
          <div className="divide-y divide-zinc-100">{children}</div>
        </div>
      )}
    </div>
  );

  if (portalTo) return target ? createPortal(menu, target) : null;

  return (
    <div className="flex items-center justify-between gap-3 mb-2">
      <h2 className="text-base font-semibold">{title}</h2>
      {menu}
    </div>
  );
}

/** Ayar satırı: solda etiket, sağda denetim */
export function MenuRow({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <div className="min-w-0">
        <div className="text-sm font-medium text-zinc-800">{label}</div>
        {hint && <div className="text-xs text-zinc-400 mt-0.5">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

/** Açılır seçici (satır içi) */
export function MenuSelect({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="max-w-[190px] appearance-none cursor-pointer rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-white pl-3 pr-8 py-1.5 text-sm text-zinc-800 outline-none focus:border-[#C1272D] bg-[length:16px] bg-[right_0.5rem_center] bg-no-repeat"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='%2371717a'%3E%3Cpath d='M5.5 7.5 10 12l4.5-4.5' stroke='%2371717a' stroke-width='1.8' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
      }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** Aç/kapat anahtarı satırı */
export function MenuSwitch({ label, on, onChange, hint }: { label: string; on: boolean; onChange: (v: boolean) => void; hint?: string }) {
  return (
    <MenuRow label={label} hint={hint}>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={`relative w-10 h-6 rounded-full transition-colors ${on ? "bg-[#C1272D]" : "bg-zinc-300"}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? "translate-x-4" : ""}`} />
      </button>
    </MenuRow>
  );
}

/** Ton renkleri anahtarı + renk açıklaması */
export function MenuToneSwitch() {
  const { tone, setTone } = useStudy();
  return (
    <div>
      <MenuSwitch label="Ton renkleri" on={tone} onChange={setTone} />
      {tone && (
        <div className="px-4 pb-3 -mt-1 flex flex-wrap gap-x-3 gap-y-1">
          {TONE_INFO.map((t) => (
            <span key={t.tone} className="inline-flex items-center gap-1.5 text-xs text-zinc-600" title={t.hint}>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: TONE_COLOR[t.tone] }} />
              {t.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Alt bilgi: kısa sayaçlar */
export function MenuStats({ items }: { items: { label: string; value: string | number; color?: string }[] }) {
  return (
    <div className="grid grid-cols-4 bg-zinc-50 px-2 py-3">
      {items.map((s) => (
        <div key={s.label} className="text-center">
          <div className={`text-base font-bold ${s.color ?? "text-zinc-800"}`}>{s.value}</div>
          <div className="text-[10px] text-zinc-500 leading-tight">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
