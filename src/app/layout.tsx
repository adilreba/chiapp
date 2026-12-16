import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VocabProvider } from "@/data/vocab";
import { LangProvider } from "@/lib/lang";
import { StudyProvider } from "@/lib/study";
import { LexProvider } from "@/lib/lex";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChiApp — Türkçe ile Çince Öğren | Kartlar, Oyunlar, Konuşma",
  description:
    "Çince öğrenenler için Türkçe arayüzlü uygulama: ön/arka kelime kartları, kelime oyunları, Çince-Türkçe tercüme, Pinyin ve telaffuz puanlama.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#FFF8F0]"><LangProvider><StudyProvider><LexProvider><VocabProvider>{children}</VocabProvider></LexProvider></StudyProvider></LangProvider></body>
    </html>
  );
}
