"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ExamId, Question, Skill } from "@/lib/types";
import { useApp } from "@/components/providers/app-provider";
import { generateQuestions } from "@/lib/ai";
import { PracticeSession } from "@/components/practice/practice-session";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

function asQuestion(value: unknown): Question | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Partial<Question>;
  if (
    typeof data.id === "string" &&
    typeof data.prompt === "string" &&
    Array.isArray(data.options) &&
    typeof data.answer === "string" &&
    typeof data.skill === "string"
  ) {
    return data as Question;
  }
  return null;
}

export default function StudioPage() {
  const { hydrated, settings, savedQuestions, saveQuestion, removeSavedQuestion } = useApp();
  const [exam, setExam] = useState<ExamId>("toefl-ibt");
  const [skill, setSkill] = useState<Skill>("reading");
  const [difficulty, setDifficulty] = useState<1 | 2 | 3>(2);
  const [count, setCount] = useState(5);
  const [topic, setTopic] = useState("");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<Question[]>([]);
  const [session, setSession] = useState<Question[] | null>(null);

  const stored = useMemo(
    () => savedQuestions.map(asQuestion).filter((item): item is Question => item !== null),
    [savedQuestions],
  );

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  if (session) {
    return (
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-600 dark:text-brand-300">
              AI Question Studio
            </p>
            <h1 className="font-display text-xl font-bold text-ink-900 dark:text-white">
              Latihan soal AI · {session.length} soal
            </h1>
          </div>
          <button type="button" onClick={() => setSession(null)} className="btn-secondary">
            <Icon name="arrow-left" className="h-4 w-4" />
            Kembali
          </button>
        </div>
        <PracticeSession
          questions={session}
          title="Soal buatan AI"
          description="Soal ini dibuat oleh Gemini dan sudah lolos validasi dasar. Gunakan sebagai latihan tambahan."
          timeLimitSeconds={session.length * 60}
        />
      </div>
    );
  }

  const generate = async () => {
    setGenerating(true);
    setError(null);
    setGenerated([]);
    try {
      const questions = await generateQuestions({
        apiKey: settings.geminiKey,
        model: settings.geminiModel,
        exam,
        skill,
        difficulty,
        count,
        topic,
      });
      setGenerated(questions);
      questions.forEach((question) => saveQuestion(question));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Gagal membuat soal.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="AI Question Studio"
        title="Buat soal latihan tanpa batas"
        description="Pilih ujian, skill, topik, dan jumlah soal. Gemini akan membuat soal original, lalu kamu bisa langsung melatihnya."
        actions={
          <Link href="/settings" className="btn-secondary">
            <Icon name="key" className="h-4 w-4" />
            {settings.geminiKey ? "Pengaturan AI" : "Atur API key"}
          </Link>
        }
      />

      {!settings.geminiKey && (
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-6 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
          <Icon name="info" className="mr-1 inline h-4 w-4" />
          AI Studio membutuhkan API key Google Gemini. Tambahkan key di Pengaturan, lalu kembali ke halaman ini.
          Tanpa key, kamu tetap bisa memakai bank soal bawaan di halaman Latihan.
        </div>
      )}

      <div className="grid gap-5 xl:grid-cols-[340px_1fr]">
        <aside className="surface h-fit p-5">
          <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Buat soal baru</h2>
          <div className="mt-4 space-y-4">
            <div>
              <label className="label text-xs">Ujian</label>
              <select value={exam} onChange={(event) => setExam(event.target.value as ExamId)} className="input text-sm">
                <option value="toefl-ibt">TOEFL iBT</option>
                <option value="toefl-itp">TOEFL ITP</option>
                <option value="ielts">IELTS Academic</option>
              </select>
            </div>
            <div>
              <label className="label text-xs">Skill</label>
              <select value={skill} onChange={(event) => setSkill(event.target.value as Skill)} className="input text-sm">
                <option value="reading">Reading</option>
                <option value="listening">Listening</option>
                <option value="grammar">Grammar / Structure</option>
                <option value="vocabulary">Vocabulary</option>
                <option value="writing">Writing</option>
                <option value="speaking">Speaking</option>
              </select>
            </div>
            <div>
              <label className="label text-xs">Topik</label>
              <input
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="Contoh: climate change, education, urban life"
                className="input text-sm"
              />
            </div>
            <div>
              <label className="label text-xs">Kesulitan</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 1 as const, label: "Mudah" },
                  { value: 2 as const, label: "Sedang" },
                  { value: 3 as const, label: "Sulit" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setDifficulty(item.value)}
                    className={cn(
                      "rounded-lg border px-2 py-2 text-xs font-semibold transition",
                      difficulty === item.value
                        ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                        : "text-ink-500 hover:border-brand-300 dark:text-ink-400",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label text-xs">Jumlah soal</label>
              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 20].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setCount(value)}
                    className={cn(
                      "rounded-lg border px-2 py-2 text-xs font-semibold transition",
                      count === value
                        ? "border-brand-500 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                        : "text-ink-500 hover:border-brand-300 dark:text-ink-400",
                    )}
                  >
                    {value}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={generate}
              disabled={generating || !settings.geminiKey}
              className="btn-primary w-full py-3"
            >
              <Icon name={generating ? "loader-2" : "wand-2"} className={cn("h-4 w-4", generating && "animate-spin")} />
              {generating ? "Membuat soal..." : "Generate soal"}
            </button>
            <p className="text-[10px] leading-5 text-ink-400">
              Soal AI bersifat latihan tambahan. Selalu cek pembahasan dan gunakan pertimbanganmu.
            </p>
          </div>
        </aside>

        <div className="space-y-5">
          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs leading-6 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
              <Icon name="alert-triangle" className="mr-1 inline h-4 w-4" />
              {error}
            </div>
          )}

          {generating && (
            <div className="surface flex flex-col items-center justify-center p-10 text-center">
              <Icon name="loader-2" className="h-8 w-8 animate-spin text-brand-500" />
              <p className="mt-3 font-display text-base font-bold text-ink-900 dark:text-white">
                Gemini sedang menyusun soal...
              </p>
              <p className="mt-1 text-xs text-ink-400">Biasanya 10–30 detik, tergantung jumlah soal.</p>
            </div>
          )}

          {!generating && generated.length > 0 && (
            <div className="surface p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                    {generated.length} soal berhasil dibuat
                  </h2>
                  <p className="text-xs text-ink-400">Sudah otomatis disimpan ke bank lokal.</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setSession(generated)} className="btn-primary py-2 text-xs">
                    <Icon name="play" className="h-3.5 w-3.5" />
                    Latih sekarang
                  </button>
                </div>
              </div>
              <div className="mt-4 space-y-3">
                {generated.map((question, index) => (
                  <div key={question.id} className="rounded-xl border bg-ink-50/40 p-4 dark:bg-ink-950/20">
                    <div className="flex items-center justify-between">
                      <Pill tone="violet">Soal {index + 1} · {question.skill}</Pill>
                      <span className="text-[10px] text-ink-400">Level {question.difficulty}</span>
                    </div>
                    <p className="mt-2 whitespace-pre-line text-sm font-semibold leading-6 text-ink-900 dark:text-white">
                      {question.prompt}
                    </p>
                    <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                      {question.options?.map((option) => (
                        <div
                          key={option.id}
                          className={cn(
                            "rounded-lg border px-3 py-2 text-xs",
                            option.id === question.answer
                              ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-200"
                              : "text-ink-600 dark:text-ink-300",
                          )}
                        >
                          <span className="font-bold">{option.id}.</span> {option.text}
                        </div>
                      ))}
                    </div>
                    <p className="mt-2 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                      <span className="font-bold">Pembahasan:</span> {question.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!generating && generated.length === 0 && (
            <div className="surface flex flex-col items-center justify-center p-10 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-lg">
                <Icon name="wand-2" className="h-7 w-7" />
              </span>
              <h2 className="mt-4 font-display text-lg font-bold text-ink-900 dark:text-white">
                Soal baru muncul di sini
              </h2>
              <p className="mt-1 max-w-md text-sm leading-6 text-ink-500 dark:text-ink-400">
                Pilih ujian, skill, topik, dan jumlah soal di panel kiri. Setelah dibuat, kamu bisa
                membaca pembahasan atau langsung berlatih.
              </p>
            </div>
          )}

          <div className="surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                  Bank soal AI tersimpan
                </h2>
                <p className="text-xs text-ink-400">{stored.length} soal tersimpan di perangkat ini.</p>
              </div>
              {stored.length > 0 && (
                <button type="button" onClick={() => setSession(stored)} className="btn-secondary py-2 text-xs">
                  <Icon name="play" className="h-3.5 w-3.5" />
                  Latih semua
                </button>
              )}
            </div>
            {stored.length === 0 ? (
              <p className="mt-3 rounded-xl border border-dashed p-6 text-center text-xs text-ink-400">
                Belum ada soal AI tersimpan.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {stored.slice(0, 8).map((question) => (
                  <div key={question.id} className="flex items-start gap-2 rounded-xl border p-3">
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-xs font-semibold text-ink-800 dark:text-ink-100">
                        {question.prompt}
                      </p>
                      <p className="mt-0.5 text-[10px] text-ink-400">
                        {question.skill} · level {question.difficulty}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSavedQuestion(question.id)}
                      className="text-ink-300 hover:text-rose-500"
                      aria-label="Hapus soal"
                    >
                      <Icon name="trash-2" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                {stored.length > 8 && (
                  <p className="text-center text-[10px] text-ink-400">
                    +{stored.length - 8} soal lainnya
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
