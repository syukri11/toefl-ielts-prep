import type {
  AiCriterionScore,
  AiFeedback,
  ExamId,
  Question,
  RubricCriterion,
  Skill,
  SpeakingTask,
  WritingTask,
} from "./types";
import { blobToBase64, blobToWav } from "./audio";
import { clamp, countWords, uid } from "./utils";

interface GeminiPart {
  text?: string;
  inlineData?: {
    mimeType: string;
    data: string;
  };
}

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string }>;
    };
  }>;
  error?: { message?: string };
}

const LINKERS = [
  "however",
  "therefore",
  "moreover",
  "furthermore",
  "although",
  "whereas",
  "in addition",
  "for example",
  "for instance",
  "as a result",
  "on the other hand",
  "in conclusion",
  "firstly",
  "secondly",
  "finally",
];

function maxScoreFor(exam: ExamId, kind: "writing" | "speaking") {
  if (exam === "ielts") return 9;
  return kind === "writing" ? 5 : 4;
}

function clampScore(value: number, max: number) {
  return Math.round(clamp(value, 0, max) * 2) / 2;
}

async function callGemini(
  apiKey: string,
  model: string,
  system: string,
  parts: GeminiPart[],
): Promise<string> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model,
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts }],
      generationConfig: {
        temperature: 0.35,
        responseMimeType: "application/json",
      },
    }),
  });
  const data = (await response.json()) as GeminiResponse;
  if (!response.ok) {
    throw new Error(data.error?.message || `Gemini API error (${response.status})`);
  }
  const text = data.candidates?.[0]?.content?.parts
    ?.map((part) => part.text ?? "")
    .join("\n");
  if (!text) throw new Error("Gemini tidak mengembalikan teks.");
  return text;
}

function extractJson(text: string): Record<string, unknown> | null {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string").slice(0, 8);
}

function normalizeCriteria(
  value: unknown,
  rubric: RubricCriterion[],
  maxScore: number,
): AiCriterionScore[] {
  if (!Array.isArray(value)) {
    return rubric.map((criterion) => ({
      criterion: criterion.name,
      score: maxScore / 2,
      maxScore,
      comment: "Belum ada komentar rinci.",
    }));
  }
  return rubric.map((criterion, index) => {
    const found = value.find(
      (item) =>
        typeof item === "object" &&
        item !== null &&
        String((item as { criterion?: string }).criterion ?? "")
          .toLowerCase()
          .includes(criterion.name.toLowerCase().split(" ")[0]),
    ) as { score?: number; maxScore?: number; comment?: string } | undefined;
    const item = found ?? (value[index] as { score?: number; maxScore?: number; comment?: string });
    return {
      criterion: criterion.name,
      score: clampScore(Number(item?.score ?? maxScore / 2), Number(item?.maxScore ?? maxScore)),
      maxScore: Number(item?.maxScore ?? maxScore),
      comment: String(item?.comment ?? "Belum ada komentar rinci."),
    };
  });
}

