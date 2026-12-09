"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { ExamId, Question, Skill } from "@/lib/types";
import { ALL_QUESTIONS, QUESTION_STATS } from "@/data/questions";
import { GRAMMAR_TOPICS } from "@/data/grammar";
import { EXAMS, SKILLS } from "@/lib/constants";
import { pickRandom, percent } from "@/lib/utils";
import { PracticeSession } from "@/components/practice/practice-session";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill } from "@/components/ui/primitives";
import { useApp } from "@/components/providers/app-provider";

const SKILL_OPTIONS: Array<{ value: Skill | "all"; label: string; icon: string; description: string }> = [
  { value: "reading", label: "Reading", icon: "book-open", description: "Main idea, detail, inference, vocabulary" },
  { value: "listening", label: "Listening", icon: "headphones", description: "Conversation, lecture, function, attitude" },
  { value: "grammar", label: "Grammar", icon: "library", description: "Structure, tense, clause, word form" },
  { value: "vocabulary", label: "Vocabulary", icon: "sparkles", description: "Academic words, synonym, cloze" },
  { value: "writing", label: "Writing", icon: "pencil-line", description: "Task 1, Task 2, integrated writing" },
  { value: "speaking", label: "Speaking", icon: "mic", description: "Independent & integrated speaking" },
];

