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
import { COURSE_THEMES } from '../utils/gamification';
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
    <div className="max-w-4xl mx-auto space-y-6 pb-14">
      <div className="console-surface rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-start gap-4">
            <img
              src={theme.artPath}
              alt={course.name}
              width={72}
              height={72}
              className="hidden sm:block w-18 h-18 rounded-2xl object-cover border border-white/15 shrink-0"
            />

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-mono font-bold border border-white/10"
                  style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                >
                  {course.shortName} • {scopeLabel}
                </span>
                {topicFilter && (
                  <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-[#121319] border border-white/10 text-[#E5E7EB]">
                    {topicFilter}
                  </span>
                )}
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#F4F5F8]">
                Ringkasan Hasil Sesi
              </h1>
              <p className="text-xs sm:text-sm text-[#A1A8B8]">
                Anda menjawab benar <strong className="text-[#F4F5F8]">{correctTotal}</strong> dari{' '}
                <strong className="text-[#F4F5F8]">{questions.length}</strong> soal ({wrongTotal} perlu dievaluasi).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="rounded-2xl border border-white/15 bg-[#121319] px-5 py-3 text-center">
              <div className="text-[10px] font-mono font-bold uppercase text-[#A1A8B8]">Skor</div>
              <div className="text-3xl font-extrabold font-mono tabular-nums text-[#F4F5F8]">
                {pct}%
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#121319] px-4 py-3 text-center">
              <div className="text-lg font-bold font-mono tabular-nums text-[#F4F5F8] flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#A1A8B8]" weight="duotone" aria-hidden="true" />
                {timeFormatted}
              </div>
              <div className="text-[11px] text-[#A1A8B8] mt-1">Durasi</div>
            </div>
          </div>
        </div>

        {/* Tombol Aksi */}
        <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onTryAnother10}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-extrabold bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] transition-colors"
          >
            {unseenRemaining > 0
              ? `Ulangi Sesi Baru (${unseenRemaining} belum dicoba)`
              : 'Kerjakan Paket Soal Lainnya'}
          </button>
          <button
            type="button"
            onClick={onBackToCourse}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold border border-white/15 bg-[#1F222D] hover:bg-[#2A2E3C] text-[#F4F5F8]"
          >
            <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
            Kembali ke Mata Kuliah
          </button>
          <button
            type="button"
            onClick={() => setExpandedId(null)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-[#A1A8B8] hover:text-[#F4F5F8] ml-auto"
          >
            <ArrowCounterClockwise className="w-3.5 h-3.5" aria-hidden="true" />
            Tutup Semua Pembahasan
          </button>
        </div>
      </div>

      {/* Ringkasan Per Bentuk & Per Bab */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="console-surface rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#F4F5F8]">Akurasi per Bentuk Soal</h2>
          <div className="space-y-2">
            {Array.from(byType.entries()).map(([t, stat]) => {
              const meta = course.questionTypeMeta.find((m) => m.type === t);
              return (
                <div key={t} className="flex items-center justify-between text-sm">
                  <span className="text-[#A1A8B8]">{meta?.shortLabel ?? t}</span>
                  <span className="font-mono font-bold text-[#F4F5F8] tabular-nums">
                    {stat.correct}/{stat.total}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="console-surface rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#F4F5F8]">Akurasi per Bab Materi</h2>
          <div className="space-y-2">
            {Array.from(byTopic.entries()).map(([topic, stat]) => (
              <div key={topic} className="flex items-center justify-between gap-3 text-sm">
                <span className="text-[#A1A8B8] truncate">{topic}</span>
                <span className="font-mono font-bold text-[#F4F5F8] tabular-nums shrink-0">
                  {stat.correct}/{stat.total}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Review Pembahasan */}
      <div className="space-y-3">
        <h2 className="text-lg font-bold text-[#F4F5F8]">
          Review dan Pembahasan Lengkap ({questions.length} Soal)
        </h2>
        {graded.map(({ question, userAnswer, result }, idx) => {
          const isOpen = expandedId === question.id;
          const meta = course.questionTypeMeta.find((m) => m.type === question.type);
          return (
            <div key={question.id} className="console-surface rounded-2xl overflow-hidden">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setExpandedId(isOpen ? null : question.id)}
                className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {result.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" weight="fill" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-[#A1A8B8]">
                      <span className="font-mono font-bold text-[#F4F5F8]">Soal #{idx + 1}</span>
                      <span>•</span>
                      <span>{meta?.shortLabel ?? question.type}</span>
                      <span>•</span>
                      <span className="truncate">{question.topic}</span>
                    </div>
                    <div className="text-sm font-medium text-[#F4F5F8] line-clamp-1 mt-0.5">
                      <MathText text={question.prompt} />
                    </div>
                  </div>
                </div>
                {isOpen ? (
                  <CaretUp className="w-4 h-4 text-[#A1A8B8] shrink-0" weight="bold" aria-hidden="true" />
                ) : (
                  <CaretDown className="w-4 h-4 text-[#A1A8B8] shrink-0" weight="bold" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="px-5 pb-6 pt-3 border-t border-white/[0.08]">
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
