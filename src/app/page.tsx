import Link from "next/link";
import { APP_NAME, EXAM_LIST } from "@/lib/constants";
import { QUESTION_STATS } from "@/data/questions";
import { MOCKS } from "@/data/mocks";
import { Icon } from "@/components/ui/icon";

const FEATURES = [
  {
    icon: "book-open",
    title: "Kursus 8–12 minggu",
    description:
      "Kurikulum bertahap dari fondasi sampai simulasi hari-H. Setiap minggu punya target, materi, dan latihan yang jelas.",
  },
  {
    icon: "layers",
    title: "Bank soal original",
    description:
      "Ratusan soal reading, listening, grammar, dan vocabulary dengan pembahasan. Filter berdasarkan skill dan level, atau tambah soal baru lewat AI Studio.",
  },
  {
    icon: "timer",
    title: "Simulasi ujian realistis",
    description:
      "TOEFL iBT, TOEFL ITP, dan IELTS Academic lengkap dengan timer, flag, review, dan estimasi skor.",
  },
  {
    icon: "sparkles",
    title: "AI feedback",
    description:
      "Writing dan speaking dinilai dengan rubrik resmi. Feedback per kriteria, koreksi, dan contoh jawaban.",
  },
  {
    icon: "brain",
    title: "Vocabulary SRS",
    description:
      "Flashcard dengan spaced repetition. Kata yang sulit muncul lebih sering sampai benar-benar hafal.",
  },
  {
    icon: "bar-chart-3",
    title: "Analitik progres",
    description:
      "Lihat skor per section, kelemahan, streak, dan rekomendasi latihan berikutnya dalam satu dashboard.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Tes penempatan",
    description: "Kenali levelmu lewat tes singkat, lalu dapat rekomendasi jalur belajar yang sesuai.",
  },
  {
    number: "02",
    title: "Belajar terstruktur",
    description: "Ikuti kursus mingguan, latihan soal, dan vocabulary. Semua progres tersimpan otomatis.",
  },
  {
    number: "03",
    title: "Simulasi & evaluasi",
    description: "Kerjakan full mock, review pembahasan, lalu fokus ke bagian yang paling perlu diperbaiki.",
  },
];

