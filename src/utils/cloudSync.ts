import { supabase } from '../lib/supabase';
import type {
  AllProgressState,
  CourseId,
  QuestionProgressRecord,
  QuizMode,
  QuestionTypeId,
  SessionHistoryItem,
} from '../types/quiz';
import {
  ALL_COURSE_IDS,
  getLocalDateKey,
  syncDailyWindow,
  type AvatarId,
  type GameProfileState,
} from './gamification';
import { createEmptyProgress } from './storage';

function encodeFilterType(filterType: QuestionTypeId | 'mixed', topic?: string): string {
  return topic ? `${filterType}::${topic}` : filterType;
}

function decodeFilterType(raw: string): { filterType: QuestionTypeId | 'mixed'; topic?: string } {
  const idx = raw.indexOf('::');
  if (idx === -1) {
    return { filterType: raw as QuestionTypeId | 'mixed' };
  }
  const filterType = raw.slice(0, idx) as QuestionTypeId | 'mixed';
  const topic = raw.slice(idx + 2).trim();
  return topic ? { filterType, topic } : { filterType };
}

interface DbUserProfileRow {
  user_id: string;
  player_name: string;
  avatar: string;
  xp: number;
  coins: number;
  best_combo: number;
  sound_enabled: boolean;
  unlocked_achievements: string[] | null;
  daily_streak: number;
  last_study_date: string | null;
  daily_date: string;
  daily_answered: number;
  daily_correct: number;
  daily_sessions: number;
  daily_courses_played: string[] | null;
  claimed_quest_ids: string[] | null;
  power_ups_used: number;
  quests_claimed_total: number;
}

interface DbQuestionProgressRow {
  user_id: string;
  course_id: CourseId;
  question_id: string;
  correct: boolean;
  attempts: number;
  last_answered_at: number;
}

interface DbSessionHistoryRow {
  id: string;
  user_id: string;
  course_id: CourseId;
  mode: QuizMode;
  filter_type: string;
  score: number;
  total: number;
  duration_seconds: number;
  completed_at: number;
}

function dbRowToProfile(row: DbUserProfileRow): GameProfileState {
  const validAvatars: AvatarId[] = ['knight', 'mage', 'scholar', 'alchemist', 'explorer'];
  const avatar = validAvatars.includes(row.avatar as AvatarId)
    ? (row.avatar as AvatarId)
    : 'scholar';

  return syncDailyWindow({
    playerName: row.player_name || 'Mahasiswa',
    avatar,
    xp: row.xp ?? 0,
    coins: row.coins ?? 0,
    bestCombo: row.best_combo ?? 0,
    soundEnabled: row.sound_enabled ?? true,
    unlockedAchievements: Array.isArray(row.unlocked_achievements) ? row.unlocked_achievements : [],
    dailyStreak: row.daily_streak ?? 0,
    lastStudyDate: row.last_study_date ?? null,
    dailyDate: row.daily_date || getLocalDateKey(),
    dailyAnswered: row.daily_answered ?? 0,
    dailyCorrect: row.daily_correct ?? 0,
    dailySessions: row.daily_sessions ?? 0,
    dailyCoursesPlayed: (Array.isArray(row.daily_courses_played)
      ? row.daily_courses_played.filter((id): id is CourseId => ALL_COURSE_IDS.includes(id as CourseId))
      : []) as CourseId[],
    claimedQuestIds: Array.isArray(row.claimed_quest_ids) ? row.claimed_quest_ids : [],
    powerUpsUsed: row.power_ups_used ?? 0,
    questsClaimedTotal: row.quests_claimed_total ?? 0,
  });
}

