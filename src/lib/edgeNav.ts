"use client";

// Tüm sayfalar için ortak gezinme: sol kenara dokun/tıkla = önceki, sağ kenara = sonraki.
// Dokunmatikte sağa/sola kaydırma da aynı işi yapar. Düğme, bağlantı ve kelime
// (data-no-flip) tıklamaları kendi işini yapar.
import { useRef } from "react";
import type { PointerEvent as RPointerEvent } from "react";

const INTERACTIVE = "button, a, input, select, textarea, label, [data-no-flip], [data-no-nav]";

export function useEdgeNav({ onPrev, onNext, zone = 0.14 }: { onPrev?: () => void; onNext?: () => void; zone?: number }) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onPointerDown: (e: RPointerEvent<HTMLElement>) => {
      start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: RPointerEvent<HTMLElement>) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (e.pointerType !== "mouse" && Math.abs(dx) >= 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) onNext?.();
        else onPrev?.();
        return;
      }
      if (Math.abs(dx) > 10 || Math.abs(dy) > 10) return;
      const raw = e.target instanceof Element ? e.target : null;
      if (raw?.closest(INTERACTIVE)) return;
      const box = e.currentTarget.getBoundingClientRect();
      const z = box.width * zone;
      if (e.clientX - box.left < z) onPrev?.();
      else if (box.right - e.clientX < z) onNext?.();
    },
    onPointerCancel: () => {
      start.current = null;
    },
  };
}

/** Klavyedeki ← → tuşları (alanlarda yazarken çalışmaz) */
export function arrowKeys(e: KeyboardEvent, onPrev?: () => void, onNext?: () => void) {
  const tag = (e.target as HTMLElement | null)?.tagName;
  if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
  if (e.key === "ArrowRight") onNext?.();
  else if (e.key === "ArrowLeft") onPrev?.();
}
