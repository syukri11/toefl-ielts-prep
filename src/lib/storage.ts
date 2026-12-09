import type {
  LessonProgress,
  MockAttempt,
  Note,
  PlannerTask,
  Settings,
  StudyDay,
  UserProfile,
  VocabProgress,
} from "./types";

const PREFIX = "linguaprep.";

export const STORAGE_KEYS = {
  profile: `${PREFIX}profile`,
  settings: `${PREFIX}settings`,
  lessons: `${PREFIX}lessons`,
  studyDays: `${PREFIX}studyDays`,
  attempts: `${PREFIX}attempts`,
  vocab: `${PREFIX}vocab`,
  planner: `${PREFIX}planner`,
  notes: `${PREFIX}notes`,
  savedQuestions: `${PREFIX}savedQuestions`,
  placement: `${PREFIX}placement`,
} as const;

export function defaultProfile(): UserProfile {
  const examDate = new Date();
  examDate.setDate(examDate.getDate() + 84);
  return {
    name: "Learner",
    targetExam: "toefl-ibt",
    targetScore: "100",
    examDate: examDate.toISOString().slice(0, 10),
    dailyGoalMinutes: 30,
    level: null,
    placementScore: null,
    createdAt: new Date().toISOString(),
  };
}

export function defaultSettings(): Settings {
  return {
    theme: "system",
    geminiKey: "",
    geminiModel: "gemini-2.5-flash",
    allowAudioToAi: true,
    examFontSize: "md",
    sound: true,
  };
}

export interface AppData {
  profile: UserProfile;
  settings: Settings;
  lessons: LessonProgress[];
  studyDays: StudyDay[];
  attempts: MockAttempt[];
  vocab: VocabProgress[];
  planner: PlannerTask[];
  notes: Note[];
  savedQuestions: unknown[];
  placement: unknown | null;
}

export function loadKey<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveKey(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Gagal menyimpan data lokal", error);
  }
}

export function loadAppData(): AppData {
  return {
    profile: loadKey(STORAGE_KEYS.profile, defaultProfile()),
    settings: loadKey(STORAGE_KEYS.settings, defaultSettings()),
    lessons: loadKey(STORAGE_KEYS.lessons, [] as LessonProgress[]),
    studyDays: loadKey(STORAGE_KEYS.studyDays, [] as StudyDay[]),
    attempts: loadKey(STORAGE_KEYS.attempts, [] as MockAttempt[]),
    vocab: loadKey(STORAGE_KEYS.vocab, [] as VocabProgress[]),
    planner: loadKey(STORAGE_KEYS.planner, [] as PlannerTask[]),
    notes: loadKey(STORAGE_KEYS.notes, [] as Note[]),
    savedQuestions: loadKey(STORAGE_KEYS.savedQuestions, []),
    placement: loadKey(STORAGE_KEYS.placement, null),
  };
}

export function exportAppData(): string {
  const data = loadAppData();
  const safe = {
    ...data,
    settings: { ...data.settings, geminiKey: "" },
    exportedAt: new Date().toISOString(),
    app: "LinguaPrep",
    version: 1,
  };
  return JSON.stringify(safe, null, 2);
}

export function importAppData(json: string) {
  const parsed = JSON.parse(json) as Partial<AppData>;
  if (!parsed || typeof parsed !== "object") throw new Error("Format file tidak valid.");
  const current = loadAppData();
  const next: AppData = {
    profile: parsed.profile ?? current.profile,
    settings: { ...current.settings, ...(parsed.settings ?? {}), geminiKey: current.settings.geminiKey },
    lessons: parsed.lessons ?? current.lessons,
    studyDays: parsed.studyDays ?? current.studyDays,
    attempts: parsed.attempts ?? current.attempts,
    vocab: parsed.vocab ?? current.vocab,
    planner: parsed.planner ?? current.planner,
    notes: parsed.notes ?? current.notes,
    savedQuestions: parsed.savedQuestions ?? current.savedQuestions,
    placement: parsed.placement ?? current.placement,
  };
  saveKey(STORAGE_KEYS.profile, next.profile);
  saveKey(STORAGE_KEYS.settings, next.settings);
  saveKey(STORAGE_KEYS.lessons, next.lessons);
  saveKey(STORAGE_KEYS.studyDays, next.studyDays);
  saveKey(STORAGE_KEYS.attempts, next.attempts);
  saveKey(STORAGE_KEYS.vocab, next.vocab);
  saveKey(STORAGE_KEYS.planner, next.planner);
  saveKey(STORAGE_KEYS.notes, next.notes);
  saveKey(STORAGE_KEYS.savedQuestions, next.savedQuestions);
  saveKey(STORAGE_KEYS.placement, next.placement);
  return next;
}

export function clearAppData() {
  if (typeof window === "undefined") return;
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