function profileToDbRow(userId: string, profile: GameProfileState): DbUserProfileRow {
  const synced = syncDailyWindow(profile);
  return {
    user_id: userId,
    player_name: synced.playerName,
    avatar: synced.avatar,
    xp: synced.xp,
    coins: synced.coins,
    best_combo: synced.bestCombo,
    sound_enabled: synced.soundEnabled,
    unlocked_achievements: synced.unlockedAchievements,
    daily_streak: synced.dailyStreak,
    last_study_date: synced.lastStudyDate,
    daily_date: synced.dailyDate,
    daily_answered: synced.dailyAnswered,
    daily_correct: synced.dailyCorrect,
    daily_sessions: synced.dailySessions,
    daily_courses_played: synced.dailyCoursesPlayed,
    claimed_quest_ids: synced.claimedQuestIds,
    power_ups_used: synced.powerUpsUsed,
    quests_claimed_total: synced.questsClaimedTotal,
  };
}

export function hasLocalActivity(profile: GameProfileState, progress: AllProgressState): boolean {
  if (profile.xp > 0 || profile.coins > 0 || profile.unlockedAchievements.length > 0) {
    return true;
  }
  return ALL_COURSE_IDS.some(
    (cid) =>
      Object.keys(progress[cid]?.answeredIds ?? {}).length > 0 ||
      (progress[cid]?.sessions?.length ?? 0) > 0,
  );
}

export async function fetchCloudData(userId: string): Promise<{
  profile: GameProfileState | null;
  progress: AllProgressState;
}> {
  if (!supabase) {
    throw new Error('Koneksi cloud belum dikonfigurasi.');
  }

  const [profileRes, progressRes, sessionsRes] = await Promise.all([
    supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle<DbUserProfileRow>(),
    supabase
      .from('question_progress')
      .select('*')
      .eq('user_id', userId)
      .returns<DbQuestionProgressRow[]>(),
    supabase
      .from('session_history')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false })
      .limit(150)
      .returns<DbSessionHistoryRow[]>(),
  ]);

  if (profileRes.error) throw profileRes.error;
  if (progressRes.error) throw progressRes.error;
  if (sessionsRes.error) throw sessionsRes.error;

  const progress = createEmptyProgress();

  for (const row of progressRes.data ?? []) {
    if (!ALL_COURSE_IDS.includes(row.course_id)) continue;
    progress[row.course_id].answeredIds[row.question_id] = {
      correct: Boolean(row.correct),
      attempts: Number(row.attempts ?? 1),
      lastAnsweredAt: Number(row.last_answered_at ?? Date.now()),
    };
  }

  for (const row of sessionsRes.data ?? []) {
    if (!ALL_COURSE_IDS.includes(row.course_id)) continue;
    if (progress[row.course_id].sessions.length >= 30) continue;
    const decoded = decodeFilterType(row.filter_type);
    progress[row.course_id].sessions.push({
      id: row.id,
      courseId: row.course_id,
      mode: row.mode,
      filterType: decoded.filterType,
      topic: decoded.topic,
      score: Number(row.score),
      total: Number(row.total),
      durationSeconds: Number(row.duration_seconds),
      completedAt: Number(row.completed_at),
    });
  }

  return {
    profile: profileRes.data ? dbRowToProfile(profileRes.data) : null,
    progress,
  };
}

