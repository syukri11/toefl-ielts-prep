"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultProfile,
  defaultSettings,
  exportAppData,
  importAppData,
  loadAppData,
  saveKey,
  STORAGE_KEYS,
  clearAppData,
  type AppData,
} from "@/lib/storage";
import type {
  AppStats,
  ExamId,
  LessonProgress,
  MockAttempt,
  Note,
  PlannerTask,
  Settings,
  UserProfile,
  VocabProgress,
} from "@/lib/types";
import { todayKey, uid } from "@/lib/utils";

interface AppContextValue extends AppData {
  hydrated: boolean;
  stats: AppStats;
  todayMinutes: number;
  updateProfile: (patch: Partial<UserProfile>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  isLessonComplete: (lessonId: string) => boolean;
  completeLesson: (lessonId: string, courseId: ExamId, minutes?: number) => void;
  logStudy: (minutes: number, questions?: number, lessons?: number) => void;
  addAttempt: (attempt: MockAttempt) => void;
  updateAttempt: (id: string, patch: Partial<MockAttempt>) => void;
  reviewVocab: (wordId: string, correct: boolean) => void;
  addPlannerTask: (task: Omit<PlannerTask, "id">) => void;
  togglePlannerTask: (id: string) => void;
  deletePlannerTask: (id: string) => void;
  addNote: (note: Omit<Note, "id" | "createdAt">) => void;
  deleteNote: (id: string) => void;
  saveQuestion: (question: unknown) => void;
  removeSavedQuestion: (id: string) => void;
  resetAll: () => void;
  downloadBackup: () => void;
  restoreBackup: (json: string) => void;
  setPlacement: (value: unknown) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function createDefaultData(): AppData {
  return {
    profile: defaultProfile(),
    settings: defaultSettings(),
    lessons: [],
    studyDays: [],
    attempts: [],
    vocab: [],
    planner: [],
    notes: [],
    savedQuestions: [],
    placement: null,
  };
}

const VOCAB_INTERVALS = [0, 1, 2, 4, 7, 14];

function calculateStreak(days: AppData["studyDays"]) {
  const active = new Set(
    days.filter((day) => day.minutes > 0 || day.xp > 0).map((day) => day.date),
  );
  if (active.size === 0) return 0;
  const cursor = new Date();
  if (!active.has(todayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  let streak = 0;
  while (active.has(todayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function buildStats(data: AppData): AppStats {
  const totalMinutes = data.studyDays.reduce((sum, day) => sum + day.minutes, 0);
  const totalQuestions = data.studyDays.reduce((sum, day) => sum + day.questions, 0);
  const xp = data.studyDays.reduce((sum, day) => sum + day.xp, 0);
  return {
    streak: calculateStreak(data.studyDays),
    totalMinutes,
    totalQuestions,
    totalMocks: data.attempts.filter((attempt) => attempt.completedAt).length,
    lessonsCompleted: data.lessons.filter((lesson) => lesson.completed).length,
    wordsLearned: data.vocab.filter((word) => word.box >= 2).length,
    xp,
    level: Math.floor(Math.sqrt(Math.max(xp, 0) / 120)) + 1,
  };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(createDefaultData);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setData(loadAppData());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveKey(STORAGE_KEYS.profile, data.profile);
    saveKey(STORAGE_KEYS.settings, data.settings);
    saveKey(STORAGE_KEYS.lessons, data.lessons);
    saveKey(STORAGE_KEYS.studyDays, data.studyDays);
    saveKey(STORAGE_KEYS.attempts, data.attempts);
    saveKey(STORAGE_KEYS.vocab, data.vocab);
    saveKey(STORAGE_KEYS.planner, data.planner);
    saveKey(STORAGE_KEYS.notes, data.notes);
    saveKey(STORAGE_KEYS.savedQuestions, data.savedQuestions);
    saveKey(STORAGE_KEYS.placement, data.placement);
  }, [data, hydrated]);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark =
        data.settings.theme === "dark" ||
        (data.settings.theme === "system" && media.matches);
      root.classList.toggle("dark", dark);
      root.style.colorScheme = dark ? "dark" : "light";
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [data.settings.theme]);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setData((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setData((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const isLessonComplete = useCallback(
    (lessonId: string) =>
      data.lessons.some((lesson) => lesson.lessonId === lessonId && lesson.completed),
    [data.lessons],
  );

  const logStudy = useCallback((minutes: number, questions = 0, lessons = 0) => {
    if (minutes <= 0 && questions <= 0 && lessons <= 0) return;
    const date = todayKey();
    setData((prev) => {
      const existing = prev.studyDays.find((day) => day.date === date);
      const gainedXp = Math.round(minutes * 2 + questions + lessons * 20);
      const updated = existing
        ? prev.studyDays.map((day) =>
            day.date === date
              ? {
                  ...day,
                  minutes: day.minutes + minutes,
                  questions: day.questions + questions,
                  lessons: day.lessons + lessons,
                  xp: day.xp + gainedXp,
                }
              : day,
          )
        : [
            ...prev.studyDays,
            { date, minutes, questions, lessons, xp: gainedXp },
          ];
      return { ...prev, studyDays: updated };
    });
  }, []);

  const completeLesson = useCallback(
    (lessonId: string, courseId: ExamId, minutes = 15) => {
      setData((prev) => {
        if (prev.lessons.some((l) => l.lessonId === lessonId && l.completed)) {
          return prev;
        }
        const progress: LessonProgress = {
          lessonId,
          courseId,
          completed: true,
          completedAt: new Date().toISOString(),
        };
        const date = todayKey();
        const existing = prev.studyDays.find((day) => day.date === date);
        const updatedDays = existing
          ? prev.studyDays.map((day) =>
              day.date === date
                ? {
                    ...day,
                    minutes: day.minutes + minutes,
                    lessons: day.lessons + 1,
                    xp: day.xp + 20 + minutes * 2,
                  }
                : day,
            )
          : [
              ...prev.studyDays,
              { date, minutes, questions: 0, lessons: 1, xp: 20 + minutes * 2 },
            ];
        return {
          ...prev,
          lessons: [...prev.lessons, progress],
          studyDays: updatedDays,
        };
      });
    },
    [],
  );

  const addAttempt = useCallback((attempt: MockAttempt) => {
    setData((prev) => ({
      ...prev,
      attempts: [attempt, ...prev.attempts].slice(0, 50),
    }));
  }, []);

  const updateAttempt = useCallback((id: string, patch: Partial<MockAttempt>) => {
    setData((prev) => ({
      ...prev,
      attempts: prev.attempts.map((attempt) =>
        attempt.id === id ? { ...attempt, ...patch } : attempt,
      ),
    }));
  }, []);

  const reviewVocab = useCallback((wordId: string, correct: boolean) => {
    setData((prev) => {
      const existing = prev.vocab.find((word) => word.wordId === wordId);
      const currentBox = existing?.box ?? 0;
      const nextBox = correct
        ? Math.min(currentBox + 1, 5)
        : Math.max(currentBox - 1, 0);
      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + VOCAB_INTERVALS[nextBox]);
      const updated: VocabProgress = {
        wordId,
        box: nextBox,
        nextReview: todayKey(nextDate),
        correct: (existing?.correct ?? 0) + (correct ? 1 : 0),
        wrong: (existing?.wrong ?? 0) + (correct ? 0 : 1),
        lastReview: new Date().toISOString(),
      };
      const rest = prev.vocab.filter((word) => word.wordId !== wordId);
      return { ...prev, vocab: [...rest, updated] };
    });
  }, []);

  const addPlannerTask = useCallback((task: Omit<PlannerTask, "id">) => {
    setData((prev) => ({
      ...prev,
      planner: [...prev.planner, { ...task, id: uid("task") }],
    }));
  }, []);

  const togglePlannerTask = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      planner: prev.planner.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    }));
  }, []);

  const deletePlannerTask = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      planner: prev.planner.filter((task) => task.id !== id),
    }));
  }, []);

  const addNote = useCallback((note: Omit<Note, "id" | "createdAt">) => {
    setData((prev) => ({
      ...prev,
      notes: [
        { ...note, id: uid("note"), createdAt: new Date().toISOString() },
        ...prev.notes,
      ],
    }));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setData((prev) => ({ ...prev, notes: prev.notes.filter((note) => note.id !== id) }));
  }, []);

  const saveQuestion = useCallback((question: unknown) => {
    setData((prev) => ({
      ...prev,
      savedQuestions: [question, ...prev.savedQuestions].slice(0, 500),
    }));
  }, []);

  const removeSavedQuestion = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      savedQuestions: prev.savedQuestions.filter(
        (question) =>
          typeof question !== "object" ||
          question === null ||
          !("id" in question) ||
          (question as { id?: string }).id !== id,
      ),
    }));
  }, []);

  const resetAll = useCallback(() => {
    clearAppData();
    setData(createDefaultData());
  }, []);

  const downloadBackup = useCallback(() => {
    const json = exportAppData();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `linguaprep-backup-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, []);

  const restoreBackup = useCallback((json: string) => {
    const restored = importAppData(json);
    setData(restored);
  }, []);

  const setPlacement = useCallback((value: unknown) => {
    setData((prev) => ({ ...prev, placement: value }));
  }, []);

  const stats = useMemo(() => buildStats(data), [data]);
  const todayMinutes = useMemo(() => {
    const today = data.studyDays.find((day) => day.date === todayKey());
    return today?.minutes ?? 0;
  }, [data.studyDays]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...data,
      hydrated,
      stats,
      todayMinutes,
      updateProfile,
      updateSettings,
      isLessonComplete,
      completeLesson,
      logStudy,
      addAttempt,
      updateAttempt,
      reviewVocab,
      addPlannerTask,
      togglePlannerTask,
      deletePlannerTask,
      addNote,
      deleteNote,
      saveQuestion,
      removeSavedQuestion,
      resetAll,
      downloadBackup,
      restoreBackup,
      setPlacement,
    }),
    [
      data,
      hydrated,
      stats,
      todayMinutes,
      updateProfile,
      updateSettings,
      isLessonComplete,
      completeLesson,
      logStudy,
      addAttempt,
      updateAttempt,
      reviewVocab,
      addPlannerTask,
      togglePlannerTask,
      deletePlannerTask,
      addNote,
      deleteNote,
      saveQuestion,
      removeSavedQuestion,
      resetAll,
      downloadBackup,
      restoreBackup,
      setPlacement,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp harus dipakai di dalam AppProvider");
  return context;
}