function localWritingFeedback(
  exam: ExamId,
  task: WritingTask,
  text: string,
  notice?: string,
): AiFeedback {
  const max = maxScoreFor(exam, "writing");
  const words = countWords(text);
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 20).length;
  const linkers = LINKERS.filter((linker) => text.toLowerCase().includes(linker)).length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  const uniqueWords = new Set(
    text
      .toLowerCase()
      .replace(/[^a-z\s]/g, "")
      .split(/\s+/)
      .filter(Boolean),
  ).size;
  const diversity = words > 0 ? uniqueWords / words : 0;
  const lengthRatio = Math.min(words / task.minWords, 1);
  const base = exam === "ielts" ? 4.5 : 2.5;
  const range = exam === "ielts" ? 3 : 2;
  const score = clampScore(
    base +
      lengthRatio * range * 0.55 +
      (paragraphs >= 3 ? (exam === "ielts" ? 0.7 : 0.5) : 0) +
      (linkers >= 4 ? (exam === "ielts" ? 0.8 : 0.5) : 0) +
      (diversity > 0.42 ? (exam === "ielts" ? 0.6 : 0.4) : 0) +
      (sentences.length >= 8 ? 0.4 : 0),
    max,
  );
  const criterionScores = task.rubric.map((criterion, index) => ({
    criterion: criterion.name,
    score: clampScore(score - (index === 2 ? 0.5 : 0) + (index === 0 ? 0.5 : 0), max),
    maxScore: max,
    comment:
      index === 0
        ? `Panjang ${words} kata (target minimal ${task.minWords}). Pastikan semua bagian tugas dijawab.`
        : index === 1
          ? `${paragraphs} paragraf terdeteksi. Gunakan topical sentence dan transisi yang jelas.`
          : index === 2
            ? `Rasio kata unik ${(diversity * 100).toFixed(0)}%. Diversifikasi kosakata masih bisa ditingkatkan.`
            : "Periksa agreement, tense, artikel, dan struktur kalimat.",
  }));
  return {
    overall: score,
    maxOverall: max,
    band: exam === "ielts" ? `Band ${score.toFixed(1)}` : undefined,
    summary:
      notice ??
      `Penilaian lokal berbasis panjang, struktur, kohesi, dan variasi kosakata. Skor ini estimasi, bukan penilaian resmi.`,
    strengths: [
      words >= task.minWords
        ? `Panjang jawaban memenuhi target (${words} kata).`
        : `Kamu sudah mulai menulis; tambahkan ${Math.max(task.minWords - words, 0)} kata lagi.`,
      paragraphs >= 3 ? "Jawaban memiliki beberapa paragraf." : "Ide utama sudah terlihat.",
      linkers >= 3 ? "Ada penggunaan penghubung antaride." : "Struktur dasar sudah terbentuk.",
    ],
    improvements: [
      words < task.minWords
        ? `Tambahkan minimal ${task.minWords - words} kata dengan contoh yang lebih spesifik.`
        : "Pastikan setiap paragraf memiliki satu ide utama dan contoh pendukung.",
      "Periksa kesalahan grammar yang berulang: agreement, tense, dan artikel.",
      "Variasikan pilihan kata dan struktur kalimat; hindari repetisi.",
    ],
    criteria: criterionScores,
    notice,
    generatedAt: new Date().toISOString(),
    source: "local",
  };
}

function localSpeakingFeedback(
  exam: ExamId,
  task: SpeakingTask,
  durationSeconds: number,
  transcript?: string,
  notice?: string,
): AiFeedback {
  const max = maxScoreFor(exam, "speaking");
  const words = transcript ? countWords(transcript) : 0;
  const base = exam === "ielts" ? 4.5 : 1.5;
  const score = clampScore(
    base +
      (durationSeconds >= 20 ? 0.6 : 0) +
      (durationSeconds >= 40 ? 0.6 : 0) +
      (words >= 60 ? 0.6 : 0) +
      (words >= 120 ? 0.5 : 0) +
      (transcript ? 0.4 : 0),
    max,
  );
  return {
    overall: score,
    maxOverall: max,
    band: exam === "ielts" ? `Band ${score.toFixed(1)}` : undefined,
    summary:
      notice ??
      "Penilaian lokal berbasis durasi dan transkrip (jika tersedia). Untuk penilaian pronunciation yang akurat, aktifkan API key Gemini.",
    strengths: [
      durationSeconds >= 20
        ? `Durasi jawaban ${Math.round(durationSeconds)} detik—cukup untuk menyampaikan ide.`
        : "Kamu sudah merekam jawaban; coba perpanjang hingga minimal 20 detik.",
      transcript && words >= 50 ? "Ada cukup banyak isi dalam jawaban." : "Fokus pada satu ide utama.",
    ],
    improvements: [
      "Latih struktur: posisi → alasan → contoh → penutup.",
      "Kurangi filler (“um”, “you know”) dan jeda panjang.",
      "Rekam ulang jawaban yang sama dan bandingkan kelancarannya.",
    ],
    transcript,
    criteria: task.rubric.map((criterion, index) => ({
      criterion: criterion.name,
      score: clampScore(score - (index === 3 ? 0.5 : 0), max),
      maxScore: max,
      comment:
        index === 0
          ? "Kelancaran dan koherensi ide."
          : index === 1
            ? "Rentang dan ketepatan kosakata."
            : index === 2
              ? "Kontrol grammar dan variasi struktur."
              : "Kejelasan ucapan dan intonasi (perlu audio untuk penilaian penuh).",
    })),
    notice,
    generatedAt: new Date().toISOString(),
    source: "local",
  };
}