export function mergeGuestAndCloud(
  localProfile: GameProfileState,
  localProgress: AllProgressState,
  cloudProfile: GameProfileState | null,
  cloudProgress: AllProgressState,
  metadataDisplayName?: string,
): { profile: GameProfileState; progress: AllProgressState; needsCloudUpload: boolean } {
  const localActive = hasLocalActivity(localProfile, localProgress);

  if (!cloudProfile) {
    const resolvedName =
      localProfile.playerName === 'Mahasiswa' && metadataDisplayName
        ? metadataDisplayName
        : localProfile.playerName;
    return {
      profile: syncDailyWindow({ ...localProfile, playerName: resolvedName }),
      progress: localProgress,
      needsCloudUpload: true,
    };
  }

  if (!localActive) {
    return {
      profile: cloudProfile,
      progress: cloudProgress,
      needsCloudUpload: false,
    };
  }

  const mergedProgress = createEmptyProgress();

  for (const cid of ALL_COURSE_IDS) {
    const cloudMap = cloudProgress[cid]?.answeredIds ?? {};
    const localMap = localProgress[cid]?.answeredIds ?? {};
    const nextAnswered: Record<string, QuestionProgressRecord> = { ...cloudMap };

    for (const [qid, lRec] of Object.entries(localMap)) {
      const cRec = nextAnswered[qid];
      if (!cRec) {
        nextAnswered[qid] = lRec;
      } else {
        nextAnswered[qid] = {
          correct: cRec.correct || lRec.correct,
          attempts: Math.max(cRec.attempts, lRec.attempts),
          lastAnsweredAt: Math.max(cRec.lastAnsweredAt, lRec.lastAnsweredAt),
        };
      }
    }

    const sessionById = new Map<string, SessionHistoryItem>();
    for (const s of cloudProgress[cid]?.sessions ?? []) {
      sessionById.set(s.id, s);
    }
    for (const s of localProgress[cid]?.sessions ?? []) {
      if (!sessionById.has(s.id)) sessionById.set(s.id, s);
    }

    const mergedSessions = Array.from(sessionById.values())
      .sort((a, b) => b.completedAt - a.completedAt)
      .slice(0, 30);

    mergedProgress[cid] = {
      answeredIds: nextAnswered,
      sessions: mergedSessions,
    };
  }

  const syncedCloud = syncDailyWindow(cloudProfile);
  const syncedLocal = syncDailyWindow(localProfile);
  const sameDay = syncedCloud.dailyDate === syncedLocal.dailyDate;

  const mergedProfile: GameProfileState = syncDailyWindow({
    playerName:
      syncedCloud.playerName !== 'Mahasiswa'
        ? syncedCloud.playerName
        : syncedLocal.playerName !== 'Mahasiswa'
        ? syncedLocal.playerName
        : metadataDisplayName || syncedCloud.playerName,
    avatar: syncedCloud.avatar,
    xp: Math.max(syncedCloud.xp, syncedLocal.xp),
    coins: Math.max(syncedCloud.coins, syncedLocal.coins),
    bestCombo: Math.max(syncedCloud.bestCombo, syncedLocal.bestCombo),
    soundEnabled: syncedLocal.soundEnabled,
    unlockedAchievements: Array.from(
      new Set([...syncedCloud.unlockedAchievements, ...syncedLocal.unlockedAchievements]),
    ),
    dailyStreak: Math.max(syncedCloud.dailyStreak, syncedLocal.dailyStreak),
    lastStudyDate:
      syncedCloud.lastStudyDate && syncedLocal.lastStudyDate
        ? syncedCloud.lastStudyDate > syncedLocal.lastStudyDate
          ? syncedCloud.lastStudyDate
          : syncedLocal.lastStudyDate
        : syncedCloud.lastStudyDate ?? syncedLocal.lastStudyDate,
    dailyDate: syncedCloud.dailyDate,
    dailyAnswered: sameDay
      ? Math.max(syncedCloud.dailyAnswered, syncedLocal.dailyAnswered)
      : syncedCloud.dailyAnswered,
    dailyCorrect: sameDay
      ? Math.max(syncedCloud.dailyCorrect, syncedLocal.dailyCorrect)
      : syncedCloud.dailyCorrect,
    dailySessions: sameDay
      ? Math.max(syncedCloud.dailySessions, syncedLocal.dailySessions)
      : syncedCloud.dailySessions,
    dailyCoursesPlayed: sameDay
      ? Array.from(
          new Set([...syncedCloud.dailyCoursesPlayed, ...syncedLocal.dailyCoursesPlayed]),
        )
      : syncedCloud.dailyCoursesPlayed,
    claimedQuestIds: sameDay
      ? Array.from(new Set([...syncedCloud.claimedQuestIds, ...syncedLocal.claimedQuestIds]))
      : syncedCloud.claimedQuestIds,
    powerUpsUsed: Math.max(syncedCloud.powerUpsUsed, syncedLocal.powerUpsUsed),
    questsClaimedTotal: Math.max(syncedCloud.questsClaimedTotal, syncedLocal.questsClaimedTotal),
  });

  return {
    profile: mergedProfile,
    progress: mergedProgress,
    needsCloudUpload: true,
  };
}

