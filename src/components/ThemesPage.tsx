"use client";

// Konulu sözlükler: tüm kategoriler Duygular kart ızgara tasarımında
import { useEffect, useState } from "react";
import { THEMES, type Theme, type ThemeGroup, type ThemeWord } from "@/data/themes";
import { Gloss, useLang, type Lang } from "@/lib/lang";
import { playWord, prepareWord, speakChinese } from "@/lib/speech";
import { SpeakButton, ToneHanzi, TonePinyin } from "@/components/StudyUi";
import { MenuToneSwitch, PageMenu } from "@/components/PageMenu";

function themeWordCount(t: Theme) {
  if (t.groups?.length) return t.groups.reduce((n, g) => n + g.words.length, 0);
  return t.words.length;
}

function tx(lang: Lang, tr: string, en: string) {
  return lang === "tr" ? tr : lang === "en" ? en : `${tr} · ${en}`;
}

function groupUnitLabel(theme: Theme, lang: Lang) {
  if (theme.id === "flowers") return lang === "en" ? "flowers" : "çiçek";
  if (theme.id === "countries") return lang === "en" ? "words" : "kelime";
  return lang === "en" ? "words" : "kelime";
}

/** Emoji veya özel sticker */
function WordIcon({ w, className = "" }: { w: ThemeWord; className?: string }) {
  if (w.sticker) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={w.sticker} alt="" className={`object-contain ${className}`} aria-hidden />
    );
  }
  return (
    <span className={className} aria-hidden>
      {w.emoji}
    </span>
  );
}

/** Kırmızı mühür (2x2 karakter) — onClick varsa geri/nav butonu */
function Seal({ text, onClick, title }: { text: string; onClick?: () => void; title?: string }) {
  const chars = [...text].slice(0, 4);
  while (chars.length < 4) chars.push("·");
  const inner = (
    <span
      className="w-11 h-11 sm:w-14 sm:h-14 rounded-md border-2 border-[#C1272D] bg-[#C1272D] text-white grid grid-cols-2 grid-rows-2 place-items-center font-black text-xs sm:text-base leading-none shadow-sm"
      aria-hidden={!onClick}
    >
      {chars.map((c, i) => (
        <span key={i}>{c}</span>
      ))}
    </span>
  );
  if (!onClick) return <span className="shrink-0">{inner}</span>;
  return (
    <button
      type="button"
      onClick={onClick}
      title={title ?? "Geri"}
      aria-label={title ?? "Geri"}
      className="shrink-0 rounded-md hover:brightness-110 active:scale-95 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C1272D]/60"
    >
      {inner}
    </button>
  );
}

/** Açık renklerde yazı okunaklı kalsın; swatch gerçek rengi gösterir */
function colorTextHex(hex: string): string {
  const h = hex.replace("#", "");
  if (h.length !== 6) return hex;
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.72 ? "#27272a" : hex;
}

