"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SONGS, type Song, type SongLine } from "@/data/songs";
import { useLang, type Lang } from "@/lib/lang";
import { speakChinese, stopSpeaking } from "@/lib/speech";
import { SpeakButton, TonePinyin } from "@/components/StudyUi";
import { MenuToneSwitch, PageMenu } from "@/components/PageMenu";
import { TONE_COLOR, isHan, splitSyllables, type Syl } from "@/lib/tones";

function tx(lang: Lang, tr: string, en: string) {
  return lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}`;
}

/**
 * Video zamanı → LRC zamanı.
 * − nudge = vurguyu öne (geç kalıyorsa), + nudge = geri (erken ise).
 * lead: YouTube API gecikmesini telafi etmek için hafif öne alma.
 */
function lyricClock(song: Song, mediaTime: number, nudge: number, lead = 0) {
  return mediaTime - (song.syncOffset ?? 0) - nudge + lead;
}

/** YouTube getCurrentTime() seyrek güncellenir — arada geçen süreyi tahmin et */
function estimateMediaTime(raw: number, playing: boolean, anchor: { t: number; perf: number }) {
  const now = performance.now();
  if (!playing) {
    anchor.t = raw;
    anchor.perf = now;
    return raw;
  }
  if (Math.abs(raw - anchor.t) > 0.28) {
    anchor.t = raw;
    anchor.perf = now;
    return raw;
  }
  return anchor.t + (now - anchor.perf) / 1000;
}

function activeLineIndex(song: Song, clock: number) {
  let idx = -1;
  for (let i = 0; i < song.lines.length; i++) {
    const start = song.lines[i].t;
    if (start == null) continue;
    if (clock >= start) idx = i;
    else break;
  }
  return idx;
}

/** Satır içi ilerleme 0–1 (sonraki satırın başlangıcına kadar) */
function lineProgress(song: Song, lineIdx: number, clock: number) {
  const start = song.lines[lineIdx]?.t;
  if (start == null) return 0;
  if (clock < start) return 0;
  const next = song.lines[lineIdx + 1]?.t;
  const end = next != null ? next : start + 7.5;
  const dur = Math.max(0.5, end - start);
  return Math.min(1, Math.max(0, (clock - start) / dur));
}

type HiState = "wait" | "now" | "sung";

type Phrase = { zh: string; syl: Syl[] | null };

/** words[] öbeklerine pinyin hecelerini karakter sayısına göre dağıt */
function buildPhrases(line: SongLine): Phrase[] {
  const syls = splitSyllables(line.pinyin);
  const words = line.words?.length ? line.words : [[...line.hanzi].join("")];
  // words birleşimi hanzi ile uyuşmuyorsa tek parça
  if (words.join("") !== line.hanzi) {
    return [{ zh: line.hanzi, syl: syls }];
  }
  if (!syls) return words.map((zh) => ({ zh, syl: null }));
  let k = 0;
  return words.map((zh) => {
    const n = [...zh].filter((c) => isHan(c)).length;
    const syl = syls.slice(k, k + n);
    k += n;
    return { zh, syl: syl.length === n ? syl : null };
  });
}

/**
 * Birlikte söylenen öbekleri boyar (等你 / 春色 / 花纸伞 …).
 * Karakter karakter değil — şarkı söyleyişine göre.
 */
function LyricWords({
  line,
  mode,
  progress,
}: {
  line: SongLine;
  mode: "upcoming" | "active" | "done";
  progress: number;
}) {
  const phrases = useMemo(() => buildPhrases(line), [line]);
  // Süre öbekler arasında karakter ağırlığıyla dağıtılır
  const weights = phrases.map((p) => Math.max(1, [...p.zh].filter((c) => isHan(c)).length));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  let cur = -1;
  if (mode === "done") cur = phrases.length;
  else if (mode === "active") {
    let acc = 0;
    for (let i = 0; i < phrases.length; i++) {
      acc += weights[i];
      if (progress * total < acc) {
        cur = i;
        break;
      }
    }
    if (cur < 0) cur = phrases.length - 1;
  }

  return (
    <div className="min-w-0">
      <div className="text-lg sm:text-xl font-bold break-words leading-snug">
        {phrases.map((p, i) => {
          const st: HiState = mode === "done" || (mode === "active" && i < cur) ? "sung" : mode === "active" && i === cur ? "now" : "wait";
          return <PhraseHanzi key={i} phrase={p} state={st} />;
        })}
      </div>
      <div className="mt-0.5 text-xs sm:text-sm break-words leading-snug">
        {phrases.map((p, i) => {
          const st: HiState = mode === "done" || (mode === "active" && i < cur) ? "sung" : mode === "active" && i === cur ? "now" : "wait";
          return <PhrasePy key={i} phrase={p} state={st} />;
        })}
      </div>
    </div>
  );
}

function PhraseHanzi({ phrase, state }: { phrase: Phrase; state: HiState }) {
  const chars = [...phrase.zh];
  const syl = phrase.syl;
  const aligned = !!syl && syl.length === chars.filter((c) => isHan(c)).length;
  let k = 0;
  return (
    <span className={`inline-block mx-0.5 ${state === "now" ? "rounded-md bg-[#C1272D]/12 px-0.5" : ""}`}>
      {chars.map((c, i) => {
        if (!isHan(c)) {
          return (
            <span key={i} className={state === "wait" ? "text-zinc-400" : "text-[#C1272D]"}>
              {c}
            </span>
          );
        }
        const tone = aligned ? syl![k++].tone : 5;
        const color = state === "wait" ? "#a1a1aa" : state === "now" ? TONE_COLOR[tone] : "#C1272D";
        return (
          <span key={i} style={{ color, fontWeight: state === "now" ? 900 : 700 }}>
            {c}
          </span>
        );
      })}
    </span>
  );
}

function PhrasePy({ phrase, state }: { phrase: Phrase; state: HiState }) {
  if (!phrase.syl?.length) return null;
  return (
    <span
      className={`mr-1.5 inline-block ${state === "now" ? "rounded bg-[#C1272D]/10 px-0.5 font-semibold" : ""}`}
      style={{ color: state === "wait" ? "#a1a1aa" : state === "now" ? "#C1272D" : "#e11d48" }}
    >
      {phrase.syl.map((s, i) => (
        <span key={i} style={{ color: state === "wait" ? undefined : state === "now" ? TONE_COLOR[s.tone] : undefined }}>
          {s.py}
        </span>
      ))}
    </span>
  );
}

type YTPlayer = {
  destroy: () => void;
  getCurrentTime: () => number;
  getPlayerState: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  pauseVideo: () => void;
};

type YTNamespace = {
  Player: new (
    el: HTMLElement | string,
    opts: {
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { PLAYING: number; PAUSED: number; ENDED: number; BUFFERING: number };
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<void> | null = null;

function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;
  ytApiPromise = new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    if (!document.querySelector("script[data-chiapp-yt]")) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      s.dataset.chiappYt = "1";
      document.body.appendChild(s);
    }
    if (window.YT?.Player) resolve();
  });
  return ytApiPromise;
}

function SongPlayer({ song, onBack }: { song: Song; onBack: () => void }) {
  const { lang } = useLang();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const lineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [playing, setPlaying] = useState(false);
  const [hasAudio, setHasAudio] = useState(false);
  const [audioChecked, setAudioChecked] = useState(!song.audio);
  const [ytReady, setYtReady] = useState(false);
  const [time, setTime] = useState(0);
  const [active, setActive] = useState(-1);
  /** Pozitif = vurgulamayı geri al (geç kalıyorsa −; erken ise +) */
  const [nudge, setNudge] = useState(0);
  const nudgeRef = useRef(0);
  const songRef = useRef(song);
  /** YouTube IFrame API ~200–400ms geride kalır; vurguyu hafif öne al */
  const ytLead = song.youtubeId ? 0.35 : 0;
  songRef.current = song;
  nudgeRef.current = nudge;

  const clock = lyricClock(song, time, nudge, ytLead);

  useEffect(() => {
    stopSpeaking();
    setPlaying(false);
    setTime(0);
    setActive(-1);
    setNudge(0);
    setHasAudio(false);
    setAudioChecked(!song.audio);
    setYtReady(false);
  }, [song.id, song.audio, song.youtubeId]);

  useEffect(() => {
    setActive(activeLineIndex(song, lyricClock(song, time, nudge, ytLead)));
  }, [nudge, song, time, ytLead]);

  useEffect(() => {
    if (active < 0) return;
    lineRefs.current[active]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [active]);

  // YouTube IFrame API — çalma zamanına göre karakter boya
  useEffect(() => {
    if (!song.youtubeId || !ytHostRef.current) return;
    let cancelled = false;
    let raf = 0;
    let player: YTPlayer | null = null;
    const anchor = { t: 0, perf: performance.now() };
    let lastUi = 0;

    void loadYouTubeApi().then(() => {
      if (cancelled || !ytHostRef.current || !window.YT) return;
      ytHostRef.current.innerHTML = "";
      const mount = document.createElement("div");
      ytHostRef.current.appendChild(mount);
      player = new window.YT.Player(mount, {
        videoId: song.youtubeId!,
        width: "100%",
        height: "100%",
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: () => {
            if (!cancelled) {
              ytPlayerRef.current = player;
              setYtReady(true);
            }
          },
          onStateChange: (e) => {
            if (cancelled || !window.YT) return;
            const playingNow = e.data === window.YT.PlayerState.PLAYING;
            setPlaying(playingNow);
            if (playingNow) {
              stopSpeaking();
              try {
                const raw = player?.getCurrentTime() ?? 0;
                anchor.t = raw;
                anchor.perf = performance.now();
              } catch {
                /* ignore */
              }
            }
            if (e.data === window.YT.PlayerState.ENDED) {
              setPlaying(false);
              setActive(-1);
            }
          },
        },
      });
      ytPlayerRef.current = player;

      const tick = () => {
        if (cancelled) return;
        raf = requestAnimationFrame(tick);
        const p = ytPlayerRef.current;
        if (!p || !window.YT) return;
        try {
          const state = p.getPlayerState();
          const playingNow =
            state === window.YT.PlayerState.PLAYING || state === window.YT.PlayerState.BUFFERING;
          if (!playingNow) return;
          const raw = p.getCurrentTime();
          const t = estimateMediaTime(raw, state === window.YT.PlayerState.PLAYING, anchor);
          const s = songRef.current;
          const lead = s.youtubeId ? 0.35 : 0;
          const c = lyricClock(s, t, nudgeRef.current, lead);
          const now = performance.now();
          // UI'yi her karede değil ~40ms'de bir güncelle (akıcı + az render)
          if (now - lastUi >= 40) {
            lastUi = now;
            setTime(t);
            setActive(activeLineIndex(s, c));
          }
        } catch {
          /* player henüz hazır değil */
        }
      };
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      try {
        player?.destroy();
      } catch {
        /* ignore */
      }
      ytPlayerRef.current = null;
    };
  }, [song.id, song.youtubeId]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      audioRef.current?.pause();
    };
  }, []);

  function onTimeUpdate() {
    const a = audioRef.current;
    if (!a) return;
    const t = a.currentTime;
    setTime(t);
    setActive(activeLineIndex(song, lyricClock(song, t, nudge, 0)));
  }

  function togglePlay() {
    const a = audioRef.current;
    if (!a || !hasAudio) return;
    if (a.paused) {
      stopSpeaking();
      void a.play();
      setPlaying(true);
    } else {
      a.pause();
      setPlaying(false);
    }
  }

  function seekToLine(i: number) {
    const line = song.lines[i];
    setActive(i);
    if (line.t == null) {
      void speakChinese(line.hanzi);
      return;
    }
    // clock = media - syncOffset - nudge  →  media = clock + syncOffset + nudge
    const seek = line.t + (song.syncOffset ?? 0) + nudge;

    const yt = ytPlayerRef.current;
    if (ytReady && yt) {
      stopSpeaking();
      try {
        yt.seekTo(seek, true);
        yt.playVideo();
        setPlaying(true);
      } catch {
        void speakChinese(line.hanzi);
      }
      return;
    }

    if (hasAudio && audioRef.current) {
      audioRef.current.currentTime = seek;
      if (audioRef.current.paused) {
        void audioRef.current.play();
        setPlaying(true);
      }
      return;
    }

    void speakChinese(line.hanzi);
  }

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }

  return (
    <div className="w-full min-w-0 max-w-3xl mx-auto">
      <article className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border shadow-xl bg-gradient-to-br ${song.grad}`}>
        <div className="p-3 sm:p-5 md:p-6">
          <header className="mb-4 sm:mb-5">
            <button type="button" onClick={onBack} className="text-sm text-zinc-600 hover:text-zinc-900 font-medium mb-3">
              ← {lang === "en" ? "All songs" : "Tüm şarkılar"}
            </button>
            <div className="flex items-start gap-3">
              <div className="shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#C1272D] text-white flex items-center justify-center text-3xl shadow-sm">
                {song.emoji}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xl sm:text-2xl font-black text-zinc-900 break-words leading-snug">{song.titleHanzi}</div>
                <TonePinyin pinyin={song.titlePinyin} className="text-sm text-zinc-500 mt-0.5" />
                <div className="mt-1 text-sm font-medium text-zinc-700">{tx(lang, song.titleTr, song.titleEn)}</div>
                <div className="mt-1 text-xs text-zinc-500">
                  {song.artist} · {song.artistTr}
                </div>
              </div>
            </div>
          </header>

          {song.audio && (
            <audio
              ref={audioRef}
              src={song.audio}
              preload="metadata"
              onTimeUpdate={onTimeUpdate}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false);
                setActive(-1);
              }}
              onLoadedData={() => {
                setHasAudio(true);
                setAudioChecked(true);
              }}
              onError={() => {
                setHasAudio(false);
                setAudioChecked(true);
              }}
            />
          )}

          {song.youtubeId && (
            <div className="rounded-2xl overflow-hidden border border-black/10 shadow-sm mb-3 bg-black aspect-video">
              <div ref={ytHostRef} className="w-full h-full [&_iframe]:w-full [&_iframe]:h-full" />
            </div>
          )}

          <div className="rounded-2xl bg-white/80 border border-white/90 p-3 sm:p-4 mb-4">
            {hasAudio ? (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="shrink-0 w-12 h-12 rounded-full bg-[#C1272D] text-white text-xl flex items-center justify-center shadow hover:bg-[#a31f24] active:scale-95 transition"
                  title={playing ? "Duraklat" : "Çal"}
                >
                  {playing ? "⏸" : "▶"}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-zinc-800">{lang === "en" ? "Local audio" : "Yerel müzik dosyası"}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">
                    {formatTime(time)}
                    {audioRef.current?.duration && Number.isFinite(audioRef.current.duration)
                      ? ` / ${formatTime(audioRef.current.duration)}`
                      : ""}
                    {" · "}
                    {lang === "en" ? "Tap a line to jump" : "Satıra dokun → atla"}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-sm text-zinc-600 leading-relaxed">
                {song.youtubeId ? (
                  <>
                    <span className="font-semibold text-zinc-800">
                      {playing
                        ? lang === "en"
                          ? "Characters light as sung…"
                          : "Söylenen karakterler boyanıyor…"
                        : lang === "en"
                          ? "Play the video — each character lights up."
                          : "Videoyu çal — karakterler tek tek boyanır."}
                    </span>{" "}
                    <span className="text-zinc-500">
                      {ytReady ? formatTime(time) : lang === "en" ? "Loading player…" : "Oynatıcı yükleniyor…"}
                    </span>
                  </>
                ) : audioChecked ? (
                  <>
                    <span className="font-semibold text-zinc-800">{lang === "en" ? "No music file yet." : "Müzik dosyası yok."}</span>{" "}
                    {lang === "en"
                      ? "Add your own MP3 as public/songs/lai-bu-lai.mp3."
                      : "Kendi mp3 dosyanı public/songs/lai-bu-lai.mp3 olarak ekle."}
                  </>
                ) : (
                  lang === "en" ? "Checking audio…" : "Ses kontrol ediliyor…"
                )}
              </div>
            )}

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-zinc-500">{lang === "en" ? "Sync" : "Senkron"}:</span>
              <button
                type="button"
                onClick={() => setNudge((n) => Math.round((n - 1) * 10) / 10)}
                className="px-2 py-1 rounded-lg border bg-white hover:bg-zinc-50"
                title={lang === "en" ? "Highlight is late — pull earlier" : "Vurgu geç kalıyor — öne al"}
              >
                −1s
              </button>
              <button
                type="button"
                onClick={() => setNudge((n) => Math.round((n - 0.5) * 10) / 10)}
                className="px-2 py-1 rounded-lg border bg-white hover:bg-zinc-50"
                title={lang === "en" ? "Highlight earlier" : "Vurguyu öne al"}
              >
                −0.5s
              </button>
              <button
                type="button"
                onClick={() => setNudge(0)}
                className="px-2 py-1 rounded-lg border bg-white hover:bg-zinc-50 font-medium tabular-nums"
              >
                {nudge === 0 ? "0.0s" : `${nudge > 0 ? "+" : ""}${nudge.toFixed(1)}s`}
              </button>
              <button
                type="button"
                onClick={() => setNudge((n) => Math.round((n + 0.5) * 10) / 10)}
                className="px-2 py-1 rounded-lg border bg-white hover:bg-zinc-50"
                title={lang === "en" ? "Highlight later" : "Vurguyu geri al"}
              >
                +0.5s
              </button>
              <button
                type="button"
                onClick={() => setNudge((n) => Math.round((n + 1) * 10) / 10)}
                className="px-2 py-1 rounded-lg border bg-white hover:bg-zinc-50"
                title={lang === "en" ? "Highlight is early — push later" : "Vurgu erken — geri al"}
              >
                +1s
              </button>
              <span className="text-zinc-400 w-full sm:w-auto">
                {lang === "en"
                  ? "Late highlight → − · Early highlight → +"
                  : "Vurgu geç kalıyorsa − · Erken gidiyorsa +"}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {song.lines.map((line, i) => {
              const on = i === active;
              const passed = active >= 0 && i < active;
              const mode = on ? "active" : passed ? "done" : "upcoming";
              const progress = on ? lineProgress(song, i, clock) : passed ? 1 : 0;
              return (
                <div
                  key={`${i}-${line.hanzi}-${line.t ?? 0}`}
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  role="button"
                  tabIndex={0}
                  onClick={() => seekToLine(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      seekToLine(i);
                    }
                  }}
                  className={`rounded-xl p-3 sm:p-3.5 transition cursor-pointer border ${
                    on
                      ? "bg-white border-[#C1272D]/40 shadow-md ring-2 ring-[#C1272D]/20"
                      : passed
                        ? "bg-rose-50/60 border-rose-100/80"
                        : "bg-white/85 border-zinc-100/80 hover:bg-white hover:shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div
                      className="shrink-0 mt-0.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        ytPlayerRef.current?.pauseVideo();
                        audioRef.current?.pause();
                        setPlaying(false);
                        void speakChinese(line.hanzi);
                      }}
                    >
                      <SpeakButton size="xs" tone="red" onClick={() => speakChinese(line.hanzi)} title="Dinle" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <LyricWords line={line} mode={mode} progress={progress} />
                      <div className={`mt-1 text-sm leading-snug break-words ${on ? "text-zinc-800" : passed ? "text-zinc-500" : "text-zinc-600"}`}>
                        {tx(lang, line.tr, line.en)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function SongsPage() {
  const { lang } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const song = SONGS.find((s) => s.id === openId);

  if (song) {
    return (
      <>
        <PageMenu title="" portalTo="page-menu-slot" label="Şarkı ayarları">
          <MenuToneSwitch />
        </PageMenu>
        <SongPlayer song={song} onBack={() => setOpenId(null)} />
      </>
    );
  }

  return (
    <div className="w-full min-w-0 max-w-5xl mx-auto">
      <PageMenu title="" portalTo="page-menu-slot" label="Şarkı ayarları">
        <MenuToneSwitch />
      </PageMenu>

      <div className="text-center mb-4 sm:mb-5 px-1">
        <h2 className="text-2xl sm:text-4xl font-black text-zinc-900">🎶 Şarkılar</h2>
        <p className="mt-2 text-zinc-500 text-sm sm:text-base">
          {lang === "en" ? "Learn Chinese through songs — tap a card" : "Şarkılarla öğren — bir karta dokun"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {SONGS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setOpenId(s.id)}
            className={`text-left rounded-2xl sm:rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition p-4 sm:p-6 bg-gradient-to-br ${s.grad} relative overflow-hidden group min-w-0`}
          >
            <div className="absolute right-3 top-3 text-5xl opacity-90 group-hover:scale-110 transition-transform pointer-events-none">
              {s.emoji}
            </div>
            <div className="text-lg sm:text-xl font-black text-zinc-900 pr-12 break-words leading-snug">{s.titleHanzi}</div>
            <div className="mt-1 text-xs text-zinc-500">{s.titlePinyin}</div>
            <div className="mt-2 text-sm font-medium text-zinc-700 break-words">{tx(lang, s.titleTr, s.titleEn)}</div>
            <div className="mt-2 text-xs text-zinc-500">
              {s.artist} · {s.lines.length} {lang === "en" ? "lines" : "satır"}
            </div>
            <div className="mt-3 h-2 w-14 rounded-full bg-yellow-400 group-hover:w-24 transition-all" />
          </button>
        ))}
      </div>
    </div>
  );
}
