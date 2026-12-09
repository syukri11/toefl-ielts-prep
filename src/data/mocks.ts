import type {
  MockSection,
  MockTest,
  Question,
  QuestionGroup,
  RubricCriterion,
  SpeakingTask,
  WritingTask,
} from "@/lib/types";
import { GRAMMAR_QUESTIONS } from "./grammar";
import { READING_QUESTIONS } from "./reading-questions";
import { LISTENING_QUESTIONS } from "./listening";
import { IELTS_READING_QUESTIONS } from "./ielts-reading";

const TOEFL_WRITING_RUBRIC: RubricCriterion[] = [
  {
    name: "Task Response",
    weight: 1,
    description:
      "Apakah semua poin relevan dijelaskan, dikembangkan, dan didukung dengan detail yang memadai?",
  },
  {
    name: "Coherence & Cohesion",
    weight: 1,
    description:
      "Apakah ide tersusun logis, paragraf jelas, dan hubungan antaride mudah diikuti?",
  },
  {
    name: "Language Use",
    weight: 1,
    description:
      "Apakah grammar, kosakata, dan ejaan cukup akurat serta bervariasi untuk menyampaikan makna?",
  },
];

const TOEFL_SPEAKING_RUBRIC: RubricCriterion[] = [
  {
    name: "Delivery",
    weight: 1,
    description:
      "Kejelasan ucapan, kelancaran, intonasi, dan tempo. Apakah mudah dipahami?",
  },
  {
    name: "Language Use",
    weight: 1,
    description:
      "Ketepatan grammar, variasi kosakata, dan kelancaran struktur kalimat.",
  },
  {
    name: "Topic Development",
    weight: 1,
    description:
      "Kelengkapan ide, relevansi, dan kemampuan mengembangkan jawaban secara koheren.",
  },
];

const IELTS_WRITING_RUBRIC: RubricCriterion[] = [
  {
    name: "Task Achievement",
    weight: 1,
    description:
      "Apakah semua bagian tugas dijawab, data utama dilaporkan, dan overview/posisi jelas?",
  },
  {
    name: "Coherence & Cohesion",
    weight: 1,
    description:
      "Apakah ide diorganisasi secara logis dan kohesi digunakan secara natural?",
  },
  {
    name: "Lexical Resource",
    weight: 1,
    description:
      "Apakah kosakata bervariasi, tepat, dan cukup presisi untuk topik ini?",
  },
  {
    name: "Grammatical Range & Accuracy",
    weight: 1,
    description:
      "Apakah struktur kalimat bervariasi dan kesalahan grammar tidak mengganggu makna?",
  },
];

const IELTS_SPEAKING_RUBRIC: RubricCriterion[] = [
  {
    name: "Fluency & Coherence",
    weight: 1,
    description:
      "Apakah jawaban lancar, ide terhubung, dan jarang berhenti panjang?",
  },
  {
    name: "Lexical Resource",
    weight: 1,
    description:
      "Apakah kosakata cukup luas, tepat, dan digunakan secara natural?",
  },
  {
    name: "Grammatical Range & Accuracy",
    weight: 1,
    description:
      "Apakah struktur kalimat bervariasi dan kesalahan tidak mengganggu pemahaman?",
  },
  {
    name: "Pronunciation",
    weight: 1,
    description:
      "Apakah ucapan jelas, tekanan kata tepat, dan intonasi membantu pemahaman?",
  },
];

function questionsByPassage(source: Question[], passageId: string, limit = 20) {
  return source.filter((question) => question.passageId === passageId).slice(0, limit);
}

function questionsByAudio(source: Question[], audioId: string, limit = 10) {
  return source.filter((question) => question.audioId === audioId).slice(0, limit);
}

function makeGroup(
  id: string,
  title: string,
  questions: Question[],
  passageId?: string,
  audioId?: string,
): QuestionGroup {
  return { id, title, questions, passageId, audioId };
}

