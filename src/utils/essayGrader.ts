import type {
  EssayCriterionResult,
  EssayCriterionStatus,
  EssayGradeResult,
  EssayQuestion,
} from '../types/quiz';

const PASSING_SCORE = 70;
const CLIENT_TIMEOUT_MS = 16000;

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/(\d)\.(\d{3})/g, '$1$2')
    .replace(/[^a-z0-9\s=+\-*/(),.'%$]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function gradeEssayLocally(
  question: EssayQuestion,
  rawText: string,
): EssayGradeResult {
  const cleaned = rawText.trim();
  if (cleaned.length < 2) {
    return {
      score: 0,
      isCorrect: false,
      provider: 'local',
      criteria: question.rubric.map((r) => ({
        id: r.id,
        label: r.label,
        weight: r.weight,
        status: 'missing',
        reason: 'Jawaban masih kosong.',
      })),
      feedback: 'Silakan tulis jawaban esai terlebih dahulu untuk dinilai.',
    };
  }

  const normalized = normalizeForMatch(cleaned);
  const words = new Set(normalized.split(' ').filter(Boolean));

  let weightedSum = 0;
  let totalWeight = 0;

  const criteria: EssayCriterionResult[] = question.rubric.map((r) => {
    const uniqueKeywords = Array.from(
      new Set(r.keywords.map((k) => normalizeForMatch(k)).filter(Boolean)),
    );
    const matched = uniqueKeywords.filter((kw) => {
      if (kw.includes(' ')) {
        return normalized.includes(kw);
      }
      return words.has(kw) || normalized.includes(kw);
    });

    let status: EssayCriterionStatus = 'missing';
    if (uniqueKeywords.length === 0) {
      status = cleaned.length >= 20 ? 'partial' : 'missing';
    } else if (
      matched.length >= 2 ||
      (uniqueKeywords.length <= 2 && matched.length >= 1 && matched.length / uniqueKeywords.length >= 0.5)
    ) {
      status = 'full';
    } else if (matched.length === 1) {
      status = 'partial';
    }

    const factor = status === 'full' ? 1 : status === 'partial' ? 0.5 : 0;
    weightedSum += r.weight * factor;
    totalWeight += r.weight;

    const reason =
      status === 'full'
        ? `Kata kunci terdeteksi (${matched.slice(0, 3).join(', ')}).`
        : status === 'partial'
        ? `Baru terdeteksi sebagian (${matched.join(', ')}).`
        : 'Konsep kunci rubrik ini belum terdeteksi dalam jawaban.';

    return {
      id: r.id,
      label: r.label,
      weight: r.weight,
      status,
      reason,
    };
  });

  const score =
    totalWeight > 0 ? Math.max(0, Math.min(100, Math.round((weightedSum / totalWeight) * 100))) : 0;
  const isCorrect = score >= PASSING_SCORE;

  const feedback = isCorrect
    ? 'Penilaian lokal otomatis menunjukkan sebagian besar poin rubrik sudah tercakup. Bandingkan juga dengan jawaban model di bawah.'
    : 'Penilaian lokal otomatis belum menemukan cukup banyak kata kunci rubrik. Periksa kembali jawaban model untuk melengkapi konsep Anda.';

  return {
    score,
    isCorrect,
    provider: 'local',
    criteria,
    feedback,
  };
}

function isValidGradeResponse(data: unknown): data is EssayGradeResult {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.score === 'number' &&
    typeof d.isCorrect === 'boolean' &&
    (d.provider === 'gemini' || d.provider === 'groq' || d.provider === 'local') &&
    Array.isArray(d.criteria) &&
    typeof d.feedback === 'string'
  );
}

export async function gradeEssayWithAI(
  question: EssayQuestion,
  rawText: string,
): Promise<EssayGradeResult> {
  const trimmed = rawText.trim();
  if (trimmed.length < 2) {
    return gradeEssayLocally(question, trimmed);
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS);

  try {
    const res = await fetch('/api/grade-essay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        courseId: question.courseId,
        topic: question.topic,
        prompt: question.prompt,
        modelAnswer: question.modelAnswer,
        rubric: question.rubric.map((r) => ({
          id: r.id,
          label: r.label,
          weight: r.weight,
        })),
        studentAnswer: trimmed,
      }),
    });

    if (!res.ok) {
      return gradeEssayLocally(question, trimmed);
    }

    const data = (await res.json()) as unknown;
    if (isValidGradeResponse(data)) {
      return data;
    }
    return gradeEssayLocally(question, trimmed);
  } catch {
    return gradeEssayLocally(question, trimmed);
  } finally {
    window.clearTimeout(timer);
  }
}
