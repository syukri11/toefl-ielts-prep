import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AppProvider } from "@/components/providers/app-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LinguaPrep — Belajar TOEFL & IELTS",
    template: "%s · LinguaPrep",
  },
  description:
    "Platform belajar TOEFL iBT, TOEFL ITP, dan IELTS Academic dengan kursus 12 minggu, bank soal original, dan simulasi ujian.",
  keywords: [
    "TOEFL",
    "IELTS",
    "belajar TOEFL",
    "belajar IELTS",
    "simulasi TOEFL",
    "simulasi IELTS",
    "TOEFL ITP",
  ],
  authors: [{ name: "Muhammad Syukri Rahman" }],
  openGraph: {
    title: "LinguaPrep — Belajar TOEFL & IELTS",
    description:
      "Kursus terstruktur, bank soal original, dan simulasi ujian TOEFL iBT, TOEFL ITP, serta IELTS Academic.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#080b16" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function () {
  try {
    var raw = localStorage.getItem('linguaprep.settings');
    var settings = raw ? JSON.parse(raw) : {};
    var theme = settings.theme || 'system';
    var dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${inter.variable} ${display.variable} font-sans`}>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
