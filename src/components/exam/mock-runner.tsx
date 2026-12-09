"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type {
  AiFeedback,
  MockAttempt,
  MockResult,
  MockSection,
  MockTest,
  SpeakingSubmission,
  WritingSubmission,
} from "@/lib/types";
import { useApp } from "@/components/providers/app-provider";
import { scoreMock } from "@/lib/scoring";
import { countWords, formatTimer, percent, uid } from "@/lib/utils";
import { EXAMS } from "@/lib/constants";
import { READING_PASSAGE_MAP } from "@/data/reading-passages";
import { LISTENING_TRACK_MAP } from "@/data/listening";
import { getMockQuestionCount } from "@/data/mocks";
import { ListeningPlayer } from "./listening-player";
import { WritingTaskPanel } from "./writing-task-panel";
import { SpeakingTaskPanel } from "./speaking-task-panel";
import { MockResultView } from "./mock-result-view";
import { Icon } from "@/components/ui/icon";
import { Pill, ProgressBar } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

type Phase = "intro" | "running" | "result";

interface SavedState {
  sectionIndex: number;
  itemIndex: number;
  taskIndex: number;
  answers: Record<string, string>;
  flagged: string[];
  completedSections: string[];
  writing: Record<string, WritingSubmission>;
  speaking: Record<string, SpeakingSubmission>;
  secondsLeft: number;
  startedAt: string;
  attemptId: string;
  savedAt: string;
}

