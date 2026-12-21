import type {
  CourseDefinition,
  CourseProgressState,
  Question,
  QuestionTypeId,
} from '../types/quiz';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickPrioritizingUnseen(
  pool: Question[],
  answeredIds: Record<string, unknown>,
  needed: number,
  excludeIds: Set<string>,
): Question[] {
  const available = pool.filter((q) => !excludeIds.has(q.id));
  const unseen = shuffleArray(available.filter((q) => !answeredIds[q.id]));
  const seen = shuffleArray(available.filter((q) => Boolean(answeredIds[q.id])));
  const chosen: Question[] = [];
  for (const q of unseen) {
    if (chosen.length >= needed) break;
    chosen.push(q);
  }
  for (const q of seen) {
    if (chosen.length >= needed) break;
    chosen.push(q);
  }
  return chosen;
}

export function buildMixedSession(
  course: CourseDefinition,
  progress: CourseProgressState | undefined,
  count = 10,
  topic?: string,
): Question[] {
  const answeredIds = progress?.answeredIds ?? {};
  const sourcePool =
    topic && topic !== 'all'
      ? course.questions.filter((q) => q.topic === topic)
      : course.questions;
  const targetCount = Math.min(count, sourcePool.length);
  if (targetCount === 0) return [];

  const availableTypes = course.questionTypeMeta
    .map((m) => m.type)
    .filter((t) => sourcePool.some((q) => q.type === t));
  const numTypes = availableTypes.length;
  if (numTypes === 0) return [];

  const baseQuota = Math.floor(targetCount / numTypes);
  const remainder = targetCount % numTypes;
  const shuffledTypes = shuffleArray(availableTypes);

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  shuffledTypes.forEach((type, idx) => {
    const quota = baseQuota + (idx < remainder ? 1 : 0);
    if (quota <= 0) return;
    const pool = sourcePool.filter((q) => q.type === type);
    const picked = pickPrioritizingUnseen(pool, answeredIds, quota, usedIds);
    for (const q of picked) {
      selected.push(q);
      usedIds.add(q.id);
    }
  });

  if (selected.length < targetCount) {
    const extra = pickPrioritizingUnseen(
      sourcePool,
      answeredIds,
      targetCount - selected.length,
      usedIds,
    );
    selected.push(...extra);
  }

  return shuffleArray(selected);
}

export function buildTypedSession(
  course: CourseDefinition,
  type: QuestionTypeId,
  progress: CourseProgressState | undefined,
  count = 10,
  topic?: string,
): Question[] {
  const answeredIds = progress?.answeredIds ?? {};
  const pool = course.questions.filter(
    (q) => q.type === type && (!topic || topic === 'all' || q.topic === topic),
  );
  const targetCount = Math.min(count, pool.length);
  if (targetCount === 0) return [];
  const picked = pickPrioritizingUnseen(pool, answeredIds, targetCount, new Set());
  return shuffleArray(picked);
}

export function getFilteredPoolStats(
  course: CourseDefinition,
  progress: CourseProgressState | undefined,
  filterType: QuestionTypeId | 'mixed',
  topic?: string,
) {
  const answeredIds = progress?.answeredIds ?? {};
  const pool = course.questions.filter(
    (q) =>
      (filterType === 'mixed' || q.type === filterType) &&
      (!topic || topic === 'all' || q.topic === topic),
  );
  const answeredCount = pool.filter((q) => Boolean(answeredIds[q.id])).length;
  return {
    total: pool.length,
    answeredCount,
    unseenCount: pool.length - answeredCount,
  };
}

export function deterministicShuffleIndices(length: number, seedStr: string): number[] {
  const indices = Array.from({ length }, (_, i) => i);
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const nextRand = () => {
    hash ^= hash << 13;
    hash ^= hash >>> 17;
    hash ^= hash << 5;
    return (hash >>> 0) / 4294967296;
  };
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  // Pastikan urutan tidak identik dengan urutan terurut jika length >= 2
  if (length >= 2 && indices.every((v, idx) => v === idx)) {
    [indices[0], indices[1]] = [indices[1], indices[0]];
  }
  return indices;
}
