import type { Course, CourseLesson, CourseWeek, ExamId, Skill } from "@/lib/types";
import { EXAMS } from "@/lib/constants";

interface LessonSeed {
  week: number;
  title: string;
  subtitle: string;
  theme: string;
  focus: string;
  skill: Skill;
  duration: number;
  objectives: string[];
  concept: string[];
  strategy: string[];
  example?: string;
  practice: string;
  checkpoint: string;
  practiceSkill?: Skill;
}

function buildLesson(exam: ExamId, seed: LessonSeed): CourseLesson {
  const id = `${exam}-w${seed.week}`;
  return {
    id,
    slug: id,
    title: seed.title,
    subtitle: seed.subtitle,
    durationMinutes: seed.duration,
    skill: seed.skill,
    objectives: seed.objectives,
    practiceSkill: seed.practiceSkill ?? seed.skill,
    checkpoint: seed.checkpoint,
    sections: [
      {
        heading: "Fokus minggu ini",
        body: [seed.focus],
      },
      {
        heading: "Konsep inti",
        body: seed.concept,
      },
      {
        heading: "Strategi ujian",
        body: [
          "Terapkan langkah-langkah ini setiap kali berlatih, bukan hanya saat mock test:",
        ],
        bullets: seed.strategy,
      },
      ...(seed.example
        ? [
            {
              heading: "Contoh penerapan",
              body: [seed.example],
            },
          ]
        : []),
      {
        heading: "Latihan & checklist",
        body: [seed.practice],
        tip: seed.checkpoint,
      },
    ],
  };
}

function buildWeek(exam: ExamId, seed: LessonSeed): CourseWeek {
  return {
    id: `${exam}-week-${seed.week}`,
    number: seed.week,
    title: seed.title,
    theme: seed.theme,
    focus: seed.focus,
    lessons: [buildLesson(exam, seed)],
  };
}

function buildCourse(
  exam: ExamId,
  seeds: LessonSeed[],
  extra: Pick<Course, "level" | "hoursPerWeek" | "target" | "description" | "subtitle">,
): Course {
  const meta = EXAMS[exam];
  return {
    id: exam,
    title: meta.name,
    subtitle: extra.subtitle,
    description: extra.description,
    level: extra.level,
    durationWeeks: seeds.length,
    hoursPerWeek: extra.hoursPerWeek,
    color: meta.color,
    icon: meta.icon,
    target: extra.target,
    weeks: seeds.map((seed) => buildWeek(exam, seed)),
  };
}

