"use client";

import { useEffect, useRef, useState } from "react";
import type { AiFeedback, ExamId, SpeakingSubmission, SpeakingTask } from "@/lib/types";
import { useApp } from "@/components/providers/app-provider";
import { evaluateSpeaking } from "@/lib/ai";
import { formatTimer } from "@/lib/utils";
import { READING_PASSAGE_MAP } from "@/data/reading-passages";
import { LISTENING_TRACK_MAP } from "@/data/listening";
import { ListeningPlayer } from "./listening-player";
import { FeedbackCard } from "./feedback-card";
import { Icon } from "@/components/ui/icon";
import { Pill, ProgressBar } from "@/components/ui/primitives";

export function SpeakingTaskPanel({
  task,
  exam,
  submission,
  onSubmission,
}: {
  task: SpeakingTask;
  exam: ExamId;
  submission?: SpeakingSubmission;
  onSubmission: (submission: SpeakingSubmission) => void;
}) {
  const { settings } = useApp();
  const [prepLeft, setPrepLeft] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [duration, setDuration] = useState(submission?.durationSeconds ?? 0);
  const [transcript, setTranscript] = useState(submission?.transcript ?? "");
  const [feedback, setFeedback] = useState<AiFeedback | undefined>(submission?.feedback);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showSample, setShowSample] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const startedAtRef = useRef<number>(0);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const passage = task.passageId ? READING_PASSAGE_MAP.get(task.passageId) : undefined;
  const track = task.audioId ? LISTENING_TRACK_MAP.get(task.audioId) : undefined;

  useEffect(() => {
    setPrepLeft(null);
    setRecording(false);
    setRecordSeconds(0);
    setAudioUrl(null);
    setAudioBlob(null);
    setDuration(submission?.durationSeconds ?? 0);
    setTranscript(submission?.transcript ?? "");
    setFeedback(submission?.feedback);
    setError(null);
    return () => {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      window.speechSynthesis?.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task.id]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  useEffect(() => {
    if (prepLeft === null || prepLeft <= 0) return;
    const timer = window.setTimeout(() => setPrepLeft((value) => (value ?? 1) - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [prepLeft]);

  useEffect(() => {
    if (feedback) {
      feedbackRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [feedback]);

  useEffect(() => {
    if (prepLeft === 0 && !recording && !audioUrl) {
      setPrepLeft(null);
      startRecording();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prepLeft]);

  useEffect(() => {
    if (!recording) return;
    const timer = window.setTimeout(() => setRecordSeconds((value) => value + 1), 1000);
    return () => window.clearTimeout(timer);
  }, [recording, recordSeconds]);

  useEffect(() => {
    if (recording && recordSeconds >= task.responseSeconds) {
      stopRecording();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recording, recordSeconds]);

  async function startRecording() {
    setError(null);
    setAudioUrl(null);
    setAudioBlob(null);
    setFeedback(undefined);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        const elapsed = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        setDuration(elapsed);
        onSubmission({
          taskId: task.id,
          durationSeconds: elapsed,
          transcript: transcript || undefined,
          completedAt: new Date().toISOString(),
        });
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };
      startedAtRef.current = Date.now();
      recorder.start();
      setRecordSeconds(0);
      setRecording(true);
    } catch {
      setError(
        "Tidak bisa mengakses mikrofon. Izinkan akses mikrofon di browser, atau gunakan transkrip manual.",
      );
      setRecording(false);
    }
  }

  function stopRecording() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setRecording(false);
  }

  async function handleEvaluate() {
    setLoading(true);
    setError(null);
    try {
      const result = await evaluateSpeaking({
        exam,
        task,
        audioBlob,
        transcript: transcript || undefined,
        durationSeconds: duration,
        apiKey: settings.geminiKey,
        model: settings.geminiModel,
        allowAudio: settings.allowAudioToAi,
      });
      setFeedback(result);
      if (result.transcript) setTranscript(result.transcript);
      onSubmission({
        taskId: task.id,
        durationSeconds: duration,
        transcript: result.transcript ?? transcript,
        feedback: result,
        completedAt: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  }

  const canEvaluate = (audioBlob || transcript.trim().length > 20) && !loading;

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
              allowReplay
              showTranscript={false}
            />
          )}
        </div>
      )}

      <div className="surface p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <Pill tone="violet">{task.title}</Pill>
            <p className="mt-2 whitespace-pre-line text-sm font-semibold leading-6 text-ink-900 dark:text-white">
              {task.prompt}
            </p>
          </div>
          <div className="rounded-xl border bg-ink-50/60 px-3 py-2 text-center dark:bg-ink-950/30">
            <p className="text-[9px] font-bold uppercase tracking-wider text-ink-400">Persiapan</p>
            <p className="font-display text-lg font-bold text-ink-900 dark:text-white">
              {task.prepSeconds > 0 ? `${task.prepSeconds}s` : "—"}
            </p>
            <p className="text-[9px] text-ink-400">respons {task.responseSeconds}s</p>
          </div>
        </div>

        <div className="mt-4 rounded-xl border bg-ink-950 p-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full ${recording ? "animate-pulse bg-rose-500" : "bg-white/10"}`}>
                <Icon name={recording ? "mic" : "mic"} className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold">
                  {recording
                    ? "Sedang merekam..."
                    : prepLeft !== null
                      ? `Persiapan: ${prepLeft} detik`
                      : audioUrl
                        ? "Rekaman siap"
                        : "Siap merekam"}
                </p>
                <p className="text-[10px] text-white/45">
                  {recording
                    ? `${formatTimer(recordSeconds)} / ${formatTimer(task.responseSeconds)}`
                    : "Gunakan mikrofon yang jelas dan ruangan tenang."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {!recording && !audioUrl && (
                <button
                  type="button"
                  onClick={() => {
                    if (task.prepSeconds > 0) setPrepLeft(task.prepSeconds);
                    else startRecording();
                  }}
                  className="btn bg-white text-ink-900 hover:bg-white/90"
                >
                  <Icon name="play" className="h-4 w-4" />
                  {task.prepSeconds > 0 ? "Mulai persiapan" : "Mulai rekam"}
                </button>
              )}
              {recording && (
                <button type="button" onClick={stopRecording} className="btn-danger">
                  <Icon name="square" className="h-4 w-4" />
                  Stop
                </button>
              )}
              {audioUrl && !recording && (
                <button
                  type="button"
                  onClick={startRecording}
                  className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10"
                >
                  <Icon name="rotate-ccw" className="h-4 w-4" />
                  Rekam ulang
                </button>
              )}
            </div>
          </div>
          {recording && (
            <div className="mt-3">
              <ProgressBar
                value={recordSeconds}
                max={task.responseSeconds}
                className="h-1.5 bg-white/10"
                barClassName="bg-rose-400"
              />
              <div className="mt-2 flex h-8 items-end justify-center gap-1">
                {Array.from({ length: 28 }).map((_, index) => (
                  <span
                    key={index}
                    className="w-1 animate-pulse-soft rounded-full bg-rose-400/80"
                    style={{
                      height: `${6 + Math.abs(Math.sin((index + recordSeconds) * 1.4)) * 22}px`,
                      animationDelay: `${index * 45}ms`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {audioUrl && (
          <div className="mt-3 rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-ink-400">
              Rekaman ({duration} detik)
            </p>
            <audio controls src={audioUrl} className="w-full" />
          </div>
        )}

        <div className="mt-4">
          <label className="label text-xs">
            Transkrip (opsional, membantu penilaian lokal)
          </label>
          <textarea
            value={transcript}
            onChange={(event) => setTranscript(event.target.value)}
            placeholder="Tulis atau tempel transkrip jawabanmu di sini..."
            rows={4}
            className="input resize-y text-sm leading-6"
          />
        </div>

        {error && (
          <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
            {error}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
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
            disabled={!canEvaluate}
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
