"use client";

import Link from "next/link";
import { useState } from "react";
import type { MockAttempt, MockResult, MockTest } from "@/lib/types";
import { EXAMS } from "@/lib/constants";
import { cn, formatDate, percent } from "@/lib/utils";
import { FeedbackCard } from "./feedback-card";
import { Icon } from "@/components/ui/icon";
import { Pill, ProgressBar, ScoreRing } from "@/components/ui/primitives";

type Tab = "summary" | "answers" | "feedback";

export function MockResultView({
  mock,
  attempt,
  result,
  onRestart,
}: {
  mock: MockTest;
  attempt: MockAttempt;
  result: MockResult;
  onRestart: () => void;
}) {
  const exam = EXAMS[mock.exam];
  const [tab, setTab] = useState<Tab>("summary");
  const [openSection, setOpenSection] = useState<string | null>(mock.sections[0]?.id ?? null);

  const objectiveSections = mock.sections.filter(
    (section) => section.groups && section.groups.length > 0,
  );
  const taskSections = mock.sections.filter(
    (section) => section.writingTasks || section.speakingTasks,
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">
            Hasil simulasi
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-900 dark:text-white sm:text-3xl">
            {mock.title}
          </h1>
          <p className="mt-1 text-xs text-ink-400">
            {formatDate(attempt.completedAt ?? attempt.startedAt)} · estimasi, bukan skor resmi
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/mock" className="btn-secondary">
            <Icon name="arrow-left" className="h-4 w-4" />
            Daftar mock
          </Link>
          <button type="button" onClick={onRestart} className="btn-primary">
            <Icon name="rotate-ccw" className="h-4 w-4" />
            Kerjakan ulang
          </button>
        </div>
      </div>

      <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${mock.accent} p-6 text-white shadow-soft sm:p-8`}>
        <div className="pointer-events-none absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
        <div className="relative flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-5">
            <div className="rounded-full bg-white/10 p-1">
              <ScoreRing
                value={result.overall}
                max={result.maxOverall}
                label={mock.exam === "ielts" ? "band" : "skor"}
                size={116}
                stroke={9}
              />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">{exam.name}</p>
              <p className="mt-1 font-display text-3xl font-bold">{result.overallLabel}</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">
                  {result.estimate ? "Estimasi" : "Skor"}
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold">
                  {mock.totalMinutes} menit
                </span>
              </div>
            </div>
          </div>
          <div className="grid w-full max-w-md gap-2">
            {result.sections.map((section) => {
              const max =
                mock.exam === "ielts" ? 9 : mock.exam === "toefl-ibt" ? 30 : section.total;
              const value =
                mock.exam === "ielts"
                  ? section.band ?? 0
                  : section.scaledScore ?? section.correct;
              return (
                <div key={section.sectionId}>
                  <div className="mb-1 flex items-center justify-between text-[11px] text-white/80">
                    <span className="font-semibold">{section.title}</span>
                    <span className="font-bold text-white">
                      {mock.exam === "ielts" ? value.toFixed(1) : `${value}/${max}`}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/20">
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: `${percent(value, max)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-1 overflow-x-auto rounded-xl border bg-white p-1 dark:bg-ink-900">
        {[
          { id: "summary" as const, label: "Ringkasan", icon: "bar-chart-3" },
          { id: "answers" as const, label: "Review jawaban", icon: "list-checks" },
          { id: "feedback" as const, label: "Writing & Speaking", icon: "sparkles" },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold transition",
              tab === item.id
                ? "bg-brand-600 text-white shadow-sm"
                : "text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800",
            )}
          >
            <Icon name={item.icon} className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </div>

      {tab === "summary" && (
        <div className="mt-5 grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="surface p-5">
              <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                Breakdown per section
              </h2>
              <div className="mt-4 space-y-4">
                {result.sections.map((section) => {
                  const max =
                    mock.exam === "ielts" ? 9 : mock.exam === "toefl-ibt" ? 30 : section.total;
                  const value =
                    mock.exam === "ielts"
                      ? section.band ?? 0
                      : section.scaledScore ?? section.correct;
                  const writingTaskCount = mock.sections
                    .find((item) => item.id === section.sectionId)
                    ?.writingTasks?.filter((task) => attempt.writing[task.id]?.text.trim()).length;
                  const speakingTaskCount = mock.sections
                    .find((item) => item.id === section.sectionId)
                    ?.speakingTasks?.filter((task) => attempt.speaking[task.id]).length;
                  const submittedTasks = writingTaskCount ?? speakingTaskCount;
                  return (
                    <div key={section.sectionId}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-ink-700 dark:text-ink-200">{section.title}</span>
                          {!section.completed && <Pill tone="amber">Belum dikerjakan</Pill>}
                        </div>
                        <span className="font-bold text-ink-900 dark:text-white">
                          {mock.exam === "ielts"
                            ? `Band ${value.toFixed(1)}`
                            : `${value}/${max}`}
                        </span>
                      </div>
                      <ProgressBar
                        value={value}
                        max={max}
                        className="h-2"
                        barClassName={percent(value, max) >= 70 ? "bg-emerald-500" : percent(value, max) >= 45 ? "bg-amber-500" : "bg-rose-500"}
                      />
                      <p className="mt-1 text-[10px] text-ink-400">
                        {submittedTasks !== undefined
                          ? `${submittedTasks} dari ${section.total} task dijawab`
                          : section.total > 0
                            ? `${section.correct} benar dari ${section.total} soal`
                            : "Tidak ada item"}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="surface p-5">
              <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                Rekomendasi berikutnya
              </h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {result.sections
                  .slice()
                  .sort((a, b) => {
                    const aPct = a.total ? a.correct / a.total : (a.band ?? 0) / 9;
                    const bPct = b.total ? b.correct / b.total : (b.band ?? 0) / 9;
                    return aPct - bPct;
                  })
                  .slice(0, 4)
                  .map((section) => (
                    <Link
                      key={section.sectionId}
                      href={`/practice?skill=${section.skill}`}
                      className="flex items-center gap-3 rounded-xl border bg-ink-50/50 p-3 transition hover:border-brand-300 dark:bg-ink-950/30"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-brand-600 dark:bg-ink-900 dark:text-brand-300">
                        <Icon name="trending-up" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{section.title}</p>
                        <p className="text-[10px] text-ink-400">Latihan terarah</p>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="surface p-5">
              <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                Arti skormu
              </h2>
              <p className="mt-2 text-xs leading-6 text-ink-500 dark:text-ink-400">
                {mock.exam === "ielts"
                  ? "Band dihitung dari rata-rata empat section, dibulatkan ke 0.5 terdekat. Writing dan speaking memakai rubrik; jika belum dinilai AI, digunakan estimasi lokal."
                  : mock.exam === "toefl-ibt"
                    ? "Skor total adalah jumlah estimasi empat section (0–30). Reading dan listening dihitung dari jawaban benar; speaking dan writing dari rubrik/estimasi."
                    : "Skor ITP dikonversi dari persentase jawaban benar ke rentang 310–677. Konversi ini adalah pendekatan, bukan tabel resmi."}
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-6 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              <Icon name="info" className="mr-1 inline h-4 w-4" />
              Gunakan hasil ini untuk menentukan fokus belajar, bukan sebagai jaminan skor ujian resmi.
            </div>
          </div>
        </div>
      )}

      {tab === "answers" && (
        <div className="mt-5 space-y-3">
          {objectiveSections.map((section) => {
            const questions = section.groups?.flatMap((group) => group.questions) ?? [];
            const isOpen = openSection === section.id;
            return (
              <div key={section.id} className="surface overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenSection(isOpen ? null : section.id)}
                  className="flex w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <div>
                    <p className="text-sm font-bold text-ink-900 dark:text-white">{section.title}</p>
                    <p className="text-[10px] text-ink-400">
                      {questions.filter((question) => attempt.answers[question.id] === question.answer).length} benar
                      dari {questions.length} soal
                    </p>
                  </div>
                  <Icon name={isOpen ? "chevron-up" : "chevron-down"} className="h-4 w-4 text-ink-400" />
                </button>
                {isOpen && (
                  <div className="divide-y border-t">
                    {questions.map((question, index) => {
                      const selected = attempt.answers[question.id];
                      const correct = selected === question.answer;
                      const selectedOption = question.options?.find((option) => option.id === selected);
                      const correctOption = question.options?.find((option) => option.id === question.answer);
                      return (
                        <details key={question.id} className="group p-4">
                          <summary className="flex cursor-pointer list-none items-start gap-3">
                            <span
                              className={cn(
                                "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
                                correct
                                  ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
                                  : "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300",
                              )}
                            >
                              {index + 1}
                            </span>
                            <span className="flex-1">
                              <span className="block text-xs font-semibold leading-5 text-ink-800 dark:text-ink-100">
                                {question.prompt}
                              </span>
                              <span className="mt-0.5 block text-[10px] text-ink-400">
                                {correct ? "Benar" : selectedOption ? `Jawabanmu: ${selectedOption.text}` : "Tidak dijawab"}
                              </span>
                            </span>
                            <Icon name="chevron-down" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-300 transition group-open:rotate-180" />
                          </summary>
                          <div className="mt-3 space-y-2 rounded-xl bg-ink-50/60 p-3 text-[11px] leading-5 dark:bg-ink-950/30">
                            {!correct && (
                              <p className="text-ink-600 dark:text-ink-300">
                                Jawaban benar:{" "}
                                <span className="font-bold text-emerald-600">
                                  {correctOption?.text ?? question.answer}
                                </span>
                              </p>
                            )}
                            <p className="text-ink-500 dark:text-ink-400">{question.explanation}</p>
                          </div>
                        </details>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {tab === "feedback" && (
        <div className="mt-5 space-y-5">
          {taskSections.map((section) => (
            <div key={section.id}>
              <h2 className="mb-2 font-display text-base font-bold text-ink-900 dark:text-white">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.writingTasks?.map((task) => (
                  <div key={task.id}>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Pill tone="brand">{task.title}</Pill>
                      <span className="text-[10px] text-ink-400">
                        {attempt.writing[task.id]?.wordCount ?? 0} kata
                      </span>
                    </div>
                    {attempt.writing[task.id]?.feedback ? (
                      <FeedbackCard feedback={attempt.writing[task.id].feedback!} />
                    ) : (
                      <div className="surface p-4 text-xs leading-6 text-ink-500 dark:text-ink-400">
                        Belum ada feedback AI untuk task ini. Buka jawabanmu di bawah ini, lalu nilai ulang
                        di sesi berikutnya dengan API key Gemini.
                        <details className="mt-2">
                          <summary className="cursor-pointer font-semibold text-brand-600 dark:text-brand-300">
                            Lihat jawabanmu
                          </summary>
                          <p className="mt-2 whitespace-pre-line">
                            {attempt.writing[task.id]?.text || "Tidak ada jawaban."}
                          </p>
                        </details>
                      </div>
                    )}
                  </div>
                ))}
                {section.speakingTasks?.map((task) => (
                  <div key={task.id}>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <Pill tone="violet">{task.title}</Pill>
                      <span className="text-[10px] text-ink-400">
                        {attempt.speaking[task.id]?.durationSeconds ?? 0} detik
                      </span>
                    </div>
                    {attempt.speaking[task.id]?.feedback ? (
                      <FeedbackCard feedback={attempt.speaking[task.id].feedback!} />
                    ) : (
                      <div className="surface p-4 text-xs leading-6 text-ink-500 dark:text-ink-400">
                        Belum ada feedback AI untuk task ini. Rekaman tidak disimpan setelah sesi berakhir.
                        Gunakan contoh jawaban di bawah untuk membandingkan.
                        <details className="mt-2">
                          <summary className="cursor-pointer font-semibold text-brand-600 dark:text-brand-300">
                            Lihat contoh jawaban
                          </summary>
                          <p className="mt-2 whitespace-pre-line">{task.sampleAnswer}</p>
                        </details>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