export function MockRunner({ mock }: { mock: MockTest }) {
  const { settings, addAttempt, logStudy } = useApp();
  const exam = EXAMS[mock.exam];
  const autosaveKey = `linguaprep.mock.${mock.id}`;

  const [phase, setPhase] = useState<Phase>("intro");
  const [sectionIndex, setSectionIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(0);
  const [taskIndex, setTaskIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<string[]>([]);
  const [completedSections, setCompletedSections] = useState<string[]>([]);
  const [writing, setWriting] = useState<Record<string, WritingSubmission>>({});
  const [speaking, setSpeaking] = useState<Record<string, SpeakingSubmission>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState("");
  const [attemptId, setAttemptId] = useState(uid("mock"));
  const [attempt, setAttempt] = useState<MockAttempt | null>(null);
  const [result, setResult] = useState<MockResult | null>(null);
  const [saved, setSaved] = useState<SavedState | null>(null);
  const [playedAudios, setPlayedAudios] = useState<string[]>([]);
  const [confirmKind, setConfirmKind] = useState<"next" | "finish" | null>(null);

  const section = mock.sections[sectionIndex];
  const isLastSection = sectionIndex === mock.sections.length - 1;

  const sectionItems = useMemo(() => {
    if (!section?.groups) return [];
    return section.groups.flatMap((group) =>
      group.questions.map((question) => ({ group, question })),
    );
  }, [section]);

  const currentItem = sectionItems[itemIndex];
  const taskList = section?.writingTasks ?? section?.speakingTasks ?? [];
  const currentTask = taskList[taskIndex];

  const answeredInSection = sectionItems.filter(
    (item) => answers[item.question.id],
  ).length;

  const completedTasks = taskList.filter((task) => {
    if (section?.writingTasks) {
      return Boolean(writing[task.id]?.text.trim());
    }
    return Boolean(speaking[task.id]);
  }).length;

  const sectionProgress = section?.groups
    ? percent(answeredInSection, sectionItems.length)
    : percent(completedTasks, taskList.length);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(autosaveKey);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedState;
        if (parsed.sectionIndex < mock.sections.length) setSaved(parsed);
      }
    } catch {
      // ignore corrupt autosave
    }
  }, [autosaveKey, mock.sections.length]);

  useEffect(() => {
    if (phase !== "running") return;
    const state: SavedState = {
      sectionIndex,
      itemIndex,
      taskIndex,
      answers,
      flagged,
      completedSections,
      writing,
      speaking,
      secondsLeft,
      startedAt,
      attemptId,
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(autosaveKey, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [
    phase,
    sectionIndex,
    itemIndex,
    taskIndex,
    answers,
    flagged,
    completedSections,
    writing,
    speaking,
    secondsLeft,
    startedAt,
    attemptId,
    autosaveKey,
  ]);

  useEffect(() => {
    if (phase !== "running" || !section) return;
    if (secondsLeft <= 0) {
      advanceSection();
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft, section]);

  function startFresh() {
    localStorage.removeItem(autosaveKey);
    setSaved(null);
    setSectionIndex(0);
    setItemIndex(0);
    setTaskIndex(0);
    setAnswers({});
    setFlagged([]);
    setCompletedSections([]);
    setWriting({});
    setSpeaking({});
    setAttempt(null);
    setResult(null);
    setPlayedAudios([]);
    setAttemptId(uid("mock"));
    setStartedAt(new Date().toISOString());
    setSecondsLeft(mock.sections[0].durationMinutes * 60);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resumeSaved() {
    if (!saved) return;
    setSectionIndex(saved.sectionIndex);
    setItemIndex(saved.itemIndex);
    setTaskIndex(saved.taskIndex);
    setAnswers(saved.answers);
    setFlagged(saved.flagged);
    setCompletedSections(saved.completedSections ?? []);
    setWriting(saved.writing);
    setSpeaking(saved.speaking);
    setSecondsLeft(saved.secondsLeft);
    setStartedAt(saved.startedAt);
    setAttemptId(saved.attemptId);
    setPhase("running");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function advanceSection() {
    setConfirmKind(null);
    if (isLastSection) {
      finish();
      return;
    }
    if (section) {
      setCompletedSections((previous) =>
        previous.includes(section.id) ? previous : [...previous, section.id],
      );
    }
    const nextIndex = sectionIndex + 1;
    setSectionIndex(nextIndex);
    setItemIndex(0);
    setTaskIndex(0);
    setSecondsLeft(mock.sections[nextIndex].durationMinutes * 60);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function finish() {
    const completedAt = new Date().toISOString();
    const markedSections = section
      ? Array.from(new Set([...completedSections, section.id]))
      : completedSections;
    setCompletedSections(markedSections);
    const attemptData: MockAttempt = {
      id: attemptId,
      mockId: mock.id,
      exam: mock.exam,
      startedAt: startedAt || completedAt,
      completedAt,
      answers,
      flagged,
      completedSections: markedSections,
      writing,
      speaking,
    };
    const scored = scoreMock(mock, attemptData);
    attemptData.result = scored;
    const elapsed = Math.max(
      1,
      Math.round((Date.now() - new Date(attemptData.startedAt).getTime()) / 60000),
    );
    addAttempt(attemptData);
    logStudy(
      Math.min(elapsed, mock.totalMinutes + 45),
      Object.keys(answers).length,
      0,
    );
    setAttempt(attemptData);
    setResult(scored);
    setPhase("result");
    localStorage.removeItem(autosaveKey);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function requestSubmit() {
    setConfirmKind(isLastSection ? "finish" : "next");
  }

  function confirmSubmit() {
    const kind = confirmKind;
    setConfirmKind(null);
    if (kind === "finish") finish();
    else if (kind === "next") advanceSection();
  }

  if (phase === "result" && attempt && result) {
    return (
      <MockResultView
        mock={mock}
        attempt={attempt}
        result={result}
        onRestart={startFresh}
      />
    );
  }

  if (phase === "intro") {
    const total = getMockQuestionCount(mock);
    return (
      <div className="min-h-screen bg-[rgb(var(--bg))]">
        <header className="border-b bg-white/80 backdrop-blur dark:bg-ink-900/80">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <Link href="/mock" className="flex items-center gap-2 text-sm font-semibold text-ink-600 hover:text-brand-600 dark:text-ink-300">
              <Icon name="arrow-left" className="h-4 w-4" />
              Kembali ke simulasi
            </Link>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-400">
              LinguaPrep Mock
            </span>
          </div>
        </header>

        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
          <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${mock.accent} p-6 text-white shadow-soft sm:p-10`}>
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/15 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold">
                <Icon name="timer" className="h-3.5 w-3.5" />
                {exam.name} · {mock.totalMinutes} menit
              </span>
              <h1 className="mt-4 text-balance font-display text-3xl font-bold leading-tight sm:text-4xl">
                {mock.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">{mock.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">{total} item</span>
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">{mock.sections.length} section</span>
                <span className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold">
                  {settings.geminiKey ? "AI feedback aktif" : "AI feedback opsional"}
                </span>
              </div>
            </div>
          </div>

          {saved && (
            <div className="mt-5 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 dark:border-brand-800 dark:bg-brand-950/30">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 dark:bg-ink-900 dark:text-brand-300">
                    <Icon name="rotate-ccw" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-ink-900 dark:text-white">Ada progres tersimpan</p>
                    <p className="text-[11px] text-ink-500 dark:text-ink-400">
                      Section {saved.sectionIndex + 1} · {saved.savedAt ? new Date(saved.savedAt).toLocaleString("id-ID") : ""}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={startFresh} className="btn-secondary py-2 text-xs">
                    Mulai baru
                  </button>
                  <button type="button" onClick={resumeSaved} className="btn-primary py-2 text-xs">
                    Lanjutkan
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_300px]">
            <div className="space-y-3">
              {mock.sections.map((item, index) => {
                const questionCount =
                  item.groups?.reduce((sum, group) => sum + group.questions.length, 0) ?? 0;
                const tasks =
                  (item.writingTasks?.length ?? 0) + (item.speakingTasks?.length ?? 0);
                return (
                  <div key={item.id} className="surface flex items-center gap-3 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 font-display text-sm font-bold text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-ink-900 dark:text-white">{item.title}</p>
                      <p className="mt-0.5 text-[11px] text-ink-400">
                        {questionCount + tasks} item · {item.durationMinutes} menit
                      </p>
                    </div>
                    <Pill tone="neutral">{item.skill}</Pill>
                  </div>
                );
              })}
            </div>

            <aside className="space-y-4">
              <div className="surface p-5">
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Sebelum mulai</h2>
                <ul className="mt-3 space-y-2.5 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                  {[
                    "Kerjakan di tempat tenang dan pastikan koneksi stabil.",
                    "Timer berjalan per section dan tidak bisa dijeda.",
                    "Gunakan flag untuk menandai soal yang ragu.",
                    "Audio listening diputar satu kali; siapkan catatan.",
                    "Writing dan speaking bisa dinilai AI setelah dijawab.",
                  ].map((tip) => (
                    <li key={tip} className="flex gap-2">
                      <Icon name="check-circle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink-500 dark:text-ink-400">API key AI</span>
                  <Pill tone={settings.geminiKey ? "green" : "amber"}>
                    {settings.geminiKey ? "Aktif" : "Belum diisi"}
                  </Pill>
                </div>
                <p className="mt-2 text-[11px] leading-5 text-ink-400">
                  Tanpa API key, writing dan speaking tetap bisa dikerjakan dan dinilai dengan rubrik lokal.
                </p>
                {!settings.geminiKey && (
                  <Link href="/settings" className="btn-secondary mt-3 w-full py-2 text-xs">
                    <Icon name="key" className="h-3.5 w-3.5" />
                    Atur API key
                  </Link>
                )}
              </div>
              <button type="button" onClick={startFresh} className="btn-primary w-full py-3">
                <Icon name="play" className="h-4 w-4" />
                Mulai simulasi
              </button>
              <p className="text-center text-[10px] leading-5 text-ink-400">
                Dengan memulai, kamu setuju bahwa ini adalah simulasi independen, bukan ujian resmi.
              </p>
            </aside>
          </div>
        </main>
      </div>
    );
  }

  if (!section) return null;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] pb-10">
      <header className="sticky top-0 z-40 border-b bg-white/92 backdrop-blur-xl dark:bg-ink-900/92">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => {
              if (window.confirm("Keluar dari simulasi? Progres tersimpan dan bisa dilanjutkan nanti.")) {
                window.location.href = "/mock";
              }
            }}
            className="btn-ghost h-9 w-9 rounded-xl p-0"
            aria-label="Keluar"
          >
            <Icon name="x" className="h-4 w-4" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink-400">
              {exam.shortName} · Section {sectionIndex + 1}/{mock.sections.length}
            </p>
            <h1 className="truncate font-display text-base font-bold text-ink-900 dark:text-white">
              {section.title}
            </h1>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Pill tone="neutral">{answeredInSection + completedTasks}/{sectionItems.length + taskList.length}</Pill>
          </div>
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-xl border px-3 py-2 font-mono text-sm font-bold",
              secondsLeft <= 60
                ? "border-rose-300 bg-rose-50 text-rose-600 dark:border-rose-800 dark:bg-rose-950/30 dark:text-rose-300"
                : "bg-ink-50 text-ink-800 dark:bg-ink-950/40 dark:text-ink-100",
            )}
          >
            <Icon name="timer" className="h-4 w-4" />
            {formatTimer(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={requestSubmit}
            className="btn-primary h-9 w-9 rounded-xl p-0 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5"
            aria-label="Kumpulkan section"
          >
            <Icon name="check-circle" className="h-4 w-4" />
            <span className="hidden sm:inline">Kumpulkan</span>
          </button>
        </div>
        <div className="h-1 bg-ink-100 dark:bg-ink-800">
          <div
            className="h-full bg-gradient-to-r from-brand-500 to-violet-500 transition-all"
            style={{ width: `${sectionProgress}%` }}
          />
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
        <div className="mb-4 rounded-xl border bg-white p-3 text-[11px] leading-5 text-ink-500 dark:bg-ink-900 dark:text-ink-400">
          <Icon name="info" className="mr-1 inline h-3.5 w-3.5 text-brand-500" />
          {section.instructions}
        </div>

        <div className="grid gap-5 xl:grid-cols-[1fr_250px]">
          <div className="space-y-4">
            {section.groups && currentItem && (
              <div
                className={cn(
                  "grid gap-4",
                  (currentItem.group.passageId || currentItem.group.audioId) && "lg:grid-cols-2",
                )}
              >
                {(currentItem.group.passageId || currentItem.group.audioId) && (
                  <div className="surface overflow-hidden">
                    <div className="border-b bg-ink-50/70 px-4 py-3 dark:bg-ink-950/40">
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-400">
                        {currentItem.group.passageId ? "Reading Passage" : "Listening"}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-ink-900 dark:text-white">
                        {currentItem.group.title ??
                          (currentItem.group.passageId
                            ? READING_PASSAGE_MAP.get(currentItem.group.passageId)?.title
                            : LISTENING_TRACK_MAP.get(currentItem.group.audioId ?? "")?.title)}
                      </p>
                    </div>
                    {currentItem.group.passageId && (
                      <div className="exam-passage max-h-[540px] overflow-y-auto p-5">
                        {READING_PASSAGE_MAP.get(currentItem.group.passageId)?.text.map(
                          (paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                          ),
                        )}
                      </div>
                    )}
                    {currentItem.group.audioId && (
                      <div className="p-4">
                        {(() => {
                          const track = LISTENING_TRACK_MAP.get(currentItem.group.audioId!);
                          if (!track) return null;
                          return (
                            <ListeningPlayer
                              title={track.title}
                              transcript={track.transcript}
                              accent={track.accent}
                              allowReplay={false}
                              showTranscript={false}
                              initialPlayed={playedAudios.includes(track.id)}
                              onFirstPlay={() =>
                                setPlayedAudios((value) =>
                                  value.includes(track.id) ? value : [...value, track.id],
                                )
                              }
                            />
                          );
                        })()}
                      </div>
                    )}
                  </div>
                )}

                <div className="surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white">
                        {itemIndex + 1}
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                        dari {sectionItems.length} soal
                      </span>
                      <Pill tone="neutral">{currentItem.question.skill}</Pill>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setFlagged((value) =>
                          value.includes(currentItem.question.id)
                            ? value.filter((id) => id !== currentItem.question.id)
                            : [...value, currentItem.question.id],
                        )
                      }
                      className={cn(
                        "chip",
                        flagged.includes(currentItem.question.id) &&
                          "border-amber-300 text-amber-700 dark:border-amber-700 dark:text-amber-300",
                      )}
                    >
                      <Icon
                        name={flagged.includes(currentItem.question.id) ? "bookmark-check" : "bookmark"}
                        className="h-3.5 w-3.5"
                      />
                      {flagged.includes(currentItem.question.id) ? "Ditandai" : "Tandai"}
                    </button>
                  </div>

                  <p className="mt-4 whitespace-pre-line text-[15px] font-semibold leading-7 text-ink-900 dark:text-white">
                    {currentItem.question.prompt}
                  </p>
                  {currentItem.question.instruction && (
                    <p className="mt-1 text-xs text-ink-400">{currentItem.question.instruction}</p>
                  )}

                  <div className="mt-5 space-y-2.5">
                    {currentItem.question.options?.map((option) => {
                      const active = answers[currentItem.question.id] === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setAnswers((value) => ({
                              ...value,
                              [currentItem.question.id]: option.id,
                            }))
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

                  <div className="mt-5 flex items-center justify-between gap-2 border-t pt-4">
                    <button
                      type="button"
                      onClick={() => setItemIndex((value) => Math.max(value - 1, 0))}
                      disabled={itemIndex === 0}
                      className="btn-secondary"
                    >
                      <Icon name="arrow-left" className="h-4 w-4" />
                      Sebelumnya
                    </button>
                    <div className="flex gap-2">
                      {itemIndex < sectionItems.length - 1 ? (
                        <button
                          type="button"
                          onClick={() =>
                            setItemIndex((value) =>
                              Math.min(value + 1, sectionItems.length - 1),
                            )
                          }
                          className="btn-primary"
                        >
                          Berikutnya
                          <Icon name="arrow-right" className="h-4 w-4" />
                        </button>
                      ) : (
                        <button type="button" onClick={requestSubmit} className="btn-primary">
                          Kumpulkan section
                          <Icon name="check-circle" className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {section.writingTasks && currentTask && "prompt" in currentTask && (
              <>
                <div className="flex flex-wrap gap-2">
                  {section.writingTasks.map((task, index) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => setTaskIndex(index)}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-xs font-semibold transition",
                        index === taskIndex
                          ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                          : "bg-white text-ink-500 hover:border-brand-300 dark:bg-ink-900",
                      )}
                    >
                      {task.title}
                    </button>
                  ))}
                </div>
                <WritingTaskPanel
                  task={section.writingTasks[taskIndex]}
                  exam={mock.exam}
                  text={writing[section.writingTasks[taskIndex].id]?.text ?? ""}
                  onChange={(text) => {
                    const taskId = section.writingTasks![taskIndex].id;
                    setWriting((prev) => ({
                      ...prev,
                      [taskId]: {
                        taskId,
                        text,
                        wordCount: countWords(text),
                        feedback: prev[taskId]?.feedback,
                      },
                    }));
                  }}
                  feedback={writing[section.writingTasks[taskIndex].id]?.feedback}
                  onFeedback={(feedback: AiFeedback) => {
                    const taskId = section.writingTasks![taskIndex].id;
                    setWriting((prev) => ({
                      ...prev,
                      [taskId]: {
                        ...(prev[taskId] ?? { taskId, text: "", wordCount: 0 }),
                        feedback,
                        completedAt: new Date().toISOString(),
                      },
                    }));
                  }}
                />
              </>
            )}

            {section.speakingTasks && currentTask && "responseSeconds" in currentTask && (
              <>
                <div className="flex flex-wrap gap-2">
                  {section.speakingTasks.map((task, index) => (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => setTaskIndex(index)}
                      className={cn(
                        "rounded-xl border px-3 py-2 text-xs font-semibold transition",
                        index === taskIndex
                          ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                          : "bg-white text-ink-500 hover:border-brand-300 dark:bg-ink-900",
                      )}
                    >
                      {task.title}
                    </button>
                  ))}
                </div>
                <SpeakingTaskPanel
                  task={section.speakingTasks[taskIndex]}
                  exam={mock.exam}
                  submission={speaking[section.speakingTasks[taskIndex].id]}
                  onSubmission={(submission) =>
                    setSpeaking((prev) => ({
                      ...prev,
                      [submission.taskId]: submission,
                    }))
                  }
                />
              </>
            )}
          </div>

          <aside className="space-y-3">
            {section.groups && (
              <div className="surface p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold text-ink-800 dark:text-ink-100">Navigasi soal</p>
                  <span className="text-[10px] text-ink-400">{answeredInSection}/{sectionItems.length}</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {sectionItems.map((item, index) => {
                    const answered = Boolean(answers[item.question.id]);
                    const marked = flagged.includes(item.question.id);
                    return (
                      <button
                        key={item.question.id}
                        type="button"
                        onClick={() => setItemIndex(index)}
                        className={cn(
                          "relative flex h-8 items-center justify-center rounded-lg text-[11px] font-bold transition",
                          index === itemIndex
                            ? "bg-brand-600 text-white"
                            : answered
                              ? "bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300"
                              : "bg-ink-100 text-ink-500 hover:bg-ink-200 dark:bg-ink-800 dark:text-ink-300 dark:hover:bg-ink-700",
                        )}
                      >
                        {index + 1}
                        {marked && (
                          <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-amber-400" />
                        )}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 space-y-1.5 text-[10px] text-ink-400">
                  <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-sm bg-brand-500" /> Sedang dibuka</p>
                  <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-sm bg-brand-100 dark:bg-brand-950" /> Sudah dijawab</p>
                  <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-400" /> Ditandai</p>
                </div>
              </div>
            )}

            {taskList.length > 0 && (
              <div className="surface p-4">
                <p className="text-xs font-bold text-ink-800 dark:text-ink-100">Task dalam section</p>
                <div className="mt-2 space-y-1.5">
                  {taskList.map((task, index) => {
                    const done = section.writingTasks
                      ? Boolean(writing[task.id]?.text.trim())
                      : Boolean(speaking[task.id]);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => setTaskIndex(index)}
                        className={cn(
                          "flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[11px] font-semibold transition",
                          index === taskIndex
                            ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                            : "text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800",
                        )}
                      >
                        <Icon
                          name={done ? "check-circle" : "circle"}
                          className={cn("h-3.5 w-3.5", done ? "text-emerald-500" : "text-ink-300")}
                        />
                        <span className="flex-1 truncate">{task.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[10px] leading-5 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
              <Icon name="info" className="mb-1 h-3.5 w-3.5" />
              Timer section terus berjalan. Kumpulkan sebelum waktu habis.
            </div>

            <button type="button" onClick={requestSubmit} className="btn-primary w-full">
              <Icon name="check-circle" className="h-4 w-4" />
              Kumpulkan section
            </button>
          </aside>
        </div>
      </main>

      {confirmKind && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border bg-white p-5 shadow-soft dark:bg-ink-900">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-300">
                <Icon name="alert-triangle" className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink-900 dark:text-white">
                  {confirmKind === "finish" ? "Selesaikan simulasi?" : "Kumpulkan section ini?"}
                </h3>
                <p className="mt-1 text-xs leading-5 text-ink-500 dark:text-ink-400">
                  {confirmKind === "finish"
                    ? "Kamu tidak bisa kembali setelah hasil dihitung. Pastikan semua jawaban sudah diperiksa."
                    : `Setelah dikumpulkan, kamu tidak bisa kembali ke section ${section.title}.`}
                </p>
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmKind(null)} className="btn-secondary">
                Batal
              </button>
              <button type="button" onClick={confirmSubmit} className="btn-primary">
                {confirmKind === "finish" ? "Ya, selesaikan" : "Ya, lanjut"}
                <Icon name="arrow-right" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
