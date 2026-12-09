"use client";

import { useState } from "react";
import type { Question } from "@/lib/types";
import { GRAMMAR_QUESTIONS, GRAMMAR_TOPIC_COUNTS } from "@/data/grammar";
import { GRAMMAR_GUIDES } from "@/data/grammar-guides";
import { PracticeSession } from "@/components/practice/practice-session";
import { useApp } from "@/components/providers/app-provider";
import { pickRandom } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill, StatCard } from "@/components/ui/primitives";

export default function GrammarPage() {
  const { hydrated, stats } = useApp();
  const [session, setSession] = useState<{ topic: string; questions: Question[] } | null>(null);
  const [openGuide, setOpenGuide] = useState<string | null>(null);

  const averageLevel =
    GRAMMAR_QUESTIONS.reduce((sum, question) => sum + question.difficulty, 0) /
    GRAMMAR_QUESTIONS.length;

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  if (session) {
    return (
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
              Latihan grammar
            </p>
            <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">
              {session.topic}
            </h1>
          </div>
          <button type="button" onClick={() => setSession(null)} className="btn-secondary">
            <Icon name="arrow-left" className="h-4 w-4" />
            Semua topik
          </button>
        </div>
        <PracticeSession
          questions={session.questions}
          title={`Grammar: ${session.topic}`}
          description="Fokus pada pola yang diuji. Baca pembahasan setiap jawaban salah."
          timeLimitSeconds={session.questions.length * 45}
        />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Grammar"
        title="Grammar yang benar-benar dipakai ujian"
        description="Bukan hafalan istilah, tetapi pola yang muncul di Structure, Writing, dan Speaking. Setiap topik punya cheat sheet dan latihan."
        actions={
          <button
            type="button"
            onClick={() =>
              setSession({
                topic: "Campuran",
                questions: pickRandom(GRAMMAR_QUESTIONS, 20, Date.now()),
              })
            }
            className="btn-primary"
          >
            <Icon name="pencil-line" className="h-4 w-4" />
            Latihan campuran
          </button>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Total soal" value={GRAMMAR_QUESTIONS.length} icon="library" accent="brand" />
        <StatCard label="Topik" value={GRAMMAR_GUIDES.length} icon="layers" accent="violet" />
        <StatCard label="Soal dikerjakan" value={stats.totalQuestions.toLocaleString("id-ID")} icon="list-checks" accent="emerald" />
        <StatCard
          label="Level soal"
          value={averageLevel >= 2.5 ? "Menengah–Sulit" : "Mudah–Menengah"}
          hint="Berdasarkan tingkat kesulitan"
          icon="target"
          accent="amber"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {GRAMMAR_TOPIC_COUNTS.map(({ topic, count }) => {
          const guide = GRAMMAR_GUIDES.find((item) => item.topic === topic);
          const questions = GRAMMAR_QUESTIONS.filter((question) => question.tags?.[0] === topic);
          const topicLevel =
            questions.reduce((sum, question) => sum + question.difficulty, 0) /
            Math.max(questions.length, 1);
          const isOpen = openGuide === topic;
          return (
            <div key={topic} className="surface overflow-hidden">
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                      {topic}
                    </h2>
                    <p className="mt-1 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                      {guide?.summary}
                    </p>
                  </div>
                  <Pill tone="brand">{count} soal</Pill>
                </div>

                <div className="mt-3 space-y-1.5">
                  {guide?.keyPoints.slice(0, 2).map((point) => (
                    <p key={point} className="flex gap-2 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                      <Icon name="check" className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500" />
                      {point}
                    </p>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-ink-400">Kesulitan</span>
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-ink-200 dark:bg-ink-700">
                      <div
                        className="h-full rounded-full bg-brand-500"
                        style={{ width: `${Math.min((topicLevel / 3) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-ink-600 dark:text-ink-300">
                      {topicLevel >= 2.5 ? "Sulit" : "Menengah"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSession({ topic, questions: pickRandom(questions, Math.min(10, questions.length), Date.now()) })}
                    className="btn-primary py-2 text-xs"
                  >
                    Latihan
                    <Icon name="arrow-right" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="border-t">
                <button
                  type="button"
                  onClick={() => setOpenGuide(isOpen ? null : topic)}
                  className="flex w-full items-center justify-between px-5 py-2.5 text-[11px] font-semibold text-ink-500 hover:bg-ink-50 dark:text-ink-400 dark:hover:bg-ink-800/50"
                >
                  <span className="flex items-center gap-1.5">
                    <Icon name="book-open" className="h-3.5 w-3.5 text-brand-500" />
                    Cheat sheet & contoh
                  </span>
                  <Icon name={isOpen ? "chevron-up" : "chevron-down"} className="h-3.5 w-3.5" />
                </button>
                {isOpen && guide && (
                  <div className="border-t bg-ink-50/40 p-5 text-[11px] leading-6 dark:bg-ink-950/20">
                    <div className="space-y-3">
                      <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-ink-400">Key points</p>
                        <ul className="space-y-1 text-ink-600 dark:text-ink-300">
                          {guide.keyPoints.map((point) => (
                            <li key={point}>• {point}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-ink-400">Contoh benar</p>
                        <ul className="space-y-1 text-emerald-700 dark:text-emerald-300">
                          {guide.examples.map((example) => (
                            <li key={example.correct}>✓ {example.correct} <span className="text-ink-400">— {example.note}</span></li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-ink-400">Kesalahan umum</p>
                        <ul className="space-y-1">
                          {guide.mistakes.map((mistake) => (
                            <li key={mistake.wrong} className="text-ink-500 dark:text-ink-400">
                              <span className="text-rose-500">✕ {mistake.wrong}</span>
                              <span className="mx-1 text-ink-300">→</span>
                              <span className="text-emerald-600 dark:text-emerald-300">✓ {mistake.right}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/60 p-4 text-xs leading-6 text-brand-800 dark:border-brand-900 dark:bg-brand-950/30 dark:text-brand-200">
        <Icon name="lightbulb" className="mr-1 inline h-4 w-4" />
        Strategi: setelah mengerjakan latihan, tulis ulang setiap kalimat yang salah. Mengoreksi satu kalimat
        lebih efektif daripada hanya melihat kunci jawaban.
      </div>
    </div>
  );
}
