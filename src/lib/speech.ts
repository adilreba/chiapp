// Çince seslendirme: Microsoft nöral sesleri (/api/tts). Başarısız olursa tarayıcı sesine döner.

export const VOICE_OPTIONS = [
  { id: "zh-CN-XiaoxiaoNeural", label: "Xiaoxiao (kadın, sıcak)" },
  { id: "zh-CN-XiaoyiNeural", label: "Xiaoyi (kadın, genç)" },
  { id: "zh-CN-YunxiNeural", label: "Yunxi (erkek, genç)" },
  { id: "zh-CN-YunjianNeural", label: "Yunjian (erkek, derin)" },
] as const;

const VOICE_KEY = "chiapp-voice";
let currentAudio: HTMLAudioElement | null = null;
let stopCurrent: (() => void) | null = null;

export function getVoice(): string {
  if (typeof window === "undefined") return VOICE_OPTIONS[0].id;
  try {
    return localStorage.getItem(VOICE_KEY) || VOICE_OPTIONS[0].id;
  } catch {
    return VOICE_OPTIONS[0].id;
  }
}
export function setVoice(id: string) {
  try {
    localStorage.setItem(VOICE_KEY, id);
  } catch {}
}

function ttsUrl(text: string, rate: number, voice: string) {
  const prosody = Math.max(-0.6, Math.min(0.4, +(rate - 1).toFixed(2)));
  return `/api/tts?text=${encodeURIComponent(text)}&rate=${prosody}&voice=${encodeURIComponent(voice)}`;
}

/** Sonraki oynatma için sesi önceden indir */
export function preloadChinese(text: string, rate = 0.85) {
  if (typeof window === "undefined") return;
  fetch(ttsUrl(text, rate, getVoice())).catch(() => {});
}

/** Sunucudan gelen kelime zamanlaması: o = başlangıç (sn), d = süre (sn), t = kelime */
export interface Timing {
  o: number;
  d: number;
  t: string;
}
const timingCache = new Map<string, Promise<Timing[] | null>>();

/** Metnin kelime zamanlamalarını getir (sunucu sesi önbelleğe de alır). Başarısızsa null. */
export function fetchTimings(text: string, rate = 0.85): Promise<Timing[] | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const url = ttsUrl(text, rate, getVoice()) + "&meta=1";
  let p = timingCache.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => (r.ok ? (r.json() as Promise<Timing[]>) : null))
      .then((j) => (j && j.length ? j : null))
      .catch(() => null);
    timingCache.set(url, p);
    p.then((j) => {
      if (!j) timingCache.delete(url);
    });
  }
  return p;
}

/* ---------- Cümle sesini önceden hazırla (anında çalma + kelime parçası çalma) ---------- */
export interface Prepared {
  url: string; // bellekteki ses (blob) — aranabilir
  timings: Timing[];
}
const prepared = new Map<string, Promise<Prepared | null>>();

/** Cümlenin sesini + kelime zamanlamalarını indirip bellekte tut. Başarısızsa null. */
export function prepareSentence(text: string, rate = 0.85): Promise<Prepared | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const key = `${getVoice()}|${rate}|${text}`;
  let p = prepared.get(key);
  if (!p) {
    p = (async () => {
      try {
        const timings = await fetchTimings(text, rate);
        if (!timings) return null;
        const r = await fetch(ttsUrl(text, rate, getVoice()));
        if (!r.ok) return null;
        const url = URL.createObjectURL(await r.blob());
        return { url, timings };
      } catch {
        return null;
      }
    })();
    prepared.set(key, p);
    p.then((v) => {
      if (!v) prepared.delete(key);
    });
  }
  return p;
}

/* ---------- Tek kelime sesi: bağımsız (doğal) telaffuz, önceden indirilir ---------- */
const wordUrls = new Map<string, string>(); // hazır blob adresleri
const wordPromises = new Map<string, Promise<string | null>>();

export function prepareWord(text: string, rate = 0.8): Promise<string | null> {
  if (typeof window === "undefined") return Promise.resolve(null);
  const key = `${getVoice()}|${rate}|${text}`;
  let p = wordPromises.get(key);
  if (!p) {
    p = (async () => {
      try {
        const r = await fetch(ttsUrl(text, rate, getVoice()));
        if (!r.ok) return null;
        const url = URL.createObjectURL(await r.blob());
        wordUrls.set(key, url);
        return url;
      } catch {
        return null;
      }
    })();
    wordPromises.set(key, p);
    p.then((v) => {
      if (!v) wordPromises.delete(key);
    });
  }
  return p;
}

