"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { EXAMS } from "@/lib/constants";
import { COURSES } from "@/data/courses";
import { daysBetween, formatDate, formatMinutes, percent, todayKey, uid } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";
import {
  EmptyState,
  LoadingSkeleton,
  PageHeader,
  Pill,
  ProgressBar,
  StatCard,
} from "@/components/ui/primitives";

const TYPE_META: Record<string, { label: string; icon: string; tone: string }> = {
  lesson: { label: "Materi", icon: "book-open", tone: "brand" },
  practice: { label: "Latihan", icon: "pencil-line", tone: "emerald" },
  mock: { label: "Mock", icon: "timer", tone: "rose" },
  vocab: { label: "Vocab", icon: "sparkles", tone: "violet" },
  custom: { label: "Lainnya", icon: "check-circle", tone: "neutral" },
};

export default function PlannerPage() {
  const { hydrated, profile, planner, addPlannerTask, togglePlannerTask, deletePlannerTask } = useApp();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(todayKey());
  const [minutes, setMinutes] = useState(30);
  const [type, setType] = useState<"lesson" | "practice" | "mock" | "vocab" | "custom">("lesson");
  const [showForm, setShowForm] = useState(false);

  const daysLeft = Math.max(daysBetween(new Date(), new Date(profile.examDate)), 0);
  const course = COURSES[profile.targetExam];
  const exam = EXAMS[profile.targetExam];

  const weekDays = useMemo(() => {
    return Array.from({ length: 7 }).map((_, index) => {
      const day = new Date();
      day.setDate(day.getDate() + index);
      const key = todayKey(day);
      return {
        key,
        date: day,
        label: new Intl.DateTimeFormat("id-ID", { weekday: "long" }).format(day),
        short: new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(day),
        tasks: planner.filter((task) => task.date === key),
      };
    });
  }, [planner]);

  const weekTasks = weekDays.flatMap((day) => day.tasks);
  const doneTasks = weekTasks.filter((task) => task.done).length;
  const plannedMinutes = weekTasks.reduce((sum, task) => sum + task.minutes, 0);

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  const generatePlan = () => {
    const lessons = course.weeks.flatMap((week) => week.lessons);
    const dates = Array.from({ length: 7 }).map((_, index) => {
      const day = new Date();
      day.setDate(day.getDate() + index);
      return todayKey(day);
    });
    const nextLessons = lessons.slice(0, 2);
    const plan = [
      {
        date: dates[0],
        title: nextLessons[0]?.title ?? "Review materi",
        minutes: 35,
        type: "lesson" as const,
        link: nextLessons[0] ? `/lesson/${nextLessons[0].slug}` : "/courses",
      },
      {
        date: dates[1],
        title: "Latihan reading 15 soal",
        minutes: 20,
        type: "practice" as const,
        link: "/practice?skill=reading",
      },
      {
        date: dates[2],
        title: "Review vocabulary 20 kartu",
        minutes: 10,
        type: "vocab" as const,
        link: "/vocab",
      },
      {
        date: dates[3],
        title: nextLessons[1]?.title ?? "Latihan grammar",
        minutes: 30,
        type: "lesson" as const,
        link: nextLessons[1] ? `/lesson/${nextLessons[1].slug}` : "/grammar",
      },
      {
        date: dates[4],
        title: "Latihan listening 10 soal",
        minutes: 20,
        type: "practice" as const,
        link: "/practice?skill=listening",
      },
      {
        date: dates[5],
        title: "Mini mock: satu section",
        minutes: 35,
        type: "mock" as const,
        link: "/mock",
      },
      {
        date: dates[6],
        title: "Review kesalahan & vocabulary",
        minutes: 20,
        type: "vocab" as const,
        link: "/vocab",
      },
    ];
    plan.forEach((task) => {
      const duplicate = planner.some(
        (existing) => existing.date === task.date && existing.title === task.title,
      );
      if (!duplicate) {
        addPlannerTask({ ...task, done: false });
      }
    });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Study planner"
        title="Rencana belajar yang realistis"
        description="Atur target, bagi materi ke hari-hari kecil, dan centang saat selesai. Konsistensi mengalahkan intensitas sesekali."
        actions={
          <>
            <button type="button" onClick={() => setShowForm((value) => !value)} className="btn-secondary">
              <Icon name="plus" className="h-4 w-4" />
              Tambah tugas
            </button>
            <button type="button" onClick={generatePlan} className="btn-primary">
              <Icon name="wand-2" className="h-4 w-4" />
              Buat rencana 7 hari
            </button>
          </>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <StatCard label="Menuju ujian" value={`${daysLeft} hari`} hint={formatDate(profile.examDate)} icon="calendar-days" accent="brand" />
        <StatCard label="Target" value={profile.targetScore} hint={exam.name} icon="target" accent="violet" />
        <StatCard label="Tugas minggu ini" value={`${doneTasks}/${weekTasks.length}`} hint="Centang saat selesai" icon="check-circle" accent="emerald" />
        <StatCard label="Waktu terencana" value={formatMinutes(plannedMinutes)} hint="7 hari ke depan" icon="clock" accent="amber" />
      </div>

      <div className="mb-5 surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-ink-900 dark:text-white">
              Countdown {exam.shortName}
            </h2>
            <p className="text-xs text-ink-400">
              {daysLeft > 0
                ? `${daysLeft} hari lagi. Fokus pada satu prioritas setiap hari.`
                : "Hari ujian sudah dekat. Fokus pada review dan simulasi ringan."}
            </p>
          </div>
          <Link href="/settings" className="link text-xs">
            Ubah tanggal ujian
          </Link>
        </div>
        <ProgressBar
          value={Math.max(0, 84 - daysLeft)}
          max={84}
          className="mt-4 h-2"
          barClassName={`bg-gradient-to-r ${exam.gradient}`}
        />
        <div className="mt-2 flex justify-between text-[10px] font-semibold text-ink-400">
          <span>Mulai</span>
          <span>{formatDate(profile.examDate)}</span>
        </div>
      </div>

      {showForm && (
        <div className="mb-5 surface p-5">
          <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Tambah tugas</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Nama tugas"
              className="input text-sm lg:col-span-2"
            />
            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="input text-sm"
            />
            <select
              value={type}
              onChange={(event) => setType(event.target.value as typeof type)}
              className="input text-sm"
            >
              {Object.entries(TYPE_META).map(([value, meta]) => (
                <option key={value} value={value}>{meta.label}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <input
                type="number"
                min={5}
                step={5}
                value={minutes}
                onChange={(event) => setMinutes(Number(event.target.value))}
                className="input text-sm"
              />
              <button
                type="button"
                disabled={!title.trim()}
                onClick={() => {
                  addPlannerTask({
                    title: title.trim(),
                    date,
                    minutes: Math.max(5, minutes),
                    type,
                    done: false,
                  });
                  setTitle("");
                  setShowForm(false);
                }}
                className="btn-primary px-4"
              >
                <Icon name="plus" className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-3 lg:grid-cols-7">
        {weekDays.map((day) => {
          const isToday = day.key === todayKey();
          return (
            <div
              key={day.key}
              className={`surface flex min-h-[180px] flex-col p-3 ${
                isToday ? "border-brand-300 ring-2 ring-brand-500/10 dark:border-brand-700" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-ink-400">
                    {day.label.slice(0, 3)}
                  </p>
                  <p className="text-xs font-bold text-ink-800 dark:text-ink-100">{day.short}</p>
                </div>
                {isToday && <Pill tone="brand">Hari ini</Pill>}
              </div>
              <div className="mt-3 flex-1 space-y-2">
                {day.tasks.length === 0 && (
                  <p className="rounded-lg border border-dashed px-2 py-4 text-center text-[10px] text-ink-300">
                    Belum ada tugas
                  </p>
                )}
                {day.tasks.map((task) => {
                  const meta = TYPE_META[task.type] ?? TYPE_META.custom;
                  return (
                    <div
                      key={task.id}
                      className={`rounded-lg border p-2 ${
                        task.done ? "bg-emerald-50/60 opacity-70 dark:bg-emerald-950/20" : "bg-ink-50/50 dark:bg-ink-950/30"
                      }`}
                    >
                      <div className="flex items-start gap-1.5">
                        <button
                          type="button"
                          onClick={() => togglePlannerTask(task.id)}
                          className="mt-0.5"
                          aria-label="Tandai selesai"
                        >
                          <Icon
                            name={task.done ? "check-circle" : "circle"}
                            className={`h-4 w-4 ${task.done ? "text-emerald-500" : "text-ink-300"}`}
                          />
                        </button>
                        <div className="min-w-0 flex-1">
                          <p className={`text-[11px] font-semibold leading-4 ${task.done ? "line-through text-ink-400" : "text-ink-700 dark:text-ink-200"}`}>
                            {task.title}
                          </p>
                          <p className="mt-0.5 text-[9px] text-ink-400">{task.minutes} mnt</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deletePlannerTask(task.id)}
                          className="text-ink-300 hover:text-rose-500"
                          aria-label="Hapus tugas"
                        >
                          <Icon name="x" className="h-3 w-3" />
                        </button>
                      </div>
                      {task.link && !task.done && (
                        <Link href={task.link} className="mt-1.5 block text-[9px] font-semibold text-brand-600 hover:underline dark:text-brand-300">
                          Buka →
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {weekTasks.length === 0 && (
        <div className="mt-5">
          <EmptyState
            icon="calendar-days"
            title="Rencana mingguan masih kosong"
            description="Klik “Buat rencana 7 hari” untuk mendapatkan jadwal otomatis, atau tambah tugas sendiri."
          />
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { icon: "target", title: "Satu prioritas per hari", text: "Jangan menumpuk terlalu banyak topik dalam satu sesi." },
          { icon: "refresh-cw", title: "Review lebih penting", text: "Sisakan 10 menit untuk mengulang kesalahan." },
          { icon: "clock", title: "Jadwalkan istirahat", text: "Belajar 45 menit + 10 menit jeda lebih efektif." },
        ].map((item) => (
          <div key={item.title} className="surface flex items-start gap-3 p-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950/50 dark:text-brand-300">
              <Icon name={item.icon} className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink-900 dark:text-white">{item.title}</p>
              <p className="mt-0.5 text-[11px] leading-5 text-ink-500 dark:text-ink-400">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