function PracticeContent() {
  const searchParams = useSearchParams();
  const { hydrated, stats } = useApp();
  const querySkill = searchParams.get("skill") as Skill | null;
  const initialSkill =
    querySkill && SKILL_OPTIONS.some((item) => item.value === querySkill)
      ? querySkill
      : "all";

  const [skill, setSkill] = useState<Skill | "all">(initialSkill);
  const [exam, setExam] = useState<ExamId | "all">("all");
  const [difficulty, setDifficulty] = useState<"all" | "1" | "2" | "3">("all");
  const [topic, setTopic] = useState("all");
  const [count, setCount] = useState(15);
  const [sessionQuestions, setSessionQuestions] = useState<Question[] | null>(null);
  const [seed, setSeed] = useState(7);

  const filtered = useMemo(() => {
    return ALL_QUESTIONS.filter((question) => {
      if (skill !== "all" && question.skill !== skill) return false;
      if (exam !== "all" && question.exam !== exam && question.exam !== "general") return false;
      if (difficulty !== "all" && question.difficulty !== Number(difficulty)) return false;
      if (topic !== "all" && !question.tags?.includes(topic)) return false;
      if (question.skill === "writing" || question.skill === "speaking") return false;
      return true;
    });
  }, [skill, exam, difficulty, topic]);

  const start = () => {
    const selected = pickRandom(filtered, count, seed + Date.now());
    setSessionQuestions(selected);
  };

  const resetFilters = () => {
    setSkill("all");
    setExam("all");
    setDifficulty("all");
    setTopic("all");
    setCount(15);
    setSeed((value) => value + 1);
  };

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  if (sessionQuestions) {
    return (
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
              Sesi latihan
            </p>
            <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">
              {skill === "all" ? "Campuran" : SKILLS[skill].label} · {sessionQuestions.length} soal
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setSessionQuestions(null);
              setSeed((value) => value + 1);
            }}
            className="btn-secondary"
          >
            <Icon name="arrow-left" className="h-4 w-4" />
            Ganti filter
          </button>
        </div>
        <PracticeSession
          questions={sessionQuestions}
          title={`Latihan ${skill === "all" ? "campuran" : SKILLS[skill].label}`}
          description="Kerjakan dengan fokus. Pembahasan lengkap tersedia setelah sesi selesai."
          timeLimitSeconds={sessionQuestions.length * 60}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Latihan soal"
        title="Bank soal terarah"
        description="Pilih skill, level, dan jumlah soal. Setiap jawaban dilengkapi pembahasan."
        actions={
          <button type="button" onClick={start} disabled={filtered.length === 0} className="btn-primary">
            <Icon name="play" className="h-4 w-4" />
            Mulai {Math.min(count, filtered.length)} soal
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[320px_1fr]">
        <aside className="surface h-fit p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Filter</h2>
            <button type="button" onClick={resetFilters} className="text-[11px] font-semibold text-brand-600 hover:underline dark:text-brand-300">
              Reset
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <label className="label text-xs">Skill</label>
              <select
                value={skill}
                onChange={(event) => {
                  setSkill(event.target.value as Skill | "all");
                  setTopic("all");
                }}
                className="input py-2 text-xs"
              >
                <option value="all">Semua skill</option>
                {SKILL_OPTIONS.map((item) => (
                  <option key={item.value} value={item.value}>{item.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label text-xs">Ujian</label>
              <select
                value={exam}
                onChange={(event) => setExam(event.target.value as ExamId | "all")}
                className="input py-2 text-xs"
              >
                <option value="all">Semua ujian</option>
                <option value="toefl-ibt">TOEFL iBT</option>
                <option value="toefl-itp">TOEFL ITP</option>
                <option value="ielts">IELTS Academic</option>
                <option value="general">General</option>
              </select>
            </div>
            <div>
              <label className="label text-xs">Level kesulitan</label>
              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value as typeof difficulty)}
                className="input py-2 text-xs"
              >
                <option value="all">Semua level</option>
                <option value="1">Level 1 · Mudah</option>
                <option value="2">Level 2 · Menengah</option>
                <option value="3">Level 3 · Sulit</option>
              </select>
            </div>
            {skill === "grammar" && (
              <div>
                <label className="label text-xs">Topik grammar</label>
                <select
                  value={topic}
                  onChange={(event) => setTopic(event.target.value)}
                  className="input py-2 text-xs"
                >
                  <option value="all">Semua topik</option>
                  {GRAMMAR_TOPICS.map((item) => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label className="label text-xs">Jumlah soal</label>
              <div className="grid grid-cols-3 gap-2">
                {[10, 15, 30].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCount(value)}
                    className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${
                      count === value
                        ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                        : "bg-white text-ink-500 hover:border-brand-300 dark:bg-ink-900"
                    }`}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-brand-50/70 p-3 text-xs dark:bg-brand-950/30">
            <div className="flex items-center justify-between">
              <span className="text-ink-500 dark:text-ink-400">Soal tersedia</span>
              <span className="font-bold text-brand-700 dark:text-brand-300">{filtered.length}</span>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-ink-400">
              Total bank soal: {QUESTION_STATS.total.toLocaleString("id-ID")} pertanyaan.
            </p>
          </div>

          <button type="button" onClick={start} disabled={filtered.length === 0} className="btn-primary mt-4 w-full">
            <Icon name="play" className="h-4 w-4" />
            Mulai latihan
          </button>
        </aside>

        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {SKILL_OPTIONS.filter((item) => item.value !== "writing" && item.value !== "speaking").map((item) => {
              const skillKey = item.value as Skill;
              const countForSkill = QUESTION_STATS.bySkill[skillKey] ?? 0;
              return (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setSkill(skillKey);
                    setTopic("all");
                    setTimeout(() => {
                      const pool = ALL_QUESTIONS.filter(
                        (q) => q.skill === skillKey && q.exam !== "general",
                      );
                      const fallback = ALL_QUESTIONS.filter((q) => q.skill === skillKey);
                      setSessionQuestions(pickRandom(pool.length ? pool : fallback, 15, Date.now()));
                    }, 0);
                  }}
                  className="surface group p-4 text-left transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-card dark:hover:border-brand-700"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
                      <Icon name={item.icon} className="h-5 w-5" />
                    </span>
                    <Pill tone="neutral">{countForSkill}</Pill>
                  </div>
                  <p className="mt-3 text-sm font-bold text-ink-900 dark:text-white">{item.label}</p>
                  <p className="mt-0.5 text-[11px] leading-5 text-ink-500 dark:text-ink-400">{item.description}</p>
                  <p className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-brand-600 dark:text-brand-300">
                    Latihan cepat
                    <Icon name="arrow-right" className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </p>
                </button>
              );
            })}
          </div>

          <div className="surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                  Statistik bank soal
                </h2>
                <p className="text-xs text-ink-400">Konten original, terus bertambah lewat AI Studio.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Pill tone="brand">{QUESTION_STATS.total.toLocaleString("id-ID")} total</Pill>
                <Pill tone="green">{stats.totalQuestions.toLocaleString("id-ID")} dikerjakan</Pill>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Reading", QUESTION_STATS.bySkill.reading, "sky"],
                ["Listening", QUESTION_STATS.bySkill.listening, "violet"],
                ["Grammar", QUESTION_STATS.bySkill.grammar, "emerald"],
                ["Vocabulary", QUESTION_STATS.bySkill.vocabulary, "amber"],
              ].map(([label, value, color]) => (
                <div key={String(label)} className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">{label}</p>
                  <p className="mt-1 font-display text-xl font-bold text-ink-900 dark:text-white">
                    {Number(value).toLocaleString("id-ID")}
                  </p>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-200 dark:bg-ink-700">
                    <div
                      className={`h-full rounded-full ${
                        color === "sky" ? "bg-sky-500" : color === "violet" ? "bg-violet-500" : color === "emerald" ? "bg-emerald-500" : "bg-amber-500"
                      }`}
                      style={{ width: `${Math.min(percent(Number(value), QUESTION_STATS.total), 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: "target", title: "Fokus pada kelemahan", text: "Mulai dari skill dengan skor mock terendah." },
              { icon: "timer", title: "Latihan berwaktu", text: "Biasakan diri dengan tekanan waktu ujian." },
              { icon: "lightbulb", title: "Review pembahasan", text: "Kesalahan yang dipahami lebih berharga daripada skor." },
            ].map((item) => (
              <div key={item.title} className="surface flex items-start gap-3 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
                  <Icon name={item.icon} className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-900 dark:text-white">{item.title}</p>
                  <p className="mt-0.5 text-[11px] leading-5 text-ink-500 dark:text-ink-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<LoadingSkeleton />}>
      <PracticeContent />
    </Suspense>
  );
}