const TOEFL_IBT_SEEDS: LessonSeed[] = [
  {
    week: 1,
    title: "Fondasi & diagnostic",
    subtitle: "Pahami format ujian, kenali level, dan susun rencana",
    theme: "Foundation",
    focus:
      "Minggu pertama bukan tentang mengejar skor, tetapi memastikan kamu tahu apa yang diuji, di mana posisimu, dan bagaimana belajar selama 11 minggu ke depan.",
    skill: "reading",
    duration: 35,
    objectives: [
      "Memahami format dan urutan section TOEFL iBT",
      "Menyelesaikan diagnostic test untuk baseline",
      "Menentukan target skor dan jadwal belajar",
    ],
    concept: [
      "TOEFL iBT mengukur kemampuan akademik dalam empat section: Reading, Listening, Speaking, dan Writing. Setiap section bernilai 0–30, sehingga total skor 0–120. Reading dan Listening sepenuhnya dinilai otomatis, sedangkan Speaking dan Writing dinilai dengan rubrik.",
      "Yang paling sering menjebak pemula adalah menganggap TOEFL sebagai tes hafalan. Padahal yang diuji adalah kemampuan memahami teks akademik, menangkap ide dari audio, lalu merespons secara terstruktur dalam waktu terbatas.",
    ],
    strategy: [
      "Kerjakan diagnostic tanpa melihat jawaban agar baseline-nya jujur.",
      "Catat dua section terlemah; di situlah alokasi latihan ekstra.",
      "Targetkan latihan 45–60 menit per hari, bukan maraton sekali seminggu.",
      "Simpan semua hasil mock untuk melihat tren, bukan hanya skor terakhir.",
    ],
    example:
      "Jika diagnostic Reading 18/30 dan Listening 22/30, prioritaskan Reading 3 sesi per minggu dan Listening 2 sesi, sambil tetap menyisakan waktu untuk Speaking/Writing.",
    practice:
      "Kerjakan placement test di LinguaPrep, lalu pilih satu full mock sebagai baseline. Setelah selesai, tulis tiga hal: skor per section, jenis soal yang paling sering salah, dan satu kebiasaan belajar yang ingin kamu perbaiki.",
    checkpoint: "Kamu punya baseline skor dan rencana mingguan yang realistis.",
    practiceSkill: "reading",
  },
  {
    week: 2,
    title: "Grammar inti untuk TOEFL",
    subtitle: "Clause, agreement, tense, dan modifier",
    theme: "Grammar",
    focus:
      "Grammar bukan section terpisah di iBT, tetapi kesalahan grammar langsung terasa di Writing dan Speaking. Menguasai struktur inti juga membuat membaca kalimat panjang jauh lebih cepat.",
    skill: "grammar",
    duration: 40,
    objectives: [
      "Mengenali independent dan dependent clause",
      "Menghindari kesalahan subject–verb agreement",
      "Memahami fungsi modifier dan referensi pronoun",
    ],
    concept: [
      "Kalimat akademik sering panjang karena berisi beberapa clause. Kunci membacanya adalah menemukan subject dan verb utama lebih dulu, lalu menandai clause tambahan. Jika kamu bisa memisahkan inti kalimat dari hiasannya, pertanyaan inference dan vocabulary akan terasa lebih mudah.",
      "Untuk Writing, kesalahan paling umum bukan grammar yang rumit, melainkan hal dasar: subject dan verb tidak cocok, tense berpindah tanpa alasan, pronoun tidak jelas merujuk ke siapa, dan modifier menggantung.",
    ],
    strategy: [
      "Saat membaca kalimat panjang, coret anak kalimat dan temukan S–V utama.",
      "Hafalkan pola lima tense yang paling sering dipakai dalam esai akademik.",
      "Setelah menulis, audit setiap kalimat: siapa subject-nya, apa verb-nya, apakah cocok?",
      "Untuk modifier, pastikan kata yang dijelaskan berada tepat setelah frasa modifier.",
    ],
    example:
      "Kalimat: “The researchers, who had spent months collecting data in remote villages, concluded that the pattern was consistent.” Inti kalimatnya: researchers concluded that the pattern was consistent.",
    practice:
      "Kerjakan 25 soal grammar bertema clause dan agreement. Untuk setiap jawaban salah, tulis ulang kalimatnya dengan benar—jangan hanya mencatat kunci.",
    checkpoint: "Kamu bisa menemukan S–V utama dalam kalimat akademik panjang.",
    practiceSkill: "grammar",
  },
  {
    week: 3,
    title: "Academic vocabulary & paraphrase",
    subtitle: "Kata akademik, word family, dan parafrase",
    theme: "Vocabulary",
    focus:
      "TOEFL tidak menguji kata-kata langka secara acak; yang diuji adalah kata akademik yang muncul berulang di teks, lecture, dan esai. Fokus pada kedalaman penggunaan, bukan sekadar hafal arti.",
    skill: "vocabulary",
    duration: 35,
    objectives: [
      "Menguasai 60 kata akademik prioritas",
      "Mengenali word family dan kolokasi",
      "Memparafrase kalimat tanpa mengubah makna",
    ],
    concept: [
      "Pengetahuan kosakata yang berguna terdiri dari tiga lapis: arti, bentuk keluarga kata, dan kolokasi. Misalnya, kamu perlu tahu bahwa “analyze” adalah verb, “analysis” noun, dan “analytical” adjective, serta bahwa kita mengatakan “conduct an analysis,” bukan “do an analysis” dalam konteks akademik.",
      "Parafrase adalah kemampuan inti TOEFL. Di Reading, kamu harus mengenali jawaban yang menggunakan kata berbeda dari teks. Di Writing, kamu harus menyatakan ide dengan kata sendiri. Latihan parafrase melatih keduanya sekaligus.",
    ],
    strategy: [
      "Pelajari kata dalam kalimat, bukan dalam daftar terpisah.",
      "Catat kolokasi umum: verb + noun, adjective + noun, preposition.",
      "Saat memparafrase, ubah minimal dua elemen: struktur dan pilihan kata.",
      "Gunakan flashcard SRS agar kata sulit muncul lebih sering.",
    ],
    example:
      "Asli: “The increase in urban population has led to a shortage of housing.” Parafrase: “Rapid urban growth has created a housing deficit.”",
    practice:
      "Review 30 kartu vocabulary, lalu parafrase 10 kalimat dari passage yang sudah kamu baca. Bandingkan hasilmu dengan versi asli: apakah maknanya tetap sama?",
    checkpoint: "Kamu bisa menjelaskan sebuah ide dengan dua cara berbeda.",
    practiceSkill: "vocabulary",
  },
  {
    week: 4,
    title: "Reading: main idea & detail",
    subtitle: "Menemukan inti paragraf dan bukti yang tepat",
    theme: "Reading",
    focus:
      "Sebagian besar pertanyaan Reading TOEFL adalah main idea, detail, dan factual information. Dua keterampilan ini adalah fondasi sebelum masuk ke inference dan rhetorical purpose.",
    skill: "reading",
    duration: 45,
    objectives: [
      "Menemukan topic sentence dan main idea paragraf",
      "Memindai detail tanpa membaca ulang seluruh teks",
      "Membedakan detail pendukung dari ide utama",
    ],
    concept: [
      "Paragraf akademik biasanya bergerak dari umum ke spesifik. Topic sentence sering ada di awal, tetapi bisa juga di akhir. Main idea adalah klaim yang mencakup seluruh paragraf, bukan detail paling menarik di dalamnya.",
      "Pertanyaan detail meminta informasi yang secara eksplisit tertulis. Kuncinya adalah keyword matching: cari nama, angka, atau istilah unik dari pertanyaan, lalu baca kalimat di sekitarnya. Jangan membaca seluruh passage untuk setiap soal.",
    ],
    strategy: [
      "Baca pertanyaan lebih dulu, lalu cari keyword di passage.",
      "Untuk main idea, tanyakan: “Apa klaim yang dibuktikan seluruh paragraf ini?”",
      "Waspadai opsi yang benar secara fakta tetapi hanya detail kecil.",
      "Tandai kalimat bukti agar mudah saat review.",
    ],
    example:
      "Jika paragraf membahas tiga penyebab penurunan populasi kupu-kupu, main idea-nya adalah “beberapa faktor menyebabkan penurunan populasi,” bukan “pesticide adalah salah satu penyebab.”",
    practice:
      "Kerjakan 2 passage Reading (10 soal). Untuk setiap jawaban, tulis nomor kalimat yang menjadi bukti. Jika kamu tidak bisa menemukan buktinya, jawaban itu belum cukup kuat.",
    checkpoint: "Setiap jawaban detail-mu punya bukti kalimat yang jelas.",
    practiceSkill: "reading",
  },
  {
    week: 5,
    title: "Reading: inference & vocabulary",
    subtitle: "Membaca yang tersirat dan konteks kata",
    theme: "Reading",
    focus:
      "Inference dan vocabulary-in-context adalah soal yang paling sering menurunkan skor. Keduanya menuntut pembacaan aktif: menghubungkan petunjuk, bukan mencari kata yang sama persis.",
    skill: "reading",
    duration: 45,
    objectives: [
      "Menarik kesimpulan yang didukung teks",
      "Menentukan makna kata dari konteks",
      "Mengenali tone dan rhetorical purpose",
    ],
    concept: [
      "Inference bukan tebakan bebas. Jawaban yang benar selalu punya dukungan tersirat yang kuat di teks. Jika sebuah opsi membutuhkan asumsi dari luar passage, biasanya itu jebakan.",
      "Untuk vocabulary, jangan bertanya “apa arti kata ini?” tetapi “apa arti kata ini di kalimat ini?” Kata seperti “support,” “subject,” dan “critical” punya makna berbeda tergantung konteks akademiknya.",
    ],
    strategy: [
      "Untuk inference, cari dua petunjuk yang saling menguatkan.",
      "Untuk vocabulary, ganti kata dengan setiap opsi dan baca ulang kalimatnya.",
      "Perhatikan kata penanda kontras: however, although, despite, rather than.",
      "Eliminasi opsi yang terlalu ekstrem atau tidak didukung teks.",
    ],
    example:
      "Teks: “Although the policy was praised by economists, its benefits were slow to reach rural households.” Inference: implementasi kebijakan tidak merata atau membutuhkan waktu.",
    practice:
      "Kerjakan 15 soal inference dan vocabulary. Untuk setiap soal, tulis alasan mengapa tiga opsi salah—ini melatih presisi.",
    checkpoint: "Kamu bisa membedakan kesimpulan yang didukung dari asumsi pribadi.",
    practiceSkill: "reading",
  },
  {
    week: 6,
    title: "Reading: sentence & summary",
    subtitle: "Sentence simplification, insert text, dan summary",
    theme: "Reading",
    focus:
      "Tiga tipe soal ini menguji pemahaman struktur, alur, dan hierarki ide. Mereka terasa sulit karena jawabannya tidak selalu memakai kata yang sama dengan teks.",
    skill: "reading",
    duration: 45,
    objectives: [
      "Memilih kalimat yang mempertahankan makna inti",
      "Menempatkan kalimat sisipan pada alur yang logis",
      "Membedakan ide utama dari detail dalam summary",
    ],
    concept: [
      "Sentence simplification meminta versi paling ringkas yang maknanya sama. Jawaban benar mempertahankan subjek, aksi, dan hubungan logis utama; jawaban salah biasanya menghilangkan informasi penting atau menambahkan klaim baru.",
      "Insert text menguji kohesi. Perhatikan pronoun, kata rujukan, dan hubungan sebab-akibat. Kalimat sisipan harus nyambung dengan kalimat sebelumnya dan sesudahnya, bukan hanya dengan satu kalimat.",
      "Summary meminta 3 ide utama dari 6 opsi. Detail kecil dan klaim yang terlalu luas biasanya bukan jawaban.",
    ],
    strategy: [
      "Untuk simplification, cari inti S–V–O dan bandingkan dengan setiap opsi.",
      "Untuk insert text, baca kalimat sebelum dan sesudah slot, lalu cari kata penghubung.",
      "Untuk summary, tandai ide yang muncul di lebih dari satu paragraf.",
      "Buang opsi yang benar tetapi hanya detail pendukung.",
    ],
    practice:
      "Kerjakan satu set Reading lengkap (20 soal) dalam 35 menit. Setelah itu, review khusus soal simplification, insert text, dan summary.",
    checkpoint: "Kamu bisa menjelaskan mengapa jawaban summary yang salah terlalu sempit atau terlalu luas.",
    practiceSkill: "reading",
  },
  {
    week: 7,
    title: "Listening: conversation & lecture",
    subtitle: "Note-taking, detail, dan struktur audio",
    theme: "Listening",
    focus:
      "Listening TOEFL bukan tes mengingat semua kata. Kamu perlu menangkap tujuan pembicaraan, ide utama, dan detail yang ditanyakan. Note-taking yang efisien adalah kuncinya.",
    skill: "listening",
    duration: 40,
    objectives: [
      "Mengenali purpose dan main idea percakapan",
      "Mencatat detail dengan simbol dan singkatan",
      "Memahami struktur lecture: contoh, kontras, cause-effect",
    ],
    concept: [
      "Conversation biasanya punya masalah dan solusi. Dosen atau staf kampus menjelaskan pilihan, lalu mahasiswa mempertimbangkan. Pertanyaan sering menyasar alasan, sikap, dan langkah berikutnya.",
      "Lecture akademik punya struktur. Pembicara sering memberikan definisi, contoh, perbandingan, dan kesimpulan. Kata sinyal seperti “however,” “for example,” “the key point is,” dan “in contrast” membantu memetakan alur.",
    ],
    strategy: [
      "Sebelum audio, baca pertanyaan untuk tahu apa yang dicari.",
      "Catat kata kunci, bukan kalimat lengkap.",
      "Gunakan simbol: → sebab, ≠ kontras, + tambahan, ? pertanyaan.",
      "Jika tertinggal, lepaskan detail dan fokus ke ide besar.",
    ],
    example:
      "Saat mendengar “The main reason is not cost, but accessibility,” catat: reason ≠ cost, = access. Ini langsung menjawab soal purpose atau main idea.",
    practice:
      "Dengarkan satu lecture dan satu conversation, catat 10 kata kunci, lalu jawab soal tanpa memutar ulang. Baru setelah selesai, dengarkan ulang untuk memeriksa.",
    checkpoint: "Catatanmu bisa menjelaskan alur audio tanpa mendengarkan ulang.",
    practiceSkill: "listening",
  },
  {
    week: 8,
    title: "Listening: function & attitude",
    subtitle: "Membaca maksud pembicara dari intonasi dan konteks",
    theme: "Listening",
    focus:
      "Soal function dan attitude sering tampak sederhana, tetapi jawabannya tidak selalu literal. Kamu harus mendengar nada, pilihan kata, dan hubungan antar pembicara.",
    skill: "listening",
    duration: 40,
    objectives: [
      "Mengenali fungsi tuturan: setuju, ragu, mengoreksi, mengusulkan",
      "Menentukan sikap pembicara terhadap suatu ide",
      "Memahami organization dan connecting content",
    ],
    concept: [
      "Fungsi tuturan adalah alasan pembicara mengatakan sesuatu. “That’s one way to look at it” bisa berarti ragu, bukan setuju. Perhatikan intonasi dan kata setelahnya.",
      "Attitude adalah sikap pembicara: antusias, skeptis, prihatin, atau netral. Sering muncul dalam pertanyaan “What is the professor’s attitude toward…?” Jawaban biasanya didukung oleh adjective dan contoh yang dipilih pembicara.",
    ],
    strategy: [
      "Dengarkan kata evaluatif: interesting, unfortunately, surprisingly, questionable.",
      "Perhatikan perubahan topik dan kata penghubung.",
      "Untuk organization, pikirkan fungsi bagian: definisi, contoh, kontras, kesimpulan.",
      "Jangan memilih jawaban yang terlalu kuat jika audio hanya menunjukkan keraguan.",
    ],
    practice:
      "Kerjakan 20 soal Listening dari bank soal. Untuk soal function/attitude yang salah, tulis kutipan audio yang seharusnya menjadi petunjuk.",
    checkpoint: "Kamu tidak lagi menafsirkan tuturan secara literal.",
    practiceSkill: "listening",
  },
  {
    week: 9,
    title: "Speaking: independent task",
    subtitle: "15 detik persiapan, 45 detik menjawab",
    theme: "Speaking",
    focus:
      "Task 1 meminta pendapat pribadi dengan alasan dan contoh. Skor tinggi datang dari jawaban yang terstruktur, lancar, dan spesifik—bukan dari kosakata paling rumit.",
    skill: "speaking",
    duration: 40,
    objectives: [
      "Membuat kerangka jawaban dalam 15 detik",
      "Menyampaikan posisi, dua alasan, dan contoh",
      "Mengelola waktu 45 detik tanpa terdengar terburu-buru",
    ],
    concept: [
      "Struktur aman untuk Task 1: posisi → alasan pertama → detail/contoh → alasan kedua → penutup singkat. Kamu tidak perlu dua alasan jika satu alasan bisa dijelaskan dengan contoh yang kuat, tetapi dua alasan biasanya lebih aman.",
      "Penilai tidak mencari jawaban “benar.” Mereka menilai apakah pendapatmu jelas, didukung, dan disampaikan dengan bahasa yang cukup baik. Jangan menghabiskan 15 detik persiapan untuk menulis kalimat lengkap—buat kata kunci saja.",
    ],
    strategy: [
      "Gunakan template: “I believe… because… For example…”",
      "Siapkan dua alasan universal: efisiensi dan dampak jangka panjang.",
      "Latih dengan timer; jangan melebihi 45 detik.",
      "Rekam dan dengarkan kembali untuk memperbaiki filler dan pengulangan.",
    ],
    example:
      "Prompt: “Do you agree that students should take a gap year before university?” Jawaban: posisi setuju → alasan: pengalaman dan kematangan → contoh: bekerja/volunteer → alasan kedua: keputusan jurusan lebih tepat.",
    practice:
      "Rekam 5 jawaban Task 1 masing-masing 45 detik. Dengar ulang dan tandai filler (“um,” “you know”), pengulangan kata, dan bagian yang kehilangan arah.",
    checkpoint: "Kamu bisa menyelesaikan jawaban 45 detik dengan struktur yang jelas.",
    practiceSkill: "speaking",
  },
  {
    week: 10,
    title: "Speaking: integrated tasks",
    subtitle: "Read–listen–speak dan listen–speak",
    theme: "Speaking",
    focus:
      "Task 2–4 menguji kemampuan merangkum informasi dari sumber lain. Kuncinya bukan opini pribadi, tetapi akurasi dan seleksi informasi.",
    skill: "speaking",
    duration: 45,
    objectives: [
      "Mengintegrasikan poin dari reading dan listening",
      "Menggunakan template transisi yang alami",
      "Menghindari opini pribadi pada integrated tasks",
    ],
    concept: [
      "Task 2 biasanya meminta kamu menjelaskan hubungan antara reading dan listening. Task 3 meminta merangkum sikap pembicara terhadap konsep dari reading. Task 4 meminta merangkum lecture dengan contoh.",
      "Penilaian fokus pada completeness dan coherence. Kamu harus menyebut ide utama dari setiap sumber, lalu menjelaskan hubungannya. Detail yang terlalu banyak bisa membuatmu kehabisan waktu.",
    ],
    strategy: [
      "Gunakan template: “The reading discusses… The speaker, however, argues…”",
      "Saat membaca, catat definisi dan dua alasan.",
      "Saat mendengar, catat apakah pembicara setuju, menolak, atau memberi contoh.",
      "Latih transisi: “First,” “In addition,” “According to the lecture,” “This contradicts…”",
    ],
    practice:
      "Kerjakan satu set Speaking lengkap (4 task) dalam waktu resmi. Rekam semuanya, lalu nilai dengan rubrik: delivery, language use, topic development.",
    checkpoint: "Kamu bisa merangkum dua sumber tanpa menambahkan opini pribadi.",
    practiceSkill: "speaking",
  },
  {
    week: 11,
    title: "Writing: integrated & discussion",
    subtitle: "Dua task, dua strategi berbeda",
    theme: "Writing",
    focus:
      "Writing iBT terdiri dari Integrated Writing (read–listen–write) dan Academic Discussion (opini singkat). Keduanya menuntut struktur berbeda: yang pertama akurat, yang kedua argumentatif.",
    skill: "writing",
    duration: 50,
    objectives: [
      "Menulis Integrated Writing 150–225 kata dalam 20 menit",
      "Menulis Academic Discussion 100–150 kata dalam 10 menit",
      "Menggunakan template yang tidak terdengar kaku",
    ],
    concept: [
      "Integrated Writing meminta kamu menjelaskan bagaimana lecture merespons reading. Biasanya lecture membantah tiga poin reading. Struktur aman: pengantar singkat → tiga paragraf yang masing-masing menyebut poin reading dan bantahan lecture → kesimpulan singkat.",
      "Academic Discussion meminta pendapatmu dalam diskusi kelas online. Kamu perlu merespons prompt dan merujuk ke pendapat orang lain. Struktur: posisi → alasan → contoh → kesimpulan. Jangan menulis esai panjang; fokus pada kualitas argumen.",
    ],
    strategy: [
      "Untuk Integrated, catat tiga poin reading sebelum audio.",
      "Saat listening, catat bantahan dan detail pendukungnya.",
      "Jangan menyalin kalimat dari reading; parafrase.",
      "Untuk Discussion, gunakan contoh spesifik dan hindari generalisasi kosong.",
    ],
    example:
      "Integrated: Reading mengklaim kebijakan mengurangi kemacetan; Lecture menyebut data menunjukkan kemacetan justru pindah ke jalan kecil. Tulis hubungan kontras ini secara eksplisit.",
    practice:
      "Tulis satu Integrated dan satu Academic Discussion dalam waktu resmi. Gunakan fitur AI feedback di LinguaPrep untuk melihat skor per kriteria.",
    checkpoint: "Kamu punya template sendiri untuk kedua task dan bisa selesai tepat waktu.",
    practiceSkill: "writing",
  },
  {
    week: 12,
    title: "Full mock & strategi hari-H",
    subtitle: "Simulasi lengkap, review, dan rencana ujian",
    theme: "Simulation",
    focus:
      "Minggu terakhir adalah tentang performa, bukan materi baru. Fokus pada simulasi penuh, manajemen energi, dan review kesalahan yang berulang.",
    skill: "reading",
    duration: 60,
    objectives: [
      "Menyelesaikan full mock dalam kondisi mendekati ujian",
      "Menganalisis pola kesalahan, bukan hanya skor",
      "Menyusun strategi waktu dan energi untuk hari-H",
    ],
    concept: [
      "Skor mock tidak selalu naik linear. Yang penting adalah melihat tren per section dan jenis soal. Jika Reading stagnan, cek apakah masalahnya kecepatan, vocabulary, atau strategi membaca.",
      "Di hari ujian, stamina berpengaruh besar. Biasakan duduk fokus selama durasi penuh, atur hidrasi, dan latih urutan pengerjaan yang paling nyaman untukmu.",
    ],
    strategy: [
      "Kerjakan mock di waktu yang sama dengan jadwal ujian asli.",
      "Jangan membuka kamus atau jeda panjang di tengah section.",
      "Setelah mock, review hanya soal yang salah dan ragu-ragu.",
      "Buat satu halaman “reminder hari-H”: strategi, jebakan, dan timing.",
    ],
    practice:
      "Kerjakan full mock TOEFL iBT. Setelah hasil keluar, pilih tiga soal yang paling banyak menghabiskan waktu dan tulis strategi alternatifnya.",
    checkpoint: "Kamu siap menghadapi ujian dengan rutinitas yang sudah terlatih.",
    practiceSkill: "reading",
  },
];

