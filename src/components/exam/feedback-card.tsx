"use client";

import type { AiFeedback } from "@/lib/types";
import { percent } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { Pill, ProgressBar } from "@/components/ui/primitives";

export function FeedbackCard({
  feedback,
  compact = false,
}: {
  feedback: AiFeedback;
  compact?: boolean;
}) {
  return (
    <div className="rounded-2xl border bg-white p-4 shadow-card dark:bg-ink-900 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400">
              Hasil penilaian
            </p>
            <Pill tone={feedback.source === "gemini" ? "brand" : "amber"}>
              {feedback.source === "gemini" ? "Gemini AI" : "Rubrik lokal"}
            </Pill>
          </div>
          <p className="mt-1 font-display text-2xl font-bold text-ink-900 dark:text-white">
            {feedback.band ?? `${feedback.overall} / ${feedback.maxOverall}`}
          </p>
        </div>
        <div className="rounded-xl bg-brand-50 px-3 py-2 text-right dark:bg-brand-950/40">
          <p className="text-[9px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
            Overall
          </p>
          <p className="font-display text-xl font-bold text-brand-700 dark:text-brand-200">
            {feedback.overall}
            <span className="text-xs font-medium text-brand-400">/{feedback.maxOverall}</span>
          </p>
        </div>
      </div>

      {feedback.notice && (
        <div className="mt-3 flex gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[11px] leading-5 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
          <Icon name="info" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {feedback.notice}
        </div>
      )}

      <p className="mt-3 text-sm leading-6 text-ink-600 dark:text-ink-300">{feedback.summary}</p>

      <div className="mt-4 space-y-3">
        {feedback.criteria.map((criterion) => (
          <div key={criterion.criterion}>
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <span className="font-semibold text-ink-600 dark:text-ink-300">{criterion.criterion}</span>
              <span className="font-bold text-ink-800 dark:text-ink-100">
                {criterion.score}/{criterion.maxScore}
              </span>
            </div>
            <ProgressBar
              value={criterion.score}
              max={criterion.maxScore}
              className="h-1.5"
              barClassName={
                percent(criterion.score, criterion.maxScore) >= 75
                  ? "bg-emerald-500"
                  : percent(criterion.score, criterion.maxScore) >= 50
                    ? "bg-amber-500"
                    : "bg-rose-500"
              }
            />
            <p className="mt-1 text-[10px] leading-4 text-ink-400">{criterion.comment}</p>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              <Icon name="check-circle" className="h-3.5 w-3.5" />
              Kekuatan
            </p>
            <ul className="space-y-1 text-[11px] leading-5 text-emerald-800 dark:text-emerald-200">
              {feedback.strengths.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 dark:border-amber-900 dark:bg-amber-950/20">
            <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Icon name="trending-up" className="h-3.5 w-3.5" />
              Perbaiki
            </p>
            <ul className="space-y-1 text-[11px] leading-5 text-amber-800 dark:text-amber-200">
              {feedback.improvements.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {(feedback.transcript || feedback.correctedText || feedback.modelAnswer) && (
        <div className="mt-3 space-y-2">
          {feedback.transcript && (
            <details className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
              <summary className="cursor-pointer text-[11px] font-bold text-ink-700 dark:text-ink-200">
                Transkrip jawaban
              </summary>
              <p className="mt-2 whitespace-pre-line text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                {feedback.transcript}
              </p>
            </details>
          )}
          {feedback.correctedText && (
            <details className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
              <summary className="cursor-pointer text-[11px] font-bold text-ink-700 dark:text-ink-200">
                Versi terkoreksi
              </summary>
              <p className="mt-2 whitespace-pre-line text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                {feedback.correctedText}
              </p>
            </details>
          )}
          {feedback.modelAnswer && (
            <details className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
              <summary className="cursor-pointer text-[11px] font-bold text-ink-700 dark:text-ink-200">
                Contoh jawaban yang lebih kuat
              </summary>
              <p className="mt-2 whitespace-pre-line text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                {feedback.modelAnswer}
              </p>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