function selectGrammar(count: number): Question[] {
  const byTopic = new Map<string, Question[]>();
  GRAMMAR_QUESTIONS.forEach((question) => {
    const topic = question.tags?.[0] ?? "Grammar";
    const list = byTopic.get(topic) ?? [];
    list.push(question);
    byTopic.set(topic, list);
  });
  const topics = Array.from(byTopic.values());
  const selected: Question[] = [];
  let round = 0;
  while (selected.length < count) {
    let added = false;
    for (const pool of topics) {
      if (pool[round]) {
        selected.push(pool[round]);
        added = true;
      }
      if (selected.length >= count) break;
    }
    if (!added) break;
    round += 1;
  }
  return selected;
}

const TOEFL_READING_GROUPS = [
  makeGroup(
    "toefl-read-urban",
    "Passage 1: The Urban Heat Island Effect",
    questionsByPassage(READING_QUESTIONS, "passage-urban-heat", 10),
    "passage-urban-heat",
  ),
  makeGroup(
    "toefl-read-sleep",
    "Passage 2: Sleep and the Architecture of Memory",
    questionsByPassage(READING_QUESTIONS, "passage-sleep-memory", 10),
    "passage-sleep-memory",
  ),
];

const TOEFL_LISTENING_GROUPS = [
  makeGroup(
    "toefl-listen-office",
    "Conversation 1: Office Hours",
    questionsByAudio(LISTENING_QUESTIONS, "listen-office-hours", 7),
    undefined,
    "listen-office-hours",
  ),
  makeGroup(
    "toefl-listen-housing",
    "Conversation 2: Housing Office",
    questionsByAudio(LISTENING_QUESTIONS, "listen-housing", 7),
    undefined,
    "listen-housing",
  ),
  makeGroup(
    "toefl-listen-sleep",
    "Lecture 1: Sleep and Memory",
    questionsByAudio(LISTENING_QUESTIONS, "listen-sleep-lecture", 7),
    undefined,
    "listen-sleep-lecture",
  ),
  makeGroup(
    "toefl-listen-heat",
    "Lecture 2: Urban Heat Islands",
    questionsByAudio(LISTENING_QUESTIONS, "listen-urban-heat-lecture", 7),
    undefined,
    "listen-urban-heat-lecture",
  ),
];