const TOEFL_ITP_SEEDS: LessonSeed[] = [
  {
    week: 1,
    title: "Format ITP & Listening Part A",
    subtitle: "Short dialogues dan strategi dasar",
    theme: "Foundation",
    focus:
      "TOEFL ITP terdiri dari Listening (50 soal), Structure & Written Expression (40 soal), dan Reading (50 soal). Listening Part A berisi percakapan pendek dengan satu pertanyaan.",
    skill: "listening",
    duration: 35,
    objectives: [
      "Memahami struktur dan skor TOEFL ITP",
      "Mengenali pola short dialogue",
      "Menentukan jawaban dari paraphrase, bukan kata yang sama",
    ],
    concept: [
      "Pada Part A, kamu mendengar percakapan singkat antara dua orang, lalu satu pertanyaan. Jawaban yang benar sering merupakan parafrase dari apa yang dikatakan—bukan kata yang persis sama. Ini adalah jebakan klasik: opsi yang mengulang kata dari audio biasanya salah.",
      "Fokus pada speaker kedua. Biasanya speaker pertama memberi konteks, dan speaker kedua memberikan informasi kunci: penolakan, saran, koreksi, atau kesimpulan.",
    ],
    strategy: [
      "Baca pilihan jawaban sebelum audio diputar untuk memprediksi topik.",
      "Dengarkan speaker kedua dengan ekstra hati-hati.",
      "Waspadai kata yang sama persis—biasanya jebakan.",
      "Jika tidak yakin, pilih jawaban yang paling masuk akal secara konteks.",
    ],
    practice:
      "Kerjakan 30 soal Listening Part A. Setelah selesai, tandai soal yang jawabannya merupakan parafrase.",
    checkpoint: "Kamu tidak lagi memilih jawaban hanya karena kata-katanya sama.",
    practiceSkill: "listening",
  },
  {
    week: 2,
    title: "Listening Part B & C",
    subtitle: "Percakapan panjang dan talks",
    theme: "Listening",
    focus:
      "Part B berisi percakapan panjang, Part C berisi ceramah pendek. Keduanya menuntut note-taking dan pemahaman struktur.",
    skill: "listening",
    duration: 40,
    objectives: [
      "Mencatat ide utama dan detail penting",
      "Mengenali topik, tujuan, dan kesimpulan",
      "Menjawab pertanyaan tentang implikasi",
    ],
    concept: [
      "Percakapan panjang biasanya memiliki masalah, diskusi, dan solusi. Ceramah memiliki topik, beberapa poin, dan kesimpulan. Pertanyaan sering menanyakan topik utama, detail, dan apa yang bisa disimpulkan.",
      "Karena audio hanya diputar sekali, jangan mencoba mencatat semua kata. Catat kata benda dan kata kerja kunci, serta hubungan sebab-akibat.",
    ],
    strategy: [
      "Gunakan singkatan dan simbol.",
      "Tandai perubahan topik dengan garis atau panah.",
      "Untuk pertanyaan implication, pilih jawaban yang paling dekat dengan nada pembicara.",
      "Latih fokus 3–4 menit tanpa jeda.",
    ],
    practice:
      "Dengarkan 2 percakapan panjang dan 2 talks. Buat catatan satu halaman, lalu jawab soal tanpa mengulang audio.",
    checkpoint: "Catatanmu cukup untuk menjawab soal tanpa mengulang audio.",
    practiceSkill: "listening",
  },
  {
    week: 3,
    title: "Structure: sentence completion",
    subtitle: "Clause, agreement, dan word order",
    theme: "Structure",
    focus:
      "Structure berisi 15 soal sentence completion. Kamu harus memilih kata atau frasa yang melengkapi kalimat secara gramatikal.",
    skill: "grammar",
    duration: 40,
    objectives: [
      "Mengenali pola kalimat yang diuji",
      "Memilih bentuk kata yang tepat",
      "Mengeliminasi opsi dengan cepat",
    ],
    concept: [
      "Soal structure biasanya menguji satu dari beberapa pola: subject–verb agreement, tense, passive voice, clause connector, comparative, preposition, atau word form. Kalimatnya sering panjang, tetapi masalahnya biasanya lokal—hanya di sekitar blank.",
      "Strategi paling efisien: baca seluruh kalimat untuk menemukan subject dan verb, lalu periksa apakah blank membutuhkan noun, verb, adjective, adverb, atau connector.",
    ],
    strategy: [
      "Tentukan jenis kata yang dibutuhkan sebelum melihat opsi.",
      "Cari subject dan verb utama.",
      "Periksa apakah ada dua clause yang perlu connector.",
      "Buang opsi yang duplikat secara gramatikal.",
    ],
    practice:
      "Kerjakan 30 soal structure. Untuk setiap kesalahan, tulis aturan grammar yang dilanggar dalam satu kalimat.",
    checkpoint: "Kamu bisa menebak jenis kata yang dibutuhkan sebelum membaca opsi.",
    practiceSkill: "grammar",
  },
  {
    week: 4,
    title: "Written expression",
    subtitle: "Menemukan satu kesalahan dalam kalimat",
    theme: "Grammar",
    focus:
      "Written Expression berisi 25 soal. Setiap kalimat memiliki empat bagian bergaris bawah, dan satu di antaranya salah.",
    skill: "grammar",
    duration: 40,
    objectives: [
      "Memeriksa agreement, tense, pronoun, dan word form",
      "Mengenali kesalahan paralelisme",
      "Bekerja cepat tanpa membaca berulang kali",
    ],
    concept: [
      "Kesalahan yang diuji biasanya termasuk: subject–verb agreement, pronoun reference, tense inconsistency, adjective vs adverb, preposition, parallel structure, dan word form. Bagian yang salah sering terlihat benar jika dibaca sekilas.",
      "Periksa setiap opsi secara sistematis. Jangan hanya memilih bagian yang terdengar aneh—periksa apakah ada alasan gramatikal yang jelas.",
    ],
    strategy: [
      "Baca kalimat utuh, lalu periksa setiap bagian bergaris bawah.",
      "Cek S–V agreement terlebih dahulu.",
      "Perhatikan kata yang seharusnya parallel.",
      "Jika dua opsi tampak salah, pilih yang melanggar aturan paling dasar.",
    ],
    practice:
      "Kerjakan 40 soal written expression dalam 20 menit. Catat jenis kesalahan yang paling sering kamu lewatkan.",
    checkpoint: "Kamu punya checklist kesalahan yang bisa diperiksa dalam 20 detik.",
    practiceSkill: "grammar",
  },
  {
    week: 5,
    title: "Reading: main idea & detail",
    subtitle: "Membaca cepat dan menemukan bukti",
    theme: "Reading",
    focus:
      "Reading ITP memiliki 50 soal dalam 55 menit. Kecepatan membaca dan kemampuan menemukan bukti adalah faktor utama.",
    skill: "reading",
    duration: 45,
    objectives: [
      "Menemukan main idea tiap passage",
      "Menjawab detail dengan keyword scanning",
      "Mengelola waktu 55 menit untuk 5 passage",
    ],
    concept: [
      "Passage ITP lebih pendek daripada iBT, tetapi jumlah soalnya banyak. Strategi efektif: baca pertanyaan lebih dulu, lalu scan passage untuk keyword. Untuk main idea, baca kalimat pertama dan terakhir setiap paragraf.",
      "Jangan membaca seluruh passage dengan kecepatan yang sama. Alokasikan waktu lebih untuk pertanyaan inference dan vocabulary, dan lebih sedikit untuk detail langsung.",
    ],
    strategy: [
      "Baca pertanyaan sebelum passage.",
      "Gunakan keyword scanning, bukan membaca ulang semua.",
      "Untuk main idea, fokus pada topic sentence.",
      "Sisakan 5 menit untuk review jawaban yang ragu.",
    ],
    practice:
      "Kerjakan 2 passage ITP (20 soal) dalam 22 menit. Catat waktu per passage.",
    checkpoint: "Kamu bisa menyelesaikan 10 soal per passage di bawah 11 menit.",
    practiceSkill: "reading",
  },
  {
    week: 6,
    title: "Reading: reference & inference",
    subtitle: "Pronoun, implied meaning, dan vocabulary",
    theme: "Reading",
    focus:
      "Soal reference menanyakan kata yang dirujuk pronoun. Soal inference menuntut kesimpulan yang didukung teks. Keduanya sering muncul di ITP.",
    skill: "reading",
    duration: 45,
    objectives: [
      "Menentukan referensi pronoun dengan tepat",
      "Menarik kesimpulan dari petunjuk teks",
      "Menentukan makna kata dari konteks",
    ],
    concept: [
      "Untuk reference, baca kalimat sebelum pronoun dan cari noun yang paling logis. Untuk inference, cari dua petunjuk yang saling mendukung. Untuk vocabulary, ganti kata dengan opsi dan periksa apakah kalimat tetap masuk akal.",
      "Jangan memilih jawaban yang benar secara umum tetapi tidak didukung teks. ITP sering memakai opsi yang terdengar masuk akal sebagai jebakan.",
    ],
    strategy: [
      "Untuk reference, baca satu kalimat sebelum dan sesudah.",
      "Untuk inference, tandai kata penghubung dan kata evaluatif.",
      "Untuk vocabulary, gunakan konteks kalimat, bukan arti kamus pertama.",
      "Eliminasi opsi yang terlalu ekstrem.",
    ],
    practice:
      "Kerjakan 20 soal reference/inference/vocabulary. Untuk setiap jawaban, tulis bukti kalimatnya.",
    checkpoint: "Kamu selalu bisa menunjukkan bukti untuk jawaban inference.",
    practiceSkill: "reading",
  },
  {
    week: 7,
    title: "Simulasi per section",
    subtitle: "Latihan waktu dan stamina",
    theme: "Practice",
    focus:
      "Minggu ini fokus pada kecepatan dan stamina. Kerjakan setiap section secara terpisah dengan waktu resmi.",
    skill: "reading",
    duration: 50,
    objectives: [
      "Menyelesaikan Listening 50 soal dalam 35 menit",
      "Menyelesaikan Structure 40 soal dalam 25 menit",
      "Menyelesaikan Reading 50 soal dalam 55 menit",
    ],
    concept: [
      "ITP tidak memiliki jeda antar-section seperti iBT. Kamu perlu membangun stamina dan ritme. Latihan per section membantu menemukan pacing yang tepat sebelum full mock.",
      "Setelah setiap section, catat jumlah soal yang tidak selesai dan soal yang dijawab dengan ragu. Ini lebih informatif daripada skor mentah.",
    ],
    strategy: [
      "Gunakan timer yang sama dengan ujian asli.",
      "Jangan berhenti di satu soal terlalu lama.",
      "Tandai soal ragu dan kembali jika ada waktu.",
      "Latih pernapasan dan fokus sebelum section dimulai.",
    ],
    practice:
      "Kerjakan tiga section ITP secara berurutan dalam satu sesi. Istirahat 10 menit, lalu review kesalahan.",
    checkpoint: "Kamu tahu pacing per section dan tidak kehabisan waktu.",
    practiceSkill: "reading",
  },
  {
    week: 8,
    title: "Full mock ITP & review",
    subtitle: "Simulasi lengkap dan rencana akhir",
    theme: "Simulation",
    focus:
      "Minggu terakhir: full mock, analisis, dan strategi hari-H. Fokus pada konsistensi dan akurasi.",
    skill: "reading",
    duration: 60,
    objectives: [
      "Menyelesaikan full mock ITP 140 soal",
      "Menganalisis kelemahan per section",
      "Menyusun checklist hari-H",
    ],
    concept: [
      "Skor ITP berkisar 310–677. Perubahan kecil pada jawaban benar bisa mengubah skor konversi, jadi akurasi di soal mudah sangat penting. Jangan kehilangan poin di soal yang seharusnya bisa dijawab.",
      "Review bukan hanya melihat kunci. Untuk setiap kesalahan, tentukan penyebabnya: tidak tahu materi, salah membaca, kehabisan waktu, atau tergoda jebakan.",
    ],
    strategy: [
      "Kerjakan mock tanpa gangguan.",
      "Prioritaskan soal mudah terlebih dahulu.",
      "Jangan mengubah jawaban tanpa alasan kuat.",
      "Siapkan strategi istirahat dan fokus.",
    ],
    practice:
      "Kerjakan full mock TOEFL ITP di LinguaPrep. Setelah hasil keluar, tulis tiga penyebab kesalahan terbanyak.",
    checkpoint: "Kamu siap dengan pacing dan checklist pribadi.",
    practiceSkill: "reading",
  },
];

