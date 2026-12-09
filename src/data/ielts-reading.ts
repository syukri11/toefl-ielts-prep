import type { Question } from "@/lib/types";
import { rotateOptions } from "@/lib/utils";

function tfng(
  passageId: string,
  number: number,
  prompt: string,
  answer: "TRUE" | "FALSE" | "NOT_GIVEN",
  explanation: string,
): Question {
  return {
    id: `ielts-${passageId}-tfng-${number}`,
    exam: "ielts",
    skill: "reading",
    type: "true-false-not-given",
    difficulty: 3,
    prompt,
    instruction:
      "Do the following statements agree with the information in the passage? Pilih TRUE, FALSE, atau NOT GIVEN.",
    options: [
      { id: "TRUE", text: "TRUE" },
      { id: "FALSE", text: "FALSE" },
      { id: "NOT_GIVEN", text: "NOT GIVEN" },
    ],
    answer,
    explanation,
    passageId,
    tags: ["IELTS", "reading", "TFNG"],
    source: "curated",
  };
}

function heading(
  passageId: string,
  number: number,
  prompt: string,
  headings: [string, string, string, string],
  correct: 0 | 1 | 2 | 3,
  explanation: string,
): Question {
  const ids = ["A", "B", "C", "D"];
  const rotated = rotateOptions(headings, correct, number + passageId.length);
  return {
    id: `ielts-${passageId}-head-${number}`,
    exam: "ielts",
    skill: "reading",
    type: "matching",
    difficulty: 3,
    prompt,
    instruction: "Pilih heading yang paling tepat untuk paragraf tersebut.",
    options: rotated.options.map((text, index) => ({ id: ids[index], text })),
    answer: ids[rotated.correctIndex],
    explanation,
    passageId,
    tags: ["IELTS", "reading", "headings"],
    source: "curated",
  };
}

function completion(
  passageId: string,
  number: number,
  prompt: string,
  options: [string, string, string, string],
  correct: 0 | 1 | 2 | 3,
  explanation: string,
): Question {
  const ids = ["A", "B", "C", "D"];
  const rotated = rotateOptions(options, correct, number + passageId.length);
  return {
    id: `ielts-${passageId}-sum-${number}`,
    exam: "ielts",
    skill: "reading",
    type: "summary-completion",
    difficulty: 3,
    prompt,
    instruction: "Lengkapi ringkasan dengan pilihan yang paling tepat.",
    options: rotated.options.map((text, index) => ({ id: ids[index], text })),
    answer: ids[rotated.correctIndex],
    explanation,
    passageId,
    tags: ["IELTS", "reading", "summary"],
    source: "curated",
  };
}

function mcq(
  passageId: string,
  number: number,
  prompt: string,
  options: [string, string, string, string],
  correct: 0 | 1 | 2 | 3,
  explanation: string,
): Question {
  const ids = ["A", "B", "C", "D"];
  const rotated = rotateOptions(options, correct, number + passageId.length);
  return {
    id: `ielts-${passageId}-mcq-${number}`,
    exam: "ielts",
    skill: "reading",
    type: "multiple-choice",
    difficulty: 3,
    prompt,
    instruction: "Pilih jawaban yang paling tepat berdasarkan passage.",
    options: rotated.options.map((text, index) => ({ id: ids[index], text })),
    answer: ids[rotated.correctIndex],
    explanation,
    passageId,
    tags: ["IELTS", "reading"],
    source: "curated",
  };
}

