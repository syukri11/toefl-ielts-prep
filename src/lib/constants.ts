import type { ExamId, Skill } from "./types";

export const APP_NAME = "LinguaPrep";
export const APP_TAGLINE = "TOEFL & IELTS Mastery";
export const APP_DESCRIPTION =
  "Platform belajar TOEFL iBT, TOEFL ITP, dan IELTS Academic dengan kursus terstruktur, bank soal original, dan simulasi ujian.";

export interface ExamMeta {
  id: ExamId;
  name: string;
  shortName: string;
  description: string;
  target: string;
  duration: string;
  weeks: number;
  color: string;
  gradient: string;
  border: string;
  icon: "globe" | "file-text" | "graduation";
  sections: string[];
}

export const EXAMS: Record<ExamId, ExamMeta> = {
  "toefl-ibt": {
    id: "toefl-ibt",
    name: "TOEFL iBT",
    shortName: "iBT",
    description:
      "Ujian berbasis internet untuk studi internasional. Fokus pada reading, listening, speaking, dan writing terintegrasi.",
    target: "Skor 0–120",
    duration: "±2 jam",
    weeks: 12,
    color: "text-brand-600 dark:text-brand-300",
    gradient: "from-brand-500 to-violet-500",
    border: "border-brand-200 dark:border-brand-800",
    icon: "globe",
    sections: ["Reading", "Listening", "Speaking", "Writing"],
  },
  "toefl-itp": {
    id: "toefl-itp",
    name: "TOEFL ITP",
    shortName: "ITP",
    description:
      "Tes paper-based yang umum dipakai untuk keperluan kampus dan beasiswa di Indonesia. Fokus listening, structure, dan reading.",
    target: "Skor 310–677",
    duration: "±115 menit",
    weeks: 8,
    color: "text-emerald-600 dark:text-emerald-300",
    gradient: "from-emerald-500 to-teal-500",
    border: "border-emerald-200 dark:border-emerald-800",
    icon: "file-text",
    sections: ["Listening", "Structure", "Reading"],
  },
  ielts: {
    id: "ielts",
    name: "IELTS Academic",
    shortName: "IELTS",
    description:
      "Ujian internasional dengan band 0–9. Mencakup listening, reading, writing, dan speaking dengan format Academic.",
    target: "Band 0–9",
    duration: "±2 jam 45 menit",
    weeks: 12,
    color: "text-rose-600 dark:text-rose-300",
    gradient: "from-rose-500 to-orange-400",
    border: "border-rose-200 dark:border-rose-800",
    icon: "graduation",
    sections: ["Listening", "Reading", "Writing", "Speaking"],
  },
};

export const EXAM_LIST = Object.values(EXAMS);

export const SKILLS: Record<Skill, { label: string; short: string; color: string }> = {
  reading: { label: "Reading", short: "R", color: "bg-sky-500" },
  listening: { label: "Listening", short: "L", color: "bg-violet-500" },
  speaking: { label: "Speaking", short: "S", color: "bg-amber-500" },
  writing: { label: "Writing", short: "W", color: "bg-rose-500" },
  grammar: { label: "Grammar", short: "G", color: "bg-emerald-500" },
  vocabulary: { label: "Vocabulary", short: "V", color: "bg-cyan-500" },
};

export interface NavItem {
  href: string;
  label: string;
  icon: string;
  badge?: string;
}

export const NAV_MAIN: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: "layout-dashboard" },
  { href: "/courses", label: "Kursus", icon: "book-open" },
  { href: "/practice", label: "Latihan Soal", icon: "pencil-line" },
  { href: "/mock", label: "Simulasi Ujian", icon: "timer", badge: "Mock" },
  { href: "/vocab", label: "Vocabulary", icon: "sparkles" },
  { href: "/grammar", label: "Grammar", icon: "library" },
];

export const NAV_INSIGHTS: NavItem[] = [
  { href: "/planner", label: "Study Planner", icon: "calendar-days" },
  { href: "/analytics", label: "Analitik", icon: "bar-chart-3" },
  { href: "/studio", label: "AI Question Studio", icon: "wand-2" },
  { href: "/settings", label: "Pengaturan", icon: "settings" },
];

export const DAILY_GOAL_DEFAULT = 30;

export const SCORE_LABELS: Record<ExamId, { min: number; max: number; label: string }> = {
  "toefl-ibt": { min: 0, max: 120, label: "Skor" },
  "toefl-itp": { min: 310, max: 677, label: "Skor" },
  ielts: { min: 0, max: 9, label: "Band" },
};

export const MOTIVATION_QUOTES = [
  "Konsistensi kecil setiap hari mengalahkan usaha besar yang hanya sekali.",
  "Setiap soal yang kamu kerjakan adalah satu langkah lebih dekat ke target.",
  "Fokus pada proses, bukan hanya hasil. Progress tetap progress.",
  "Kamu tidak harus sempurna hari ini—cukup lebih baik dari kemarin.",
  "Latihan yang sulit hari ini membuat ujian terasa lebih mudah nanti.",
  "Bahasa Inggris adalah keterampilan, bukan bakat. Semua bisa dilatih.",
];
