import type {
  AllProgressState,
  CourseId,
  CourseProgressState,
  Question,
  QuestionProgressRecord,
  SessionHistoryItem,
} from '../types/quiz';
import { ALL_COURSE_IDS, getLocalDateKey, syncDailyWindow, type GameProfileState } from './gamification';

const STORAGE_KEY = 'bank_soal_progress_v1';
const PROFILE_STORAGE_KEY = 'bank_soal_game_profile_v1';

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
  matpem: EMPTY_COURSE_PROGRESS(),
  pancasila: EMPTY_COURSE_PROGRESS(),
  sim: EMPTY_COURSE_PROGRESS(),
});

export const createDefaultGameProfile = (): GameProfileState => ({
  playerName: 'Mahasiswa',
  avatar: 'scholar',
  xp: 0,
  coins: 0,
  bestCombo: 0,
  soundEnabled: true,
  unlockedAchievements: [],
  dailyStreak: 0,
  lastStudyDate: null,
  dailyDate: getLocalDateKey(),
  dailyAnswered: 0,
  dailyCorrect: 0,
  dailySessions: 0,
  dailyCoursesPlayed: [],
  claimedQuestIds: [],
  powerUpsUsed: 0,
  questsClaimedTotal: 0,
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
    // Abaikan error kuota penyimpanan
  }
}

export function loadGameProfile(): GameProfileState {
  const fallback = createDefaultGameProfile();
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<GameProfileState>;
    const hydrated: GameProfileState = {
      playerName:
        typeof parsed.playerName === 'string' && parsed.playerName.trim()
          ? parsed.playerName
          : fallback.playerName,
      avatar: parsed.avatar ?? fallback.avatar,
      xp: typeof parsed.xp === 'number' && parsed.xp >= 0 ? parsed.xp : 0,
      coins: typeof parsed.coins === 'number' && parsed.coins >= 0 ? parsed.coins : 0,
      bestCombo: typeof parsed.bestCombo === 'number' && parsed.bestCombo >= 0 ? parsed.bestCombo : 0,
      soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
      dailyStreak: typeof parsed.dailyStreak === 'number' && parsed.dailyStreak >= 0 ? parsed.dailyStreak : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      dailyDate: typeof parsed.dailyDate === 'string' ? parsed.dailyDate : fallback.dailyDate,
      dailyAnswered: typeof parsed.dailyAnswered === 'number' && parsed.dailyAnswered >= 0 ? parsed.dailyAnswered : 0,
      dailyCorrect: typeof parsed.dailyCorrect === 'number' && parsed.dailyCorrect >= 0 ? parsed.dailyCorrect : 0,
      dailySessions: typeof parsed.dailySessions === 'number' && parsed.dailySessions >= 0 ? parsed.dailySessions : 0,
      dailyCoursesPlayed: Array.isArray(parsed.dailyCoursesPlayed) ? parsed.dailyCoursesPlayed : [],
      claimedQuestIds: Array.isArray(parsed.claimedQuestIds) ? parsed.claimedQuestIds : [],
      powerUpsUsed: typeof parsed.powerUpsUsed === 'number' && parsed.powerUpsUsed >= 0 ? parsed.powerUpsUsed : 0,
      questsClaimedTotal:
        typeof parsed.questsClaimedTotal === 'number' && parsed.questsClaimedTotal >= 0
          ? parsed.questsClaimedTotal
          : 0,
    };
    return syncDailyWindow(hydrated);
  } catch {
    return fallback;
  }
}

export function saveGameProfile(profile: GameProfileState): void {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Abaikan error kuota penyimpanan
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
