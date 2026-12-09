"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useApp } from "@/components/providers/app-provider";
import { EXAMS, SKILLS } from "@/lib/constants";
import { COURSES } from "@/data/courses";
import { ActivityChart, ScoreTrendChart } from "@/components/charts/activity-chart";
import { formatDate, formatMinutes, percent, todayKey } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import {
  EmptyState,
  LoadingSkeleton,
  PageHeader,
  Pill,
  ProgressBar,
  StatCard,
} from "@/components/ui/primitives";

export default function AnalyticsPage() {
  const { hydrated, stats, studyDays, attempts, lessons, profile } = useApp();
  const course = COURSES[profile.targetExam];
  const exam = EXAMS[profile.targetExam];

  const activity = useMemo(() => {
    return Array.from({ length: 14 }).map((_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (13 - index));
      const key = todayKey(date);
      const day = studyDays.find((item) => item.date === key);
      return {
        label: `${date.getDate()}/${date.getMonth() + 1}`,
        minutes: day?.minutes ?? 0,
        questions: day?.questions ?? 0,
      };
    });
  }, [studyDays]);

  const scoredAttempts = attempts.filter((attempt) => attempt.result);
  const scoreTrend = useMemo(() => {
    return scoredAttempts
      .slice()
      .reverse()
      .map((attempt, index) => ({
        label: `${index + 1}`,
        score: Math.round(percent(attempt.result!.overall, attempt.result!.maxOverall)),
      }));
  }, [scoredAttempts]);

  const lastAttempt = scoredAttempts[0];
  const courseLessons = course.weeks.flatMap((week) => week.lessons);
  const completedLessons = courseLessons.filter((lesson) =>
    lessons.some((item) => item.lessonId === lesson.id && item.completed),
  ).length;

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  return (
    <div>
      <PageHeader
        eyebrow="Analitik"
        title="Ukur yang penting, perbaiki yang lemah"
        description="Lihat konsistensi, tren skor, dan section yang paling perlu perhatian."
        actions={
          <Link href="/mock" className="btn-primary">
            <Icon name="timer" className="h-4 w-4" />
            Ambil mock baru
          </Link>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Streak" value={`${stats.streak} hari`} hint="Jaga konsistensi" icon="flame" accent="amber" />
        <StatCard label="Total belajar" value={formatMinutes(stats.totalMinutes)} hint={`${stats.lessonsCompleted} lesson`} icon="clock" accent="brand" />
        <StatCard label="Soal" value={stats.totalQuestions.toLocaleString("id-ID")} hint="Latihan + mock" icon="list-checks" accent="emerald" />
        <StatCard label="Mock" value={stats.totalMocks} hint="Simulasi selesai" icon="timer" accent="violet" />
      </div>

      <div className="grid gap-5 xl:grid-cols-3">
        <div className="space-y-5 xl:col-span-2">
          <div className="surface p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Aktivitas 14 hari</h2>
                <p className="text-[11px] text-ink-400">Menit belajar per hari</p>
              </div>
              <Pill tone="brand">{formatMinutes(activity.reduce((sum, day) => sum + day.minutes, 0))}</Pill>
            </div>
            <ActivityChart data={activity} />
          </div>

          <div className="surface p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Tren skor mock</h2>
                <p className="text-[11px] text-ink-400">Persentase skor terhadap skor maksimum</p>
              </div>
              <Pill tone="violet">{scoredAttempts.length} attempt</Pill>
            </div>
            {scoreTrend.length > 0 ? (
              <ScoreTrendChart data={scoreTrend} />
            ) : (
              <EmptyState
                icon="bar-chart-3"
                title="Belum ada data skor"
                description="Kerjakan mock untuk melihat tren perkembangan."
                actionLabel="Pilih simulasi"
                actionHref="/mock"
              />
            )}
          </div>

          <div className="surface p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Riwayat mock</h2>
                <p className="text-[11px] text-ink-400">Semua simulasi yang sudah diselesaikan</p>
              </div>
            </div>
            {scoredAttempts.length === 0 ? (
              <p className="rounded-xl border border-dashed p-6 text-center text-xs text-ink-400">
                Belum ada riwayat. Mulai dari mock yang paling ringan.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-xs">
                  <thead>
                    <tr className="border-b text-[10px] uppercase tracking-wider text-ink-400">
                      <th className="pb-2 font-semibold">Tanggal</th>
                      <th className="pb-2 font-semibold">Ujian</th>
                      <th className="pb-2 font-semibold">Skor</th>
                      <th className="pb-2 font-semibold">Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scoredAttempts.map((attempt) => (
                      <tr key={attempt.id} className="border-b last:border-0">
                        <td className="py-2.5 text-ink-500">{formatDate(attempt.completedAt ?? attempt.startedAt)}</td>
                        <td className="py-2.5 font-semibold text-ink-800 dark:text-ink-100">
                          {EXAMS[attempt.exam].name}
                        </td>
                        <td className="py-2.5">
                          <Pill tone="brand">{attempt.result?.overallLabel}</Pill>
                        </td>
                        <td className="py-2.5">
                          <div className="flex gap-1">
                            {attempt.result?.sections.map((section) => (
                              <span
                                key={section.sectionId}
                                className="rounded bg-ink-100 px-1.5 py-0.5 text-[9px] text-ink-500 dark:bg-ink-800 dark:text-ink-300"
                              >
                                {section.skill.charAt(0).toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-5">
          <div className="surface p-5">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Section terakhir</h2>
            {lastAttempt ? (
              <div className="mt-3 space-y-3">
                {lastAttempt.result?.sections.map((section) => {
                  const max =
                    lastAttempt.exam === "ielts"
                      ? 9
                      : lastAttempt.exam === "toefl-ibt"
                        ? 30
                        : section.total;
                  const value =
                    lastAttempt.exam === "ielts"
                      ? section.band ?? 0
                      : section.scaledScore ?? section.correct;
                  return (
                    <div key={section.sectionId}>
                      <div className="mb-1 flex items-center justify-between text-[11px]">
                        <span className="font-semibold text-ink-600 dark:text-ink-300">{section.title}</span>
                        <span className="font-bold text-ink-800 dark:text-ink-100">
                          {lastAttempt.exam === "ielts" ? value.toFixed(1) : `${value}/${max}`}
                        </span>
                      </div>
                      <ProgressBar value={value} max={max} className="h-1.5" />
                    </div>
                  );
                })}
                <p className="text-[10px] text-ink-400">
                  Dari {EXAMS[lastAttempt.exam].name} · {formatDate(lastAttempt.completedAt ?? lastAttempt.startedAt)}
                </p>
              </div>
            ) : (
              <p className="mt-3 text-xs leading-6 text-ink-400">
                Belum ada mock. Data section akan muncul setelah kamu menyelesaikan simulasi.
              </p>
            )}
          </div>

          <div className="surface p-5">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
              Progress kursus
            </h2>
            <p className="mt-1 text-[11px] text-ink-400">{exam.name}</p>
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[11px]">
                <span className="text-ink-500">Lesson selesai</span>
                <span className="font-bold text-ink-800 dark:text-ink-100">
                  {completedLessons}/{courseLessons.length}
                </span>
              </div>
              <ProgressBar
                value={completedLessons}
                max={courseLessons.length}
                className="h-2"
                barClassName={`bg-gradient-to-r ${exam.gradient}`}
              />
            </div>
            <Link href={`/courses/${course.id}`} className="btn-secondary mt-4 w-full py-2 text-xs">
              Lihat kurikulum
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="surface p-5">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
              Rekomendasi fokus
            </h2>
            <ul className="mt-3 space-y-2.5 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
              {lastAttempt?.result ? (
                lastAttempt.result.sections
                  .slice()
                  .sort((a, b) => {
                    const aPct = a.total ? a.correct / a.total : (a.band ?? 0) / 9;
                    const bPct = b.total ? b.correct / b.total : (b.band ?? 0) / 9;
                    return aPct - bPct;
                  })
                  .slice(0, 3)
                  .map((section) => (
                    <li key={section.sectionId} className="flex gap-2">
                      <Icon name="arrow-up-right" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                      <span>
                        Perkuat <strong className="text-ink-700 dark:text-ink-200">{section.title}</strong> dengan latihan
                        terarah 15–20 menit.
                      </span>
                    </li>
                  ))
              ) : (
                <>
                  <li className="flex gap-2">
                    <Icon name="arrow-up-right" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                    Selesaikan satu mock untuk mendapatkan rekomendasi berbasis data.
                  </li>
                  <li className="flex gap-2">
                    <Icon name="arrow-up-right" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-500" />
                    Mulai dari reading dan listening karena keduanya paling terukur.
                  </li>
                </>
              )}
            </ul>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {Object.entries(SKILLS).slice(0, 4).map(([key, skill]) => (
                <Link
                  key={key}
                  href={`/practice?skill=${key}`}
                  className="chip text-[10px] hover:border-brand-300"
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${skill.color}`} />
                  {skill.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
