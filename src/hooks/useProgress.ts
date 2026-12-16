"use client";

import { useEffect, useState, useCallback } from "react";

const KEY_BEST = "chiapp-best";
const KEY_PLAYED = "chiapp-played";

export function useProgress() {
  const [best, setBest] = useState<Record<string, number>>({});
  const [played, setPlayed] = useState(0);

  useEffect(() => {
    try {
      const b = localStorage.getItem(KEY_BEST);
      if (b) setBest(JSON.parse(b));
      const p = localStorage.getItem(KEY_PLAYED);
      if (p) setPlayed(parseInt(p, 10) || 0);
    } catch {}
  }, []);

  const setBestScore = useCallback((game: string, score: number) => {
    setBest((prev) => {
      if ((prev[game] ?? 0) >= score) return prev;
      const next = { ...prev, [game]: score };
      try { localStorage.setItem(KEY_BEST, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const incPlayed = useCallback(() => {
    setPlayed((p) => {
      const n = p + 1;
      try { localStorage.setItem(KEY_PLAYED, String(n)); } catch {}
      return n;
    });
  }, []);

  return { best, played, setBestScore, incPlayed };
}