export async function testGemini(apiKey: string, model: string): Promise<string> {
  const raw = await callGemini(
    apiKey,
    model,
    "You are a helpful assistant. Return valid JSON only.",
    [{ text: 'Return exactly this JSON: {"ok": true, "message": "Koneksi berhasil"}' }],
  );
  return raw;
}

export async function generateQuestions(input: {
  apiKey: string;
  model: string;
  exam: ExamId;
  skill: Skill;
  difficulty: 1 | 2 | 3;
  count: number;
  topic: string;
}): Promise<Question[]> {
  const { apiKey, model, exam, skill, difficulty, count, topic } = input;
  if (!apiKey.trim()) throw new Error("API key Gemini belum diisi.");
  const system =
    "You are an experienced TOEFL and IELTS item writer. Create original practice questions only. Do not copy official test questions. Return only valid JSON.";
  const prompt = `Create ${count} original multiple-choice practice questions.
Exam: ${exam}
Skill: ${skill}
Topic: ${topic || "general academic English"}
Difficulty: ${difficulty} (1 = easy, 2 = medium, 3 = hard)
Each question must have exactly four options, one correct answer, and a clear explanation in Indonesian.
Return a JSON array with this shape:
[
  {
    "prompt": "question text",
    "options": ["option A", "option B", "option C", "option D"],
    "answerIndex": 0,
    "explanation": "why the answer is correct, in Indonesian",
    "tags": ["topic", "skill"]
  }
]
Rules:
- Do not use "all of the above" or "none of the above".
- Distractors must be plausible but clearly wrong.
- For reading/listening, include a short passage or transcript inside the prompt.
- Keep each question self-contained.`;
  const raw = await callGemini(apiKey, model, system, [{ text: prompt }]);
  const start = raw.indexOf("[");
  const end = raw.lastIndexOf("]");
  if (start < 0 || end <= start) throw new Error("AI tidak mengembalikan array soal yang valid.");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.slice(start, end + 1));
  } catch {
    throw new Error("Format JSON dari AI tidak valid.");
  }
  if (!Array.isArray(parsed)) {
    const wrapped = parsed as { questions?: unknown };
    if (Array.isArray(wrapped.questions)) {
      parsed = wrapped.questions;
    }
  }
  if (!Array.isArray(parsed)) throw new Error("Format soal dari AI tidak valid.");
  const ids = ["A", "B", "C", "D"];
  const questions: Question[] = [];
  parsed.slice(0, count).forEach((item) => {
    if (!item || typeof item !== "object") return;
    const data = item as {
      prompt?: string;
      options?: unknown;
      answerIndex?: number;
      explanation?: string;
      tags?: unknown;
    };
    if (
      typeof data.prompt !== "string" ||
      !Array.isArray(data.options) ||
      data.options.length !== 4 ||
      typeof data.answerIndex !== "number" ||
      data.answerIndex < 0 ||
      data.answerIndex > 3
    ) {
      return;
    }
    const options = data.options.filter(
      (option): option is string => typeof option === "string" && option.trim().length > 0,
    );
    if (options.length !== 4 || new Set(options.map((option) => option.toLowerCase())).size < 4) {
      return;
    }
    questions.push({
      id: uid("ai-q"),
      exam,
      skill,
      type: "multiple-choice",
      difficulty: (difficulty === 1 ? 2 : difficulty === 2 ? 3 : 4) as 2 | 3 | 4,
      prompt: data.prompt,
      instruction: "Pilih jawaban yang paling tepat.",
      options: options.map((text, index) => ({ id: ids[index], text })),
      answer: ids[data.answerIndex],
      explanation:
        typeof data.explanation === "string"
          ? data.explanation
          : "Pembahasan belum tersedia. Diskusikan dengan partner belajar atau cek ulang konteksnya.",
      tags: Array.isArray(data.tags)
        ? data.tags.filter((tag): tag is string => typeof tag === "string").slice(0, 4)
        : [topic, skill],
      source: "ai",
    });
  });
  if (questions.length === 0) {
    throw new Error("AI tidak menghasilkan soal yang lolos validasi. Coba topik atau jumlah yang berbeda.");
  }
  return questions;
}

