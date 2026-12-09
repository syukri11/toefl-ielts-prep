"use client";

import { useEffect, useMemo, useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { VOCAB_BY_ID, VOCAB_TAGS, VOCAB_WORDS } from "@/data/vocab";
import { shuffle, todayKey } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import {
  EmptyState,
  LoadingSkeleton,
  PageHeader,
  Pill,
  ProgressBar,
  StatCard,
} from "@/components/ui/primitives";

export default function VocabPage() {
  const { hydrated, vocab, reviewVocab } = useApp();
  const [tab, setTab] = useState<"cards" | "list">("cards");
  const [mode, setMode] = useState<"due" | "all">("due");
  const [queue, setQueue] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("all");

  const today = todayKey();

  const dueWords = useMemo(() => {
    return VOCAB_WORDS.filter((word) => {
      const progress = vocab.find((item) => item.wordId === word.id);
      return !progress || progress.nextReview <= today;
    });
  }, [vocab, today]);

  const learned = vocab.filter((item) => item.box >= 2).length;
  const newWords = VOCAB_WORDS.length - vocab.length;

  useEffect(() => {
    if (!hydrated) return;
    const source = mode === "due" ? dueWords : VOCAB_WORDS;
    setQueue(source.map((word) => word.id));
    setIndex(0);
    setRevealed(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated, mode]);

  const currentWord = VOCAB_BY_ID.get(queue[index] ?? "");
  const currentProgress = vocab.find((item) => item.wordId === currentWord?.id);

  const filteredWords = useMemo(() => {
    return VOCAB_WORDS.filter((word) => {
      if (tag !== "all" && !word.tags.includes(tag)) return false;
      const query = search.trim().toLowerCase();
      if (!query) return true;
      return (
        word.word.toLowerCase().includes(query) ||
        word.definition.toLowerCase().includes(query) ||
        word.indonesian.toLowerCase().includes(query)
      );
    });
  }, [search, tag]);

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  const review = (correct: boolean) => {
    if (!currentWord) return;
    reviewVocab(currentWord.id, correct);
    setRevealed(false);
    setIndex((value) => value + 1);
  };

  const restart = () => {
    const source = mode === "due" ? dueWords : VOCAB_WORDS;
    setQueue(shuffle(source.map((word) => word.id), Date.now()));
    setIndex(0);
    setRevealed(false);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Vocabulary"
        title="Hafalkan kata, bukan daftar"
        description="Flashcard dengan spaced repetition. Kata yang sulit muncul lebih sering sampai benar-benar melekat."
        actions={
          <>
            <button
              type="button"
              onClick={() => {
                setMode("due");
                setTab("cards");
                setIndex(0);
                setQueue(dueWords.map((word) => word.id));
              }}
              className="btn-secondary"
            >
              <Icon name="clock" className="h-4 w-4" />
              {dueWords.length} jatuh tempo
            </button>
            <button type="button" onClick={restart} className="btn-primary">
              <Icon name="refresh-cw" className="h-4 w-4" />
              Mulai review
            </button>
          </>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Total kata" value={VOCAB_WORDS.length} icon="library" accent="brand" />
        <StatCard label="Sudah kuat" value={learned} hint="Box 2 ke atas" icon="check-circle" accent="emerald" />
        <StatCard label="Jatuh tempo" value={dueWords.length} hint="Siap direview hari ini" icon="clock" accent="amber" />
        <StatCard label="Kata baru" value={newWords} hint="Belum pernah direview" icon="sparkles" accent="violet" />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-xl border bg-white p-1 dark:bg-ink-900">
          <button
            type="button"
            onClick={() => setTab("cards")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === "cards" ? "bg-brand-600 text-white" : "text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800"
            }`}
          >
            Flashcards
          </button>
          <button
            type="button"
            onClick={() => setTab("list")}
            className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
              tab === "list" ? "bg-brand-600 text-white" : "text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800"
            }`}
          >
            Daftar kata
          </button>
        </div>
        {tab === "cards" && (
          <div className="flex gap-1 rounded-xl border bg-white p-1 dark:bg-ink-900">
            <button
              type="button"
              onClick={() => setMode("due")}
              className={`rounded-lg px-3 py-2 text-[11px] font-semibold transition ${
                mode === "due" ? "bg-brand-600 text-white" : "text-ink-500"
              }`}
            >
              Jatuh tempo
            </button>
            <button
              type="button"
              onClick={() => setMode("all")}
              className={`rounded-lg px-3 py-2 text-[11px] font-semibold transition ${
                mode === "all" ? "bg-brand-600 text-white" : "text-ink-500"
              }`}
            >
              Semua kata
            </button>
          </div>
        )}
      </div>

      {tab === "cards" && (
        <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
          <div>
            {currentWord ? (
              <div className="surface overflow-hidden">
                <div className="flex items-center justify-between border-b bg-ink-50/60 px-5 py-3 dark:bg-ink-950/30">
                  <div className="flex items-center gap-2">
                    <Pill tone="brand">{currentWord.partOfSpeech}</Pill>
                    {currentWord.tags.map((item) => (
                      <Pill key={item} tone="neutral">{item}</Pill>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-ink-400">
                    {index + 1} / {queue.length}
                  </span>
                </div>
                <div className="p-6 sm:p-10">
                  <div className="mx-auto max-w-xl text-center">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-400">
                      Kata hari ini
                    </p>
                    <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-5xl">
                      {currentWord.word}
                    </h2>
                    <p className="mt-2 text-sm text-ink-400">{currentWord.partOfSpeech}</p>

                    {revealed ? (
                      <div className="mt-6 space-y-4 text-left">
                        <div className="rounded-xl border border-brand-100 bg-brand-50/60 p-4 dark:border-brand-900 dark:bg-brand-950/30">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                            Definisi
                          </p>
                          <p className="mt-1 text-sm leading-6 text-ink-700 dark:text-ink-200">
                            {currentWord.definition}
                          </p>
                          <p className="mt-2 text-sm font-semibold text-brand-700 dark:text-brand-300">
                            {currentWord.indonesian}
                          </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Sinonim</p>
                            <p className="mt-1 text-sm font-semibold text-ink-800 dark:text-ink-100">
                              {currentWord.synonym}
                            </p>
                          </div>
                          <div className="rounded-xl border bg-ink-50/50 p-3 dark:bg-ink-950/30">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">Contoh</p>
                            <p className="mt-1 text-xs leading-5 text-ink-600 dark:text-ink-300">
                              “{currentWord.example}”
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        className="btn-primary mt-8 px-8 py-3"
                      >
                        <Icon name="eye" className="h-4 w-4" />
                        Tampilkan arti
                      </button>
                    )}
                  </div>
                </div>
                <div className="border-t bg-ink-50/40 p-4 dark:bg-ink-950/20">
                  {revealed ? (
                    <div className="mx-auto grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
                      <button type="button" onClick={() => review(false)} className="btn border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">
                        Lagi
                      </button>
                      <button type="button" onClick={() => review(false)} className="btn border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
                        Sulit
                      </button>
                      <button type="button" onClick={() => review(true)} className="btn bg-emerald-600 text-white hover:bg-emerald-500">
                        Bagus
                      </button>
                      <button type="button" onClick={() => review(true)} className="btn bg-brand-600 text-white hover:bg-brand-500">
                        Mudah
                      </button>
                    </div>
                  ) : (
                    <p className="text-center text-[11px] text-ink-400">
                      Coba ingat artinya sebelum menampilkan jawaban.
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <EmptyState
                icon="trophy"
                title={mode === "due" ? "Semua kata sudah direview!" : "Tidak ada kata"}
                description={
                  mode === "due"
                    ? "Tidak ada kartu yang jatuh tempo hari ini. Kamu bisa review semua kata atau kembali besok."
                    : "Coba ubah filter atau mulai review."
                }
                actionLabel={mode === "due" ? "Review semua kata" : "Mulai review"}
                actionHref="/vocab"
              />
            )}
          </div>

          <aside className="space-y-4">
            <div className="surface p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">Progress box</h3>
                <Pill tone="neutral">
                  {currentProgress ? `Box ${currentProgress.box}` : "Baru"}
                </Pill>
              </div>
              <div className="mt-3 space-y-2">
                {[0, 1, 2, 3, 4, 5].map((box) => (
                  <div key={box} className="flex items-center gap-2">
                    <span className="w-8 text-[10px] font-semibold text-ink-400">Box {box}</span>
                    <ProgressBar
                      value={vocab.filter((item) => item.box === box).length}
                      max={Math.max(VOCAB_WORDS.length, 1)}
                      className="h-1.5 flex-1"
                      barClassName={box >= 4 ? "bg-emerald-500" : box >= 2 ? "bg-brand-500" : "bg-amber-500"}
                    />
                    <span className="w-6 text-right text-[10px] text-ink-400">
                      {vocab.filter((item) => item.box === box).length}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[10px] leading-5 text-ink-400">
                Box 0 = baru, Box 5 = sudah kuat. Interval review meningkat seiring box.
              </p>
            </div>

            <div className="surface p-5">
              <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">Cara review</h3>
              <ul className="mt-3 space-y-2 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
                <li>1. Baca kata dan coba ingat artinya.</li>
                <li>2. Tampilkan arti, lalu nilai kejujuranmu.</li>
                <li>3. “Lagi/Sulit” menurunkan box; “Bagus/Mudah” menaikkannya.</li>
                <li>4. Review 10–15 menit setiap hari lebih efektif daripada sekali lama.</li>
              </ul>
            </div>

            <button type="button" onClick={restart} className="btn-secondary w-full">
              <Icon name="refresh-cw" className="h-4 w-4" />
              Acak ulang antrean
            </button>
          </aside>
        </div>
      )}

      {tab === "list" && (
        <div className="surface overflow-hidden">
          <div className="flex flex-col gap-3 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Icon name="search" className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Cari kata, definisi, atau arti..."
                className="input py-2 pl-9 text-xs"
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setTag("all")}
                className={`chip text-[10px] ${tag === "all" ? "border-brand-400 text-brand-700 dark:text-brand-300" : ""}`}
              >
                Semua
              </button>
              {VOCAB_TAGS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTag(item)}
                  className={`chip text-[10px] ${tag === item ? "border-brand-400 text-brand-700 dark:text-brand-300" : ""}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="divide-y">
            {filteredWords.map((word) => {
              const progress = vocab.find((item) => item.wordId === word.id);
              return (
                <div key={word.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center">
                  <div className="w-full sm:w-44">
                    <p className="text-sm font-bold text-ink-900 dark:text-white">{word.word}</p>
                    <p className="text-[10px] text-ink-400">{word.partOfSpeech}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-ink-600 dark:text-ink-300">{word.definition}</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-brand-600 dark:text-brand-300">{word.indonesian}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Pill tone={progress?.box && progress.box >= 2 ? "green" : progress ? "amber" : "neutral"}>
                      {progress ? `Box ${progress.box}` : "Baru"}
                    </Pill>
                    <div className="flex gap-1">
                      {progress ? (
                        <>
                          <span className="text-[10px] text-emerald-600">✓ {progress.correct}</span>
                          <span className="text-[10px] text-rose-500">✕ {progress.wrong}</span>
                        </>
                      ) : (
                        <span className="text-[10px] text-ink-400">Belum direview</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredWords.length === 0 && (
            <div className="p-10 text-center text-sm text-ink-400">Tidak ada kata yang cocok.</div>
          )}
        </div>
      )}
    </div>
  );
}
