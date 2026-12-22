import { useState } from 'react';
import {
  ArrowCounterClockwise,
  ArrowLeft,
  CaretDown,
  CaretUp,
  CheckCircle,
  Clock,
  XCircle,
} from '@phosphor-icons/react';
import type { CourseDefinition, Question, QuestionTypeId, UserAnswer } from '../types/quiz';
import { gradeQuestion } from '../utils/grading';
import { COURSE_THEMES } from '../utils/courseThemes';
import { QuestionRenderer } from './questions/QuestionRenderer';
import { MathText } from './MathText';

interface SessionResultProps {
  course: CourseDefinition;
  questions: Question[];
  answers: Record<string, UserAnswer>;
  durationSeconds: number;
  filterType: QuestionTypeId | 'mixed';
  topicFilter?: string;
  unseenRemaining: number;
  onTryAnother10: () => void;
  onBackToCourse: () => void;
}

export function SessionResult({
  course,
  questions,
  answers,
  durationSeconds,
  filterType,
  topicFilter,
  unseenRemaining,
  onTryAnother10,
  onBackToCourse,
}: SessionResultProps) {
  const [expandedId, setExpandedId] = useState<string | null>(questions[0]?.id ?? null);

  const theme = COURSE_THEMES[course.id];
  const graded = questions.map((q) => ({
    question: q,
    userAnswer: answers[q.id],
    result: gradeQuestion(q, answers[q.id]),
  }));

  const correctTotal = graded.filter((g) => g.result.isCorrect).length;
  const wrongTotal = questions.length - correctTotal;
  const pct = Math.round((correctTotal / Math.max(1, questions.length)) * 100);

  const mins = Math.floor(durationSeconds / 60);
  const secs = durationSeconds % 60;
  const timeFormatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const byType = new Map<QuestionTypeId, { total: number; correct: number }>();
  for (const item of graded) {
    const prev = byType.get(item.question.type) ?? { total: 0, correct: 0 };
    byType.set(item.question.type, {
      total: prev.total + 1,
      correct: prev.correct + (item.result.isCorrect ? 1 : 0),
    });
  }

  const byTopic = new Map<string, { total: number; correct: number }>();
  for (const item of graded) {
    const prev = byTopic.get(item.question.topic) ?? { total: 0, correct: 0 };
    byTopic.set(item.question.topic, {
      total: prev.total + 1,
      correct: prev.correct + (item.result.isCorrect ? 1 : 0),
    });
  }

  const scopeLabel =
    filterType === 'mixed'
      ? `${questions.length} Soal Campuran`
      : `${questions.length} Soal ${
          course.questionTypeMeta.find((m) => m.type === filterType)?.shortLabel ?? filterType
        }`;

  return (
    <div className="max-w-[920px] mx-auto space-y-6 pb-16">
      <div className="card-daylight rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <img
              src={theme.artPath}
              alt={course.name}
              width={72}
              height={72}
              className="hidden sm:block w-18 h-18 rounded-2xl object-cover border border-[#D5E6F3] shrink-0"
            />

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold border border-[#D5E6F3]"
                  style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                >
                  {course.shortName} • {scopeLabel}
                </span>
                {topicFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#F4FAFF] border border-[#D5E6F3] text-[#334E68]">
                    {topicFilter}
                  </span>
                )}
              </div>
              <h1 className="font-display text-2xl md:text-3xl font-bold text-[#102A43]">
                Ringkasan Hasil Sesi
              </h1>
              <p className="text-xs sm:text-sm text-[#486581]">
                Anda menjawab benar <strong className="text-[#102A43]">{correctTotal}</strong> dari{' '}
                <strong className="text-[#102A43]">{questions.length}</strong> soal ({wrongTotal} perlu dievaluasi).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-2xl border border-[#BFD4E6] bg-[#E6F4FF] px-5 py-3 text-center">
              <div className="text-[11px] font-mono font-semibold text-[#334E68]">Skor</div>
              <div className="font-display text-3xl font-bold tabular-nums text-[#145399]">
                {pct}%
              </div>
            </div>

            <div className="rounded-2xl border border-[#D5E6F3] bg-[#F8FBFF] px-4 py-3 text-center">
              <div className="text-lg font-bold font-mono tabular-nums text-[#102A43] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#486581]" weight="duotone" aria-hidden="true" />
                {timeFormatted}
              </div>
              <div className="text-[11px] text-[#486581] mt-1">Durasi</div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E6F0F8] flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onTryAnother10}
            className="btn-3d-sun min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold"
          >
            {unseenRemaining > 0
              ? `Ulangi Sesi Baru (${unseenRemaining} belum dicoba)`
              : 'Kerjakan Paket Soal Lainnya'}
          </button>
          <button
            type="button"
            onClick={onBackToCourse}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#8EB3D1] bg-white hover:bg-[#F4FAFF] text-[#102A43]"
          >
            <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
            Kembali ke Mata Kuliah
          </button>
          <button
            type="button"
            onClick={() => setExpandedId(null)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-[#486581] hover:text-[#102A43] sm:ml-auto"
          >
            <ArrowCounterClockwise className="w-3.5 h-3.5" aria-hidden="true" />
            Tutup Semua
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card-daylight rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-semibold text-[#102A43]">Akurasi per Bentuk Soal</h2>
          <div className="space-y-2">
            {Array.from(byType.entries()).map(([t, stat]) => {
              const meta = course.questionTypeMeta.find((m) => m.type === t);
              return (
                <div key={t} className="flex items-center justify-between text-sm">
                  <span className="text-[#486581]">{meta?.shortLabel ?? t}</span>
                  <span className="font-mono font-bold text-[#102A43] tabular-nums">
                    {stat.correct}/{stat.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card-daylight rounded-2xl p-5 space-y-3">
          <h2 className="font-display text-base font-semibold text-[#102A43]">Akurasi per Bab Materi</h2>
          <div className="space-y-2">
            {Array.from(byTopic.entries()).map(([topic, stat]) => (
              <div key={topic} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-[#486581] truncate">{topic}</span>
                <span className="font-mono font-bold text-[#102A43] tabular-nums shrink-0">
                  {stat.correct}/{stat.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#102A43]">
          Review dan Pembahasan ({questions.length} Soal)
        </h2>
        {graded.map(({ question, userAnswer, result }, idx) => {
          const isOpen = expandedId === question.id;
          const meta = course.questionTypeMeta.find((m) => m.type === question.type);
          return (
            <div key={question.id} className="card-daylight rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : question.id)}
                className="w-full min-h-[58px] px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#F8FBFF] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {result.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-[#059669] shrink-0" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#E11D48] shrink-0" weight="fill" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#486581]">
                      <span className="font-mono font-bold text-[#102A43]">Soal {idx + 1}</span>
                      <span>•</span>
                      <span>{meta?.shortLabel ?? question.type}</span>
                      <span>•</span>
                      <span className="truncate">{question.topic}</span>
                    </div>
                    <div className="text-sm font-medium text-[#102A43] line-clamp-1 mt-0.5">
                      <MathText text={question.prompt} />
                    </div>
                  </div>
                </div>
                {isOpen ? (
                  <CaretUp className="w-4 h-4 text-[#486581] shrink-0" weight="bold" aria-hidden="true" />
                ) : (
                  <CaretDown className="w-4 h-4 text-[#486581] shrink-0" weight="bold" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-3 border-t border-[#E6F0F8]">
                  <QuestionRenderer
                    question={question}
                    typeMeta={meta}
                    value={userAnswer}
                    onChange={() => {}}
                    mode="review"
                    accentHex={theme.accentHex}
                    tintBg={theme.tintBg}
                    tintText={theme.tintText}
                    showExplanation
                    isCorrect={result.isCorrect}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
