import type {
  AllProgressState,
  CourseId,
  CourseProgressState,
  Question,
  QuestionProgressRecord,
  SessionHistoryItem,
} from '../types/quiz';
import { ALL_COURSE_IDS } from './courseThemes';

const STORAGE_KEY = 'bank_soal_progress_v1';

const EMPTY_COURSE_PROGRESS = (): CourseProgressState => ({
  answeredIds: {},
  sessions: [],
});

export const createEmptyProgress = (): AllProgressState => ({
  agama: EMPTY_COURSE_PROGRESS(),
  akuntansi: EMPTY_COURSE_PROGRESS(),
  dti: EMPTY_COURSE_PROGRESS(),
  ekonomi: EMPTY_COURSE_PROGRESS(),
  english: EMPTY_COURSE_PROGRESS(),
  manajemen: EMPTY_COURSE_PROGRESS(),
  matpem: EMPTY_COURSE_PROGRESS(),
  pancasila: EMPTY_COURSE_PROGRESS(),
  sim: EMPTY_COURSE_PROGRESS(),
});

export function loadProgress(): AllProgressState {
  const fallback = createEmptyProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<AllProgressState>;
    for (const id of ALL_COURSE_IDS) {
      if (parsed[id]) {
        fallback[id] = {
          answeredIds: parsed[id]?.answeredIds ?? {},
          sessions: Array.isArray(parsed[id]?.sessions) ? parsed[id]!.sessions : [],
        };
      }
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function saveProgress(state: AllProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Abaikan error kuota penyimpanan browser
  }
}

export function recordQuestionResults(
  prev: AllProgressState,
  courseId: CourseId,
  results: { questionId: string; correct: boolean }[],
): AllProgressState {
  const courseState = prev[courseId] ?? EMPTY_COURSE_PROGRESS();
  const nextAnswered: Record<string, QuestionProgressRecord> = {
    ...courseState.answeredIds,
  };
  const now = Date.now();
  for (const r of results) {
    const existing = nextAnswered[r.questionId];
    nextAnswered[r.questionId] = {
      correct: r.correct,
      attempts: (existing?.attempts ?? 0) + 1,
      lastAnsweredAt: now,
    };
  }
  const next: AllProgressState = {
    ...prev,
    [courseId]: {
      ...courseState,
      answeredIds: nextAnswered,
    },
  };
  saveProgress(next);
  return next;
}

export function recordSessionHistory(
  prev: AllProgressState,
  session: SessionHistoryItem,
): AllProgressState {
  const courseState = prev[session.courseId] ?? EMPTY_COURSE_PROGRESS();
  const next: AllProgressState = {
    ...prev,
    [session.courseId]: {
      ...courseState,
      sessions: [session, ...courseState.sessions].slice(0, 30),
    },
  };
  saveProgress(next);
  return next;
}

export function resetCourseProgress(
  prev: AllProgressState,
  courseId: CourseId,
): AllProgressState {
  const next: AllProgressState = {
    ...prev,
    [courseId]: EMPTY_COURSE_PROGRESS(),
  };
  saveProgress(next);
  return next;
}

export function getCourseStats(
  courseProgress: CourseProgressState | undefined,
  questions: Question[],
) {
  const answeredIds = courseProgress?.answeredIds ?? {};
  const total = questions.length;
  let answeredCount = 0;
  let correctCount = 0;
  for (const q of questions) {
    const rec = answeredIds[q.id];
    if (rec) {
      answeredCount++;
      if (rec.correct) correctCount++;
    }
  }
  const unseenCount = total - answeredCount;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  return {
    total,
    answeredCount,
    correctCount,
    unseenCount,
    accuracy,
    sessions: courseProgress?.sessions ?? [],
  };
}
