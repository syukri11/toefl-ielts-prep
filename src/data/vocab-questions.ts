import type { Question, VocabWord } from "@/lib/types";
import { VOCAB_WORDS } from "./vocab";

function seededIndex(seed: number, length: number) {
  return Math.abs(Math.floor(Math.sin(seed) * 10000)) % length;
}

function buildOptions(correct: string, pool: string[], seed: number) {
  const unique = Array.from(new Set(pool.filter((item) => item !== correct)));
  if (unique.length < 3) return null;
  const options = [correct];
  let cursor = seed;
  while (options.length < 4) {
    const candidate = unique[seededIndex(cursor, unique.length)];
    if (!options.includes(candidate)) options.push(candidate);
    cursor += 17;
  }
  const shift = seed % 4;
  return [...options.slice(shift), ...options.slice(0, shift)];
}

function makeQuestion(
  id: string,
  prompt: string,
  instruction: string,
  correct: string,
  options: string[],
  explanation: string,
  difficulty: 1 | 2 | 3 | 4 | 5,
): Question {
  const ids = ["A", "B", "C", "D"];
  const answerIndex = options.indexOf(correct);
  return {
    id,
    exam: "general",
    skill: "vocabulary",
    type: "multiple-choice",
    difficulty,
    prompt,
    instruction,
    options: options.map((text, index) => ({ id: ids[index], text })),
    answer: ids[answerIndex],
    explanation,
    tags: ["vocabulary", "academic"],
    source: "generated",
  };
}

function explanationFor(word: VocabWord) {
  return `${word.word} (${word.partOfSpeech}) berarti “${word.definition}”. Padanan Indonesia: ${word.indonesian}. Contoh: ${word.example}`;
}

function buildWordQuestions(word: VocabWord, index: number): Question[] {
  const questions: Question[] = [];
  const samePos = VOCAB_WORDS.filter(
    (item) => item.id !== word.id && item.partOfSpeech === word.partOfSpeech,
  ).map((item) => item.word);
  const allWords = VOCAB_WORDS.filter((item) => item.id !== word.id).map((item) => item.word);

  const definitionOptions = buildOptions(
    word.word,
    samePos.length >= 3 ? samePos : allWords,
    index + 11,
  );
  if (definitionOptions) {
    questions.push(
      makeQuestion(
        `vocab-def-${word.id}`,
        `Which word best matches this definition?\n“${word.definition}”`,
        "Pilih kata yang paling tepat sesuai definisi.",
        word.word,
        definitionOptions,
        explanationFor(word),
        index % 4 === 0 ? 3 : 2,
      ),
    );
  }

  const synonymPool = VOCAB_WORDS.filter((item) => item.id !== word.id).map(
    (item) => item.synonym,
  );
  const synonymOptions = buildOptions(word.synonym, synonymPool, index + 23);
  if (synonymOptions) {
    questions.push(
      makeQuestion(
        `vocab-syn-${word.id}`,
        `Choose the closest synonym of “${word.word}” in an academic context.`,
        "Pilih sinonim yang paling dekat maknanya.",
        word.synonym,
        synonymOptions,
        explanationFor(word),
        3,
      ),
    );
  }

  const lowerExample = word.example.toLowerCase();
  const exactWord = new RegExp(`\\b${word.word}\\b`, "i");
  if (exactWord.test(lowerExample)) {
    const cloze = word.example.replace(exactWord, "_____");
    const clozeOptions = buildOptions(
      word.word,
      samePos.length >= 3 ? samePos : allWords,
      index + 37,
    );
    if (clozeOptions) {
      questions.push(
        makeQuestion(
          `vocab-cloze-${word.id}`,
          `Complete the sentence with the most appropriate word.\n“${cloze}”`,
          "Pilih kata yang melengkapi kalimat secara alami.",
          word.word,
          clozeOptions,
          explanationFor(word),
          3,
        ),
      );
    }
  }

  return questions;
}

export const VOCAB_QUESTIONS: Question[] = VOCAB_WORDS.flatMap(buildWordQuestions);

export const VOCAB_QUESTION_COUNT = VOCAB_QUESTIONS.length;