const TOEFL_SPEAKING_TASKS: SpeakingTask[] = [
  {
    id: "toefl-speak-1",
    title: "Task 1 · Independent Speaking",
    prompt:
      "Some students prefer to study alone, while others prefer to study in groups. Which do you prefer? Use specific reasons and examples to support your answer.",
    prepSeconds: 15,
    responseSeconds: 45,
    sampleAnswer:
      "I prefer to study in groups when the subject is difficult, because discussion forces me to explain my ideas and exposes gaps in my understanding. For example, when I prepared for a statistics exam, my study group took turns solving problems on the board. Explaining a concept to someone else made me realize which steps I had memorized without truly understanding. That feedback loop is difficult to reproduce when I study alone. That said, I still review alone before group sessions so that I can contribute something useful.",
    rubric: TOEFL_SPEAKING_RUBRIC,
    tips: [
      "Gunakan struktur: posisi → alasan → contoh → penutup singkat.",
      "Jangan menghabiskan waktu persiapan untuk menulis kalimat lengkap.",
      "Latih agar berhenti tepat sebelum 45 detik.",
    ],
  },
  {
    id: "toefl-speak-2",
    title: "Task 2 · Read–Listen–Speak",
    prompt:
      "The reading describes the urban heat island effect and several solutions. The lecture discusses the same topic from a more critical perspective. Explain how the lecture adds to or challenges the information in the reading.",
    prepSeconds: 30,
    responseSeconds: 60,
    passageId: "passage-urban-heat",
    audioId: "listen-urban-heat-lecture",
    sampleAnswer:
      "The reading explains that cities are hotter because dark surfaces absorb heat, vegetation is limited, and buildings reduce airflow. It presents green roofs, tree planting, and reflective roofs as solutions. The lecture agrees with the causes, but it complicates the solutions. It notes that green roofs require structural support and maintenance, trees take years to grow, and reflective materials can be expensive. It also raises a social issue: greening a neighborhood can raise housing costs and displace the residents who need relief. So the lecture adds a caution that the reading does not emphasize: technical solutions alone are not enough; cities must also consider cost, maintenance, and equity.",
    rubric: TOEFL_SPEAKING_RUBRIC,
    tips: [
      "Sebutkan ide utama reading dalam satu kalimat.",
      "Fokus pada bagaimana lecture menambah atau menantang, bukan merangkum semuanya.",
      "Gunakan transisi: “The lecture agrees that… However, it adds…”",
    ],
  },
  {
    id: "toefl-speak-3",
    title: "Task 3 · Listen–Speak (Campus Situation)",
    prompt:
      "Using the conversation, explain the student's housing problem and the two solutions the housing officer offers. Then briefly state which solution the student prefers and why.",
    prepSeconds: 30,
    responseSeconds: 60,
    audioId: "listen-housing",
    sampleAnswer:
      "The student lives in Harper Hall, next to the elevator and common lounge, so he has trouble sleeping because of noise. He has already spoken to his resident advisor twice, but the problem returned. The housing officer offers two options. The first is a single room in Birch Hall, but it costs two hundred dollars more per month. The second is a double room in Cedar Hall at the same rate as his current room. The student prefers Cedar Hall because it is cheaper and actually closer to the library, even though the kitchen is smaller. He needs to get his resident advisor's signature and return the form by Thursday.",
    rubric: TOEFL_SPEAKING_RUBRIC,
    tips: [
      "Catat masalah, dua solusi, dan preferensi.",
      "Jangan menambahkan opini pribadi.",
      "Gunakan penanda urutan yang jelas.",
    ],
  },
  {
    id: "toefl-speak-4",
    title: "Task 4 · Listen–Speak (Academic Lecture)",
    prompt:
      "Using the lecture, explain the roles of slow-wave sleep and REM sleep in memory. Include details about the hippocampus and procedural memory.",
    prepSeconds: 20,
    responseSeconds: 60,
    audioId: "listen-sleep-lecture",
    sampleAnswer:
      "The lecture explains that sleep is not passive; the brain consolidates memories during different stages. During slow-wave sleep, the hippocampus replays patterns of activity from the day. This helps transfer declarative memories—facts and events—to the neocortex for more permanent storage. REM sleep is linked to procedural memories, such as playing an instrument or riding a bike. The lecture mentions a study in which musicians who slept between practice sessions improved more than those who practiced the same amount without sleep. However, sleep only helps if the material was attended to first, and individual differences are significant.",
    rubric: TOEFL_SPEAKING_RUBRIC,
    tips: [
      "Definisikan dua tahap tidur dan fungsinya.",
      "Sertakan satu studi atau contoh.",
      "Tutup dengan batasan: tidur bukan pengganti belajar.",
    ],
  },
];

const TOEFL_WRITING_TASKS: WritingTask[] = [
  {
    id: "toefl-write-integrated",
    title: "Integrated Writing",
    prompt:
      "Summarize the points made in the lecture, and explain how they respond to or complicate the solutions presented in the reading passage. You may use the reading and lecture notes while you write.",
    minWords: 150,
    timeMinutes: 20,
    passageId: "passage-urban-heat",
    audioId: "listen-urban-heat-lecture",
    sampleAnswer:
      "The reading presents the urban heat island effect as a problem with several technical solutions: green roofs, tree planting, and reflective surfaces. The lecture agrees with the causes of the problem, but it challenges the idea that these solutions are straightforward.\n\nFirst, the reading implies that green roofs are a practical way to reduce heat absorption. The lecture points out that green roofs require structural support and regular maintenance, which can be expensive and difficult for many buildings.\n\nSecond, the reading presents tree planting as a natural solution. The lecture notes that trees take years to mature and need access to water, so the benefits are not immediate.\n\nThird, the reading describes reflective roofs as an effective technology. The lecture adds that materials can be costly and that technical fixes may not address social consequences. Greening a neighborhood can raise housing costs and displace the residents who need relief.\n\nIn conclusion, the lecture argues that solving urban heat requires more than technology: cities must consider cost, maintenance, and equity.",
    rubric: TOEFL_WRITING_RUBRIC,
    tips: [
      "Tulis pengantar singkat yang menyebut topik reading dan posisi lecture.",
      "Bahas tiga poin secara simetris: poin reading → respons lecture → detail.",
      "Jangan menyalin kalimat reading; parafrase.",
    ],
  },
  {
    id: "toefl-write-discussion",
    title: "Academic Discussion",
    prompt:
      "Your professor is teaching a class on education. In the discussion board, she asks: “Some universities encourage students to take a gap year before starting their studies. Do you think this is a good idea? Why or why not?”\n\nWrite a post responding to the professor's question. In your response, you should express and support your personal opinion, make a contribution to the discussion, and use specific reasons and examples.",
    minWords: 100,
    timeMinutes: 10,
    sampleAnswer:
      "I think a gap year can be valuable, but only when it has a purpose. A year of travel without a plan can become expensive and directionless. However, a structured gap year—working, volunteering, or taking courses—can help students learn about themselves before committing to a degree.\n\nFor example, a friend of mine spent a year working at a community health clinic. She entered university planning to study business, but the experience convinced her to pursue public health. That year saved her from switching majors later, which would have cost more time and money.\n\nI would not make a gap year mandatory. Some students are ready to start immediately. But universities should make it easy to defer admission and should provide guidance on how to use the time well.",
    rubric: TOEFL_WRITING_RUBRIC,
    tips: [
      "Langsung nyatakan posisi di kalimat pertama.",
      "Beri satu alasan dan satu contoh spesifik.",
      "Tanggapi ide orang lain atau batasan argumen.",
    ],
  },
];

