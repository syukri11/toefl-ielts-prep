"use client";

import Link from "next/link";
import { useApp } from "@/components/providers/app-provider";
import { EXAMS } from "@/lib/constants";
import { COURSE_LIST } from "@/data/courses";
import { percent } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill, ProgressBar } from "@/components/ui/primitives";

export default function CoursesPage() {
  const { hydrated, profile, lessons } = useApp();

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  return (
    <div>
      <PageHeader
        eyebrow="Kursus"
        title="Pilih jalur belajarmu"
        description="Kurikulum bertahap dari fondasi sampai simulasi. Semua progress tersimpan otomatis di perangkatmu."
        actions={
          <Link href="/placement" className="btn-secondary">
            <Icon name="target" className="h-4 w-4" />
            Tes penempatan
          </Link>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {COURSE_LIST.map((course) => {
          const exam = EXAMS[course.id];
          const allLessons = course.weeks.flatMap((week) => week.lessons);
          const completed = allLessons.filter((lesson) =>
            lessons.some((item) => item.lessonId === lesson.id && item.completed),
          ).length;
          const pct = percent(completed, allLessons.length);
          const recommended = profile.targetExam === course.id;
          return (
            <div
              key={course.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-soft dark:bg-ink-900"
            >
              <div className={`h-1.5 bg-gradient-to-r ${exam.gradient}`} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${exam.gradient} text-white shadow-lg`}>
                    <Icon name={exam.icon} className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col items-end gap-1.5">
                    {recommended && <Pill tone="brand">Targetmu</Pill>}
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                      {course.durationWeeks} minggu
                    </span>
                  </div>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-ink-900 dark:text-white">
                  {course.title}
                </h2>
                <p className="mt-1 text-sm font-semibold text-brand-600 dark:text-brand-300">
                  {course.subtitle}
                </p>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink-500 dark:text-ink-400">
                  {course.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exam.sections.map((section) => (
                    <span key={section} className="chip text-[10px]">{section}</span>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-ink-500 dark:text-ink-400">Progress</span>
                    <span className="font-bold text-ink-800 dark:text-ink-100">
                      {completed}/{allLessons.length} lesson
                    </span>
                  </div>
                  <ProgressBar
                    value={pct}
                    className="mt-2 h-1.5"
                    barClassName={`bg-gradient-to-r ${exam.gradient}`}
                  />
                </div>

                <div className="mt-4 flex items-center justify-between border-t pt-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-ink-400">Target</p>
                    <p className="text-sm font-bold text-ink-800 dark:text-ink-100">{course.target}</p>
                  </div>
                  <Link href={`/courses/${course.id}`} className="btn-primary">
                    {completed > 0 ? "Lanjutkan" : "Mulai"}
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: "clock",
            title: "Belajar 45–60 menit/hari",
            description: "Lebih efektif daripada maraton sekali seminggu.",
          },
          {
            icon: "refresh-cw",
            title: "Ulangi & uji",
            description: "Setiap minggu ada latihan dan checkpoint.",
          },
          {
            icon: "bar-chart-3",
            title: "Ukur dengan mock",
            description: "Gunakan simulasi untuk melihat perkembangan.",
          },
        ].map((item) => (
          <div key={item.title} className="surface flex items-start gap-3 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
              <Icon name={item.icon} className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink-900 dark:text-white">{item.title}</p>
              <p className="mt-0.5 text-xs leading-5 text-ink-500 dark:text-ink-400">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
