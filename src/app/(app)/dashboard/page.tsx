"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useApp } from "@/components/providers/app-provider";
import { EXAMS, MOTIVATION_QUOTES } from "@/lib/constants";
import { COURSES } from "@/data/courses";
import { VOCAB_WORDS } from "@/data/vocab";
import { MOCKS } from "@/data/mocks";
import { ActivityChart } from "@/components/charts/activity-chart";
import {
  EmptyState,
  LoadingSkeleton,
  PageHeader,
  Pill,
  ProgressBar,
  ScoreRing,
  SectionLink,
  StatCard,
} from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import {
  daysBetween,
  formatDate,
  formatMinutes,
  percent,
  todayKey,
} from "@/lib/utils";

export default function DashboardPage() {
  const { hydrated, profile, stats, todayMinutes, lessons, attempts, studyDays } = useApp();

  const course = COURSES[profile.targetExam];
  const exam = EXAMS[profile.targetExam];

  const nextLesson = useMemo(() => {
    for (const week of course.weeks) {
      for (const lesson of week.lessons) {
        const done = lessons.some((item) => item.lessonId === lesson.id && item.completed);
        if (!done) return { lesson, week };
      }
    }
    return null;
  }, [course, lessons]);

  const courseLessons = course.weeks.flatMap((week) => week.lessons);
  const completedCourse = courseLessons.filter((lesson) =>
    lessons.some((item) => item.lessonId === lesson.id && item.completed),
  ).length;
  const coursePercent = percent(completedCourse, courseLessons.length);

  const daysLeft = Math.max(daysBetween(new Date(), new Date(profile.examDate)), 0);

  const weeklyData = useMemo(() => {
    const labels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    return Array.from({ length: 7 }).map((_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      const key = todayKey(date);
      const day = studyDays.find((item) => item.date === key);
      return {
        label: labels[date.getDay() === 0 ? 6 : date.getDay() - 1],
        minutes: day?.minutes ?? 0,
        questions: day?.questions ?? 0,
      };
    });
  }, [studyDays]);

  const lastAttempt = attempts.find((attempt) => attempt.result);
  const mockMeta = lastAttempt
    ? MOCKS.find((mock) => mock.id === lastAttempt.mockId)
    : null;

  const wordsOfDay = useMemo(() => {
    const start = Math.floor(Date.now() / 86_400_000) % VOCAB_WORDS.length;
    return [0, 1, 2].map((offset) => VOCAB_WORDS[(start + offset) % VOCAB_WORDS.length]);
  }, []);

  const quote = useMemo(
    () => MOTIVATION_QUOTES[Math.floor(Date.now() / 86_400_000) % MOTIVATION_QUOTES.length],
    [],
  );

  if (!hydrated) {
    return (
      <div>
        <LoadingSkeleton />
      </div>
    );
  }

  const goal = Math.max(profile.dailyGoalMinutes, 1);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title={`Halo, ${profile.name.split(" ")[0]} 👋`}
        description={quote}
        actions={
          <>
            <Link href="/practice" className="btn-secondary">
              <Icon name="pencil-line" className="h-4 w-4" />
              Latihan cepat
            </Link>
            <Link href="/mock" className="btn-primary">
              <Icon name="timer" className="h-4 w-4" />
              Mulai simulasi
            </Link>
          </>
        }
      />

      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-ink-950 p-6 text-white shadow-soft sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${exam.border} bg-white/5`}>
                {exam.name}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/70">
                Target {profile.targetScore}
              </span>
            </div>
            <h2 className="mt-4 text-balance font-display text-2xl font-bold leading-tight sm:text-3xl">
              {daysLeft > 0
                ? `${daysLeft} hari lagi menuju targetmu.`
                : "Waktunya menunjukkan hasil latihanmu."}
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              {nextLesson
                ? `Lanjutkan ${nextLesson.lesson.title} dan jaga momentum belajarmu.`
                : "Kamu sudah menyelesaikan semua lesson. Saatnya fokus ke simulasi dan review."}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {nextLesson ? (
                <Link
                  href={`/lesson/${nextLesson.lesson.slug}`}
                  className="btn bg-white text-ink-900 hover:bg-white/90"
                >
                  Lanjut belajar
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              ) : (
                <Link href="/mock" className="btn bg-white text-ink-900 hover:bg-white/90">
                  Kerjakan full mock
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              )}
              <Link
                href="/planner"
                className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10"
              >
                <Icon name="calendar-days" className="h-4 w-4" />
                Lihat planner
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <ScoreRing value={todayMinutes} max={goal} label="menit" size={110} stroke={9} />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/40">
                Target harian
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                {todayMinutes}
                <span className="text-sm font-medium text-white/40"> / {goal} mnt</span>
              </p>
              <p className="mt-1 text-xs text-white/50">
                {todayMinutes >= goal
                  ? "Target tercapai. Kerja bagus!"
                  : `Kurang ${goal - todayMinutes} menit lagi.`}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-xs text-white/60">
                <Icon name="flame" className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-semibold text-white">{stats.streak} hari</span> streak
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Streak belajar" value={`${stats.streak} hari`} hint="Jaga konsistensi setiap hari" icon="flame" accent="amber" />
        <StatCard label="Total belajar" value={formatMinutes(stats.totalMinutes)} hint={`${stats.lessonsCompleted} lesson selesai`} icon="clock" accent="brand" />
        <StatCard label="Soal dikerjakan" value={stats.totalQuestions.toLocaleString("id-ID")} hint="Dari latihan & simulasi" icon="list-checks" accent="emerald" />
        <StatCard label="Mock test" value={stats.totalMocks} hint="Simulasi yang sudah diselesaikan" icon="timer" accent="violet" />
      </section>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          {/* Today plan */}
          <section className="surface p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                  Rencana hari ini
                </h2>
                <p className="text-xs text-ink-400">Tiga langkah kecil yang membawa hasil besar.</p>
              </div>
              <Pill tone="brand">{todayMinutes}/{goal} mnt</Pill>
            </div>
            <div className="space-y-3">
              {nextLesson ? (
                <SectionLink
                  href={`/lesson/${nextLesson.lesson.slug}`}
                  icon="book-open"
                  title={nextLesson.lesson.title}
                  description={`Minggu ${nextLesson.week.number} · ${nextLesson.lesson.subtitle}`}
                  meta={`${nextLesson.lesson.durationMinutes} mnt`}
                />
              ) : (
                <SectionLink
                  href="/courses"
                  icon="trophy"
                  title="Semua lesson selesai"
                  description="Review materi atau lanjut ke simulasi penuh"
                  meta="Selesai"
                />
              )}
              <SectionLink
                href="/practice"
                icon="pencil-line"
                title="Latihan soal terarah"
                description="15 soal sesuai skill yang paling perlu diperkuat"
                meta="15 mnt"
              />
              <SectionLink
                href="/vocab"
                icon="sparkles"
                title="Review vocabulary"
                description="Kartu SRS menyesuaikan jadwal ulanganmu"
                meta="10 mnt"
              />
            </div>
          </section>

          {/* Course progress */}
          <section className="surface p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                  Progress kursus {exam.shortName}
                </h2>
                <p className="mt-1 text-xs text-ink-400">
                  {completedCourse} dari {courseLessons.length} lesson selesai
                </p>
              </div>
              <Link href={`/courses/${course.id}`} className="link text-xs">
                Lihat kurikulum
              </Link>
            </div>
            <div className="mt-4">
              <ProgressBar
                value={coursePercent}
                barClassName={`bg-gradient-to-r ${exam.gradient}`}
                className="h-2.5"
              />
              <div className="mt-2 flex justify-between text-[11px] font-semibold text-ink-400">
                <span>{coursePercent}% selesai</span>
                <span>{course.durationWeeks} minggu</span>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {course.weeks.slice(0, 4).map((week) => {
                const done = week.lessons.every((lesson) =>
                  lessons.some((item) => item.lessonId === lesson.id && item.completed),
                );
                return (
                  <Link
                    key={week.id}
                    href={`/courses/${course.id}`}
                    className="rounded-xl border bg-ink-50/60 px-3 py-2.5 transition hover:border-brand-300 dark:bg-ink-950/30"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
                        Minggu {week.number}
                      </span>
                      <Icon
                        name={done ? "check-circle" : "circle"}
                        className={`h-3.5 w-3.5 ${done ? "text-emerald-500" : "text-ink-300"}`}
                      />
                    </div>
                    <p className="mt-1 truncate text-xs font-semibold text-ink-700 dark:text-ink-200">
                      {week.theme}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Last mock */}
          <section className="surface p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                  Hasil simulasi terakhir
                </h2>
                <p className="text-xs text-ink-400">
                  {lastAttempt
                    ? `${mockMeta?.title ?? "Mock test"} · ${formatDate(lastAttempt.completedAt ?? lastAttempt.startedAt)}`
                    : "Belum ada simulasi. Mulai dari yang ringan dulu."}
                </p>
              </div>
              <Link href="/analytics" className="link text-xs">
                Analitik
              </Link>
            </div>
            {lastAttempt?.result ? (
              <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-center">
                <div className="flex items-center gap-4">
                  <ScoreRing
                    value={lastAttempt.result.overall}
                    max={lastAttempt.result.maxOverall}
                    label={lastAttempt.exam === "ielts" ? "band" : "skor"}
                    size={92}
                  />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
                      {EXAMS[lastAttempt.exam].name}
                    </p>
                    <p className="font-display text-2xl font-bold text-ink-900 dark:text-white">
                      {lastAttempt.result.overallLabel}
                    </p>
                    <p className="mt-1 text-[11px] text-ink-400">Estimasi · bukan skor resmi</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {lastAttempt.result.sections.map((section) => {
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
                          <span className="font-semibold text-ink-600 dark:text-ink-300">
                            {section.title}
                          </span>
                          <span className="font-bold text-ink-800 dark:text-ink-100">
                            {lastAttempt.exam === "ielts"
                              ? value.toFixed(1)
                              : `${value}/${max}`}
                          </span>
                        </div>
                        <ProgressBar
                          value={value}
                          max={max}
                          barClassName={
                            lastAttempt.exam === "ielts"
                              ? "bg-rose-500"
                              : "bg-brand-500"
                          }
                          className="h-1.5"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <EmptyState
                icon="timer"
                title="Belum ada hasil simulasi"
                description="Kerjakan satu simulasi untuk melihat estimasi skor dan area yang perlu diperbaiki."
                actionLabel="Pilih simulasi"
                actionHref="/mock"
              />
            )}
          </section>
        </div>

        <div className="space-y-6">
          {/* Activity */}
          <section className="surface p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                Aktivitas 7 hari
              </h2>
              <Pill tone="violet">{formatMinutes(weeklyData.reduce((sum, day) => sum + day.minutes, 0))}</Pill>
            </div>
            <ActivityChart data={weeklyData} />
          </section>

          {/* Vocab */}
          <section className="surface p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                Vocabulary hari ini
              </h2>
              <Link href="/vocab" className="link text-xs">
                Semua kata
              </Link>
            </div>
            <div className="space-y-2.5">
              {wordsOfDay.map((word) => (
                <div key={word.id} className="rounded-xl border bg-ink-50/50 px-3 py-2.5 dark:bg-ink-950/30">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-ink-900 dark:text-white">{word.word}</p>
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">
                      {word.partOfSpeech}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-ink-500 dark:text-ink-400">{word.indonesian}</p>
                </div>
              ))}
            </div>
            <Link href="/vocab" className="btn-secondary mt-3 w-full">
              <Icon name="brain" className="h-4 w-4" />
              Review flashcards
            </Link>
          </section>

          {/* Quick actions */}
          <section className="surface p-5">
            <h2 className="mb-3 font-display text-base font-bold text-ink-900 dark:text-white">
              Akses cepat
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { href: "/placement", icon: "target", label: "Placement" },
                { href: "/grammar", icon: "library", label: "Grammar" },
                { href: "/planner", icon: "calendar-days", label: "Planner" },
                { href: "/studio", icon: "wand-2", label: "AI Studio" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center gap-2 rounded-xl border bg-ink-50/50 px-2 py-3 text-center transition hover:border-brand-300 hover:bg-brand-50/50 dark:bg-ink-950/30 dark:hover:bg-brand-950/20"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm dark:bg-ink-900 dark:text-brand-300">
                    <Icon name={item.icon} className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-semibold text-ink-600 dark:text-ink-300">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