const ITP_READING_GROUPS = [
  "passage-urban-heat",
  "passage-sleep-memory",
  "passage-ocean-plastic",
  "passage-bilingual",
  "passage-pollinators",
].map((passageId, index) =>
  makeGroup(
    `itp-read-${index + 1}`,
    `Passage ${index + 1}`,
    questionsByPassage(READING_QUESTIONS, passageId, 10),
    passageId,
  ),
);

const ITP_LISTENING_GROUPS = [
  makeGroup(
    "itp-listen-office",
    "Part B: Office Hours",
    questionsByAudio(LISTENING_QUESTIONS, "listen-office-hours", 5),
    undefined,
    "listen-office-hours",
  ),
  makeGroup(
    "itp-listen-housing",
    "Part B: Housing Office",
    questionsByAudio(LISTENING_QUESTIONS, "listen-housing", 5),
    undefined,
    "listen-housing",
  ),
  makeGroup(
    "itp-listen-sleep",
    "Part C: Sleep and Memory",
    questionsByAudio(LISTENING_QUESTIONS, "listen-sleep-lecture", 5),
    undefined,
    "listen-sleep-lecture",
  ),
  makeGroup(
    "itp-listen-heat",
    "Part C: Urban Heat Islands",
    questionsByAudio(LISTENING_QUESTIONS, "listen-urban-heat-lecture", 5),
    undefined,
    "listen-urban-heat-lecture",
  ),
];

const IELTS_READING_GROUPS = [
  makeGroup(
    "ielts-read-urban",
    "Passage 1: The Urban Heat Island Effect",
    questionsByPassage(IELTS_READING_QUESTIONS, "passage-urban-heat", 10),
    "passage-urban-heat",
  ),
  makeGroup(
    "ielts-read-sleep",
    "Passage 2: Sleep and the Architecture of Memory",
    questionsByPassage(IELTS_READING_QUESTIONS, "passage-sleep-memory", 10),
    "passage-sleep-memory",
  ),
];

const IELTS_LISTENING_GROUPS = [
  makeGroup(
    "ielts-listen-sports",
    "Part 1: Booking a Sports Centre Membership",
    questionsByAudio(LISTENING_QUESTIONS, "listen-ielts-sports", 10),
    undefined,
    "listen-ielts-sports",
  ),
  makeGroup(
    "ielts-listen-habits",
    "Part 4: The Science of Habit Formation",
    questionsByAudio(LISTENING_QUESTIONS, "listen-ielts-habits", 10),
    undefined,
    "listen-ielts-habits",
  ),
];

