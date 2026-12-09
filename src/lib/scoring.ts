import type {
  ExamId,
  MockAttempt,
  MockResult,
  MockSection,
  MockTest,
  SectionResult,
} from "./types";
import { clamp } from "./utils";

function objectiveScore(section: MockSection, answers: Record<string, string>) {
  const questions = section.groups?.flatMap((group) => group.questions) ?? [];
  let correct = 0;
  questions.forEach((question) => {
    const answer = answers[question.id];
    if (!answer) return;
    if (answer === question.answer) correct += 1;
  });
  return { correct, total: questions.length };
}

function toeflSpeakingScore(section: MockSection, attempt: MockAttempt) {
  const tasks = section.speakingTasks ?? [];
  if (tasks.length === 0) return { score: 0, completed: 0 };
  let total = 0;
  let completed = 0;
  tasks.forEach((task) => {
    const submission = attempt.speaking[task.id];
    if (!submission) return;
    completed += 1;
    if (submission.feedback) {
      total += (submission.feedback.overall / submission.feedback.maxOverall) * 4;
      return;
    }
    total += submission.durationSeconds >= 15 ? 2.5 : 1.5;
  });
  return {
    score: completed > 0 ? total / tasks.length : 0,
    completed,
  };
}

function toeflWritingScore(section: MockSection, attempt: MockAttempt) {
  const tasks = section.writingTasks ?? [];
  if (tasks.length === 0) return { score: 0, completed: 0 };
  let total = 0;
  let completed = 0;
  tasks.forEach((task) => {
    const submission = attempt.writing[task.id];
    if (!submission) return;
    completed += 1;
    if (submission.feedback) {
      total += (submission.feedback.overall / submission.feedback.maxOverall) * 5;
      return;
    }
    total += submission.wordCount >= task.minWords ? 3.5 : 2.5;
  });
  return {
    score: completed > 0 ? total / tasks.length : 0,
    completed,
  };
}

function ieltsSkillBand(section: MockSection, attempt: MockAttempt) {
  if (section.speakingTasks) {
    const tasks = section.speakingTasks;
    let total = 0;
    let completed = 0;
    tasks.forEach((task) => {
      const submission = attempt.speaking[task.id];
      if (!submission) return;
      completed += 1;
      if (submission.feedback) {
        total += (submission.feedback.overall / submission.feedback.maxOverall) * 9;
      } else {
        total += submission.durationSeconds >= 20 ? 6.0 : 4.5;
      }
    });
    return {
      band: completed > 0 ? total / tasks.length : 0,
      completed,
    };
  }

  if (section.writingTasks) {
    const tasks = section.writingTasks;
    let total = 0;
    let completed = 0;
    tasks.forEach((task) => {
      const submission = attempt.writing[task.id];
      if (!submission) return;
      completed += 1;
      if (submission.feedback) {
        total += (submission.feedback.overall / submission.feedback.maxOverall) * 9;
      } else {
        total += submission.wordCount >= task.minWords ? 6.5 : 5.0;
      }
    });
    return {
      band: completed > 0 ? total / tasks.length : 0,
      completed,
    };
  }

  return { band: 0, completed: 0 };
}

function ieltsBandFromPercentage(percent: number) {
  if (percent >= 0.9) return 9;
  if (percent >= 0.8) return 8.5;
  if (percent >= 0.7) return 7.5;
  if (percent >= 0.6) return 6.5;
  if (percent >= 0.5) return 6;
  if (percent >= 0.4) return 5.5;
  if (percent >= 0.3) return 5;
  if (percent >= 0.2) return 4.5;
  if (percent >= 0.1) return 4;
  if (percent > 0) return 2.5;
  return 0;
}

function roundHalf(value: number) {
  return Math.round(value * 2) / 2;
}

