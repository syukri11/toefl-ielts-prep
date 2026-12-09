import type { Question, Skill } from "@/lib/types";
import { GRAMMAR_QUESTIONS } from "./grammar";
import { VOCAB_QUESTIONS } from "./vocab-questions";
import { READING_QUESTIONS } from "./reading-questions";
import { LISTENING_QUESTIONS } from "./listening";
import { IELTS_READING_QUESTIONS } from "./ielts-reading";

export const ALL_QUESTIONS: Question[] = [
  ...GRAMMAR_QUESTIONS,
  ...VOCAB_QUESTIONS,
  ...READING_QUESTIONS,
  ...LISTENING_QUESTIONS,
  ...IELTS_READING_QUESTIONS,
];

export const QUESTION_MAP = new Map(
  ALL_QUESTIONS.map((question) => [question.id, question]),
);

export function getQuestionsBySkill(skill: Skill): Question[] {
  return ALL_QUESTIONS.filter((question) => question.skill === skill);
}

export function getQuestionsByPassage(passageId: string): Question[] {
  return ALL_QUESTIONS.filter((question) => question.passageId === passageId);
}

export function getQuestionsByAudio(audioId: string): Question[] {
  return ALL_QUESTIONS.filter((question) => question.audioId === audioId);
}

export const QUESTION_STATS = {
  total: ALL_QUESTIONS.length,
  grammar: GRAMMAR_QUESTIONS.length,
  vocabulary: VOCAB_QUESTIONS.length,
  reading:
    READING_QUESTIONS.length + IELTS_READING_QUESTIONS.length,
  listening: LISTENING_QUESTIONS.length,
  bySkill: {
    reading: READING_QUESTIONS.length + IELTS_READING_QUESTIONS.length,
    listening: LISTENING_QUESTIONS.length,
    grammar: GRAMMAR_QUESTIONS.length,
    vocabulary: VOCAB_QUESTIONS.length,
    speaking: 0,
    writing: 0,
  } satisfies Record<Skill, number>,
};
