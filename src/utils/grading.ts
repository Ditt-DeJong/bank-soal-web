import type {
  EssayUserAnswer,
  FillBlankItem,
  JournalEntryLine,
  Question,
  UserAnswer,
} from '../types/quiz';
import { gradeEssayLocally } from './essayGrader';

export interface GradeResult {
  isCorrect: boolean;
  scoreRatio: number;
  feedback?: string;
}

export function normalizeTextAnswer(val: string): string {
  return val
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"');
}

export function parseFlexibleNumber(raw: string): number | null {
  let s = raw.trim().replace(/\s+/g, '');
  if (!s) return null;
  s = s.replace(/^(rp|idr|usd|\$)/i, '').replace(/%$/, '');
  if (!s) return null;

  // Format ribuan Indonesia: 1.500.000 atau 1.500.000,50
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) {
    s = s.replace(/\./g, '').replace(',', '.');
  } else if (/^-?\d+,\d+$/.test(s)) {
    // Desimal koma tunggal: 0,75 atau 12,5
    s = s.replace(',', '.');
  } else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) {
    // Format ribuan US: 1,500,000.50
    s = s.replace(/,/g, '');
  }

  const num = Number(s);
  return Number.isFinite(num) ? num : null;
}

export function checkBlankAnswer(item: FillBlankItem, userValue: string): boolean {
  const cleaned = userValue.trim();
  if (!cleaned) return false;

  if (item.mode === 'number') {
    const userNum = parseFlexibleNumber(cleaned);
    if (userNum === null) return false;
    return item.acceptedAnswers.some((ans) => {
      const targetNum = parseFlexibleNumber(ans);
      if (targetNum === null) return false;
      const diff = Math.abs(userNum - targetNum);
      return diff <= Math.max(0.02, Math.abs(targetNum) * 0.001);
    });
  }

  const normUser = normalizeTextAnswer(cleaned);
  return item.acceptedAnswers.some((ans) => normalizeTextAnswer(ans) === normUser);
}

function journalSideMatches(
  expected: JournalEntryLine[],
  actual: { side: 'debit' | 'credit'; account: string; amount: number }[],
): boolean {
  if (expected.length !== actual.length) return false;
  const used = new Array<boolean>(actual.length).fill(false);
  for (const exp of expected) {
    const idx = actual.findIndex(
      (act, i) =>
        !used[i] &&
        act.side === exp.side &&
        normalizeTextAnswer(act.account) === normalizeTextAnswer(exp.account) &&
        Math.abs(act.amount - exp.amount) < 0.5,
    );
    if (idx === -1) return false;
    used[idx] = true;
  }
  return true;
}

export function gradeQuestion(question: Question, answer: UserAnswer | undefined): GradeResult {
  if (answer === undefined) {
    return { isCorrect: false, scoreRatio: 0, feedback: 'Belum dijawab.' };
  }

  switch (question.type) {
    case 'mcq': {
      const idx = answer as number;
      const ok = idx === question.correctIndex;
      return { isCorrect: ok, scoreRatio: ok ? 1 : 0 };
    }
    case 'multi-select': {
      const chosen = [...(answer as number[])].sort((a, b) => a - b);
      const expected = [...question.correctIndices].sort((a, b) => a - b);
      const ok =
        chosen.length === expected.length &&
        chosen.every((v, i) => v === expected[i]);
      return { isCorrect: ok, scoreRatio: ok ? 1 : 0 };
    }
    case 'true-false': {
      const ok = (answer as boolean) === question.correctAnswer;
      return { isCorrect: ok, scoreRatio: ok ? 1 : 0 };
    }
    case 'matching': {
      const map = answer as Record<number, number>;
      const total = question.pairs.length;
      let rightCount = 0;
      for (let i = 0; i < total; i++) {
        if (map[i] === i) rightCount++;
      }
      const ok = rightCount === total;
      return { isCorrect: ok, scoreRatio: total > 0 ? rightCount / total : 0 };
    }
    case 'fill-blank': {
      const values = answer as string[];
      const total = question.blanks.length;
      let rightCount = 0;
      for (let i = 0; i < total; i++) {
        if (checkBlankAnswer(question.blanks[i], values[i] ?? '')) rightCount++;
      }
      const ok = rightCount === total;
      return { isCorrect: ok, scoreRatio: total > 0 ? rightCount / total : 0 };
    }
    case 'journal-entry': {
      const rawRows = answer as { side: 'debit' | 'credit'; account: string; amount: string }[];
      const parsed = rawRows
        .filter((r) => r.account.trim() !== '' && r.amount.trim() !== '')
        .map((r) => ({
          side: r.side,
          account: r.account,
          amount: parseFlexibleNumber(r.amount) ?? -1,
        }));
      if (parsed.some((r) => r.amount <= 0)) {
        return { isCorrect: false, scoreRatio: 0, feedback: 'Nominal akun tidak valid.' };
      }
      const expectedDebit = question.expectedEntries.filter((e) => e.side === 'debit');
      const expectedCredit = question.expectedEntries.filter((e) => e.side === 'credit');
      const actualDebit = parsed.filter((e) => e.side === 'debit');
      const actualCredit = parsed.filter((e) => e.side === 'credit');

      const debitOk = journalSideMatches(expectedDebit, actualDebit);
      const creditOk = journalSideMatches(expectedCredit, actualCredit);
      const ok = debitOk && creditOk;
      return {
        isCorrect: ok,
        scoreRatio: ok ? 1 : debitOk || creditOk ? 0.5 : 0,
      };
    }
    case 'truth-table': {
      const vals = answer as string[];
      const total = question.rows.length;
      let rightCount = 0;
      for (let i = 0; i < total; i++) {
        if ((vals[i] ?? '') === question.rows[i].expected) rightCount++;
      }
      const ok = rightCount === total;
      return { isCorrect: ok, scoreRatio: total > 0 ? rightCount / total : 0 };
    }
    case 'ordering': {
      const order = answer as number[];
      const ok =
        order.length === question.items.length &&
        order.every((origIdx, pos) => origIdx === pos);
      return { isCorrect: ok, scoreRatio: ok ? 1 : 0 };
    }
    case 'essay': {
      const val = answer as EssayUserAnswer;
      if (val?.grade) {
        return {
          isCorrect: val.grade.isCorrect,
          scoreRatio: val.grade.score / 100,
          feedback: val.grade.feedback,
        };
      }
      const local = gradeEssayLocally(question, val?.text ?? '');
      return {
        isCorrect: local.isCorrect,
        scoreRatio: local.score / 100,
        feedback: local.feedback,
      };
    }
  }
}

