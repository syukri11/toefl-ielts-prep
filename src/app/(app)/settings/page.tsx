"use client";

import { useEffect, useRef, useState } from "react";
import { useApp } from "@/components/providers/app-provider";
import { APP_DESCRIPTION, APP_NAME, EXAM_LIST } from "@/lib/constants";
import type { ExamId } from "@/lib/types";
import { testGemini } from "@/lib/ai";
import { Icon } from "@/components/ui/icon";
import { LoadingSkeleton, PageHeader, Pill } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const {
    hydrated,
    profile,
    settings,
    updateProfile,
    updateSettings,
    downloadBackup,
    restoreBackup,
    resetAll,
  } = useApp();

  const [form, setForm] = useState({
    name: "",
    targetExam: "toefl-ibt" as ExamId,
    targetScore: "",
    examDate: "",
    dailyGoalMinutes: 30,
    geminiKey: "",
    geminiModel: "gemini-2.5-flash",
    allowAudioToAi: true,
    theme: "system" as "light" | "dark" | "system",
    examFontSize: "md" as "sm" | "md" | "lg",
  });
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!hydrated) return;
    setForm({
      name: profile.name,
      targetExam: profile.targetExam,
      targetScore: profile.targetScore,
      examDate: profile.examDate,
      dailyGoalMinutes: profile.dailyGoalMinutes,
      geminiKey: settings.geminiKey,
      geminiModel: settings.geminiModel,
      allowAudioToAi: settings.allowAudioToAi,
      theme: settings.theme,
      examFontSize: settings.examFontSize,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  if (!hydrated) return <LoadingSkeleton rows={4} />;

  const save = () => {
    updateProfile({
      name: form.name.trim() || "Learner",
      targetExam: form.targetExam,
      targetScore: form.targetScore,
      examDate: form.examDate,
      dailyGoalMinutes: Math.max(10, form.dailyGoalMinutes),
    });
    updateSettings({
      geminiKey: form.geminiKey.trim(),
      geminiModel: form.geminiModel,
      allowAudioToAi: form.allowAudioToAi,
      theme: form.theme,
      examFontSize: form.examFontSize,
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const handleTest = async () => {
    if (!form.geminiKey.trim()) {
      setTestResult({ ok: false, message: "Isi API key terlebih dahulu." });
      return;
    }
    setTesting(true);
    setTestResult(null);
    try {
      await testGemini(form.geminiKey.trim(), form.geminiModel);
      setTestResult({ ok: true, message: "Koneksi ke Gemini berhasil. API key valid." });
    } catch (error) {
      setTestResult({
        ok: false,
        message: error instanceof Error ? error.message : "Koneksi gagal.",
      });
    } finally {
      setTesting(false);
    }
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        restoreBackup(String(reader.result ?? ""));
        window.alert("Backup berhasil dipulihkan.");
      } catch (error) {
        window.alert(error instanceof Error ? error.message : "File backup tidak valid.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Pengaturan"
        title="Atur pengalaman belajarmu"
        description="Semua data disimpan di browser ini. Tidak ada akun, tidak ada server yang menyimpan progresmu."
        actions={
          <button type="button" onClick={save} className="btn-primary">
            <Icon name="check" className="h-4 w-4" />
            {saved ? "Tersimpan" : "Simpan perubahan"}
          </button>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <section className="surface p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Profil & target</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label text-xs">Nama</label>
                <input
                  value={form.name}
                  onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                  className="input text-sm"
                  placeholder="Nama kamu"
                />
              </div>
              <div>
                <label className="label text-xs">Program target</label>
                <select
                  value={form.targetExam}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, targetExam: event.target.value as ExamId }))
                  }
                  className="input text-sm"
                >
                  {EXAM_LIST.map((exam) => (
                    <option key={exam.id} value={exam.id}>{exam.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label text-xs">Target skor</label>
                <input
                  value={form.targetScore}
                  onChange={(event) => setForm((prev) => ({ ...prev, targetScore: event.target.value }))}
                  className="input text-sm"
                  placeholder={form.targetExam === "ielts" ? "Contoh: Band 7.0" : form.targetExam === "toefl-itp" ? "Contoh: 550" : "Contoh: 100"}
                />
              </div>
              <div>
                <label className="label text-xs">Tanggal ujian</label>
                <input
                  type="date"
                  value={form.examDate}
                  onChange={(event) => setForm((prev) => ({ ...prev, examDate: event.target.value }))}
                  className="input text-sm"
                />
              </div>
              <div>
                <label className="label text-xs">Target belajar harian (menit)</label>
                <input
                  type="number"
                  min={10}
                  step={5}
                  value={form.dailyGoalMinutes}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, dailyGoalMinutes: Number(event.target.value) }))
                  }
                  className="input text-sm"
                />
              </div>
              <div>
                <label className="label text-xs">Ukuran font soal</label>
                <select
                  value={form.examFontSize}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      examFontSize: event.target.value as "sm" | "md" | "lg",
                    }))
                  }
                  className="input text-sm"
                >
                  <option value="sm">Kecil</option>
                  <option value="md">Sedang</option>
                  <option value="lg">Besar</option>
                </select>
              </div>
            </div>
          </section>

          <section className="surface p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">
                  Google Gemini AI
                </h2>
                <p className="mt-1 text-xs leading-5 text-ink-500 dark:text-ink-400">
                  Dipakai untuk menilai writing dan speaking. API key disimpan di localStorage browser ini
                  dan dikirim langsung ke Google—bukan ke server LinguaPrep.
                </p>
              </div>
              <Pill tone={form.geminiKey ? "green" : "amber"}>
                {form.geminiKey ? "Terisi" : "Belum diisi"}
              </Pill>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label text-xs">API key</label>
                <div className="relative">
                  <input
                    type={showKey ? "text" : "password"}
                    value={form.geminiKey}
                    onChange={(event) => setForm((prev) => ({ ...prev, geminiKey: event.target.value }))}
                    className="input pr-10 font-mono text-xs"
                    placeholder="AIza..."
                    autoComplete="off"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKey((value) => !value)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-700"
                    aria-label="Tampilkan API key"
                  >
                    <Icon name={showKey ? "eye-off" : "eye"} className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-1 text-[10px] text-ink-400">
                  Dapatkan key di Google AI Studio. Batasi key ke domain Vercel-mu setelah deploy.
                </p>
              </div>
              <div>
                <label className="label text-xs">Model</label>
                <select
                  value={form.geminiModel}
                  onChange={(event) => setForm((prev) => ({ ...prev, geminiModel: event.target.value }))}
                  className="input text-sm"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (disarankan)</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro</option>
                  <option value="gemini-2.0-flash">Gemini 2.0 Flash</option>
                  <option value="gemini-2.0-flash-lite">Gemini 2.0 Flash Lite</option>
                </select>
              </div>
              <div>
                <label className="label text-xs">Audio speaking</label>
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, allowAudioToAi: !prev.allowAudioToAi }))}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm",
                    form.allowAudioToAi
                      ? "border-brand-300 bg-brand-50/60 text-brand-700 dark:border-brand-700 dark:bg-brand-950/30 dark:text-brand-300"
                      : "bg-white text-ink-500 dark:bg-ink-900",
                  )}
                >
                  <span>{form.allowAudioToAi ? "Kirim audio ke AI" : "Transkrip saja"}</span>
                  <span className={cn("relative h-5 w-9 rounded-full transition", form.allowAudioToAi ? "bg-brand-500" : "bg-ink-300")}>
                    <span className={cn("absolute top-0.5 h-4 w-4 rounded-full bg-white transition-all", form.allowAudioToAi ? "left-[18px]" : "left-0.5")} />
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button type="button" onClick={handleTest} disabled={testing} className="btn-secondary py-2 text-xs">
                <Icon name={testing ? "loader-2" : "zap"} className={cn("h-3.5 w-3.5", testing && "animate-spin")} />
                {testing ? "Menguji..." : "Tes koneksi"}
              </button>
              {testResult && (
                <span className={cn("text-[11px] font-semibold", testResult.ok ? "text-emerald-600" : "text-rose-600")}>
                  {testResult.message}
                </span>
              )}
            </div>

            {!form.geminiKey && (
              <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-[11px] leading-5 text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                <Icon name="info" className="mr-1 inline h-3.5 w-3.5" />
                Tanpa API key, writing dan speaking tetap bisa dinilai dengan rubrik lokal. Feedback AI
                memberi penilaian pronunciation dan koreksi yang lebih rinci.
              </div>
            )}
          </section>

          <section className="surface p-5 sm:p-6">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Tampilan</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                { value: "light" as const, label: "Terang", icon: "sun" },
                { value: "dark" as const, label: "Gelap", icon: "moon" },
                { value: "system" as const, label: "Sistem", icon: "monitor" },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, theme: item.value }));
                    updateSettings({ theme: item.value });
                  }}
                  className={cn(
                    "flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition",
                    form.theme === item.value
                      ? "border-brand-400 bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300"
                      : "text-ink-500 hover:border-brand-300 dark:text-ink-400",
                  )}
                >
                  <Icon name={item.icon} className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="surface p-5">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Backup data</h2>
            <p className="mt-1 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
              Export progress, jawaban mock, catatan, dan pengaturan. API key tidak disertakan.
            </p>
            <button type="button" onClick={downloadBackup} className="btn-primary mt-3 w-full py-2 text-xs">
              <Icon name="download" className="h-3.5 w-3.5" />
              Export backup JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="btn-secondary mt-2 w-full py-2 text-xs"
            >
              <Icon name="upload" className="h-3.5 w-3.5" />
              Import backup
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) handleImport(file);
                event.target.value = "";
              }}
            />
          </div>

          <div className="surface p-5">
            <h2 className="font-display text-base font-bold text-ink-900 dark:text-white">Data lokal</h2>
            <p className="mt-1 text-[11px] leading-5 text-ink-500 dark:text-ink-400">
              Progres tersimpan di IndexedDB/localStorage browser. Menghapus data browser akan
              menghilangkan progres kecuali kamu sudah export backup.
            </p>
            <button
              type="button"
              onClick={() => {
                if (window.confirm("Hapus semua progres, catatan, dan pengaturan? Tindakan ini tidak bisa dibatalkan.")) {
                  resetAll();
                  window.location.reload();
                }
              }}
              className="btn-danger mt-3 w-full py-2 text-xs"
            >
              <Icon name="trash-2" className="h-3.5 w-3.5" />
              Reset semua data
            </button>
          </div>

          <div className="surface p-5">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 font-display text-sm font-bold text-white">
                L
              </span>
              <div>
                <p className="text-sm font-bold text-ink-900 dark:text-white">{APP_NAME}</p>
                <p className="text-[9px] text-ink-400">v1.0.0 · personal learning project</p>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-5 text-ink-500 dark:text-ink-400">{APP_DESCRIPTION}</p>
            <p className="mt-3 rounded-lg bg-ink-50 p-2 text-[10px] leading-4 text-ink-400 dark:bg-ink-950/30">
              TOEFL dan IELTS adalah merek dagang resmi pemiliknya. LinguaPrep tidak berafiliasi dengan
              ETS, British Council, IDP, atau Cambridge. Skor simulasi adalah estimasi.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
