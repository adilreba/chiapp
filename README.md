# ChiApp — Türkçe ile Çince Öğrenme Uygulaması

Web uygulaması (Next.js + TypeScript) — Çince öğrenenler için Türkçe arayüz.

## Özellikler

- **HSK 1–6, 5003 kelime** — HSK 2.0 listesindeki (4991) tüm kelimeler + elle yazılmış çekirdek kelimeler. Seviye (HSK 1–6) filtresi kartlarda, sözlükte, oyunlarda ve konuşma pratiğinde.
- **Kelime kartları (ön / arka)** 🃏 — Ön: Hanzi + Pinyin. Arka: **fotoğraflı başlık** (Wikipedia/Wikimedia Commons, somut kelimeler için), Türkçe tercüme, Pinyin, örnek cümleler (Hanzi + Pinyin + Türkçe), ilk 120 kelime için çocuklara uygun **Kısa Okuma**.
  - **Aralıklı tekrar (SRS):** Tekrar / Zor / İyi / Kolay; kutu sistemi (şimdi, 1, 3, 7, 14, 30 gün).
  - **Akıllı Çalışma:** her oturumda tekrarı gelenler + en fazla 20 yeni kart. Ayrıca Tüm Kartlar, Öğrenilmeyenler, Zorlananlar modları.
  - Klavye: Boşluk çevirir, ←/→ gezinir, 1-4 puanlar.
- **Okuma sayfası** 📚 — kitap sayfası tarzında:
  - **Seviyeli okuma parçaları** (HSK 1-2, 3-4, 5-6): büyük başlık, sarı vurgu çizgisi, pinyin üstte, Türkçe çeviri, cümle cümle veya baştan sona **nöral sesle dinleme** (okunan karakterler karaoke gibi renklenir), yavaş/normal/hızlı, 4 farklı ses, **Useful Expressions**, **Key Vocabulary**, anlama soruları. Herhangi bir kelimeye dokununca anlamı açılır.
  - **Klasik şiirler** (春晓, 静夜思, 登鹳雀楼, 悯农, 咏鹅, 画): pinyin karakterlerin üstünde, Türkçe çeviri altında, illüstrasyon, karaoke vurgusu, **Find & Point** (bul ve göster) ve **boşluğu doldur** etkinlikleri.
- **Nöral Çince ses** 🔊 — Microsoft Edge nöral sesleri (`zh-CN-Xiaoxiao/Xiaoyi/Yunxi/Yunjian`) sunucu tarafında üretilir ve diskte önbelleğe alınır; başarısız olursa tarayıcı sesine döner.
- **Kelime oyunları** 🎮 — çoktan seçmeli (4 mod), eşleştirme, pinyin yazma (ton işaretsiz de kabul). Seviye seçilebilir.
- **Konuşma + telaffuz puanlama** 🎤 — Mikrofonla söyle, Web Speech API (Chrome) puanlasın.
- **Sözlük** — Çince / Pinyin / Türkçe / İngilizce arama, seviye + sözcük türü filtresi.

## Çeviri dili
Üst menüdeki **TR / EN / TR+EN** düğmesi kelime anlamlarını, örnek cümleleri, kısa okumaları, okuma parçalarını ve şiirleri Türkçe, İngilizce veya ikisi birden gösterir (tercih tarayıcıda saklanır). İngilizce cümleler Tatoeba'dan, elle yazılan metinlerin İngilizcesi elle/otomatik çeviriyle üretilmiştir (`scripts/reading-en.mjs`, `scripts/build-stories-en.mjs`).

## Başlat

```bash
npm install
npm run dev        # geliştirme  → http://localhost:3000
# veya
npm run build && npm run start -- -p 3001
```

> TTS için sunucunun internete (speech.platform.bing.com) erişmesi gerekir. Konuşma tanıma için Chrome önerilir.

## Veri üretimi (scriptler)

Üretilmiş veri `public/data/` altında hazır gelir. Yeniden üretmek için (`.work/` altına `hsk.json` ve Tatoeba dosyaları indirilmelidir):

```bash
node scripts/build-vocab.mjs     # HSK 1-6 kelimeleri + Tatoeba örnek cümleleri + Türkçe çeviri → public/data/hsk{1..6}.json
node scripts/build-photos.mjs    # kelime kartı fotoğrafları (Wikipedia) → public/data/photos.json
node scripts/build-reading.mjs   # okuma parçaları + şiirler (pinyin dahil) → public/data/reading.json
node scripts/check-data.mjs      # ilk 120 kelimenin cümle / okuma bütünlüğü
```

Kaynaklar: [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (HSK 2.0 listesi), [Tatoeba](https://tatoeba.org) (CC BY 2.0 FR, örnek cümleler), Google Translate (İngilizce→Türkçe makine çevirisi), `pinyin-pro`, Wikipedia/Wikimedia Commons (fotoğraflar, lisansları ilgili sayfalarda).

## Bilinen sınırlar

- İlk 120 kelimenin Türkçe anlamı, cümleleri ve okumaları elle yazılmıştır. Diğer ~4880 kelimenin Türkçe anlamı İngilizce sözlük karşılığından **makine çevirisiyle** üretilmiştir; bağlam dışı çeviri olduğu için bazen hatalı olabilir.
- Örnek cümleler Tatoeba'dandır; HSK 1-3'te tüm kelimelerin 2 cümlesi vardır, nadir HSK 5-6 kelimelerinin bir kısmında cümle bulunamadığı için kartta "ilgili kelimeler" gösterilir.
- Fotoğraf yalnızca Wikipedia'da aynı adlı sayfası bulunan somut kelimelerde vardır; soyut kelimelerde renkli arka plan gösterilir.

## Proje yapısı

- `src/data/words.ts` — çekirdek 120 kelime ve ortak tipler; `src/data/vocab.tsx` — tüm HSK sözlüğünü yükleyen provider
- `src/components/` — `FlashcardDeck`, `ReadingPage`, `QuizGame`, `MatchingGame`, `TypingGame`, `SpeakingTrainer`, `Dictionary`
- `src/app/api/tts/route.ts` — nöral TTS uç noktası
- `src/lib/speech.ts` — ses oynatma (nöral + yedek tarayıcı sesi)
- `src/hooks/` — `useProgress` (bildiklerim, skorlar), `useSrs` (aralıklı tekrar)
- `scripts/` — veri üretim scriptleri