export function scoreMock(mock: MockTest, attempt: MockAttempt): MockResult {
  const sections: SectionResult[] = mock.sections.map((section) => {
    if (section.groups && section.groups.length > 0) {
      const { correct, total } = objectiveScore(section, attempt.answers);
      const percent = total > 0 ? correct / total : 0;
      const result: SectionResult = {
        sectionId: section.id,
        title: section.title,
        skill: section.skill,
        correct,
        total,
        rawScore: correct,
        completed:
          Boolean(attempt.completedSections?.includes(section.id)) ||
          Object.keys(attempt.answers).some((key) =>
            section.groups?.some((group) =>
              group.questions.some((question) => question.id === key),
            ),
          ),
      };
      if (mock.exam === "toefl-ibt") {
        result.scaledScore = Math.round(percent * 30);
      } else if (mock.exam === "ielts") {
        result.band = ieltsBandFromPercentage(percent);
      }
      return result;
    }

    if (section.speakingTasks) {
      if (mock.exam === "ielts") {
        const { band } = ieltsSkillBand(section, attempt);
        return {
          sectionId: section.id,
          title: section.title,
          skill: section.skill,
          correct: 0,
          total: section.speakingTasks.length,
          rawScore: band,
          band,
          completed: band > 0,
        };
      }
      const { score, completed } = toeflSpeakingScore(section, attempt);
      return {
        sectionId: section.id,
        title: section.title,
        skill: section.skill,
        correct: 0,
        total: section.speakingTasks.length,
        rawScore: score,
        scaledScore: Math.round((score / 4) * 30),
        completed: completed > 0,
      };
    }

    if (section.writingTasks) {
      if (mock.exam === "ielts") {
        const { band } = ieltsSkillBand(section, attempt);
        return {
          sectionId: section.id,
          title: section.title,
          skill: section.skill,
          correct: 0,
          total: section.writingTasks.length,
          rawScore: band,
          band,
          completed: band > 0,
        };
      }
      const { score, completed } = toeflWritingScore(section, attempt);
      return {
        sectionId: section.id,
        title: section.title,
        skill: section.skill,
        correct: 0,
        total: section.writingTasks.length,
        rawScore: score,
        scaledScore: Math.round((score / 5) * 30),
        completed: completed > 0,
      };
    }

    return {
      sectionId: section.id,
      title: section.title,
      skill: section.skill,
      correct: 0,
      total: 0,
      rawScore: 0,
      completed: false,
    };
  });

  if (mock.exam === "toefl-ibt") {
    const overall = clamp(
      sections.reduce((sum, section) => sum + (section.scaledScore ?? 0), 0),
      0,
      120,
    );
    return {
      sections,
      overall,
      overallLabel: `${overall} / 120`,
      maxOverall: 120,
      estimate: true,
    };
  }

  if (mock.exam === "toefl-itp") {
    const totalCorrect = sections.reduce((sum, section) => sum + section.correct, 0);
    const totalQuestions = sections.reduce((sum, section) => sum + section.total, 0);
    const rawOn140 = totalQuestions > 0 ? (totalCorrect / totalQuestions) * 140 : 0;
    const overall = Math.round(310 + (rawOn140 / 140) * 367);
    return {
      sections,
      overall,
      overallLabel: `${overall} / 677`,
      maxOverall: 677,
      estimate: true,
    };
  }

  const bands = sections.map((section) => section.band ?? 0);
  const overall = roundHalf(
    clamp(bands.reduce((sum, band) => sum + band, 0) / bands.length, 0, 9),
  );
  return {
    sections,
    overall,
    overallLabel: `Band ${overall.toFixed(1)}`,
    maxOverall: 9,
    estimate: true,
  };
}

export function createEmptyAttempt(
  mock: MockTest,
  id: string,
): MockAttempt {
  return {
    id,
    mockId: mock.id,
    exam: mock.exam,
    startedAt: new Date().toISOString(),
    answers: {},
    flagged: [],
    writing: {},
    speaking: {},
  };
}

export function examScoreLabel(exam: ExamId) {
  if (exam === "ielts") return "Band";
  if (exam === "toefl-itp") return "Skor ITP";
  return "Skor iBT";
}