const IELTS_SPEAKING_TASKS: SpeakingTask[] = [
  {
    id: "ielts-speak-1",
    title: "Part 1 · Introduction & Interview",
    prompt:
      "Answer the following questions naturally. Aim for 2–4 sentences per question.\n\n1. Where are you from?\n2. What do you like most about your hometown?\n3. Is your hometown a good place for young people to live? Why?\n4. Do you prefer to spend your free time indoors or outdoors?",
    prepSeconds: 0,
    responseSeconds: 240,
    sampleAnswer:
      "I'm from Makassar, a coastal city in eastern Indonesia. What I like most about it is the combination of the sea and the food culture—you can find fresh seafood and lively street food within walking distance. I think it's a good place for young people in some ways, because the cost of living is relatively low and there are several universities. However, job opportunities are limited compared with Jakarta, so many young people eventually move. In my free time, I prefer being outdoors, especially near the beach, because it helps me reset after a long day of studying.",
    rubric: IELTS_SPEAKING_RUBRIC,
    tips: [
      "Jawab langsung, lalu beri alasan dan contoh singkat.",
      "Jangan menghafal jawaban; gunakan kata kunci.",
      "Perhatikan intonasi agar terdengar natural.",
    ],
  },
  {
    id: "ielts-speak-2",
    title: "Part 2 · Individual Long Turn",
    prompt:
      "Describe a skill you learned that was difficult at first. You should say:\n• what the skill is\n• when and how you learned it\n• why it was difficult at first\nand explain how you felt when you finally mastered it.\n\nYou have 1 minute to prepare and up to 2 minutes to speak.",
    prepSeconds: 60,
    responseSeconds: 120,
    sampleAnswer:
      "A skill I learned that was difficult at first was public speaking. I started learning it in my second year of university, when I joined a student organization and had to present in front of about fifty people. At first, it was difficult because I focused too much on memorizing every word. When I forgot a sentence, I panicked and lost my train of thought. I started practicing with a small group and recording myself, which helped me rely on key points instead of a script. I also learned to pause and breathe when I felt nervous. When I finally gave a presentation without losing my place, I felt a mix of relief and confidence. That experience taught me that fluency comes from preparation and repetition, not from trying to be perfect.",
    rubric: IELTS_SPEAKING_RUBRIC,
    tips: [
      "Gunakan 1 menit persiapan untuk menulis 5 kata kunci, bukan kalimat lengkap.",
      "Ikuti struktur cue card: what, when/how, why difficult, how you felt.",
      "Jangan berhenti diam; gunakan jeda natural.",
    ],
  },
  {
    id: "ielts-speak-3",
    title: "Part 3 · Discussion",
    prompt:
      "Answer the following questions in more depth. Give reasons, examples, and comparisons.\n\n1. Why do some people find it easier to learn new skills than others?\n2. Should schools teach practical skills such as cooking and personal finance? Why?\n3. How has technology changed the way people learn new skills?",
    prepSeconds: 0,
    responseSeconds: 300,
    sampleAnswer:
      "I think motivation and feedback matter more than natural talent. People who see progress early tend to persist, while those who receive no feedback often give up. Schools should definitely teach practical skills, because many students leave formal education without knowing how to manage a budget or cook a healthy meal. These skills affect daily life immediately. Technology has made learning more accessible: someone can watch a tutorial, practice with an app, and get feedback online. But technology can also encourage shallow learning, because it is easy to watch a video without actually practicing. The people who benefit most are those who combine online resources with deliberate practice and feedback from other people.",
    rubric: IELTS_SPEAKING_RUBRIC,
    tips: [
      "Untuk pertanyaan Part 3, gunakan pola: posisi → alasan → contoh → perbandingan.",
      "Hindari jawaban satu kalimat.",
      "Gunakan frasa seperti “It depends on…”, “Compared with…”, “For instance…”",
    ],
  },
];

