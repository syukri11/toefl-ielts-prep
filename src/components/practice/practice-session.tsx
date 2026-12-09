"use client";

import { useEffect, useMemo, useState } from "react";
import type { Question } from "@/lib/types";
import { useApp } from "@/components/providers/app-provider";
import { ListeningPlayer } from "@/components/exam/listening-player";
import { Icon } from "@/components/ui/icon";
import { Pill, ProgressBar } from "@/components/ui/primitives";
import { READING_PASSAGE_MAP } from "@/data/reading-passages";
import { LISTENING_TRACK_MAP } from "@/data/listening";
import { cn, formatTimer, percent } from "@/lib/utils";

export interface PracticeResult {
  correct: number;
  total: number;
  minutes: number;
}

export function PracticeSession({
  questions,
  title,
  description,
  timeLimitSeconds,
  onFinish,
  allowRetry = true,
}: {
  questions: Question[];
  title: string;
  description?: string;
  timeLimitSeconds?: number;
  onFinish?: (result: PracticeResult) => void;
  allowRetry?: boolean;
}) {
  const { logStudy } = useApp();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(timeLimitSeconds ?? 0);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [paletteOpen, setPaletteOpen] = useState(true);

  const question = questions[index];
  const passage = question?.passageId
    ? READING_PASSAGE_MAP.get(question.passageId)
    : undefined;
  const track = question?.audioId ? LISTENING_TRACK_MAP.get(question.audioId) : undefined;

  const correctCount = useMemo(
    () =>
      questions.reduce((sum, item) => {
        return sum + (answers[item.id] === item.answer ? 1 : 0);
      }, 0),
    [answers, questions],
  );

  useEffect(() => {
    if (!started || submitted || !timeLimitSeconds) return;
    if (secondsLeft <= 0) {
      handleFinish();
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, submitted, secondsLeft, timeLimitSeconds]);

  function handleStart() {
    setStarted(true);
    setStartedAt(Date.now());
    setSecondsLeft(timeLimitSeconds ?? 0);
  }

  function handleFinish() {
    if (submitted) return;
    const minutes = Math.max(1, Math.round((Date.now() - (startedAt || Date.now())) / 60000));
    setSubmitted(true);
    logStudy(minutes, questions.length, 0);
    onFinish?.({ correct: correctCount, total: questions.length, minutes });
  }

  function reset() {
    setStarted(false);
    setIndex(0);
    setAnswers({});
    setFlagged([]);
    setSubmitted(false);
    setSecondsLeft(timeLimitSeconds ?? 0);
    setStartedAt(0);
  }

  if (questions.length === 0) {
    return (
      <div className="surface p-8 text-center">
        <Icon name="pencil-line" className="mx-auto h-8 w-8 text-ink-300" />
        <p className="mt-3 font-display text-lg font-bold text-ink-900 dark:text-white">
          Belum ada soal untuk filter ini
        </p>
        <p className="mt-1 text-sm text-ink-500">Coba pilih skill atau level lain.</p>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="surface overflow-hidden">
        <div className="bg-gradient-to-br from-brand-600 via-violet-600 to-fuchsia-600 p-6 text-white sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Icon name="pencil-line" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">Latihan</p>
              <h2 className="font-display text-xl font-bold">{title}</h2>
            </div>
          </div>
          {description && <p className="mt-4 max-w-xl text-sm text-white/75">{description}</p>}
        </div>
        <div className="p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Jumlah soal</p>
              <p className="mt-1 font-display text-xl font-bold text-ink-900 dark:text-white">{questions.length}</p>
            </div>
            <div className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Waktu</p>
              <p className="mt-1 font-display text-xl font-bold text-ink-900 dark:text-white">
                {timeLimitSeconds ? formatTimer(timeLimitSeconds) : "Tanpa batas"}
              </p>
            </div>
            <div className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
              <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Pembahasan</p>
              <p className="mt-1 font-display text-xl font-bold text-ink-900 dark:text-white">Lengkap</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-sm text-ink-500 dark:text-ink-400">
            <li className="flex gap-2">
              <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              Pilih satu jawaban per soal. Kamu bisa menandai soal untuk review.
            </li>
            <li className="flex gap-2">
              <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              Pembahasan muncul setelah kamu menyelesaikan sesi.
            </li>
            <li className="flex gap-2">
              <Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              Progres dan XP otomatis tersimpan.
            </li>
          </ul>
          <button type="button" onClick={handleStart} className="btn-primary mt-6 w-full py-3">
            Mulai latihan
            <Icon name="arrow-right" className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    const pct = percent(correctCount, questions.length);
    return (
      <div className="space-y-5">
        <div className="surface overflow-hidden">
          <div className="bg-ink-950 p-6 text-white sm:p-8">
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">
                <Icon name={pct >= 70 ? "trophy" : "target"} className="h-8 w-8 text-amber-300" />
              </span>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Hasil latihan</p>
                <h2 className="mt-1 font-display text-3xl font-bold">
                  {correctCount} / {questions.length}
                </h2>
                <p className="mt-1 text-sm text-white/60">
                  {pct >= 80
                    ? "Luar biasa! Pertahankan konsistensi."
                    : pct >= 60
                      ? "Bagus. Review soal yang salah untuk naik lagi."
                      : "Tetap semangat. Fokus pada pembahasan dan ulangi besok."}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Pill tone="green">{pct}% benar</Pill>
                <Pill tone="brand">{questions.length} soal</Pill>
                {timeLimitSeconds && <Pill tone="neutral">{formatTimer(timeLimitSeconds - secondsLeft)}</Pill>}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4">
            <p className="text-xs text-ink-500">
              Jawaban benar ditandai hijau. Baca pembahasan untuk setiap kesalahan.
            </p>
            <div className="flex gap-2">
              {allowRetry && (
                <button type="button" onClick={reset} className="btn-secondary">
                  <Icon name="rotate-ccw" className="h-4 w-4" />
                  Ulangi
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {questions.map((item, itemIndex) => {
            const selected = answers[item.id];
            const isCorrect = selected === item.answer;
            const selectedOption = item.options?.find((option) => option.id === selected);
            const correctOption = item.options?.find((option) => option.id === item.answer);
            const itemPassage = item.passageId
              ? READING_PASSAGE_MAP.get(item.passageId)
              : undefined;
            const itemTrack = item.audioId
              ? LISTENING_TRACK_MAP.get(item.audioId)
              : undefined;
            return (
              <div key={item.id} className="surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold",
                        isCorrect
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : "bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300",
                      )}
                    >
                      {itemIndex + 1}
                    </span>
                    <Pill tone={isCorrect ? "green" : "rose"}>
                      {isCorrect ? "Benar" : selected ? "Salah" : "Tidak dijawab"}
                    </Pill>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">
                    {item.skill}
                  </span>
                </div>
                {itemPassage && (
                  <div className="mt-3 max-h-64 overflow-y-auto rounded-xl border bg-ink-50/50 p-4 text-xs leading-6 text-ink-600 dark:bg-ink-950/30 dark:text-ink-300">
                    <p className="mb-1 font-bold text-ink-800 dark:text-ink-100">{itemPassage.title}</p>
                    {itemPassage.text.map((paragraph, pIndex) => (
                      <p key={pIndex} className="mb-2 last:mb-0">{paragraph}</p>
                    ))}
                  </div>
                )}
                {itemTrack && (
                  <div className="mt-3">
                    <ListeningPlayer
                      title={itemTrack.title}
                      transcript={itemTrack.transcript}
                      accent={itemTrack.accent}
                      allowReplay
                      showTranscript
                      compact
                    />
                  </div>
                )}
                <p className="mt-3 whitespace-pre-line text-sm font-semibold leading-6 text-ink-900 dark:text-white">
                  {item.prompt}
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <p className="text-ink-500">
                    Jawabanmu:{" "}
                    <span className={isCorrect ? "font-bold text-emerald-600" : "font-bold text-rose-600"}>
                      {selectedOption?.text ?? "—"}
                    </span>
                  </p>
                  {!isCorrect && (
                    <p className="text-ink-500">
                      Jawaban benar:{" "}
                      <span className="font-bold text-emerald-600">{correctOption?.text ?? item.answer}</span>
                    </p>
                  )}
                  <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-3 text-ink-600 dark:border-brand-900 dark:bg-brand-950/30 dark:text-ink-300">
                    <p className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                      <Icon name="lightbulb" className="h-3.5 w-3.5" />
                      Pembahasan
                    </p>
                    {item.explanation}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const answeredCount = Object.keys(answers).length;
  const selected = answers[question.id];
  const isFlagged = flagged.includes(question.id);
  const progress = percent(answeredCount, questions.length);

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_240px]">
      <div className="space-y-4">
        <div className="surface p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIndex((value) => Math.max(value - 1, 0))}
                disabled={index === 0}
                className="btn-ghost h-8 w-8 rounded-lg p-0"
                aria-label="Soal sebelumnya"
              >
                <Icon name="chevron-left" className="h-4 w-4" />
              </button>
              <span className="text-xs font-semibold text-ink-500">
                Soal {index + 1} / {questions.length}
              </span>
              <button
                type="button"
                onClick={() => setIndex((value) => Math.min(value + 1, questions.length - 1))}
                disabled={index === questions.length - 1}
                className="btn-ghost h-8 w-8 rounded-lg p-0"
                aria-label="Soal berikutnya"
              >
                <Icon name="chevron-right" className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center gap-2">
              {(timeLimitSeconds ?? 0) > 0 && (
                <span
                  className={cn(
                    "chip font-mono",
                    secondsLeft <= 60 && "border-rose-300 text-rose-600 dark:border-rose-800 dark:text-rose-300",
                  )}
                >
                  <Icon name="timer" className="h-3.5 w-3.5" />
                  {formatTimer(secondsLeft)}
                </span>
              )}
              <button
                type="button"
                onClick={() =>
                  setFlagged((value) =>
                    value.includes(question.id)
                      ? value.filter((id) => id !== question.id)
                      : [...value, question.id],
                  )
                }
                className={cn("chip", isFlagged && "border-amber-300 text-amber-700 dark:border-amber-700 dark:text-amber-300")}
              >
                <Icon name={isFlagged ? "bookmark-check" : "bookmark"} className="h-3.5 w-3.5" />
                {isFlagged ? "Ditandai" : "Tandai"}
              </button>
              <button
                type="button"
                onClick={() => setPaletteOpen((value) => !value)}
                className="chip xl:hidden"
              >
                <Icon name="grid-3x3" className="h-3.5 w-3.5" />
                Navigasi
              </button>
            </div>
          </div>
          <ProgressBar value={progress} className="mt-3 h-1.5" />
        </div>

        <div className={cn("grid gap-4", passage || track ? "lg:grid-cols-2" : "")}>
          {(passage || track) && (
            <div className="surface overflow-hidden">
              <div className="border-b bg-ink-50/70 px-4 py-3 dark:bg-ink-950/40">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
                  {passage ? "Reading Passage" : "Listening"}
                </p>
                <p className="mt-0.5 text-sm font-bold text-ink-900 dark:text-white">
                  {passage?.title ?? track?.title}
                </p>
              </div>
              {passage && (
                <div className="exam-passage max-h-[520px] overflow-y-auto p-5">
                  {passage.text.map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>
              )}
              {track && (
                <div className="space-y-3 p-4">
                  <ListeningPlayer
                    title={track.title}
                    transcript={track.transcript}
                    accent={track.accent}
                    allowReplay
                    showTranscript
                  />
                  <p className="text-[11px] leading-5 text-ink-400">
                    Tips: catat ide utama dan detail sebelum menjawab. Di ujian asli, audio hanya diputar sekali.
                  </p>
                </div>
              )}
            </div>
          )}

          <div className="surface flex flex-col p-5">
            <div className="mb-3 flex items-center justify-between">
              <Pill tone="brand">{question.skill}</Pill>
              <span className="text-[10px] font-semibold uppercase tracking-wide text-ink-400">
                Level {question.difficulty}
              </span>
            </div>
            <p className="whitespace-pre-line text-[15px] font-semibold leading-7 text-ink-900 dark:text-white">
              {question.prompt}
            </p>
            {question.instruction && (
              <p className="mt-1 text-xs text-ink-400">{question.instruction}</p>
            )}

            <div className="mt-5 space-y-2.5">
              {question.options?.map((option) => {
                const active = selected === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      setAnswers((value) => ({ ...value, [question.id]: option.id }))
                    }
                    className={cn(
                      "flex w-full items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition",
                      active
                        ? "border-brand-500 bg-brand-50/70 text-ink-900 ring-2 ring-brand-500/15 dark:bg-brand-950/30 dark:text-white"
                        : "bg-white text-ink-700 hover:border-brand-300 hover:bg-brand-50/40 dark:bg-ink-900 dark:text-ink-200 dark:hover:border-brand-700 dark:hover:bg-brand-950/20",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold",
                        active
                          ? "border-brand-500 bg-brand-500 text-white"
                          : "border-ink-300 text-ink-500 dark:border-ink-600",
                      )}
                    >
                      {option.id}
                    </span>
                    <span className="leading-6">{option.text}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-2 border-t pt-4">
              <button
                type="button"
                onClick={() => setIndex((value) => Math.max(value - 1, 0))}
                disabled={index === 0}
                className="btn-secondary"
              >
                <Icon name="arrow-left" className="h-4 w-4" />
                Sebelumnya
              </button>
              {index === questions.length - 1 ? (
                <button type="button" onClick={handleFinish} className="btn-primary">
                  Selesai & lihat hasil
                  <Icon name="check-circle" className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIndex((value) => Math.min(value + 1, questions.length - 1))}
                  className="btn-primary"
                >
                  Berikutnya
                  <Icon name="arrow-right" className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <aside className={cn("space-y-3", !paletteOpen && "hidden xl:block")}>
        <div className="surface p-4">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold text-ink-800 dark:text-ink-100">Navigasi soal</p>
            <span className="text-[10px] text-ink-400">{answeredCount}/{questions.length}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {questions.map((item, itemIndex) => {
              const isAnswered = Boolean(answers[item.id]);
              const isMarked = flagged.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(itemIndex)}
                  className={cn(
                    "relative flex h-8 items-center justify-center rounded-lg text-[11px] font-bold transition",
                    itemIndex === index
                      ? "bg-brand-600 text-white"
                      : isAnswered
                        ? "bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300"
                        : "bg-ink-100 text-ink-500 hover:bg-ink-200 dark:bg-ink-800 dark:text-ink-300 dark:hover:bg-ink-700",
                  )}
                >
                  {itemIndex + 1}
                  {isMarked && (
                    <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
        <div className="surface p-4">
          <p className="text-xs font-bold text-ink-800 dark:text-ink-100">Status</p>
          <div className="mt-2 space-y-1.5 text-[11px] text-ink-500">
            <p className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-brand-500" /> Sedang dibuka
            </p>
            <p className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-sm bg-brand-100 dark:bg-brand-950" /> Sudah dijawab
            </p>
            <p className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Ditandai
            </p>
          </div>
          <button type="button" onClick={handleFinish} className="btn-primary mt-4 w-full py-2 text-xs">
            <Icon name="check-circle" className="h-3.5 w-3.5" />
            Selesaikan sesi
          </button>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[11px] leading-5 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
          <Icon name="lightbulb" className="mb-1 h-3.5 w-3.5" />
          Kerjakan tanpa membuka kamus dulu. Baru review setelah selesai.
        </div>
      </aside>
    </div>
  );
}