/** Kelimeyi hemen oku (önbellekteyse anında; değilse stream + arka planda cache). */
export async function playWord(text: string, rate = 0.8): Promise<void> {
  const key = `${getVoice()}|${rate}|${text}`;
  const cached = wordUrls.get(key);
  if (cached) {
    await playChinese(text, { rate, src: cached });
    return;
  }
  // İlk seferde blob bekletme — URL'den hemen çal, cache arka planda dolsun
  void prepareWord(text, rate);
  await playChinese(text, { rate });
}

// En fazla 3 eşzamanlı hazırlık; ekrandan çıkan öğe sırada beklerken iptal edilebilir
type Job = { run: () => Promise<unknown>; cancelled: boolean };
const queue: Job[] = [];
let running = 0;
function pump() {
  while (running < 3 && queue.length) {
    const job = queue.shift()!;
    if (job.cancelled) continue;
    running++;
    job.run().finally(() => {
      running--;
      pump();
    });
  }
}
/** Cümleyi ve içindeki kelimeleri arka planda hazırla; dönen fonksiyon sıradaki işleri iptal eder */
export function prefetchSentence(text: string, rate: number, words: string[] = [], wordRate = 0.8): () => void {
  const jobs: Job[] = [
    { run: () => prepareSentence(text, rate), cancelled: false },
    ...[...new Set(words)].slice(0, 14).map((w) => ({ run: () => prepareWord(w, wordRate), cancelled: false })),
  ];
  queue.push(...jobs);
  pump();
  return () => {
    for (const j of jobs) j.cancelled = true;
  };
}

function browserSpeak(text: string, rate: number, onEnd: () => void) {
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = rate;
    const zh = window.speechSynthesis.getVoices().find((v) => v.lang.startsWith("zh"));
    if (zh) u.voice = zh;
    u.onend = onEnd;
    u.onerror = onEnd;
    window.speechSynthesis.speak(u);
  } catch {
    onEnd();
  }
}

export interface PlayOptions {
  rate?: number;
  /** 0..1 arası ilerleme (karaoke vurgusu için) */
  onProgress?: (fraction: number) => void;
  /** Sesin gerçek konumu (saniye), her ekran karesinde çağrılır */
  onTime?: (seconds: number) => void;
  /** Hazır ses kaynağı (blob) */
  src?: string;
}

/** Çince metni nöral sesle oku. Bittiğinde (veya durdurulduğunda) resolve olur. */
export function playChinese(text: string, opts: PlayOptions = {}): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  stopSpeaking();
  const rate = opts.rate ?? 0.85;
  return new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (typeof cancelAnimationFrame !== "undefined") cancelAnimationFrame(raf);
      if (currentAudio === audio) currentAudio = null;
      if (stopCurrent === stop) stopCurrent = null;
      opts.onProgress?.(1);
      resolve();
    };
    const audio = new Audio(opts.src ?? ttsUrl(text, rate, getVoice()));
    const stop = () => {
      audio.pause();
      finish();
    };
    currentAudio = audio;
    stopCurrent = stop;
    audio.addEventListener("timeupdate", () => {
      if (audio.duration > 0) opts.onProgress?.(Math.min(1, audio.currentTime / audio.duration));
    });
    let raf = 0;
    const tick = () => {
      if (done) return;
      opts.onTime?.(audio.currentTime);
      raf = requestAnimationFrame(tick);
    };
    if (opts.onTime) audio.addEventListener("playing", () => { cancelAnimationFrame(raf); tick(); });
    audio.addEventListener("ended", finish);
    audio.addEventListener("error", () => {
      if (done) return;
      // sunucu sesi alınamadı -> tarayıcı sesi
      currentAudio = null;
      browserSpeak(text, rate, finish);
    });
    audio.play().catch(() => {
      if (done) return;
      browserSpeak(text, rate, finish);
    });
  });
}

export function speakChinese(text: string, rate = 0.85) {
  void playChinese(text, { rate });
}

export function stopSpeaking() {
  if (typeof window === "undefined") return;
  try {
    stopCurrent?.();
    currentAudio?.pause();
    currentAudio = null;
    window.speechSynthesis.cancel();
  } catch {}
}

export function speakTurkish(text: string) {
  if (typeof window === "undefined") return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "tr-TR";
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  } catch {}
}

export const GRADING_TIPS = [
  "Tonlara dikkat: 1. ton (ma) yüksek, 4. ton (mà) sert.",
  "Kelimeyi önce yavaş dinle, sonra yavaş tekrar et.",
  "Ağız şeklini aynada kontrol et (ü, ö, ı sesleri Türkçe'den farklı).",
  "Pinyin'deki ü harfi için dudaklarını büz.",
];