const IELTS_WRITING_TASKS: WritingTask[] = [
  {
    id: "ielts-write-task1",
    title: "Writing Task 1",
    prompt:
      "The table below shows the percentage of households with internet access in four countries in 2010 and 2020.\n\nCountry | 2010 | 2020\nJapan | 78% | 92%\nBrazil | 27% | 71%\nIndia | 7% | 43%\nNigeria | 4% | 28%\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
    minWords: 150,
    timeMinutes: 20,
    sampleAnswer:
      "The table compares the proportion of households with internet access in Japan, Brazil, India, and Nigeria in 2010 and 2020. Overall, access increased in all four countries, but the gap between the highest and lowest figures remained substantial.\n\nJapan had the highest level of access in both years. In 2010, 78% of Japanese households were connected, and this figure rose to 92% by 2020. Brazil experienced the most dramatic relative growth: access increased from 27% to 71%, although it was still well below Japan's level.\n\nIndia and Nigeria started from much lower bases. In India, the proportion rose from 7% to 43%, while in Nigeria it increased from 4% to 28%. Despite these gains, both countries remained far behind Japan and Brazil in 2020.\n\nIn summary, internet access expanded significantly across all four countries over the decade. However, the data show that growth did not eliminate the gap between high- and low-access countries.",
    rubric: IELTS_WRITING_RUBRIC,
    tips: [
      "Tulis overview di paragraf kedua, bukan kesimpulan panjang.",
      "Kelompokkan data berdasarkan tren, bukan urutan tabel.",
      "Sertakan angka kunci dan perbandingan.",
    ],
  },
  {
    id: "ielts-write-task2",
    title: "Writing Task 2",
    prompt:
      "Some people believe that university education should be free for all students, while others think students should pay at least part of the cost. Discuss both views and give your own opinion. Write at least 250 words.",
    minWords: 250,
    timeMinutes: 40,
    sampleAnswer:
      "The cost of university education is a persistent source of debate. Some argue that higher education should be free because it benefits society, while others believe that students should contribute to the cost because they receive most of the private benefit. In my view, a mixed model is the most realistic: public funding should cover a substantial share, but students should contribute a modest amount.\n\nThose who support free university education argue that it promotes equal opportunity. When tuition is high, talented students from low-income families may choose not to enrol, which wastes potential and reinforces inequality. A well-educated population also produces social benefits, including higher productivity, better health outcomes, and stronger civic participation. From this perspective, education is a public good, and asking students to pay is like asking them to pay for the roads they use.\n\nOn the other hand, critics point out that university graduates typically earn more than non-graduates. If the state covers the entire cost, people who do not attend university may end up subsidising those who do. This raises questions of fairness. In addition, free university education is expensive; governments may have to cut spending elsewhere or raise taxes. A contribution from students can help maintain quality and ensure that institutions have stable funding.\n\nIn my opinion, the best approach is neither fully free nor fully market-based. Governments should subsidise tuition, provide scholarships for low-income students, and offer income-contingent loans. This preserves access while asking graduates to contribute when they can afford to. Education is both a public good and a private investment, and the funding model should reflect that balance.",
    rubric: IELTS_WRITING_RUBRIC,
    tips: [
      "Bahas kedua sisi secara seimbang, lalu beri posisi yang jelas.",
      "Gunakan contoh spesifik atau skenario, bukan generalisasi kosong.",
      "Sisakan 5 menit untuk memeriksa grammar dan word count.",
    ],
  },
];

function makeSection(
  section: Omit<MockSection, "order">,
  order: number,
): MockSection {
  return { ...section, order };
}

