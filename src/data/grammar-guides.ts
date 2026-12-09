export interface GrammarGuide {
  topic: string;
  summary: string;
  keyPoints: string[];
  examples: Array<{ correct: string; note: string }>;
  mistakes: Array<{ wrong: string; right: string }>;
}

export const GRAMMAR_GUIDES: GrammarGuide[] = [
  {
    topic: "Subject–verb agreement",
    summary:
      "Verb harus cocok dengan subjek utama, bukan dengan kata yang paling dekat. Temukan subjek inti terlebih dahulu.",
    keyPoints: [
      "Frasa di antara subjek dan verb bukan bagian dari subjek.",
      "Each, every, everyone, everything, mathematics, dan news dianggap tunggal.",
      "Neither … nor dan either … or mengikuti subjek terdekat.",
      "Police dan people dianggap plural.",
    ],
    examples: [
      { correct: "The number of students is increasing.", note: "Subjeknya “the number”, bukan “students”." },
      { correct: "Neither the teacher nor the students were ready.", note: "Subjek terdekat “students” plural." },
    ],
    mistakes: [
      { wrong: "The books on the shelf is dusty.", right: "The books on the shelf are dusty." },
      { wrong: "Each of the experiments were conducted.", right: "Each of the experiments was conducted." },
    ],
  },
  {
    topic: "Verb tense",
    summary:
      "Tense harus konsisten dan sesuai urutan waktu. Perhatikan kata penanda seperti since, by the time, while, dan already.",
    keyPoints: [
      "Since/for + periode yang berlanjut → present perfect.",
      "By the time + past → past perfect untuk aksi yang lebih dulu selesai.",
      "While + aksi berlangsung di masa lalu → past continuous.",
      "Conditional tipe 1 memakai if + present, will + verb.",
    ],
    examples: [
      { correct: "She has worked here since 2019.", note: "Periode berlanjut hingga sekarang." },
      { correct: "By the time we arrived, the film had started.", note: "Aksi selesai lebih dulu." },
    ],
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday." },
      { wrong: "If it will rain, we will cancel.", right: "If it rains, we will cancel." },
    ],
  },
  {
    topic: "Articles",
    summary:
      "A/an untuk countable noun tunggal yang belum spesifik; the untuk yang sudah jelas; tanpa artikel untuk uncountable/plural general.",
    keyPoints: [
      "Gunakan “an” sebelum bunyi vokal, bukan sekadar huruf vokal.",
      "Benda unik (the sun, the moon, the Nile) memakai “the”.",
      "Alat musik memakai “the” (play the piano).",
      "General plural/uncountable tidak memakai artikel (Water is essential).",
    ],
    examples: [
      { correct: "She is an honest person.", note: "“Honest” dimulai bunyi vokal." },
      { correct: "The moon orbits the Earth.", note: "Benda unik." },
    ],
    mistakes: [
      { wrong: "He is a honest person.", right: "He is an honest person." },
      { wrong: "I need an information.", right: "I need some information." },
    ],
  },
  {
    topic: "Prepositions",
    summary:
      "Preposition sering ditentukan oleh kolokasi, bukan logika. Hafalkan pola yang paling sering muncul di teks akademik.",
    keyPoints: [
      "increase/decrease in + sesuatu.",
      "depend on, responsible for, interested in, capable of.",
      "arrive at (tempat spesifik), arrive in (kota/negara).",
      "published in + tahun/bulan; on + tanggal/hari.",
    ],
    examples: [
      { correct: "The increase in temperature is worrying.", note: "Pola increase in." },
      { correct: "He is responsible for the project.", note: "Pola responsible for." },
    ],
    mistakes: [
      { wrong: "The results depend of the sample.", right: "The results depend on the sample." },
      { wrong: "She is interested on biology.", right: "She is interested in biology." },
    ],
  },
  {
    topic: "Pronouns",
    summary:
      "Pronoun harus jelas merujuk ke noun yang tepat. Perhatikan subject/object/possessive/reflexive dan relative pronoun.",
    keyPoints: [
      "Subject: I, he, she, they. Object: me, him, her, them.",
      "Possessive: my, his, her, their, its.",
      "Reflexive dipakai ketika subjek dan objek sama.",
      "Relative: who (orang), which (benda), whose (kepemilikan), where (tempat).",
    ],
    examples: [
      { correct: "The company changed its policy.", note: "Company tunggal → its." },
      { correct: "The book, whose cover is red, is mine.", note: "Whose menunjukkan kepemilikan." },
    ],
    mistakes: [
      { wrong: "The researchers presented its findings.", right: "The researchers presented their findings." },
      { wrong: "Between you and I, the plan is risky.", right: "Between you and me, the plan is risky." },
    ],
  },
  {
    topic: "Conditionals",
    summary:
      "Conditional menyatakan hubungan syarat–hasil. Tipe 1 untuk kemungkinan nyata, tipe 2 untuk hipotesis, tipe 3 untuk penyesalan masa lalu.",
    keyPoints: [
      "Tipe 1: if + present, will + verb.",
      "Tipe 2: if + past, would + verb.",
      "Tipe 3: if + past perfect, would have + past participle.",
      "Unless = if not; jangan tambahkan “not” lagi.",
    ],
    examples: [
      { correct: "If I had more time, I would travel.", note: "Hipotesis tipe 2." },
      { correct: "If she had studied, she would have passed.", note: "Penyesalan tipe 3." },
    ],
    mistakes: [
      { wrong: "If I would have time, I would travel.", right: "If I had time, I would travel." },
      { wrong: "Unless you don't hurry, you will be late.", right: "Unless you hurry, you will be late." },
    ],
  },
  {
    topic: "Relative clauses",
    summary:
      "Relative clause menambahkan informasi tentang noun. Pilih pronoun yang tepat dan perhatikan apakah clause-nya defining atau non-defining.",
    keyPoints: [
      "Who untuk orang; which untuk benda; whose untuk kepemilikan.",
      "Where untuk tempat; when untuk waktu; why untuk alasan.",
      "Non-defining clause dipisahkan koma dan tidak memakai “that”.",
      "Jangan mengulang objek jika sudah ada relative pronoun.",
    ],
    examples: [
      { correct: "The woman who lives next door is a doctor.", note: "Who sebagai subjek." },
      { correct: "The film, which was released last year, won awards.", note: "Non-defining clause." },
    ],
    mistakes: [
      { wrong: "The book who I bought is interesting.", right: "The book that I bought is interesting." },
      { wrong: "The man whose helped me was kind.", right: "The man who helped me was kind." },
    ],
  },
  {
    topic: "Comparatives",
    summary:
      "Comparative membandingkan dua hal; superlative menyatakan yang paling. Perhatikan jumlah suku kata dan bentuk tidak beraturan.",
    keyPoints: [
      "Adjective pendek: -er/-est (faster, fastest).",
      "Adjective panjang: more/most (more complex, most intelligent).",
      "Fewer untuk countable noun; less untuk uncountable.",
      "Pola “the more …, the better …”.",
    ],
    examples: [
      { correct: "This exam is easier than the previous one.", note: "Easy → easier." },
      { correct: "There are fewer students than last year.", note: "Students countable → fewer." },
    ],
    mistakes: [
      { wrong: "This is more easy than that.", right: "This is easier than that." },
      { wrong: "There is less students today.", right: "There are fewer students today." },
    ],
  },
  {
    topic: "Modals",
    summary:
      "Modal mengubah makna: ability, permission, obligation, possibility, deduction. Modal tidak diikuti “to” (kecuali have to/ought to).",
    keyPoints: [
      "Must = kewajiban kuat; must not = larangan.",
      "Should = saran; should have + V3 = penyesalan.",
      "Can/could = ability; may/might = possibility/izin.",
      "Must have + V3 = deduksi kuat tentang masa lalu.",
    ],
    examples: [
      { correct: "You should see a doctor.", note: "Saran." },
      { correct: "She must have forgotten the meeting.", note: "Deduksi tentang masa lalu." },
    ],
    mistakes: [
      { wrong: "You must to see a doctor.", right: "You must see a doctor." },
      { wrong: "She can't have forgot the meeting.", right: "She can't have forgotten the meeting." },
    ],
  },
  {
    topic: "Passive voice",
    summary:
      "Passive dipakai ketika pelaku tidak penting atau tidak diketahui. Bentuknya be + past participle, dengan tense mengikuti “be”.",
    keyPoints: [
      "Present: is/are + V3.",
      "Past: was/were + V3.",
      "Perfect: has/have been + V3.",
      "Setelah modal: must/can/should + be + V3.",
    ],
    examples: [
      { correct: "The report was written by the committee.", note: "Passive past." },
      { correct: "The documents must be submitted by Friday.", note: "Modal + be + V3." },
    ],
    mistakes: [
      { wrong: "The report was wrote by the committee.", right: "The report was written by the committee." },
      { wrong: "The documents must submitted.", right: "The documents must be submitted." },
    ],
  },
  {
    topic: "Gerunds & infinitives",
    summary:
      "Beberapa verb diikuti gerund, beberapa diikuti infinitive. Hafalkan pola yang paling sering muncul.",
    keyPoints: [
      "Enjoy, avoid, suggest, look forward to, can't help → gerund.",
      "Decide, promise, plan, want, need → infinitive.",
      "Preposition selalu diikuti gerund.",
      "Gerund bisa menjadi subjek kalimat.",
    ],
    examples: [
      { correct: "She enjoys reading novels.", note: "Enjoy + gerund." },
      { correct: "He decided to accept the offer.", note: "Decide + infinitive." },
    ],
    mistakes: [
      { wrong: "She enjoys to read novels.", right: "She enjoys reading novels." },
      { wrong: "I look forward to hear from you.", right: "I look forward to hearing from you." },
    ],
  },
  {
    topic: "Word form",
    summary:
      "Pilih bentuk kata yang tepat: noun, verb, adjective, atau adverb. Posisi dalam kalimat menentukan bentuk yang dibutuhkan.",
    keyPoints: [
      "Setelah artikel/determiner biasanya noun.",
      "Adjective menjelaskan noun; adverb menjelaskan verb/adjective.",
      "Setelah “be” bisa adjective atau past participle.",
      "Akhiran -tion, -ment, -ness sering menandakan noun.",
    ],
    examples: [
      { correct: "The construction of the building took two years.", note: "The + noun." },
      { correct: "The results were statistically significant.", note: "Adverb + adjective." },
    ],
    mistakes: [
      { wrong: "The construct of the building took two years.", right: "The construction of the building took two years." },
      { wrong: "She spoke passionate about it.", right: "She spoke passionately about it." },
    ],
  },
];

export const GRAMMAR_GUIDE_MAP = new Map(
  GRAMMAR_GUIDES.map((guide) => [guide.topic, guide]),
);
