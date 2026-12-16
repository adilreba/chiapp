"use client";

import { useCallback, useEffect, useState } from "react";

// Aralıklı tekrar (Leitner kutuları). Kutu arttıkça tekrar aralığı uzar.
export interface SrsCard {
  box: number; // 0..5
  due: number; // ms timestamp
  seen: number; // kaç kez değerlendirildi
}

export type Rating = "again" | "hard" | "good" | "easy";

const KEY = "chiapp-srs";
const DAY = 86400000;
export const INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];

export function nextBox(box: number, rating: Rating): number {
  if (rating === "again") return 0;
  if (rating === "hard") return Math.max(1, box);
  if (rating === "good") return Math.min(5, box + 1);
  return Math.min(5, box + 2);
}

export function intervalLabel(box: number, rating: Rating): string {
  if (rating === "again") return "şimdi";
  const days = INTERVAL_DAYS[nextBox(box, rating)];
  if (days <= 1) return "1 gün";
  return `${days} gün`;
}

export function useSrs() {
  const [cards, setCards] = useState<Record<string, SrsCard>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setCards(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  const rate = useCallback((id: string, rating: Rating) => {
    setCards((prev) => {
      const c = prev[id] ?? { box: 0, due: 0, seen: 0 };
      const box = nextBox(c.box, rating);
      const now = Date.now();
      const due = rating === "again" ? now : now + INTERVAL_DAYS[box] * DAY;
      const next = { ...prev, [id]: { box, due, seen: c.seen + 1 } };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setCards({});
    try { localStorage.removeItem(KEY); } catch {}
  }, []);

  return { cards, loaded, rate, reset };
}
