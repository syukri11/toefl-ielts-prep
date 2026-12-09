# LinguaPrep — TOEFL & IELTS Prep Hub

Platform belajar mandiri untuk **TOEFL iBT**, **TOEFL ITP**, dan **IELTS Academic**. Dibangun dengan Next.js, berjalan sepenuhnya di browser (local-first), dan bisa di-deploy ke Vercel.

**Live demo:** [toefl-ielts-prep.vercel.app](https://toefl-ielts-prep.vercel.app)

> Proyek ini independen. TOEFL dan IELTS adalah merek dagang resmi pemiliknya. LinguaPrep tidak berafiliasi dengan ETS, British Council, IDP, atau Cambridge. Semua soal adalah materi latihan original, bukan soal ujian resmi.

## Konten saat ini

- **672+ soal & task** siap pakai: reading, listening, grammar, vocabulary, writing, dan speaking.
- **3 paket simulasi**: TOEFL iBT, TOEFL ITP, dan IELTS Academic.
- **154 kata akademik** dengan flashcard SRS.
- **12 topik grammar** dengan cheat sheet, contoh, kesalahan umum, dan latihan.
- **32 lesson** dalam tiga kurikulum (12 + 8 + 12 minggu).
- **AI Question Studio** untuk menambah soal baru tanpa batas dengan Gemini.

## Fitur

- **Kursus terstruktur** — TOEFL iBT 12 minggu, TOEFL ITP 8 minggu, IELTS Academic 12 minggu.
- **Placement test** — 15 soal untuk menentukan titik mulai.
- **Bank soal** — reading, listening, grammar, vocabulary, dengan pembahasan dan filter skill/level.
- **Simulasi ujian** — TOEFL iBT, TOEFL ITP, dan IELTS Academic. Timer per section, flag, review, autosave, dan estimasi skor.
- **Writing & Speaking** — editor dengan word count, perekaman mikrofon, dan feedback via Google Gemini (opsional).
- **AI Question Studio** — buat soal latihan tambahan tanpa batas dengan Gemini.
- **Vocabulary SRS** — flashcard dengan spaced repetition (box 0–5).
- **Grammar center** — 12 topik dengan cheat sheet, contoh, kesalahan umum, dan latihan.
- **Study planner** — countdown ujian, rencana 7 hari otomatis, dan checklist tugas.
- **Analitik** — streak, aktivitas 14 hari, tren skor mock, breakdown per section.
- **Local-first** — progres, jawaban, catatan, dan pengaturan tersimpan di browser. Tersedia export/import JSON.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Build produksi:

```bash
npm run build
npm run start
```

## Konfigurasi AI (opsional)

1. Buka **Pengaturan**.
2. Tempel Google Gemini API key (dapatkan di Google AI Studio).
3. Pilih model (default: `gemini-2.5-flash`).
4. Klik **Tes koneksi**.

API key disimpan di `localStorage` browser dan dikirim langsung ke Google—bukan ke server aplikasi. Tanpa API key, writing dan speaking tetap dinilai dengan rubrik lokal.

Untuk situs publik, batasi API key di Google AI Studio ke domain Vercel-mu (HTTP referrer restriction).

## Struktur proyek

```
src/
  app/                 # halaman App Router
  components/
    charts/            # Recharts
    exam/              # mock runner, writing/speaking panel, feedback
    layout/            # AppShell, sidebar, theme
    practice/          # PracticeSession
    providers/         # AppProvider (local-first state)
    ui/                # primitives, icon
  data/                # kursus, soal, mock, vocabulary, grammar
  lib/                 # tipe, storage, scoring, AI, audio, utils
```

## Deploy ke Vercel

1. Push repo ke GitHub.
2. Buka [vercel.com](https://vercel.com), pilih **Add New Project**, lalu import repo.
3. Framework preset: **Next.js** (otomatis). Tidak ada environment variable wajib.
4. Deploy.

Setiap `git push` ke branch utama akan otomatis deploy ulang.

## Catatan data

- Progres belajar disimpan per-origin browser. Progres di `localhost` tidak otomatis muncul di domain Vercel; gunakan **Export/Import backup** di Pengaturan.
- Rekaman speaking tidak disimpan permanen setelah sesi berakhir. Feedback AI disimpan bersama attempt.
- Skor simulasi adalah estimasi, bukan skor resmi.

## Lisensi

MIT — lihat [LICENSE](./LICENSE).