function ColorSwatch({ color, emoji }: { color: string; emoji?: string }) {
  const isWhiteish = colorTextHex(color) !== color;
  if (emoji === "🎨" || emoji === "🌈") {
    return (
      <div
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-sm border border-black/10"
        style={{
          background:
            "conic-gradient(#ef4444, #f97316, #facc15, #22c55e, #3b82f6, #a855f7, #ec4899, #ef4444)",
        }}
        aria-hidden
      />
    );
  }
  return (
    <div
      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-sm ${isWhiteish ? "border-2 border-zinc-300" : "border border-black/10"}`}
      style={{ backgroundColor: color }}
      aria-hidden
    />
  );
}

/** Duygular tarzı kelime kartı — basınca anında dinle; sürükleyerek metin kopyalanabilir */
function WordCard({ w }: { w: ThemeWord }) {
  const { lang } = useLang();
  const textColor = w.color ? colorTextHex(w.color) : undefined;
  const colorStyle = textColor ? { color: textColor } : undefined;
  function playNow() {
    void playWord(w.hanzi, 0.85);
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onPointerDown={(e) => {
        // Basıldığı anda çal (click gecikmesi yok); sağ tık / metin seçim sürüklemesi hariç
        if (e.button !== 0) return;
        if (e.target instanceof Element && e.target.closest("button")) return;
        playNow();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          playNow();
        }
      }}
      className="relative min-w-0 bg-white border border-zinc-100/80 rounded-xl sm:rounded-2xl p-2.5 pt-4 sm:p-4 sm:pt-5 text-center shadow-sm select-text cursor-pointer hover:shadow-md transition active:scale-[0.99]"
    >
      <div
        className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        <SpeakButton size="xs" tone="red" onClick={() => playNow()} title="Dinle" />
      </div>
      <div className="h-14 sm:h-20 mb-1.5 sm:mb-2 flex items-center justify-center text-3xl sm:text-4xl leading-none overflow-hidden px-0.5">
        {w.color ? (
          <ColorSwatch color={w.color} emoji={w.emoji} />
        ) : (
          <WordIcon w={w} className="w-14 h-14 sm:w-20 sm:h-20 max-w-full max-h-full object-contain pointer-events-none" />
        )}
      </div>
      {w.color ? (
        <div className="text-lg sm:text-2xl font-bold leading-tight break-words px-0.5" style={colorStyle}>
          {w.hanzi}
        </div>
      ) : (
        <ToneHanzi hanzi={w.hanzi} pinyin={w.pinyin} className="text-lg sm:text-2xl font-bold break-words px-0.5" />
      )}
      <div className="mt-0.5 sm:mt-1 text-[11px] sm:text-xs break-words px-0.5">
        {w.color ? (
          <span style={colorStyle}>{w.pinyin}</span>
        ) : (
          <TonePinyin pinyin={w.pinyin} className="text-zinc-500" />
        )}
      </div>
      <div className="mt-0.5 sm:mt-1 text-xs sm:text-sm font-medium text-zinc-700 leading-snug break-words px-0.5">
        {tx(lang, w.tr, w.en)}
      </div>
    </div>
  );
}

function GroupPicker({
  theme,
  onPick,
  onBack,
}: {
  theme: Theme;
  onPick: (g: ThemeGroup) => void;
  onBack: () => void;
}) {
  const { lang } = useLang();
  const groups = theme.groups ?? [];
  const unit = groupUnitLabel(theme, lang);

  return (
    <div className="w-full min-w-0">
      <article className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border shadow-xl bg-gradient-to-br ${theme.grad}`}>
        <div className="p-3 sm:p-5 md:p-6">
          <header className="flex items-center gap-2.5 sm:gap-4 mb-4 sm:mb-5">
            <Seal text={theme.seal} onClick={onBack} title="Tüm konular" />
            <div className="min-w-0 flex-1">
              <div className="text-xl sm:text-3xl font-black text-zinc-900 tracking-tight break-words">
                <span className="mr-1">{theme.emoji}</span>
                {tx(lang, theme.titleTr, theme.titleEn)}
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 mt-0.5 break-words">
                {theme.id === "flowers"
                  ? lang === "en"
                    ? "Choose a color"
                    : "Bir renk seç"
                  : theme.id === "countries"
                    ? lang === "en"
                      ? "Choose a section"
                      : "Bir bölüm seç"
                    : lang === "en"
                      ? "Choose a category"
                      : "Bir kategori seç"}{" "}
                · {themeWordCount(theme)} {lang === "en" ? "words" : "kelime"}
              </div>
            </div>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {groups.map((g) => {
              const light = g.swatch ? colorTextHex(g.swatch) !== g.swatch : false;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => onPick(g)}
                  className="min-w-0 bg-white border border-zinc-100/80 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 text-center shadow-sm hover:shadow-md transition active:scale-[0.99]"
                >
                  <div className="h-10 sm:h-12 mb-1.5 sm:mb-2 flex items-center justify-center">
                    <div
                      className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full shadow-sm ${light ? "border-2 border-zinc-300" : "border border-black/10"}`}
                      style={{ backgroundColor: g.swatch ?? theme.accent }}
                      aria-hidden
                    />
                  </div>
                  {g.hanzi ? (
                    <div className="text-base sm:text-xl font-bold text-zinc-900 leading-tight break-words">{g.hanzi}</div>
                  ) : null}
                  {g.pinyin ? <div className="mt-0.5 text-[11px] sm:text-xs text-zinc-500 break-words">{g.pinyin}</div> : null}
                  <div className="mt-1 text-xs sm:text-sm font-medium text-zinc-700 break-words">{tx(lang, g.titleTr, g.titleEn)}</div>
                  <div className="mt-1 text-[11px] sm:text-xs text-zinc-400">
                    {g.words.length} {unit}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </article>
    </div>
  );
}

function ThemeSheet({ theme, onBack }: { theme: Theme; onBack: () => void }) {
  const { lang } = useLang();
  const [groupId, setGroupId] = useState<string | null>(null);
  const group = theme.groups?.find((g) => g.id === groupId) ?? null;
  const showGroups = Boolean(theme.groups?.length) && !group;
  const words = group?.words ?? theme.words;

  // Kartlara basınca anında çalsın diye sesleri önceden indir
  useEffect(() => {
    if (showGroups) return;
    let i = 0;
    const id = window.setInterval(() => {
      const batch = words.slice(i, i + 6);
      if (!batch.length) {
        window.clearInterval(id);
        return;
      }
      for (const w of batch) void prepareWord(w.hanzi, 0.85);
      i += 6;
    }, 40);
    return () => window.clearInterval(id);
  }, [showGroups, words]);

  if (showGroups) {
    return <GroupPicker theme={theme} onPick={(g) => setGroupId(g.id)} onBack={onBack} />;
  }

  const backTitle = theme.groups?.length
    ? theme.id === "flowers"
      ? lang === "en"
        ? "Colors"
        : "Renkler"
      : theme.id === "countries"
        ? lang === "en"
          ? "Sections"
          : "Bölümler"
        : lang === "en"
          ? "Categories"
          : "Kategoriler"
    : lang === "en"
      ? "All topics"
      : "Tüm konular";

  return (
    <div className="w-full min-w-0">
      <article className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border shadow-xl bg-gradient-to-br ${theme.grad}`}>
        <div className="p-3 sm:p-5 md:p-6">
          <header className="flex items-center gap-2.5 sm:gap-4 mb-4 sm:mb-5">
            <Seal
              text={theme.seal}
              onClick={() => {
                if (theme.groups?.length && group) setGroupId(null);
                else onBack();
              }}
              title={backTitle}
            />
            <div className="min-w-0 flex-1">
              <div className="text-xl sm:text-3xl font-black text-zinc-900 tracking-tight break-words">
                <span className="mr-1">{theme.emoji}</span>
                {group
                  ? tx(lang, `${theme.titleTr} · ${group.titleTr}`, `${theme.titleEn} · ${group.titleEn}`)
                  : tx(lang, theme.titleTr, theme.titleEn)}
                <span className="hidden sm:inline text-zinc-400 font-semibold text-base sm:text-lg ml-2">
                  {lang === "en" ? "in Chinese" : "Çincesi"}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-zinc-600 mt-0.5">{words.length} {lang === "en" ? "words" : "kelime"}</div>
            </div>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
            {words.map((w) => (
              <WordCard key={`${group?.id ?? "all"}-${w.en}-${w.hanzi}`} w={w} />
            ))}
          </div>

          {theme.grammar && !group && (
            <div className="mt-6 sm:mt-8 rounded-2xl bg-teal-900/90 text-white p-4 sm:p-6 shadow-lg">
              <div className="text-xs uppercase tracking-widest text-teal-200 mb-1">Kalıp · Pattern</div>
              <div className="text-lg sm:text-2xl font-black break-words">{tx(lang, theme.grammar.formulaTr, theme.grammar.formulaEn)}</div>
              <div className="mt-4 space-y-3">
                {theme.grammar.examples.map((ex) => (
                  <div key={ex.hanzi} className="flex items-start gap-2 sm:gap-3 bg-white/10 rounded-xl p-3">
                    <SpeakButton size="sm" tone="light" onClick={() => speakChinese(ex.hanzi.replace(/[。！？.!?]/g, ""))} title="Dinle" />
                    <div className="min-w-0">
                      <div className="text-base sm:text-lg font-bold break-words">{ex.hanzi}</div>
                      <div className="text-xs sm:text-sm text-teal-100 break-words">{ex.pinyin}</div>
                      <Gloss tr={ex.tr} en={ex.en} className="text-xs sm:text-sm text-white/90 mt-0.5" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {theme.footer && !group && (
            <div className="mt-6 sm:mt-8 text-center rounded-2xl bg-white/70 border border-white/80 p-4 sm:p-5">
              <div className="text-xl sm:text-3xl font-black text-zinc-900 break-words">{theme.footer.hanzi}</div>
              <div className="mt-1 text-sm sm:text-base text-zinc-600 break-words">{theme.footer.pinyin}</div>
              <div className="mt-2 text-sm sm:text-base font-medium text-[#C1272D] break-words">{tx(lang, theme.footer.tr, theme.footer.en)}</div>
              <div className="mt-3 flex justify-center">
                <SpeakButton size="md" tone="red" onClick={() => speakChinese(theme.footer!.hanzi.replace(/[？?]/g, ""))} title="Dinle" />
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

export default function ThemesPage() {
  const { lang } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const theme = THEMES.find((t) => t.id === openId);

  if (theme) {
    return (
      <>
        <PageMenu title="" portalTo="page-menu-slot" label="Konu ayarları">
          <MenuToneSwitch />
        </PageMenu>
        <ThemeSheet theme={theme} onBack={() => setOpenId(null)} />
      </>
    );
  }

  return (
    <div className="w-full min-w-0">
      <PageMenu title="" portalTo="page-menu-slot" label="Konu ayarları">
        <MenuToneSwitch />
      </PageMenu>

      <div className="text-center mb-4 sm:mb-5 px-1">
        <h2 className="text-2xl sm:text-4xl font-black text-zinc-900 break-words">🗂️ Konulu Sözlükler</h2>
        <p className="mt-2 text-zinc-500 text-sm sm:text-base">
          {lang === "en" ? "Learn by topic — tap a card" : lang === "tr" ? "Konuya göre öğren — bir karta dokun" : "Konuya göre öğren · Learn by topic"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setOpenId(t.id)}
            className={`text-left rounded-2xl sm:rounded-3xl border shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition p-4 sm:p-6 bg-gradient-to-br ${t.grad} relative overflow-hidden group min-w-0`}
          >
            <div className="absolute right-2 top-2 sm:right-3 sm:top-3 text-4xl sm:text-5xl opacity-90 group-hover:scale-110 transition-transform pointer-events-none">
              {t.emoji}
            </div>
            <Seal text={t.seal} />
            <div className="mt-3 sm:mt-4 text-xl sm:text-2xl font-black text-zinc-900 pr-10 sm:pr-12 break-words">
              {tx(lang, t.titleTr, t.titleEn)}
            </div>
            <div className="mt-1 text-xs sm:text-sm text-zinc-600 break-words">
              {themeWordCount(t)} {lang === "en" ? "words" : "kelime"}
              {t.groups?.length
                ? t.id === "countries"
                  ? ` · ${t.groups.length} ${lang === "en" ? "sections" : "bölüm"}`
                  : t.id === "flowers"
                    ? ` · ${t.groups.length} ${lang === "en" ? "colors" : "renk"}`
                    : ` · ${t.groups.length} ${lang === "en" ? "groups" : "grup"}`
                : ""}
            </div>
            <div className="mt-3 h-2 w-14 rounded-full bg-yellow-400 group-hover:w-24 transition-all" />
            <div className="mt-3 flex flex-wrap gap-1 text-lg leading-none">
              {t.groups?.length
                ? t.groups.slice(0, 8).map((g) => (
                    <span
                      key={g.id}
                      className="inline-flex w-5 h-5 rounded-full border border-black/10"
                      style={{ backgroundColor: g.swatch ?? t.accent }}
                      aria-hidden
                    />
                  ))
                : t.words.slice(0, 8).map((w) => (
                    <span key={w.hanzi} className="inline-flex w-5 h-5 items-center justify-center">
                      <WordIcon w={w} className="w-5 h-5 text-base leading-none" />
                    </span>
                  ))}
              {(t.groups?.length ?? t.words.length) > 8 && (
                <span className="text-xs text-zinc-500 self-center ml-1">
                  +{(t.groups?.length ?? t.words.length) - 8}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
