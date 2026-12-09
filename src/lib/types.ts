export type ExamId = "toefl-ibt" | "toefl-itp" | "ielts";

export type Skill =
  | "reading"
  | "listening"
  | "speaking"
  | "writing"
  | "grammar"
  | "vocabulary";

export type QuestionType =
  | "multiple-choice"
  | "true-false-not-given"
  | "fill-blank"
  | "matching"
  | "sentence-completion"
  | "summary-completion"
  | "error-identification"
  | "writing-task"
  | "speaking-task";

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  exam: ExamId | "general";
  skill: Skill;
  type: QuestionType;
  difficulty: 1 | 2 | 3 | 4 | 5;
  prompt: string;
  instruction?: string;
  options?: Option[];
  answer: string;
  acceptableAnswers?: string[];
  explanation: string;
  passageId?: string;
  audioId?: string;
  tags?: string[];
  source?: "curated" | "generated" | "ai";
}

export interface ReadingPassage {
  id: string;
  title: string;
  category: string;
  text: string[];
}

export interface ListeningTrack {
  id: string;
  title: string;
  transcript: string;
  accent?: string;
  speakers?: string;
}

export interface QuestionGroup {
  id: string;
  title?: string;
  passageId?: string;
  audioId?: string;
  questions: Question[];
  instruction?: string;
}

export interface RubricCriterion {
  name: string;
  weight: number;
  description: string;
}

export interface WritingTask {
  id: string;
  title: string;
  prompt: string;
  minWords: number;
  timeMinutes: number;
  sampleAnswer: string;
  rubric: RubricCriterion[];
  passageId?: string;
  audioId?: string;
  tips?: string[];
}

export interface SpeakingTask {
  id: string;
  title: string;
  prompt: string;
  prepSeconds: number;
  responseSeconds: number;
  sampleAnswer: string;
  rubric: RubricCriterion[];
  passageId?: string;
  audioId?: string;
  tips?: string[];
}

export interface MockSection {
  id: string;
  title: string;
  skill: Skill;
  durationMinutes: number;
  instructions: string;
  order: number;
  groups?: QuestionGroup[];
  writingTasks?: WritingTask[];
  speakingTasks?: SpeakingTask[];
}

export interface MockTest {
  id: string;
  exam: ExamId;
  title: string;
  subtitle: string;
  description: string;
  totalMinutes: number;
  sections: MockSection[];
  accent: string;
}

export interface WritingSubmission {
  taskId: string;
  text: string;
  wordCount: number;
  feedback?: AiFeedback;
  completedAt?: string;
}

export interface SpeakingSubmission {
  taskId: string;
  durationSeconds: number;
  transcript?: string;
  feedback?: AiFeedback;
  completedAt?: string;
}

export interface AiCriterionScore {
  criterion: string;
  score: number;
  maxScore: number;
  comment: string;
}

export interface AiFeedback {
  overall: number;
  maxOverall: number;
  band?: string;
  summary: string;
  strengths: string[];
  improvements: string[];
  correctedText?: string;
  transcript?: string;
  criteria: AiCriterionScore[];
  modelAnswer?: string;
  notice?: string;
  generatedAt: string;
  source: "gemini" | "local";
}

export interface MockAttempt {
  id: string;
  mockId: string;
  exam: ExamId;
  startedAt: string;
  completedAt?: string;
  answers: Record<string, string>;
  flagged: string[];
  completedSections?: string[];
  writing: Record<string, WritingSubmission>;
  speaking: Record<string, SpeakingSubmission>;
  result?: MockResult;
}

export interface SectionResult {
  sectionId: string;
  title: string;
  skill: Skill;
  correct: number;
  total: number;
  rawScore: number;
  scaledScore?: number;
  band?: number;
  completed: boolean;
}

export interface MockResult {
  sections: SectionResult[];
  overall: number;
  overallLabel: string;
  maxOverall: number;
  percentile?: number;
  estimate: boolean;
}

export interface CourseLesson {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  skill: Skill;
  objectives: string[];
  sections: LessonSection[];
  practiceSkill?: Skill;
  checkpoint?: string;
}

export interface LessonSection {
  heading: string;
  body: string[];
  bullets?: string[];
  example?: string;
  tip?: string;
}

export interface CourseWeek {
  id: string;
  number: number;
  title: string;
  theme: string;
  focus: string;
  lessons: CourseLesson[];
}

export interface Course {
  id: ExamId;
  title: string;
  subtitle: string;
  description: string;
  level: string;
  durationWeeks: number;
  hoursPerWeek: string;
  color: string;
  icon: string;
  target: string;
  weeks: CourseWeek[];
}

export interface UserProfile {
  name: string;
  targetExam: ExamId;
  targetScore: string;
  examDate: string;
  dailyGoalMinutes: number;
  level: "beginner" | "intermediate" | "advanced" | null;
  placementScore: number | null;
  createdAt: string;
}

export interface LessonProgress {
  lessonId: string;
  courseId: ExamId;
  completed: boolean;
  completedAt?: string;
}

export interface StudyDay {
  date: string;
  minutes: number;
  xp: number;
  lessons: number;
  questions: number;
}

export interface Settings {
  theme: "light" | "dark" | "system";
  geminiKey: string;
  geminiModel: string;
  allowAudioToAi: boolean;
  examFontSize: "sm" | "md" | "lg";
  sound: boolean;
}

export interface VocabWord {
  id: string;
  word: string;
  phonetic?: string;
  partOfSpeech: string;
  definition: string;
  indonesian: string;
  synonym: string;
  example: string;
  tags: string[];
}

export interface VocabProgress {
  wordId: string;
  box: number;
  nextReview: string;
  correct: number;
  wrong: number;
  lastReview?: string;
}

export interface PlannerTask {
  id: string;
  date: string;
  title: string;
  minutes: number;
  type: "lesson" | "practice" | "mock" | "vocab" | "custom";
  link?: string;
  done: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  lessonId?: string;
  createdAt: string;
}

export interface AppStats {
  streak: number;
  totalMinutes: number;
  totalQuestions: number;
  totalMocks: number;
  lessonsCompleted: number;
  wordsLearned: number;
  xp: number;
  level: number;
}