export function isAnswerComplete(question: Question, answer: UserAnswer | undefined): boolean {
  if (answer === undefined) return false;
  switch (question.type) {
    case 'mcq':
      return typeof answer === 'number' && answer >= 0;
    case 'multi-select':
      return Array.isArray(answer) && answer.length > 0;
    case 'true-false':
      return typeof answer === 'boolean';
    case 'matching': {
      const map = answer as Record<number, number>;
      return question.pairs.every((_, i) => typeof map[i] === 'number');
    }
    case 'fill-blank': {
      const arr = answer as string[];
      return question.blanks.every((_, i) => (arr[i] ?? '').trim().length > 0);
    }
    case 'journal-entry': {
      const rows = answer as { side: 'debit' | 'credit'; account: string; amount: string }[];
      const hasDebit = rows.some((r) => r.side === 'debit' && r.account && (parseFlexibleNumber(r.amount) ?? 0) > 0);
      const hasCredit = rows.some((r) => r.side === 'credit' && r.account && (parseFlexibleNumber(r.amount) ?? 0) > 0);
      return hasDebit && hasCredit;
    }
    case 'truth-table': {
      const arr = answer as string[];
      return question.rows.every((_, i) => (arr[i] ?? '') !== '');
    }
    case 'ordering':
      return Array.isArray(answer) && answer.length === question.items.length;
    case 'essay': {
      const val = answer as EssayUserAnswer;
      return typeof val?.text === 'string' && val.text.trim().length >= 5;
    }
  }
}

export function createExampleAnswer(question: Question): UserAnswer {
  switch (question.type) {
    case 'mcq':
      return question.correctIndex;
    case 'multi-select':
      return [...question.correctIndices];
    case 'true-false':
      return question.correctAnswer;
    case 'matching': {
      const map: Record<number, number> = {};
      question.pairs.forEach((_, i) => {
        map[i] = i;
      });
      return map;
    }
    case 'fill-blank':
      return question.blanks.map((b) => b.acceptedAnswers[0]);
    case 'journal-entry':
      return question.expectedEntries.map((e) => ({
        side: e.side,
        account: e.account,
        amount: String(e.amount),
      }));
    case 'truth-table':
      return question.rows.map((r) => r.expected);
    case 'ordering':
      return question.items.map((_, i) => i);
    case 'essay':
      return {
        text: question.modelAnswer,
        grade: {
          score: 100,
          isCorrect: true,
          provider: 'local',
          criteria: question.rubric.map((r) => ({
            id: r.id,
            label: r.label,
            weight: r.weight,
            status: 'full',
            reason: 'Tercakup lengkap dalam contoh jawaban model.',
          })),
          feedback: 'Contoh jawaban model memenuhi seluruh kriteria rubrik penilaian.',
        },
      };
  }
}