export async function evaluateWriting(input: {
  exam: ExamId;
  task: WritingTask;
  text: string;
  apiKey: string;
  model: string;
}): Promise<AiFeedback> {
  const { exam, task, text, apiKey, model } = input;
  if (!apiKey.trim()) {
    return localWritingFeedback(
      exam,
      task,
      text,
      "API key Gemini belum diisi. Ini penilaian lokal; tambahkan API key di Pengaturan untuk feedback AI yang lebih rinci.",
    );
  }
  const max = maxScoreFor(exam, "writing");
  const rubricText = task.rubric
    .map((criterion) => `- ${criterion.name}: ${criterion.description}`)
    .join("\n");
  const system =
    "You are an experienced, strict TOEFL and IELTS examiner. Evaluate the student's writing using the given rubric. Return only valid JSON. Write feedback in Indonesian, but corrected text and model answer in English.";
  const prompt = `Exam: ${exam === "ielts" ? "IELTS Academic" : "TOEFL iBT"}
Task: ${task.title}
Prompt: ${task.prompt}
Minimum words: ${task.minWords}
Rubric (each criterion is scored 0-${max}):
${rubricText}

Student response:
"""
${text}
"""

Return JSON with exactly these keys:
{
  "overall": number (0-${max}),
  "maxOverall": ${max},
  "band": string (optional, for IELTS),
  "summary": string (2-3 sentences in Indonesian),
  "strengths": string[] (2-4 specific points, quote the response where useful),
  "improvements": string[] (2-4 specific, actionable points),
  "correctedText": string (a corrected version of the response, preserving the student's ideas),
  "criteria": [{"criterion": string, "score": number, "maxScore": ${max}, "comment": string}],
  "modelAnswer": string (a stronger version, not a full essay if the response is long)
}
Rules:
- Score each rubric criterion; overall is a holistic score.
- Be specific and avoid generic praise.
- Do not invent quotations.
- If the response is too short, penalize Task Response/Achievement.`;

  try {
    const raw = await callGemini(apiKey, model, system, [{ text: prompt }]);
    const parsed = extractJson(raw);
    if (!parsed) throw new Error("Format respons AI tidak valid.");
    const criteria = normalizeCriteria(parsed.criteria, task.rubric, max);
    return {
      overall: clampScore(Number(parsed.overall ?? max / 2), max),
      maxOverall: max,
      band: typeof parsed.band === "string" ? parsed.band : undefined,
      summary: String(parsed.summary ?? "Feedback AI berhasil dibuat."),
      strengths: toStringArray(parsed.strengths),
      improvements: toStringArray(parsed.improvements),
      correctedText: typeof parsed.correctedText === "string" ? parsed.correctedText : undefined,
      criteria,
      modelAnswer: typeof parsed.modelAnswer === "string" ? parsed.modelAnswer : undefined,
      generatedAt: new Date().toISOString(),
      source: "gemini",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Terjadi kesalahan.";
    return localWritingFeedback(
      exam,
      task,
      text,
      `AI tidak tersedia: ${message}. Menggunakan penilaian lokal.`,
    );
  }
}

export async function evaluateSpeaking(input: {
  exam: ExamId;
  task: SpeakingTask;
  audioBlob?: Blob | null;
  transcript?: string;
  durationSeconds?: number;
  apiKey: string;
  model: string;
  allowAudio: boolean;
}): Promise<AiFeedback> {
  const { exam, task, audioBlob, transcript, apiKey, model, allowAudio } = input;
  const durationSeconds = input.durationSeconds ?? 0;
  if (!apiKey.trim()) {
    return localSpeakingFeedback(
      exam,
      task,
      durationSeconds,
      transcript,
      "API key Gemini belum diisi. Ini penilaian lokal; tambahkan API key di Pengaturan untuk penilaian pronunciation dan fluency yang lebih akurat.",
    );
  }
  const max = maxScoreFor(exam, "speaking");
  const rubricText = task.rubric
    .map((criterion) => `- ${criterion.name}: ${criterion.description}`)
    .join("\n");
  const system =
    "You are an experienced TOEFL and IELTS speaking examiner. Evaluate the student's spoken response. If audio is provided, listen carefully, transcribe it internally, and assess pronunciation, fluency, grammar, and vocabulary. Return only valid JSON. Notes in Indonesian, transcript and sample answer in English.";
  const parts: GeminiPart[] = [];
  let audioPart: GeminiPart | null = null;
  if (audioBlob && allowAudio) {
    try {
      const wav = await blobToWav(audioBlob);
      const base64 = await blobToBase64(wav);
      audioPart = { inlineData: { mimeType: "audio/wav", data: base64 } };
    } catch {
      audioPart = null;
    }
  }
  if (audioPart) parts.push(audioPart);
  parts.push({
    text: `Exam: ${exam === "ielts" ? "IELTS Academic" : "TOEFL iBT"}
Task: ${task.title}
Prompt: ${task.prompt}
Rubric (each criterion is scored 0-${max}):
${rubricText}

${transcript ? `Student transcript (optional):\n"""${transcript}"""` : "No transcript provided; use the audio."}

Return JSON with exactly these keys:
{
  "overall": number (0-${max}),
  "maxOverall": ${max},
  "band": string (optional, for IELTS),
  "summary": string (2-3 sentences in Indonesian),
  "strengths": string[] (2-4 specific points),
  "improvements": string[] (2-4 specific, actionable points),
  "transcript": string (accurate English transcript of the speech),
  "criteria": [{"criterion": string, "score": number, "maxScore": ${max}, "comment": string}],
  "modelAnswer": string (a stronger version of the response)
}
Rules:
- Assess pronunciation only if audio is available; otherwise note the limitation.
- Be specific. Do not invent content that is not in the speech.
- Penalize responses that are too short or off-topic.`,
  });

  try {
    const raw = await callGemini(apiKey, model, system, parts);
    const parsed = extractJson(raw);
    if (!parsed) throw new Error("Format respons AI tidak valid.");
    return {
      overall: clampScore(Number(parsed.overall ?? max / 2), max),
      maxOverall: max,
      band: typeof parsed.band === "string" ? parsed.band : undefined,
      summary: String(parsed.summary ?? "Feedback AI berhasil dibuat."),
      strengths: toStringArray(parsed.strengths),
      improvements: toStringArray(parsed.improvements),
      transcript:
        typeof parsed.transcript === "string" ? parsed.transcript : transcript,
      criteria: normalizeCriteria(parsed.criteria, task.rubric, max),
      modelAnswer: typeof parsed.modelAnswer === "string" ? parsed.modelAnswer : undefined,
      generatedAt: new Date().toISOString(),
      source: "gemini",
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Terjadi kesalahan.";
    return localSpeakingFeedback(
      exam,
      task,
      durationSeconds,
      transcript,
      `AI tidak tersedia: ${message}. Menggunakan penilaian lokal.`,
    );
  }
}