export async function syncProfileToCloud(
  userId: string,
  profile: GameProfileState,
): Promise<void> {
  if (!supabase) return;
  const row = profileToDbRow(userId, profile);
  const { error } = await supabase
    .from('user_profiles')
    .upsert({ ...row, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) throw error;
}

export async function syncSessionOutcomeToCloud(
  userId: string,
  courseId: CourseId,
  questionIds: string[],
  nextProgress: AllProgressState,
  session: SessionHistoryItem,
  nextProfile: GameProfileState,
): Promise<void> {
  if (!supabase) return;

  const answeredMap = nextProgress[courseId]?.answeredIds ?? {};
  const progressRows: DbQuestionProgressRow[] = questionIds
    .map((qid) => {
      const rec = answeredMap[qid];
      if (!rec) return null;
      return {
        user_id: userId,
        course_id: courseId,
        question_id: qid,
        correct: rec.correct,
        attempts: rec.attempts,
        last_answered_at: rec.lastAnsweredAt,
      };
    })
    .filter((r): r is DbQuestionProgressRow => Boolean(r));

  const sessionRow: DbSessionHistoryRow = {
    id: session.id,
    user_id: userId,
    course_id: session.courseId,
    mode: session.mode,
    filter_type: encodeFilterType(session.filterType, session.topic),
    score: session.score,
    total: session.total,
    duration_seconds: session.durationSeconds,
    completed_at: session.completedAt,
  };

  await syncProfileToCloud(userId, nextProfile);

  const ops: Promise<void>[] = [
    (async () => {
      if (progressRows.length === 0) return;
      const { error } = await supabase!
        .from('question_progress')
        .upsert(progressRows, { onConflict: 'user_id,course_id,question_id' });
      if (error) throw error;
    })(),
    (async () => {
      const { error } = await supabase!
        .from('session_history')
        .upsert(sessionRow, { onConflict: 'user_id,id' });
      if (error) throw error;
    })(),
  ];

  await Promise.all(ops);
}

export async function syncFullStateToCloud(
  userId: string,
  profile: GameProfileState,
  progress: AllProgressState,
): Promise<void> {
  if (!supabase) return;

  await syncProfileToCloud(userId, profile);

  const progressRows: DbQuestionProgressRow[] = [];
  const sessionRows: DbSessionHistoryRow[] = [];

  for (const cid of ALL_COURSE_IDS) {
    const cProg = progress[cid];
    if (!cProg) continue;
    for (const [qid, rec] of Object.entries(cProg.answeredIds ?? {})) {
      progressRows.push({
        user_id: userId,
        course_id: cid,
        question_id: qid,
        correct: rec.correct,
        attempts: rec.attempts,
        last_answered_at: rec.lastAnsweredAt,
      });
    }
    for (const s of cProg.sessions ?? []) {
      sessionRows.push({
        id: s.id,
        user_id: userId,
        course_id: s.courseId,
        mode: s.mode,
        filter_type: encodeFilterType(s.filterType, s.topic),
        score: s.score,
        total: s.total,
        duration_seconds: s.durationSeconds,
        completed_at: s.completedAt,
      });
    }
  }

  for (let i = 0; i < progressRows.length; i += 200) {
    const chunk = progressRows.slice(i, i + 200);
    const { error } = await supabase
      .from('question_progress')
      .upsert(chunk, { onConflict: 'user_id,course_id,question_id' });
    if (error) throw error;
  }

  if (sessionRows.length > 0) {
    const { error } = await supabase
      .from('session_history')
      .upsert(sessionRows, { onConflict: 'user_id,id' });
    if (error) throw error;
  }
}

export async function deleteCloudCourseProgress(
  userId: string,
  courseId: CourseId,
): Promise<void> {
  if (!supabase) return;
  const [r1, r2] = await Promise.all([
    supabase
      .from('question_progress')
      .delete()
      .eq('user_id', userId)
      .eq('course_id', courseId),
    supabase
      .from('session_history')
      .delete()
      .eq('user_id', userId)
      .eq('course_id', courseId),
  ]);
  if (r1.error) throw r1.error;
  if (r2.error) throw r2.error;
}