const IELTS_SEEDS: LessonSeed[] = [
  {
    week: 1,
    title: "Format IELTS & band descriptors",
    subtitle: "Pahami penilaian sebelum mengejar skor",
    theme: "Foundation",
    focus:
      "IELTS Academic memiliki Listening, Reading, Writing, dan Speaking. Skor band 0–9 dihitung dari rata-rata empat section. Memahami band descriptors membantu kamu tahu apa yang sebenarnya dinilai.",
    skill: "reading",
    duration: 35,
    objectives: [
      "Memahami format dan urutan IELTS Academic",
      "Membaca band descriptors Writing dan Speaking",
      "Menentukan target band dan jadwal belajar",
    ],
    concept: [
      "Writing dinilai dari Task Response, Coherence & Cohesion, Lexical Resource, dan Grammatical Range & Accuracy. Speaking dinilai dari Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, dan Pronunciation.",
      "Perbedaan band 6.0 dan 7.0 sering bukan soal kosakata yang lebih sulit, melainkan kontrol yang lebih konsisten: argumen lebih jelas, kesalahan lebih jarang, dan ide dikembangkan dengan contoh yang relevan.",
    ],
    strategy: [
      "Baca band descriptors untuk target band-mu, bukan hanya skor.",
      "Tentukan satu keterampilan yang paling menghambat.",
      "Latihan speaking dan writing harus direkam/ditulis, bukan hanya dibayangkan.",
      "Gunakan mock untuk mengukur, bukan untuk menghakimi.",
    ],
    practice:
      "Kerjakan placement test dan satu full mock IELTS sebagai baseline. Catat band per section.",
    checkpoint: "Kamu tahu target band dan dua area prioritas.",
    practiceSkill: "reading",
  },
  {
    week: 2,
    title: "Grammar & paraphrase foundation",
    subtitle: "Kontrol struktur dan variasi kalimat",
    theme: "Grammar",
    focus:
      "IELTS tidak punya section grammar, tetapi grammar memengaruhi Writing dan Speaking secara langsung. Fokus pada akurasi dasar dan variasi struktur.",
    skill: "grammar",
    duration: 40,
    objectives: [
      "Menguasai complex sentence dan relative clause",
      "Menghindari kesalahan agreement dan tense",
      "Memparafrase prompt dengan aman",
    ],
    concept: [
      "Band 7 gramatikal berarti kamu sering menggunakan struktur kompleks dengan cukup akurat. Struktur kompleks bukan berarti kalimat panjang tanpa jeda; yang penting adalah hubungan logis antar-clause.",
      "Parafrase yang aman mempertahankan makna inti: ubah bentuk kata, susunan kalimat, dan pilihan sinonim—tetapi jangan mengubah klaim.",
    ],
    strategy: [
      "Latih tiga pola: relative clause, conditional, dan concession.",
      "Audit kesalahan agreement dan article setelah menulis.",
      "Parafrase prompt di setiap latihan Writing.",
      "Baca ulang kalimat panjang untuk memastikan tidak ada fragment.",
    ],
    practice:
      "Parafrase 10 prompt Writing Task 2. Untuk masing-masing, tulis dua versi dengan struktur berbeda.",
    checkpoint: "Kamu bisa menulis kalimat kompleks tanpa kehilangan kejelasan.",
    practiceSkill: "grammar",
  },
  {
    week: 3,
    title: "Listening Part 1 & 2",
    subtitle: "Form completion, map, dan multiple choice",
    theme: "Listening",
    focus:
      "Part 1 biasanya percakapan sehari-hari, Part 2 monolog tentang fasilitas atau acara. Soal umum: form completion, map labelling, dan multiple choice.",
    skill: "listening",
    duration: 40,
    objectives: [
      "Mengantisipasi jenis jawaban dari kata sebelum blank",
      "Mengikuti arah pada map",
      "Menghindari distractor pada multiple choice",
    ],
    concept: [
      "Form completion menguji detail spesifik: nama, angka, tanggal, alamat. Sebelum audio, baca kata di sekitar blank dan tentukan jenis jawaban yang dibutuhkan (noun, number, date).",
      "Map labelling membutuhkan orientasi spasial. Tandai starting point, arah (left/right/opposite/next to), dan nama tempat yang sudah ada. Jangan menunggu audio untuk membaca peta.",
    ],
    strategy: [
      "Prediksi jenis jawaban sebelum mendengarkan.",
      "Tulis angka dengan format yang diminta.",
      "Untuk map, tandai arah dan patokan.",
      "Untuk multiple choice, eliminasi opsi yang menyebut hal yang tidak dibicarakan.",
    ],
    practice:
      "Kerjakan 2 set Listening Part 1 dan 2. Fokus pada form completion dan map labelling.",
    checkpoint: "Kamu bisa memprediksi jawaban sebelum audio diputar.",
    practiceSkill: "listening",
  },
  {
    week: 4,
    title: "Listening Part 3 & 4",
    subtitle: "Discussion, matching, dan academic talk",
    theme: "Listening",
    focus:
      "Part 3 berisi diskusi akademik, Part 4 monolog akademik. Soal sering berupa matching, note completion, dan multiple choice.",
    skill: "listening",
    duration: 40,
    objectives: [
      "Mengikuti alur argumen dalam diskusi",
      "Menjawab matching dengan cepat",
      "Mencatat detail pada note completion",
    ],
    concept: [
      "Part 3 melibatkan dua atau lebih speaker yang membahas tugas, penelitian, atau presentasi. Perhatikan siapa mengatakan apa dan sikap mereka. Part 4 adalah monolog dengan struktur topik–poin–contoh.",
      "Matching sering memakai opsi yang disebutkan sekilas sebagai distractor. Tunggu hingga kamu mendengar kecocokan penuh, bukan hanya kata kunci.",
    ],
    strategy: [
      "Tandai perbedaan suara speaker.",
      "Untuk matching, coret opsi yang sudah dipakai.",
      "Untuk note completion, perhatikan batas kata.",
      "Jangan berhenti jika melewatkan satu jawaban; lanjutkan.",
    ],
    practice:
      "Kerjakan 2 set Listening Part 3 dan 4. Catat distractor yang hampir kamu pilih.",
    checkpoint: "Kamu bisa membedakan jawaban benar dari distractor.",
    practiceSkill: "listening",
  },
  {
    week: 5,
    title: "Reading: T/F/NG & scanning",
    subtitle: "Bukti, bukan opini",
    theme: "Reading",
    focus:
      "True/False/Not Given adalah tipe soal yang paling sering menyulitkan. Kuncinya adalah membedakan “tidak disebutkan” dari “salah.”",
    skill: "reading",
    duration: 45,
    objectives: [
      "Membedakan False dan Not Given",
      "Menemukan bukti dengan scanning",
      "Mengelola waktu 60 menit untuk 40 soal",
    ],
    concept: [
      "False berarti teks menyatakan kebalikan dari pernyataan. Not Given berarti teks tidak memberikan informasi yang cukup untuk memutuskan. Jika kamu harus menyimpulkan terlalu jauh, kemungkinan besar itu Not Given.",
      "Jangan membaca seluruh passage lebih dulu. Baca pertanyaan, cari keyword, lalu baca kalimat di sekitarnya. Untuk T/F/NG, tandai bukti yang mendukung keputusanmu.",
    ],
    strategy: [
      "Baca pertanyaan dan underline keyword.",
      "Cari sinonim, bukan kata yang sama persis.",
      "Untuk Not Given, pastikan teks benar-benar tidak menyebutkannya.",
      "Jangan menghabiskan lebih dari 90 detik per soal.",
    ],
    practice:
      "Kerjakan 20 soal T/F/NG. Untuk setiap jawaban, tulis bukti atau alasan “tidak disebutkan.”",
    checkpoint: "Kamu bisa membedakan False dan Not Given tanpa ragu.",
    practiceSkill: "reading",
  },
  {
    week: 6,
    title: "Reading: headings & summary",
    subtitle: "Matching headings, summary completion",
    theme: "Reading",
    focus:
      "Matching headings menguji main idea paragraf, sedangkan summary completion menguji detail dan paraphrasing. Keduanya membutuhkan pemahaman struktur.",
    skill: "reading",
    duration: 45,
    objectives: [
      "Menemukan main idea setiap paragraf",
      "Menyelesaikan summary dengan batas kata",
      "Mengenali paraphrasing pada opsi",
    ],
    concept: [
      "Untuk headings, baca paragraf dengan fokus pada topik dan pesan utamanya, bukan detail pertama. Heading yang benar mencakup seluruh paragraf; heading yang terlalu spesifik biasanya salah.",
      "Summary completion sering menggunakan sinonim dari teks. Perhatikan grammar dan batas kata; jawaban harus masuk secara gramatikal ke dalam summary.",
    ],
    strategy: [
      "Kerjakan headings setelah membaca semua paragraf sekilas.",
      "Coret heading yang sudah dipakai.",
      "Untuk summary, prediksi jenis kata yang dibutuhkan.",
      "Periksa batas kata sebelum menulis.",
    ],
    practice:
      "Kerjakan satu passage dengan headings dan summary completion. Bandingkan jawabanmu dengan pembahasan.",
    checkpoint: "Kamu bisa memilih heading yang mencakup seluruh paragraf.",
    practiceSkill: "reading",
  },
  {
    week: 7,
    title: "Writing Task 1: charts",
    subtitle: "Overview, tren, dan perbandingan",
    theme: "Writing",
    focus:
      "Task 1 meminta deskripsi data dalam 150 kata dan 20 menit. Kamu tidak perlu opini; yang dinilai adalah overview yang jelas, pemilihan data, dan akurasi bahasa.",
    skill: "writing",
    duration: 45,
    objectives: [
      "Menulis overview yang jelas",
      "Mengelompokkan data secara logis",
      "Menggunakan bahasa tren dan perbandingan",
    ],
    concept: [
      "Struktur Task 1: introduction (parafrase prompt) → overview (2–3 tren utama) → body 1 (detail kelompok pertama) → body 2 (detail kelompok kedua). Overview adalah bagian paling penting; tanpa overview yang jelas, Task Achievement sulit mencapai band tinggi.",
      "Jangan mendeskripsikan setiap angka. Pilih data yang mendukung tren utama dan bandingkan kelompok, bukan sekadar daftar.",
    ],
    strategy: [
      "Tulis overview sebelum detail.",
      "Kelompokkan data berdasarkan tren, bukan urutan grafik.",
      "Gunakan variasi: increase, rise, surge, decline, drop, plateau.",
      "Sertakan angka kunci, bukan semua angka.",
    ],
    practice:
      "Tulis satu Task 1 dari grafik. Target 150–180 kata dalam 20 menit. Minta AI feedback untuk Task Achievement dan Coherence.",
    checkpoint: "Overview-mu bisa dipahami tanpa melihat grafik.",
    practiceSkill: "writing",
  },
  {
    week: 8,
    title: "Writing Task 1: process & maps",
    subtitle: "Diagram, peta, dan tabel",
    theme: "Writing",
    focus:
      "Process dan maps menguji kemampuan menjelaskan urutan dan perubahan. Bahasa yang dibutuhkan berbeda dari grafik tren.",
    skill: "writing",
    duration: 45,
    objectives: [
      "Menjelaskan proses dengan urutan yang jelas",
      "Mendeskripsikan perubahan peta",
      "Menggunakan passive voice secara tepat",
    ],
    concept: [
      "Untuk process, gunakan penanda urutan: first, next, then, after that, finally. Passive voice sering diperlukan karena pelaku tidak penting: “The beans are roasted,” bukan “They roast the beans.”",
      "Untuk maps, bandingkan perubahan: “The woodland was replaced by a car park.” Gunakan bahasa lokasi: north of, adjacent to, in the south-west corner.",
    ],
    strategy: [
      "Tentukan jumlah tahap sebelum menulis.",
      "Gunakan passive voice untuk process.",
      "Untuk maps, kelompokkan perubahan berdasarkan area.",
      "Jangan menambahkan opini atau prediksi.",
    ],
    practice:
      "Tulis satu Task 1 process dan satu Task 1 map. Fokus pada urutan dan bahasa lokasi.",
    checkpoint: "Kamu bisa menjelaskan proses tanpa kehilangan urutan.",
    practiceSkill: "writing",
  },
  {
    week: 9,
    title: "Writing Task 2: argument",
    subtitle: "Semua tipe esai dan struktur paragraf",
    theme: "Writing",
    focus:
      "Task 2 meminta esai 250 kata dalam 40 menit. Tipe soal meliputi opinion, discussion, problem-solution, dan two-part question. Struktur harus jelas dan argumen harus dikembangkan.",
    skill: "writing",
    duration: 50,
    objectives: [
      "Mengenali tipe soal dan posisi yang diminta",
      "Menulis thesis dan topic sentence yang jelas",
      "Mengembangkan argumen dengan contoh",
    ],
    concept: [
      "Struktur aman: introduction (parafrase + thesis) → body 1 (alasan + penjelasan + contoh) → body 2 (alasan + penjelasan + contoh) → conclusion. Untuk discussion essay, bahas kedua sisi lalu beri posisi.",
      "Contoh tidak harus data statistik. Pengalaman pribadi, skenario umum, atau contoh negara/kota bisa cukup, asalkan relevan dan spesifik.",
    ],
    strategy: [
      "Habiskan 5 menit untuk planning: posisi dan dua ide.",
      "Tulis topic sentence yang menyatakan klaim, bukan fakta.",
      "Gunakan contoh spesifik, bukan generalisasi.",
      "Sisakan 5 menit untuk memeriksa grammar dan word count.",
    ],
    practice:
      "Tulis satu Task 2 opinion essay dalam 40 menit. Minta AI feedback dan bandingkan dengan band descriptors.",
    checkpoint: "Setiap body paragraph punya klaim, penjelasan, dan contoh.",
    practiceSkill: "writing",
  },
  {
    week: 10,
    title: "Writing Task 2: cohesion & range",
    subtitle: "Lexical resource dan kompleksitas",
    theme: "Writing",
    focus:
      "Untuk naik dari band 6 ke 7, kamu perlu kontrol kohesi, variasi leksikal, dan struktur kompleks yang akurat—bukan kata-kata sulit yang dipaksakan.",
    skill: "writing",
    duration: 45,
    objectives: [
      "Menggunakan cohesive devices secara natural",
      "Menghindari repetisi kata",
      "Mengurangi kesalahan grammar yang mengganggu makna",
    ],
    concept: [
      "Cohesion bukan hanya linker. Ia mencakup referensi pronoun, pengulangan ide dengan kata berbeda, dan alur logis antar-paragraf. Terlalu banyak linker justru membuat tulisan terasa mekanis.",
      "Lexical resource dinilai dari ketepatan, bukan kerumitan. Satu kolokasi tepat lebih bernilai daripada tiga kata sulit yang salah konteks.",
    ],
    strategy: [
      "Gunakan linker yang benar-benar sesuai hubungan logis.",
      "Parafrase kata kunci di paragraf berikutnya.",
      "Audit kesalahan artikel, preposition, dan agreement.",
      "Baca ulang dengan suara pelan untuk mengecek ritme.",
    ],
    practice:
      "Ambil esai Task 2 sebelumnya, lalu revisi tanpa menambah ide baru. Fokus pada kohesi, variasi kata, dan akurasi.",
    checkpoint: "Revisimu lebih jelas dan tidak repetitif.",
    practiceSkill: "writing",
  },
  {
    week: 11,
    title: "Speaking Part 1–3",
    subtitle: "Fluency, pronunciation, dan extended answers",
    theme: "Speaking",
    duration: 40,
    focus:
      "Speaking IELTS berlangsung 11–14 menit. Part 1 tentang topik sehari-hari, Part 2 monolog 2 menit, Part 3 diskusi abstrak.",
    skill: "speaking",
    objectives: [
      "Menjawab Part 1 dengan natural dan cukup panjang",
      "Menyusun Part 2 dengan catatan 1 menit",
      "Mengembangkan jawaban Part 3 secara analitis",
    ],
    concept: [
      "Part 1 bukan wawancara ya/tidak. Jawab 2–4 kalimat: langsung jawab, beri alasan, lalu contoh singkat. Part 2 membutuhkan struktur: apa, kapan, di mana, mengapa penting, dan perasaanmu.",
      "Part 3 menguji kemampuan berdiskusi. Gunakan pola: posisi → alasan → contoh → perbandingan. Jangan takut pada jeda singkat; lebih baik jeda natural daripada mengisi dengan filler berlebihan.",
    ],
    strategy: [
      "Rekam jawaban dan dengarkan pronunciation serta filler.",
      "Untuk Part 2, buat 5 kata kunci, bukan kalimat lengkap.",
      "Untuk Part 3, perluas dengan “It depends on…”, “Compared with…”, “For instance…”",
      "Latih intonasi dan stress pada kata kunci.",
    ],
    practice:
      "Rekam satu set Speaking lengkap (Part 1–3). Dengar ulang dan nilai fluency, vocabulary, grammar, pronunciation.",
    checkpoint: "Kamu bisa berbicara 2 menit di Part 2 tanpa berhenti panjang.",
    practiceSkill: "speaking",
  },
  {
    week: 12,
    title: "Full mock IELTS & review",
    subtitle: "Simulasi lengkap dan strategi hari-H",
    theme: "Simulation",
    focus:
      "Minggu terakhir: full mock, analisis band, dan rencana hari-H. Fokus pada konsistensi dan manajemen waktu.",
    skill: "reading",
    duration: 60,
    objectives: [
      "Menyelesaikan full mock IELTS Academic",
      "Menganalisis band per section",
      "Menyusun strategi waktu untuk hari ujian",
    ],
    concept: [
      "IELTS Listening dan Reading memiliki 40 soal. Writing 60 menit untuk dua task; jangan memberi waktu berlebih pada Task 1. Speaking berlangsung 11–14 menit dan dinilai oleh examiner.",
      "Band overall adalah rata-rata empat section yang dibulatkan ke 0.5 terdekat. Jika target 7.0, kamu perlu kombinasi yang stabil—bukan satu section sangat tinggi dan satu section jauh di bawah.",
    ],
    strategy: [
      "Latih urutan pengerjaan yang paling nyaman.",
      "Jangan lupa transfer jawaban Listening.",
      "Task 2 memberi bobot lebih besar; jangan kekurangan waktu.",
      "Siapkan frasa pembuka untuk Speaking agar tidak panik.",
    ],
    practice:
      "Kerjakan full mock IELTS Academic di LinguaPrep, lalu review semua section. Tulis tiga prioritas perbaikan.",
    checkpoint: "Kamu punya rencana ujian yang realistis dan terukur.",
    practiceSkill: "reading",
  },
];

