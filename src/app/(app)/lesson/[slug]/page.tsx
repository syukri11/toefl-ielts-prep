"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { ALL_LESSONS, getLesson } from "@/data/courses";
import { EXAMS, SKILLS } from "@/lib/constants";
import { cn, formatDate } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import { EmptyState, Pill } from "@/components/ui/primitives";

export default function LessonPage() {
  const params = useParams<{ slug: string }>();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const found = getLesson(slug);
  const { hydrated, isLessonComplete, completeLesson, notes, addNote, deleteNote, profile } = useApp();
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [justCompleted, setJustCompleted] = useState(false);

  if (!found) {
    return (
      <EmptyState
        icon="book-open"
        title="Materi tidak ditemukan"
        description="Materi mungkin sudah dipindahkan atau tautannya salah."
        actionLabel="Kembali ke kursus"
        actionHref="/courses"
      />
    );
  }

  const { lesson, week, course } = found;
  const exam = EXAMS[course.id];
  const done = hydrated && isLessonComplete(lesson.id);
  const currentIndex = ALL_LESSONS.findIndex((item) => item.lesson.id === lesson.id);
  const next = ALL_LESSONS[currentIndex + 1];
  const previous = ALL_LESSONS[currentIndex - 1];
  const lessonNotes = notes.filter((note) => note.lessonId === lesson.id);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-ink-400">
        <Link href="/courses" className="hover:text-brand-500">Kursus</Link>
        <Icon name="chevron-right" className="h-3 w-3" />
        <Link href={`/courses/${course.id}`} className="hover:text-brand-500">{course.title}</Link>
        <Icon name="chevron-right" className="h-3 w-3" />
        <span className="text-ink-600 dark:text-ink-300">Minggu {week.number}</span>
      </div>

      <div className={`relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br ${exam.gradient} p-6 text-white shadow-soft sm:p-8`}>
        <div className="pointer-events-none absolute -right-10 -top-20 h-56 w-56 rounded-full bg-white/15 blur-2xl" />
        <div className="relative max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
              Minggu {week.number} · {week.theme}
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
              {lesson.durationMinutes} menit
            </span>
            {done && (
              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600">
                Selesai
              </span>
            )}
          </div>
          <h1 className="mt-3 text-balance font-display text-2xl font-bold leading-tight sm:text-3xl">
            {lesson.title}
          </h1>
          <p className="mt-2 text-sm text-white/75">{lesson.subtitle}</p>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <article className="surface p-5 sm:p-8">
          <div className="prose-lesson">
            {lesson.sections.map((section) => (
              <section key={section.heading} className="mb-7 last:mb-0">
                <h2>{section.heading}</h2>
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.example && (
                  <blockquote>{section.example}</blockquote>
                )}
                {section.tip && (
                  <div className="my-4 flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm dark:border-emerald-900 dark:bg-emerald-950/30">
                    <Icon name="lightbulb" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-300" />
                    <div>
                      <p className="font-bold text-emerald-800 dark:text-emerald-200">Checkpoint</p>
                      <p className="mt-0.5 text-emerald-700 dark:text-emerald-300">{section.tip}</p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              {previous && (
                <Link href={`/lesson/${previous.lesson.slug}`} className="btn-secondary">
                  <Icon name="arrow-left" className="h-4 w-4" />
                  Sebelumnya
                </Link>
              )}
              {next && (
                <Link href={`/lesson/${next.lesson.slug}`} className="btn-secondary">
                  Berikutnya
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {lesson.practiceSkill && (
                <Link
                  href={`/practice?skill=${lesson.practiceSkill}`}
                  className="btn-secondary"
                >
                  <Icon name="pencil-line" className="h-4 w-4" />
                  Latihan {SKILLS[lesson.practiceSkill].label}
                </Link>
              )}
              <button
                type="button"
                disabled={done}
                onClick={() => {
                  completeLesson(lesson.id, course.id, lesson.durationMinutes);
                  setJustCompleted(true);
                }}
                className={cn("btn-primary", done && "bg-emerald-600 hover:bg-emerald-600")}
              >
                <Icon name={done ? "check-circle" : "check"} className="h-4 w-4" />
                {done ? "Sudah selesai" : "Tandai selesai"}
              </button>
            </div>
          </div>
          {justCompleted && (
            <p className="mt-3 text-right text-xs font-semibold text-emerald-600 dark:text-emerald-300">
              Materi ditandai selesai. Progres dan XP sudah diperbarui.
            </p>
          )}
        </article>

        <aside className="space-y-4">
          <div className="surface p-5">
            <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
              Tujuan pembelajaran
            </h3>
            <ul className="mt-3 space-y-2.5">
              {lesson.objectives.map((objective) => (
                <li key={objective} className="flex gap-2 text-xs leading-5 text-ink-500 dark:text-ink-400">
                  <Icon name="check-circle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  {objective}
                </li>
              ))}
            </ul>
          </div>

          <div className="surface p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
                Catatan pribadi
              </h3>
              <Pill tone="neutral">{lessonNotes.length}</Pill>
            </div>
            <div className="mt-3 space-y-2">
              <input
                value={noteTitle}
                onChange={(event) => setNoteTitle(event.target.value)}
                placeholder="Judul catatan"
                className="input py-2 text-xs"
              />
              <textarea
                value={noteContent}
                onChange={(event) => setNoteContent(event.target.value)}
                placeholder="Tulis insight, contoh, atau kesalahan yang ingin kamu ingat..."
                rows={3}
                className="input resize-none py-2 text-xs"
              />
              <button
                type="button"
                disabled={!noteContent.trim()}
                onClick={() => {
                  addNote({
                    title: noteTitle.trim() || "Catatan materi",
                    content: noteContent.trim(),
                    lessonId: lesson.id,
                  });
                  setNoteTitle("");
                  setNoteContent("");
                }}
                className="btn-secondary w-full py-2 text-xs"
              >
                <Icon name="plus" className="h-3.5 w-3.5" />
                Simpan catatan
              </button>
            </div>
            {lessonNotes.length > 0 && (
              <div className="mt-3 space-y-2">
                {lessonNotes.map((note) => (
                  <div key={note.id} className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{note.title}</p>
                      <button
                        type="button"
                        onClick={() => deleteNote(note.id)}
                        className="text-ink-300 hover:text-rose-500"
                        aria-label="Hapus catatan"
                      >
                        <Icon name="trash-2" className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="mt-1 whitespace-pre-line text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                      {note.content}
                    </p>
                    <p className="mt-1.5 text-[9px] text-ink-300">{formatDate(note.createdAt)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="surface p-5">
            <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">
              Setelah materi ini
            </h3>
            <div className="mt-3 space-y-2">
              <Link
                href="/practice"
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-ink-600 transition hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
              >
                <Icon name="pencil-line" className="h-4 w-4 text-brand-500" />
                Kerjakan latihan soal
              </Link>
              <Link
                href="/vocab"
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-ink-600 transition hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
              >
                <Icon name="sparkles" className="h-4 w-4 text-brand-500" />
                Review vocabulary
              </Link>
              <Link
                href={`/courses/${course.id}`}
                className="flex items-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-ink-600 transition hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
              >
                <Icon name="book-open" className="h-4 w-4 text-brand-500" />
                Kembali ke kurikulum
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
