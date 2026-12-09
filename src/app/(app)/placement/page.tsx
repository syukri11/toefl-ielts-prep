"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Question, Skill } from "@/lib/types";
import { useApp } from "@/components/providers/app-provider";
import { ALL_QUESTIONS } from "@/data/questions";
import { COURSES } from "@/data/courses";
import { pickRandom, percent } from "@/lib/utils";
import { PracticeSession, type PracticeResult } from "@/components/practice/practice-session";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill } from "@/components/ui/primitives";

function sampleBySkill(skill: Skill, count: number, seed: number) {
  const pool = ALL_QUESTIONS.filter(
    (question) => question.skill === skill && question.type === "multiple-choice",
  );
  return pickRandom(pool, count, seed) as Question[];
}

export default function PlacementPage() {
  const { hydrated, profile, setPlacement, updateProfile } = useApp();
  const [result, setResult] = useState<PracticeResult | null>(null);

  const questions = useMemo(() => {
    return [
      ...sampleBySkill("grammar", 5, 11),
      ...sampleBySkill("vocabulary", 4, 22),
      ...sampleBySkill("reading", 3, 33),
      ...sampleBySkill("listening", 3, 44),
    ];
  }, []);

  if (!hydrated) return <LoadingSkeleton rows={3} />;

  const pct = result ? percent(result.correct, result.total) : null;
  const level = pct === null ? null : pct >= 78 ? "advanced" : pct >= 55 ? "intermediate" : "beginner";
  const course = COURSES[profile.targetExam];

  const handleFinish = (practiceResult: PracticeResult) => {
    const percentage = percent(practiceResult.correct, practiceResult.total);
    const nextLevel = percentage >= 78 ? "advanced" : percentage >= 55 ? "intermediate" : "beginner";
    setResult(practiceResult);
    setPlacement({
      score: percentage,
      correct: practiceResult.correct,
      total: practiceResult.total,
      level: nextLevel,
      completedAt: new Date().toISOString(),
    });
    updateProfile({ level: nextLevel, placementScore: percentage });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Placement test"
        title="Di mana levelmu sekarang?"
        description="15 soal singkat dari grammar, vocabulary, reading, dan listening. Hasilnya dipakai untuk merekomendasikan titik mulai."
        actions={
          <Link href="/dashboard" className="btn-secondary">
            <Icon name="arrow-left" className="h-4 w-4" />
            Dashboard
          </Link>
        }
      />

      {result && (
        <div className="mb-5 grid gap-4 lg:grid-cols-[1fr_300px]">
          <div className="surface overflow-hidden">
            <div className="bg-gradient-to-br from-brand-600 via-violet-600 to-fuchsia-600 p-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">Hasil penempatan</p>
              <h2 className="mt-1 font-display text-2xl font-bold">
                Level {level} · {pct}%
              </h2>
              <p className="mt-1 text-sm text-white/70">
                {level === "advanced"
                  ? "Fondasi sudah kuat. Fokus ke strategi, timing, dan simulasi."
                  : level === "intermediate"
                    ? "Kamu punya dasar yang baik. Perkuat area lemah dan mulai simulasi."
                    : "Mulai dari fondasi grammar dan vocabulary, lalu tingkatkan intensitas."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div className="flex gap-2">
                <Pill tone="green">{result.correct}/{result.total} benar</Pill>
                <Pill tone="brand">{result.minutes} menit</Pill>
              </div>
              <Link href={`/courses/${course.id}`} className="btn-primary py-2 text-xs">
                Buka kursus {course.title}
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
          <div className="surface p-5">
            <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">Rencana awal</h3>
            <ul className="mt-3 space-y-2 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
              <li className="flex gap-2">
                <Icon name="check-circle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                Mulai dari minggu 1 kursus {course.title}.
              </li>
              <li className="flex gap-2">
                <Icon name="check-circle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                Latihan 15 soal per hari sesuai skill prioritas.
              </li>
              <li className="flex gap-2">
                <Icon name="check-circle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                Review vocabulary 10 menit setiap hari.
              </li>
              <li className="flex gap-2">
                <Icon name="check-circle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                Ambil mock setelah 2–3 minggu belajar.
              </li>
            </ul>
          </div>
        </div>
      )}

      <PracticeSession
        questions={questions}
        title="Placement Test · 15 soal"
        description="Kerjakan tanpa kamus. Tes ini hanya untuk menentukan titik mulai, bukan menghakimi kemampuanmu."
        timeLimitSeconds={15 * 60}
        onFinish={handleFinish}
        allowRetry
      />
    </div>
  );
}