export const COURSES: Record<ExamId, Course> = {
  "toefl-ibt": buildCourse("toefl-ibt", TOEFL_IBT_SEEDS, {
    level: "Beginner → Advanced",
    hoursPerWeek: "4–6 jam",
    target: "Target 80–110+",
    subtitle: "Kursus 12 minggu untuk menguasai empat section iBT",
    description:
      "Dari diagnostic hingga full mock: reading, listening, speaking, dan writing dengan strategi yang bisa langsung dipakai.",
  }),
  "toefl-itp": buildCourse("toefl-itp", TOEFL_ITP_SEEDS, {
    level: "Beginner → Intermediate",
    hoursPerWeek: "4–5 jam",
    target: "Target 450–600+",
    subtitle: "Kursus 8 minggu untuk Listening, Structure, dan Reading",
    description:
      "Program intensif paper-based: taktik short dialogue, error identification, dan reading cepat dengan waktu terbatas.",
  }),
  ielts: buildCourse("ielts", IELTS_SEEDS, {
    level: "Beginner → Advanced",
    hoursPerWeek: "4–6 jam",
    target: "Target Band 6.0–8.0",
    subtitle: "Kursus 12 minggu untuk empat skill IELTS Academic",
    description:
      "Latihan T/F/NG, Task 1 & 2, serta speaking Part 1–3 dengan band descriptors dan AI feedback.",
  }),
};

export const COURSE_LIST = Object.values(COURSES);

export function getCourse(exam: string): Course | undefined {
  return COURSES[exam as ExamId];
}

export function getLesson(slug: string): {
  lesson: CourseLesson;
  week: CourseWeek;
  course: Course;
} | undefined {
  for (const course of COURSE_LIST) {
    for (const week of course.weeks) {
      const lesson = week.lessons.find((item) => item.slug === slug || item.id === slug);
      if (lesson) return { lesson, week, course };
    }
  }
  return undefined;
}

export const ALL_LESSONS = COURSE_LIST.flatMap((course) =>
  course.weeks.flatMap((week) =>
    week.lessons.map((lesson) => ({ lesson, week, course })),
  ),
);