export default function LandingPage() {
  const taskCount = MOCKS.reduce(
    (total, mock) =>
      total +
      mock.sections.reduce(
        (sum, section) =>
          sum + (section.writingTasks?.length ?? 0) + (section.speakingTasks?.length ?? 0),
        0,
      ),
    0,
  );
  const totalItems = QUESTION_STATS.total + taskCount;

  return (
    <div className="min-h-screen overflow-hidden bg-[rgb(var(--bg))]">
      <header className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-brand-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-brand-500/25">
            <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_45%)]" />
            <span className="relative font-display text-lg font-bold text-white">L</span>
          </span>
          <span>
            <span className="block font-display text-xl font-bold tracking-tight text-ink-900 dark:text-white">
              {APP_NAME}
            </span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-ink-400">
              TOEFL &amp; IELTS Mastery
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink-600 dark:text-ink-300 md:flex">
          <a href="#fitur" className="hover:text-brand-600 dark:hover:text-brand-300">Fitur</a>
          <a href="#program" className="hover:text-brand-600 dark:hover:text-brand-300">Program</a>
          <a href="#cara" className="hover:text-brand-600 dark:hover:text-brand-300">Cara kerja</a>
          <Link href="/dashboard" className="btn-primary">Buka Dashboard</Link>
        </nav>
        <Link href="/dashboard" className="btn-primary md:hidden">Mulai</Link>
      </header>

      <main>
        {/* Hero */}
        <section className="relative">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
          <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-brand-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-fuchsia-400/15 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 sm:pt-24">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="animate-fade-up">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur dark:border-brand-800 dark:bg-ink-900/80 dark:text-brand-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  TOEFL iBT · TOEFL ITP · IELTS Academic
                </div>
                <h1 className="text-balance font-display text-4xl font-bold leading-[1.08] tracking-tight text-ink-900 dark:text-white sm:text-5xl lg:text-6xl">
                  Belajar dengan arah.
                  <br />
                  <span className="bg-gradient-to-r from-brand-600 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                    Hadapi ujian dengan percaya diri.
                  </span>
                </h1>
                <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-ink-600 dark:text-ink-300 sm:text-lg">
                  LinguaPrep menggabungkan kursus terstruktur, bank soal original, dan simulasi ujian
                  yang realistis—supaya setiap menit belajarmu benar-benar mengarah ke target skor.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link href="/placement" className="btn-primary px-5 py-3 text-base">
                    Mulai tes penempatan
                    <Icon name="arrow-right" className="h-4 w-4" />
                  </Link>
                  <Link href="/courses" className="btn-secondary px-5 py-3 text-base">
                    Lihat kursus
                  </Link>
                </div>
                <div className="mt-9 grid max-w-lg grid-cols-3 gap-4">
                  {[
                    ["3", "program ujian"],
                    [`${totalItems}+`, "soal & task"],
                    [String(MOCKS.length), "paket mock"],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="font-display text-2xl font-bold text-ink-900 dark:text-white">{value}</p>
                      <p className="text-xs font-medium text-ink-500">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hero visual */}
              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-brand-500/15 via-violet-500/10 to-fuchsia-500/15 blur-2xl" />
                <div className="relative rounded-[1.75rem] border bg-white/85 p-4 shadow-soft backdrop-blur-xl dark:bg-ink-900/85">
                  <div className="flex items-center justify-between rounded-xl bg-ink-950 px-4 py-3 text-white dark:bg-black/40">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/10">
                        <Icon name="timer" className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-white/50">Mock Test</p>
                        <p className="text-xs font-semibold">TOEFL iBT · Full Simulation</p>
                      </div>
                    </div>
                    <span className="rounded-md bg-rose-500/20 px-2 py-1 text-[10px] font-bold text-rose-300">
                      LIVE
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border bg-white p-3.5 dark:bg-ink-900">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">Reading</span>
                        <Icon name="book-open" className="h-3.5 w-3.5 text-sky-500" />
                      </div>
                      <p className="mt-1.5 font-display text-2xl font-bold text-ink-900 dark:text-white">28<span className="text-sm font-medium text-ink-400">/30</span></p>
                      <div className="mt-2 h-1.5 rounded-full bg-ink-100 dark:bg-ink-800">
                        <div className="h-full w-[93%] rounded-full bg-sky-500" />
                      </div>
                    </div>
                    <div className="rounded-xl border bg-white p-3.5 dark:bg-ink-900">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">Listening</span>
                        <Icon name="headphones" className="h-3.5 w-3.5 text-violet-500" />
                      </div>
                      <p className="mt-1.5 font-display text-2xl font-bold text-ink-900 dark:text-white">26<span className="text-sm font-medium text-ink-400">/30</span></p>
                      <div className="mt-2 h-1.5 rounded-full bg-ink-100 dark:bg-ink-800">
                        <div className="h-full w-[87%] rounded-full bg-violet-500" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border bg-white p-3.5 dark:bg-ink-900">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">Estimasi skor</p>
                        <p className="font-display text-2xl font-bold text-ink-900 dark:text-white">104<span className="text-sm font-medium text-ink-400">/120</span></p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">
                        +8 dari mock lalu
                      </span>
                    </div>
                    <div className="mt-3 flex items-end gap-1.5">
                      {[38, 52, 45, 68, 61, 78, 72, 88, 82, 96, 91, 100].map((height, index) => (
                        <div
                          key={index}
                          className="flex-1 rounded-t-sm bg-gradient-to-t from-brand-500/50 to-brand-500"
                          style={{ height: `${Math.max(12, height * 0.42)}px` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3 rounded-xl border border-brand-100 bg-brand-50/80 p-3 dark:border-brand-900 dark:bg-brand-950/40">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500">
                      <Icon name="flame" className="h-4 w-4 text-white" />
                    </span>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-ink-900 dark:text-white">12 hari streak</p>
                      <p className="text-[11px] text-ink-500">Target hari ini 45/30 menit</p>
                    </div>
                    <Icon name="chevron-right" className="h-4 w-4 text-ink-400" />
                  </div>
                </div>

                <div className="relative mt-3 hidden rounded-2xl border bg-white p-3 shadow-card dark:bg-ink-900 sm:flex">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
                      <Icon name="sparkles" className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">AI Feedback</p>
                      <p className="text-xs font-bold text-ink-900 dark:text-white">Writing Task 2 · Band 7.0</p>
                    </div>
                    <span className="ml-auto rounded-full bg-emerald-50 px-2 py-1 text-[9px] font-bold text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300">
                      +0.5 band
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Programs */}
        <section id="program" className="relative border-y bg-white/60 py-20 dark:bg-ink-950/30">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">Program</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
                Satu tempat untuk semua target ujianmu
              </h2>
              <p className="mt-3 text-ink-500 dark:text-ink-400">
                Pilih program yang sesuai, ikuti kurikulumnya, lalu ukur progres dengan simulasi.
              </p>
            </div>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {EXAM_LIST.map((exam) => (
                <Link
                  key={exam.id}
                  href={`/courses/${exam.id}`}
                  className="group relative overflow-hidden rounded-2xl border bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-soft dark:bg-ink-900"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${exam.gradient}`} />
                  <div className="flex items-start justify-between">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${exam.gradient} text-white shadow-lg`}>
                      <Icon name={exam.icon} className="h-6 w-6" />
                    </span>
                    <span className="chip text-[10px]">{exam.duration}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-ink-900 dark:text-white">{exam.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-500 dark:text-ink-400">{exam.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exam.sections.map((section) => (
                      <span key={section} className="chip text-[10px]">{section}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t pt-4 text-sm">
                    <span className="font-semibold text-ink-700 dark:text-ink-200">{exam.weeks} minggu · {exam.target}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-300">
                      Lihat kursus
                      <Icon name="arrow-right" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="fitur" className="py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">Fitur</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
                  Semua yang kamu butuhkan untuk siap ujian
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-ink-500 dark:text-ink-400">
                Dirancang untuk belajar mandiri: terarah, terukur, dan bisa dilakukan kapan saja.
              </p>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="group rounded-2xl border bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-soft dark:bg-ink-900">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
                    <Icon name={feature.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ink-900 dark:text-white">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-500 dark:text-ink-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="cara" className="border-y bg-white/60 py-20 dark:bg-ink-950/30">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600 dark:text-brand-300">Cara kerja</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
                  Dari bingung jadi punya rencana
                </h2>
                <p className="mt-4 max-w-md leading-7 text-ink-500 dark:text-ink-400">
                  Tidak perlu menebak harus mulai dari mana. LinguaPrep menyusun urutan belajar, mengukur progres, lalu menunjukkan apa yang perlu diperbaiki.
                </p>
                <Link href="/placement" className="btn-primary mt-6">
                  Coba tes penempatan
                  <Icon name="arrow-right" className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {STEPS.map((step, index) => (
                  <div key={step.number} className="relative flex gap-4 rounded-2xl border bg-white p-5 shadow-card dark:bg-ink-900">
                    <div className="flex flex-col items-center">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-display text-sm font-bold text-white">
                        {step.number}
                      </span>
                      {index < STEPS.length - 1 && <span className="mt-2 h-full w-px flex-1 bg-ink-200 dark:bg-ink-700" />}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-ink-900 dark:text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-ink-500 dark:text-ink-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AI highlight */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink-950 px-6 py-12 text-white sm:px-12 sm:py-16">
              <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-brand-500/30 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-fuchsia-500/20 blur-3xl" />
              <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-brand-200">
                    <Icon name="sparkles" className="h-3.5 w-3.5" />
                    Didukung Google Gemini
                  </span>
                  <h2 className="mt-5 text-balance font-display text-3xl font-bold tracking-tight sm:text-4xl">
                    Feedback yang spesifik, bukan sekadar skor.
                  </h2>
                  <p className="mt-4 max-w-lg leading-7 text-white/65">
                    Kirim esai atau rekaman speaking-mu, lalu dapatkan penilaian per kriteria, koreksi bahasa,
                    dan contoh jawaban yang lebih baik. API key disimpan di browsermu.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href="/mock" className="btn bg-white text-ink-900 hover:bg-white/90">
                      Coba simulasi
                      <Icon name="arrow-right" className="h-4 w-4" />
                    </Link>
                    <Link href="/settings" className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10">
                      Atur API key
                    </Link>
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">Writing Task 2 · Feedback</p>
                    <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[10px] font-bold text-emerald-300">Band 7.0</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {[
                      ["Task Response", "7.0", "Posisi jelas, argumen relevan. Tambahkan contoh spesifik di body kedua."],
                      ["Coherence & Cohesion", "7.0", "Alur paragraf baik. Variasikan linker agar tidak repetitif."],
                      ["Lexical Resource", "6.5", "Kosakata memadai. Beberapa kolokasi perlu diperbaiki."],
                      ["Grammatical Range", "7.0", "Struktur kompleks terkendali. Ada 3 minor error."],
                    ].map(([criterion, score, comment]) => (
                      <div key={criterion} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-white">{criterion}</span>
                          <span className="font-bold text-brand-200">{score}</span>
                        </div>
                        <p className="mt-1 text-[11px] leading-5 text-white/50">{comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-20">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
              Siap mulai perjalanan menuju skor impian?
            </h2>
            <p className="mt-3 text-ink-500 dark:text-ink-400">
              Gratis, tanpa login, dan progres tersimpan di perangkatmu sendiri.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/dashboard" className="btn-primary px-6 py-3 text-base">
                Buka dashboard
                <Icon name="arrow-right" className="h-4 w-4" />
              </Link>
              <Link href="/courses" className="btn-secondary px-6 py-3 text-base">
                Jelajahi kursus
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t bg-white py-8 dark:bg-ink-950/40">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 font-display text-sm font-bold text-white">
              L
            </span>
            <div>
              <p className="text-sm font-bold text-ink-900 dark:text-white">{APP_NAME}</p>
              <p className="text-[10px] text-ink-400">Belajar TOEFL &amp; IELTS dengan arah.</p>
            </div>
          </div>
          <p className="max-w-xl text-[11px] leading-5 text-ink-400">
            TOEFL dan IELTS adalah merek dagang resmi pemiliknya. LinguaPrep adalah platform latihan independen
            dan tidak berafiliasi dengan ETS, British Council, IDP, atau Cambridge. Skor simulasi bersifat estimasi.
          </p>
        </div>
      </footer>
    </div>
  );
}