export const MOCKS: MockTest[] = [
  {
    id: "toefl-ibt",
    exam: "toefl-ibt",
    title: "TOEFL iBT Full Simulation",
    subtitle: "Reading · Listening · Speaking · Writing",
    description:
      "Simulasi lengkap empat section dengan timer, navigasi soal, dan estimasi skor 0–120.",
    totalMinutes: 120,
    accent: "from-brand-500 to-violet-500",
    sections: [
      makeSection(
        {
          id: "toefl-reading",
          title: "Reading",
          skill: "reading",
          durationMinutes: 35,
          instructions:
            "Baca setiap passage dan jawab pertanyaan. Kamu boleh kembali ke soal sebelumnya dalam section ini.",
          groups: TOEFL_READING_GROUPS,
        },
        1,
      ),
      makeSection(
        {
          id: "toefl-listening",
          title: "Listening",
          skill: "listening",
          durationMinutes: 36,
          instructions:
            "Putar audio, lalu jawab pertanyaan. Kamu hanya boleh memutar audio satu kali sebelum menjawab.",
          groups: TOEFL_LISTENING_GROUPS,
        },
        2,
      ),
      makeSection(
        {
          id: "toefl-speaking",
          title: "Speaking",
          skill: "speaking",
          durationMinutes: 17,
          instructions:
            "Gunakan waktu persiapan, lalu rekam jawabanmu. Kamu bisa mendengarkan ulang rekaman sebelum menilai.",
          speakingTasks: TOEFL_SPEAKING_TASKS,
        },
        3,
      ),
      makeSection(
        {
          id: "toefl-writing",
          title: "Writing",
          skill: "writing",
          durationMinutes: 30,
          instructions:
            "Tulis jawabanmu langsung di editor. Word count dan timer tersedia di layar.",
          writingTasks: TOEFL_WRITING_TASKS,
        },
        4,
      ),
    ],
  },
  {
    id: "toefl-itp",
    exam: "toefl-itp",
    title: "TOEFL ITP Simulation",
    subtitle: "Listening · Structure · Reading",
    description:
      "Simulasi paper-based dengan Listening, Structure, dan Reading. Estimasi skor 310–677.",
    totalMinutes: 115,
    accent: "from-emerald-500 to-teal-500",
    sections: [
      makeSection(
        {
          id: "itp-listening",
          title: "Listening Comprehension",
          skill: "listening",
          durationMinutes: 35,
          instructions:
            "Putar audio dan jawab pertanyaan. Audio hanya diputar satu kali.",
          groups: ITP_LISTENING_GROUPS,
        },
        1,
      ),
      makeSection(
        {
          id: "itp-structure",
          title: "Structure & Written Expression",
          skill: "grammar",
          durationMinutes: 25,
          instructions:
            "Pilih jawaban yang melengkapi kalimat atau memperbaiki struktur. Bekerja cepat dan akurat.",
          groups: [
            makeGroup(
              "itp-structure-group",
              "Structure & Written Expression",
              selectGrammar(40),
            ),
          ],
        },
        2,
      ),
      makeSection(
        {
          id: "itp-reading",
          title: "Reading Comprehension",
          skill: "reading",
          durationMinutes: 55,
          instructions:
            "Baca lima passage dan jawab pertanyaan. Kelola waktu agar semua soal terjawab.",
          groups: ITP_READING_GROUPS,
        },
        3,
      ),
    ],
  },
  {
    id: "ielts",
    exam: "ielts",
    title: "IELTS Academic Full Simulation",
    subtitle: "Listening · Reading · Writing · Speaking",
    description:
      "Simulasi empat section dengan band estimate 0–9, termasuk Task 1, Task 2, dan Speaking.",
    totalMinutes: 165,
    accent: "from-rose-500 to-orange-400",
    sections: [
      makeSection(
        {
          id: "ielts-listening",
          title: "Listening",
          skill: "listening",
          durationMinutes: 30,
          instructions:
            "Putar audio dan jawab pertanyaan. Di ujian asli, kamu mendapat waktu tambahan untuk memindahkan jawaban.",
          groups: IELTS_LISTENING_GROUPS,
        },
        1,
      ),
      makeSection(
        {
          id: "ielts-reading",
          title: "Reading",
          skill: "reading",
          durationMinutes: 60,
          instructions:
            "Baca dua passage dan jawab pertanyaan. Perhatikan tipe soal True/False/Not Given dan matching.",
          groups: IELTS_READING_GROUPS,
        },
        2,
      ),
      makeSection(
        {
          id: "ielts-writing",
          title: "Writing",
          skill: "writing",
          durationMinutes: 60,
          instructions:
            "Kerjakan Task 1 dan Task 2. Disarankan 20 menit untuk Task 1 dan 40 menit untuk Task 2.",
          writingTasks: IELTS_WRITING_TASKS,
        },
        3,
      ),
      makeSection(
        {
          id: "ielts-speaking",
          title: "Speaking",
          skill: "speaking",
          durationMinutes: 14,
          instructions:
            "Rekam jawabanmu untuk Part 1, Part 2, dan Part 3. Gunakan waktu persiapan yang tersedia.",
          speakingTasks: IELTS_SPEAKING_TASKS,
        },
        4,
      ),
    ],
  },
];

export const MOCK_MAP = new Map(MOCKS.map((mock) => [mock.id, mock]));

export function getMock(id: string) {
  return MOCK_MAP.get(id);
}

export function getMockQuestionCount(mock: MockTest) {
  return mock.sections.reduce((sum, section) => {
    const groupQuestions =
      section.groups?.reduce((count, group) => count + group.questions.length, 0) ?? 0;
    return (
      sum +
      groupQuestions +
      (section.writingTasks?.length ?? 0) +
      (section.speakingTasks?.length ?? 0)
    );
  }, 0);
}
