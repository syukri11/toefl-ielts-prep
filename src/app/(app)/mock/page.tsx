"use client";

import Link from "next/link";
import { useApp } from "@/components/providers/app-provider";
import { EXAMS } from "@/lib/constants";
import { MOCKS, getMockQuestionCount } from "@/data/mocks";
import { formatDate } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill, ProgressBar } from "@/components/ui/primitives";

export default function MockPage() {
  const { hydrated, attempts } = useApp();

  if (!hydrated) return <LoadingSkeleton rows={3} />;

  return (
    <div>
      <PageHeader
        eyebrow="Simulasi ujian"
        title="Uji dirimu dalam kondisi ujian"
        description="Timer, navigasi, review, dan estimasi skor. Semua hasil tersimpan untuk melihat perkembangan."
        actions={
          <Link href="/settings" className="btn-secondary">
            <Icon name="key" className="h-4 w-4" />
            Atur API key AI
          </Link>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {MOCKS.map((mock) => {
          const exam = EXAMS[mock.exam];
          const total = getMockQuestionCount(mock);
          const last = attempts.find((attempt) => attempt.mockId === mock.id && attempt.result);
          const objectiveQuestions = mock.sections.reduce(
            (sum, section) =>
              sum +
              (section.groups?.reduce((count, group) => count + group.questions.length, 0) ?? 0),
            0,
          );
          const taskCount = total - objectiveQuestions;
          return (
            <div
              key={mock.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-soft dark:bg-ink-900"
            >
              <div className={`h-1.5 bg-gradient-to-r ${mock.accent}`} />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <div className="flex items-start justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${mock.accent} text-white shadow-lg`}>
                    <Icon name={exam.icon} className="h-6 w-6" />
                  </span>
                  <div className="flex flex-col items-end gap-1.5">
                    <Pill tone="brand">{total} item</Pill>
                    <span className="text-[10px] font-semibold text-ink-400">{mock.totalMinutes} menit</span>
                  </div>
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-ink-900 dark:text-white">{mock.title}</h2>
                <p className="mt-1 text-xs font-semibold text-brand-600 dark:text-brand-300">{mock.subtitle}</p>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink-500 dark:text-ink-400">{mock.description}</p>

                <div className="mt-4 space-y-2">
                  {mock.sections.map((section) => {
                    const sectionQuestions =
                      section.groups?.reduce((count, group) => count + group.questions.length, 0) ?? 0;
                    const sectionTasks =
                      (section.writingTasks?.length ?? 0) + (section.speakingTasks?.length ?? 0);
                    return (
                      <div key={section.id} className="flex items-center justify-between rounded-lg border bg-ink-50/50 px-3 py-2 dark:bg-ink-950/30">
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white text-[10px] font-bold text-brand-600 shadow-sm dark:bg-ink-900 dark:text-brand-300">
                            {section.title.charAt(0)}
                          </span>
                          <span className="text-[11px] font-semibold text-ink-700 dark:text-ink-200">{section.title}</span>
                        </div>
                        <span className="text-[10px] text-ink-400">
                          {sectionQuestions + sectionTasks} item · {section.durationMinutes} mnt
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] text-ink-400">
                  <span>{objectiveQuestions} soal objektif</span>
                  <span>{taskCount} task writing/speaking</span>
                </div>

                {last?.result ? (
                  <div className="mt-4 rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[9px] font-bold uppercase tracking-wider text-ink-400">Hasil terakhir</p>
                        <p className="mt-0.5 font-display text-lg font-bold text-ink-900 dark:text-white">
                          {last.result.overallLabel}
                        </p>
                      </div>
                      <span className="text-[10px] text-ink-400">{formatDate(last.completedAt ?? last.startedAt)}</span>
                    </div>
                    <ProgressBar
                      value={last.result.overall}
                      max={last.result.maxOverall}
                      className="mt-2 h-1.5"
                      barClassName={`bg-gradient-to-r ${mock.accent}`}
                    />
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-dashed p-3 text-center text-[11px] text-ink-400">
                    Belum pernah dikerjakan
                  </div>
                )}

                <Link href={`/mock/${mock.id}/run`} className="btn-primary mt-4 w-full">
                  <Icon name="play" className="h-4 w-4" />
                  {last ? "Kerjakan ulang" : "Mulai simulasi"}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: "clock",
            title: "Timer realistis",
            text: "Setiap section punya batas waktu. Section otomatis berpindah saat waktu habis.",
          },
          {
            icon: "flag",
            title: "Flag & review",
            text: "Tandai soal yang ragu, lalu review sebelum mengumpulkan.",
          },
          {
            icon: "sparkles",
            title: "AI feedback",
            text: "Writing dan speaking bisa dinilai dengan Gemini jika API key tersedia.",
          },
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

      <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-6 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
        <Icon name="info" className="mr-1 inline h-4 w-4" />
        Simulasi ini independen dan bukan ujian resmi. Skor yang ditampilkan adalah estimasi berdasarkan
        jawaban benar dan rubrik, bukan skor resmi ETS/IELTS.
      </div>
    </div>
  );
}
