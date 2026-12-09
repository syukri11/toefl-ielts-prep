"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApp } from "@/components/providers/app-provider";
import { getCourse } from "@/data/courses";
import { EXAMS } from "@/lib/constants";
import { percent } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import {
  EmptyState,
  LoadingSkeleton,
  PageHeader,
  Pill,
  ProgressBar,
  SectionLink,
} from "@/components/ui/primitives";

export default function CourseDetailPage() {
  const params = useParams<{ exam: string }>();
  const examId = Array.isArray(params.exam) ? params.exam[0] : params.exam;
  const { hydrated, lessons } = useApp();
  const course = getCourse(examId);

  if (!hydrated) return <LoadingSkeleton rows={6} />;
  if (!course) {
    return (
      <EmptyState
        icon="book-open"
        title="Kursus tidak ditemukan"
        description="Pilih salah satu program yang tersedia."
        actionLabel="Lihat semua kursus"
        actionHref="/courses"
      />
    );
  }

  const exam = EXAMS[course.id];
  const allLessons = course.weeks.flatMap((week) => week.lessons);
  const completed = allLessons.filter((lesson) =>
    lessons.some((item) => item.lessonId === lesson.id && item.completed),
  ).length;
  const pct = percent(completed, allLessons.length);
  const nextWeek =
    course.weeks.find((week) =>
      week.lessons.some(
        (lesson) => !lessons.some((item) => item.lessonId === lesson.id && item.completed),
      ),
    ) ?? course.weeks[0];

  return (
    <div>
      <PageHeader
        eyebrow="Kurikulum"
        title={course.title}
        description={course.description}
        actions={
          <>
            <Link href="/courses" className="btn-secondary">
              <Icon name="arrow-left" className="h-4 w-4" />
              Semua kursus
            </Link>
            <Link href={`/lesson/${nextWeek.lessons[0].slug}`} className="btn-primary">
              {completed > 0 ? "Lanjutkan" : "Mulai minggu 1"}
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4">
          <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${exam.gradient} p-5 text-white shadow-soft sm:p-6`}>
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
            <div className="relative flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                  {course.level} · {course.hoursPerWeek}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold">{course.target}</h2>
                <p className="mt-1 text-sm text-white/70">{course.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/15 px-4 py-3 backdrop-blur">
                <Icon name="layers" className="h-5 w-5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/60">Progress</p>
                  <p className="text-lg font-bold">{completed}/{allLessons.length}</p>
                </div>
              </div>
            </div>
            <div className="relative mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-white/20">
                <div className="h-full rounded-full bg-white transition-all" style={{ width: `${pct}%` }} />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {course.weeks.map((week) => {
              const lesson = week.lessons[0];
              const done = lessons.some((item) => item.lessonId === lesson.id && item.completed);
              const isNext = week.id === nextWeek.id && !done;
              return (
                <div
                  key={week.id}
                  className={`surface overflow-hidden transition ${
                    isNext ? "border-brand-300 ring-2 ring-brand-500/10 dark:border-brand-700" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold ${
                        done
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : isNext
                            ? "bg-brand-600 text-white"
                            : "bg-ink-100 text-ink-500 dark:bg-ink-800 dark:text-ink-300"
                      }`}
                    >
                      {done ? <Icon name="check" className="h-5 w-5" /> : `W${week.number}`}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
                          Minggu {week.number} · {week.theme}
                        </p>
                        {isNext && <Pill tone="brand">Berikutnya</Pill>}
                      </div>
                      <h3 className="mt-0.5 font-display text-base font-bold text-ink-900 dark:text-white">
                        {week.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs leading-5 text-ink-500 dark:text-ink-400">
                        {lesson.subtitle}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-ink-400">
                        <span className="flex items-center gap-1">
                          <Icon name="clock" className="h-3.5 w-3.5" />
                          {lesson.durationMinutes} menit
                        </span>
                        <span className="flex items-center gap-1">
                          <Icon name="book-open" className="h-3.5 w-3.5" />
                          {lesson.sections.length} bagian
                        </span>
                        {lesson.practiceSkill && (
                          <span className="flex items-center gap-1">
                            <Icon name="pencil-line" className="h-3.5 w-3.5" />
                            Latihan {lesson.practiceSkill}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {lesson.practiceSkill && (
                        <Link
                          href={`/practice?skill=${lesson.practiceSkill}`}
                          className="btn-ghost px-3 text-xs"
                        >
                          Latihan
                        </Link>
                      )}
                      <Link
                        href={`/lesson/${lesson.slug}`}
                        className={done ? "btn-secondary" : "btn-primary"}
                      >
                        {done ? "Review" : isNext ? "Belajar" : "Buka"}
                        <Icon name="chevron-right" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="surface p-5">
            <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
              Ringkasan program
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["Ujian", exam.name],
                ["Level", course.level],
                ["Durasi", `${course.durationWeeks} minggu`],
                ["Belajar", course.hoursPerWeek],
                ["Target", course.target],
                ["Section", exam.sections.join(", ")],
              ].map(([label, value]) => (
                <div key={label} className="flex items-start justify-between gap-4">
                  <dt className="text-ink-400">{label}</dt>
                  <dd className="text-right font-semibold text-ink-800 dark:text-ink-100">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="surface p-5">
            <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
              Cara mengikuti kursus
            </h3>
            <ul className="mt-3 space-y-3">
              {[
                "Baca materi mingguan dan tandai selesai.",
                "Kerjakan latihan soal sesuai skill minggu itu.",
                "Review vocabulary 10 menit setiap hari.",
                "Ambil mock setelah menyelesaikan 4 minggu.",
              ].map((item, index) => (
                <li key={item} className="flex gap-2.5 text-xs leading-5 text-ink-500 dark:text-ink-400">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[10px] font-bold text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
                    {index + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <SectionLink
            href="/mock"
            icon="timer"
            title="Uji dengan simulasi"
            description="Lihat estimasi skor dan area lemahmu."
            meta="Mock"
          />
          <SectionLink
            href="/planner"
            icon="calendar-days"
            title="Atur jadwal belajar"
            description="Buat rencana mingguan yang realistis."
            meta="Planner"
          />
        </aside>
      </div>
    </div>
  );
}
