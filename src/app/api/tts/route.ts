import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

// Microsoft Edge nöral (neural) Çince sesleri. Ses + kelime zamanlamaları diskte önbelleğe alınır.
// ?meta=1 -> kelime zamanlamaları (JSON): [{ o: başlangıç sn, d: süre sn, t: kelime }]
const VOICES = new Set([
  "zh-CN-XiaoxiaoNeural", // kadın, doğal ve sıcak (varsayılan)
  "zh-CN-XiaoyiNeural", // kadın, genç
  "zh-CN-YunxiNeural", // erkek, genç
  "zh-CN-YunjianNeural", // erkek, derin
]);
const CACHE_DIR = process.env.VERCEL
  ? path.join(tmpdir(), "chiapp-tts-cache")
  : path.join(process.cwd(), ".tts-cache");

export const maxDuration = 30;

interface Timing {
  o: number;
  d: number;
  t: string;
}

async function synth(text: string, voice: string, rate: number): Promise<{ audio: Buffer; timings: Timing[] }> {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3, { wordBoundaryEnabled: true });
  const { audioStream, metadataStream } = tts.toStream(text, { rate, pitch: "+0Hz" });
  const chunks: Buffer[] = [];
  const timings: Timing[] = [];
  metadataStream?.on("data", (d: Buffer | string) => {
    try {
      const j = JSON.parse(d.toString());
      for (const m of j.Metadata ?? []) {
        if (m.Type === "WordBoundary" && m.Data?.text?.Text) {
          timings.push({ o: m.Data.Offset / 1e7, d: m.Data.Duration / 1e7, t: m.Data.text.Text });
        }
      }
    } catch {
      // bozuk parça: yoksay
    }
  });
  await new Promise<void>((resolve, reject) => {
    audioStream.on("data", (d: Buffer) => chunks.push(d));
    audioStream.on("close", () => resolve());
    audioStream.on("error", reject);
  });
  tts.close();
  return { audio: Buffer.concat(chunks), timings };
}

export async function GET(request: Request) {
  const sp = new URL(request.url).searchParams;
  const text = (sp.get("text") ?? "").trim().slice(0, 600);
  const voiceParam = sp.get("voice") ?? "zh-CN-XiaoxiaoNeural";
  const voice = VOICES.has(voiceParam) ? voiceParam : "zh-CN-XiaoxiaoNeural";
  const rate = Math.max(-0.6, Math.min(0.4, Number(sp.get("rate") ?? "-0.1") || 0));
  const wantMeta = sp.get("meta") === "1";
  if (!text) return new Response("text gerekli", { status: 400 });

  const key = createHash("sha1").update(`${voice}|${rate}|${text}`).digest("hex");
  const file = path.join(CACHE_DIR, `${key}.mp3`);
  const metaFile = path.join(CACHE_DIR, `${key}.json`);
  const audioHeaders = {
    "Content-Type": "audio/mpeg",
    "Cache-Control": "public, max-age=31536000, immutable",
  };
  const metaHeaders = { "Content-Type": "application/json", "Cache-Control": "public, max-age=31536000, immutable" };

  if (wantMeta) {
    try {
      return new Response(await readFile(metaFile), { headers: metaHeaders });
    } catch {
      // önbellekte yok -> üret
    }
  } else {
    try {
      const cached = await readFile(file);
      return new Response(new Uint8Array(cached), { headers: audioHeaders });
    } catch {
      // önbellekte yok -> üret
    }
  }

  try {
    const { audio, timings } = await synth(text, voice, rate);
    if (audio.length < 500) throw new Error("boş ses");
    try {
      await mkdir(CACHE_DIR, { recursive: true });
      await writeFile(file, audio);
      await writeFile(metaFile, JSON.stringify(timings));
    } catch {
      // Önbellek yazılamazsa ses yine de dönsün (Vercel geçici disk).
    }
    if (wantMeta) return new Response(JSON.stringify(timings), { headers: metaHeaders });
    return new Response(new Uint8Array(audio), { headers: audioHeaders });
  } catch (e) {
    return new Response(`TTS hatası: ${e instanceof Error ? e.message : "bilinmiyor"}`, { status: 502 });
  }
}