export const IELTS_READING_QUESTIONS: Question[] = [
  // Urban heat — TFNG
  tfng("passage-urban-heat", 1, "Cities usually cool down as quickly as rural areas at night.", "FALSE", "Passage menyebut permukaan kota melepaskan panas perlahan, sehingga tetap hangat setelah area rural mendingin."),
  tfng("passage-urban-heat", 2, "The urban heat island effect can influence electricity demand.", "TRUE", "Paragraf 2 menyebut suhu lebih tinggi meningkatkan permintaan listrik."),
  tfng("passage-urban-heat", 3, "Medellín's green corridors reduced temperatures and improved air quality.", "TRUE", "Paragraf 4 menyebut jaringan koridor hijau menurunkan suhu dan meningkatkan kualitas udara."),
  tfng("passage-urban-heat", 4, "The passage states that green roofs are always cheaper than reflective roofs.", "NOT_GIVEN", "Teks menyebut green roofs membutuhkan dukungan struktural dan perawatan, tetapi tidak membandingkan biayanya dengan reflective roofs."),

  // Urban heat — headings
  heading("passage-urban-heat", 5, "Which heading best fits paragraph 2?", [
    "Factors that intensify urban heat",
    "The history of urban architecture",
    "How to measure rural temperatures",
    "The economic benefits of air conditioning",
  ], 0, "Paragraf 2 membahas faktor-faktor yang memperparah urban heat: permukaan, waste heat, dan aliran udara."),
  heading("passage-urban-heat", 6, "Which heading best fits paragraph 3?", [
    "The unequal distribution of heat",
    "Why rural areas need more parks",
    "The causes of urban flooding",
    "How to reduce construction costs",
  ], 0, "Paragraf 3 menekankan dampak yang tidak merata dan kaitannya dengan pendapatan."),
  heading("passage-urban-heat", 7, "Which heading best fits paragraph 5?", [
    "Practical and social challenges",
    "The complete elimination of urban heat",
    "The benefits of taller buildings",
    "Why reflective roofs are useless",
  ], 0, "Paragraf 5 membahas hambatan praktis dan risiko gentrifikasi."),

  // Urban heat — summary
  completion("passage-urban-heat", 8, "Cities can be several degrees warmer than the countryside because buildings and roads _____ heat.", [
    "absorb and retain",
    "reflect and scatter",
    "block and remove",
    "produce and cool",
  ], 0, "Paragraf 1 menyebut bangunan dan jalan menyerap serta menahan panas."),
  completion("passage-urban-heat", 9, "Trees cool streets through shade and _____.", [
    "evapotranspiration",
    "condensation",
    "reflection",
    "insulation",
  ], 0, "Paragraf 4 menyebut shade dan evapotranspiration."),
  completion("passage-urban-heat", 10, "Green interventions may unintentionally lead to _____.", [
    "gentrification",
    "lower housing costs",
    "more rainfall",
    "less traffic",
  ], 0, "Paragraf 5 menyebut penghijauan dapat memicu gentrifikasi dan displacement."),

  // Sleep — TFNG
  tfng("passage-sleep-memory", 1, "Sleep was once considered a passive state.", "TRUE", "Paragraf 1 menyebut selama beberapa dekade tidur dipandang sebagai keadaan pasif."),
  tfng("passage-sleep-memory", 2, "REM sleep is associated only with declarative memory.", "FALSE", "Teks menghubungkan REM dengan mimpi dan aktivitas neural; slow-wave sleep dikaitkan dengan declarative memory, dan REM dengan procedural memory."),
  tfng("passage-sleep-memory", 3, "All people need exactly the same amount of sleep to consolidate memories.", "FALSE", "Paragraf 4 menyebut individual differences are substantial."),
  tfng("passage-sleep-memory", 4, "Sleeping soon after learning may be more beneficial than sleeping many hours later.", "TRUE", "Paragraf 4 menyebut timing matters dan sleeping immediately after learning may be more beneficial."),

  // Sleep — MCQ
  mcq("passage-sleep-memory", 5, "What is the main idea of the passage?", [
    "Sleep actively supports memory consolidation, but its benefits depend on several factors.",
    "Sleep is a passive state that has little effect on learning.",
    "REM sleep is the only stage that matters for memory.",
    "Students should sleep less to have more time to study.",
  ], 0, "Passage menekankan peran aktif tidur dan faktor-faktor yang memengaruhi manfaatnya."),
  mcq("passage-sleep-memory", 6, "What does the hippocampus appear to do during slow-wave sleep?", [
    "Replay patterns of activity from the day.",
    "Stop processing information completely.",
    "Create new memories from nothing.",
    "Reduce activity in the neocortex.",
  ], 0, "Paragraf 2 menyebut hippocampus “replay” pola aktivitas harian."),
  mcq("passage-sleep-memory", 7, "What does the musician study suggest?", [
    "Sleep may support the improvement of procedural skills.",
    "Musicians need less sleep than other people.",
    "Practice without sleep is always ineffective.",
    "Only declarative memories benefit from sleep.",
  ], 0, "Studi musisi menunjukkan manfaat tidur untuk keterampilan prosedural."),

  // Sleep — summary
  completion("passage-sleep-memory", 8, "During slow-wave sleep, the hippocampus helps transfer memories to the _____.", [
    "neocortex",
    "cerebellum",
    "brainstem",
    "spinal cord",
  ], 0, "Paragraf 2 menyebut transfer dari hippocampus ke neocortex."),
  completion("passage-sleep-memory", 9, "Sleep supports learning only when the material has been _____ and rehearsed.", [
    "attended to",
    "forgotten",
    "translated",
    "recorded",
  ], 0, "Paragraf 5 menegaskan materi harus diperhatikan dan diulang."),
  completion("passage-sleep-memory", 10, "Students who sacrifice sleep may _____ the learning they hope to improve.", [
    "undermine",
    "accelerate",
    "duplicate",
    "measure",
  ], 0, "Paragraf 5 menyebut mereka dapat merusak pembelajaran yang ingin ditingkatkan."),
];

export const IELTS_READING_QUESTION_MAP = new Map(
  IELTS_READING_QUESTIONS.map((question) => [question.id, question]),
);
