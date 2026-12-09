"use client";

import { useEffect, useRef, useState } from "react";
import type { AiFeedback, ExamId, WritingTask } from "@/lib/types";
import { useApp } from "@/components/providers/app-provider";
import { evaluateWriting } from "@/lib/ai";
import { countWords } from "@/lib/utils";
import { READING_PASSAGE_MAP } from "@/data/reading-passages";
import { LISTENING_TRACK_MAP } from "@/data/listening";
import { ListeningPlayer } from "./listening-player";
import { FeedbackCard } from "./feedback-card";
import { Icon } from "@/components/ui/icon";
import { Pill, ProgressBar } from "@/components/ui/primitives";

export function WritingTaskPanel({
  task,
  exam,
  text,
  onChange,
  feedback,
  onFeedback,
}: {
  task: WritingTask;
  exam: ExamId;
  text: string;
  onChange: (value: string) => void;
  feedback?: AiFeedback;
  onFeedback: (feedback: AiFeedback) => void;
}) {
  const { settings } = useApp();
  const [loading, setLoading] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const words = countWords(text);

  useEffect(() => {
    if (feedback) {
      feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [feedback]);
  const passage = task.passageId ? READING_PASSAGE_MAP.get(task.passageId) : undefined;
  const track = task.audioId ? LISTENING_TRACK_MAP.get(task.audioId) : undefined;

  const handleEvaluate = async () => {
    setLoading(true);
    try {
      const result = await evaluateWriting({
        exam,
        task,
        text,
        apiKey: settings.geminiKey,
        model: settings.geminiModel,
      });
      onFeedback(result);
    } finally {
      setLoading(false);
    }
  };

  const fontClass =
    settings.examFontSize === "sm"
      ? "text-sm"
      : settings.examFontSize === "lg"
        ? "text-lg"
        : "text-[15px]";

  return (
    <div className="space-y-4">
      {(passage || track) && (
        <div className="grid gap-3 lg:grid-cols-2">
          {passage && (
            <div className="surface overflow-hidden">
              <div className="border-b bg-ink-50/70 px-4 py-2.5 dark:bg-ink-950/40">
                <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Reading source</p>
                <p className="text-sm font-bold text-ink-900 dark:text-white">{passage.title}</p>
              </div>
              <div className="max-h-56 overflow-y-auto p-4 text-xs leading-6 text-ink-600 dark:text-ink-300">
                {passage.text.map((paragraph, index) => (
                  <p key={index} className="mb-2 last:mb-0">{paragraph}</p>
                ))}
              </div>
            </div>
          )}
          {track && (
            <ListeningPlayer
              title={track.title}
              transcript={track.transcript}
              accent={track.accent}
              allowReplay={false}
              showTranscript={false}
            />
          )}
        </div>
      )}

      <div className="surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Pill tone="brand">{task.title}</Pill>
            <p className="mt-2 whitespace-pre-line text-sm font-semibold leading-6 text-ink-900 dark:text-white">
              {task.prompt}
            </p>
          </div>
          <div className="rounded-xl border bg-ink-50/60 px-3 py-2 text-center dark:bg-ink-950/30">
            <p className="text-[9px] font-bold uppercase tracking-wider text-ink-400">Kata</p>
            <p className={`font-display text-xl font-bold ${words >= task.minWords ? "text-emerald-600" : "text-ink-900 dark:text-white"}`}>
              {words}
            </p>
            <p className="text-[9px] text-ink-400">min. {task.minWords}</p>
          </div>
        </div>

        <div className="mt-3">
          <ProgressBar
            value={Math.min(words, task.minWords)}
            max={task.minWords}
            className="h-1.5"
            barClassName={words >= task.minWords ? "bg-emerald-500" : "bg-brand-500"}
          />
        </div>

        <textarea
          value={text}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Tulis jawabanmu di sini..."
          rows={14}
          className={`input mt-4 resize-y leading-7 ${fontClass}`}
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setShowSample((value) => !value)}
              className="btn-secondary py-2 text-xs"
            >
              <Icon name="eye" className="h-3.5 w-3.5" />
              {showSample ? "Sembunyikan" : "Lihat"} contoh jawaban
            </button>
            {task.tips && (
              <details className="relative">
                <summary className="btn-ghost cursor-pointer list-none py-2 text-xs">
                  <Icon name="lightbulb" className="h-3.5 w-3.5" />
                  Tips
                </summary>
                <div className="absolute z-10 mt-2 w-72 rounded-xl border bg-white p-3 text-[11px] leading-5 text-ink-600 shadow-card dark:bg-ink-900 dark:text-ink-300">
                  <ul className="space-y-1">
                    {task.tips.map((tip) => (
                      <li key={tip}>• {tip}</li>
                    ))}
                  </ul>
                </div>
              </details>
            )}
          </div>
          <button
            type="button"
            onClick={handleEvaluate}
            disabled={loading || words < 10}
            className="btn-primary py-2 text-xs"
          >
            <Icon name={loading ? "loader-2" : "sparkles"} className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Menilai..." : "Nilai dengan AI"}
          </button>
        </div>

        {showSample && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 text-xs leading-6 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-100">
            <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Contoh jawaban
            </p>
            <p className="whitespace-pre-line">{task.sampleAnswer}</p>
          </div>
        )}
      </div>

      {feedback && (
        <div ref={feedbackRef}>
          <FeedbackCard feedback={feedback} />
        </div>
      )}
    </div>
  );
}
