import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowsClockwise,
  Check,
  CheckCircle,
  Clock,
  Flag,
  Function as FunctionIcon,
  PaperPlaneRight,
  X,
} from '@phosphor-icons/react';
import type {
  CourseDefinition,
  Question,
  QuestionTypeId,
  QuizMode,
  UserAnswer,
} from '../types/quiz';
import { gradeQuestion, isAnswerComplete } from '../utils/grading';
import { buildConceptHint, COURSE_THEMES } from '../utils/gamification';
import {
  getQuestionVariant,
  hasNumberVariants,
  MAX_NUMBER_VARIANTS,
} from '../utils/variants';
import { QuestionRenderer } from '../components/questions/QuestionRenderer';
import { SessionResult } from '../components/SessionResult';
import { QuizCompanionDock } from '../components/QuizCompanionDock';
import { FormulaDrawerModal } from '../components/FormulaDrawerModal';

interface QuizSessionPageProps {
  course: CourseDefinition;
  questions: Question[];
  mode: QuizMode;
  filterType: QuestionTypeId | 'mixed';
  topicFilter?: string;
  examMinutes: number;
  unseenRemaining: number;
  onCompleteSession: (
    results: { questionId: string; correct: boolean }[],
    durationSeconds: number,
  ) => void;
  onTryAnother10: () => void;
  onExit: () => void;
}

export function QuizSessionPage({
  course,
  questions,
  mode,
  filterType,
  topicFilter,
  examMinutes,
  unseenRemaining,
  onCompleteSession,
  onTryAnother10,
  onExit,
}: QuizSessionPageProps) {
  const [preparing, setPreparing] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswer>>({});
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [confirmExit, setConfirmExit] = useState(false);

  const [eliminatedByQ, setEliminatedByQ] = useState<Record<string, number[]>>({});
  const [hintsByQ, setHintsByQ] = useState<Record<string, string>>({});
  const [variantIndexByQ, setVariantIndexByQ] = useState<Record<string, number>>({});
  const [formulaOpen, setFormulaOpen] = useState(false);

  const submittedRef = useRef(false);
  const totalExamSeconds = examMinutes * 60;
  const theme = COURSE_THEMES[course.id];

  const activeQuestions = useMemo(
    () => questions.map((q) => getQuestionVariant(q, variantIndexByQ[q.id] ?? 0)),
    [questions, variantIndexByQ],
  );

  // State loading singkat untuk memberi jeda persiapan soal.
  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPreparing(false);
      return;
    }
    const t = window.setTimeout(() => setPreparing(false), 200);
    return () => window.clearTimeout(t);
  }, [questions]);

  const finishSession = useCallback(
    (finalDuration: number) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setIsFinished(true);
      const results = activeQuestions.map((q) => ({
        questionId: q.id,
        correct: gradeQuestion(q, answers[q.id]).isCorrect,
      }));
      onCompleteSession(results, finalDuration);
    },
    [activeQuestions, answers, onCompleteSession],
  );

  useEffect(() => {
    if (isFinished || preparing) return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (mode === 'exam' && next >= totalExamSeconds) {
          window.clearInterval(timer);
          finishSession(totalExamSeconds);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finishSession, isFinished, mode, preparing, totalExamSeconds]);

  const activeQuestion = activeQuestions[currentIndex];
  const isCurrentChecked = activeQuestion ? Boolean(checkedIds[activeQuestion.id]) : false;

  useEffect(() => {
    if (isFinished || preparing || formulaOpen || !activeQuestion || activeQuestion.type !== 'mcq') return;
    if (mode === 'practice' && isCurrentChecked) return;
    const eliminated = new Set(eliminatedByQ[activeQuestion.id] ?? []);
    const handler = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= activeQuestion.options.length && !eliminated.has(num - 1)) {
        setAnswers((prev) => ({ ...prev, [activeQuestion.id]: num - 1 }));
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [activeQuestion, eliminatedByQ, formulaOpen, isCurrentChecked, isFinished, mode, preparing]);

  if (preparing) {
    return (
      <div className="max-w-4xl mx-auto py-8" aria-live="polite" aria-busy="true">
        <div className="console-surface rounded-3xl p-8 space-y-5">
          <div className="flex items-center gap-3">
            <img
              src={theme.artPath}
              alt={course.shortName}
              width={48}
              height={48}
              className="w-12 h-12 rounded-xl object-cover border border-white/15"
            />
            <div>
              <div className="text-sm font-bold text-[#F4F5F8]">
                Menyiapkan soal {course.shortName}...
              </div>
              <div className="text-xs text-[#A1A8B8]">
                {topicFilter
                  ? `Memilih soal untuk bab ${topicFilter}.`
                  : 'Memilih paket soal terbaik sesuai riwayat latihan Anda.'}
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-4 w-1/3 rounded-lg bg-white/[0.08]" />
            <div className="h-16 w-full rounded-xl bg-white/[0.06]" />
            <div className="h-12 w-full rounded-xl bg-white/[0.06]" />
            <div className="h-12 w-full rounded-xl bg-white/[0.06]" />
          </div>
        </div>
      </div>
    );
  }

  if (activeQuestions.length === 0) {
    return (
      <div className="console-surface rounded-2xl p-8 text-center space-y-4">
        <p className="text-[#A1A8B8]">Soal belum tersedia untuk pilihan ini.</p>
        <button
          type="button"
          onClick={onExit}
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F4F5F8] text-[#0D0E12] text-sm font-bold"
        >
          Kembali ke Mata Kuliah
        </button>
      </div>
    );
  }

  if (isFinished) {
    return (
      <SessionResult
        course={course}
        questions={activeQuestions}
        answers={answers}
        durationSeconds={elapsedSeconds}
        filterType={filterType}
        topicFilter={topicFilter}
        unseenRemaining={unseenRemaining}
        onTryAnother10={onTryAnother10}
        onBackToCourse={onExit}
      />
    );
  }

  const currentQuestion = activeQuestions[currentIndex];
  const currentMeta = course.questionTypeMeta.find((m) => m.type === currentQuestion.type);
  const currentAnswer = answers[currentQuestion.id];
  const isChecked = Boolean(checkedIds[currentQuestion.id]);
  const isComplete = isAnswerComplete(currentQuestion, currentAnswer);
  const currentGrade = isChecked ? gradeQuestion(currentQuestion, currentAnswer) : undefined;
  const currentVariantIdx = variantIndexByQ[currentQuestion.id] ?? 0;
  const canChangeNumbers = mode === 'practice' && hasNumberVariants(currentQuestion.id);

  const answeredCount = activeQuestions.filter((q) => isAnswerComplete(q, answers[q.id])).length;

  const remainingSeconds = Math.max(0, totalExamSeconds - elapsedSeconds);
  const displaySeconds = mode === 'exam' ? remainingSeconds : elapsedSeconds;
  const mins = Math.floor(displaySeconds / 60);
  const secs = displaySeconds % 60;
  const clockStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const handleAnswerChange = (val: UserAnswer) => {
    if (mode === 'practice' && isChecked) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: val }));
  };

  const handleCheckPractice = () => {
    setCheckedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleUseFiftyFifty = () => {
    if (mode !== 'practice' || isChecked || currentQuestion.type !== 'mcq') return;
    if (eliminatedByQ[currentQuestion.id]) return;
    const wrongIndices = currentQuestion.options
      .map((_, i) => i)
      .filter((i) => i !== currentQuestion.correctIndex);
    if (wrongIndices.length < 2) return;

    const picked = wrongIndices.slice(0, 2);
    setEliminatedByQ((prev) => ({ ...prev, [currentQuestion.id]: picked }));
    if (typeof currentAnswer === 'number' && picked.includes(currentAnswer)) {
      setAnswers((prev) => {
        const copy = { ...prev };
        delete copy[currentQuestion.id];
        return copy;
      });
    }
  };

  const handleUseHint = () => {
    if (mode !== 'practice' || isChecked || hintsByQ[currentQuestion.id]) return;
    const hint = buildConceptHint(currentQuestion);
    setHintsByQ((prev) => ({ ...prev, [currentQuestion.id]: hint }));
  };

  const handleChangeNumbers = () => {
    if (mode !== 'practice' || !hasNumberVariants(currentQuestion.id)) return;
    if (currentVariantIdx >= MAX_NUMBER_VARIANTS) return;
    const qid = currentQuestion.id;
    setVariantIndexByQ((prev) => ({
      ...prev,
      [qid]: (prev[qid] ?? 0) + 1,
    }));
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[qid];
      return copy;
    });
    setCheckedIds((prev) => {
      const copy = { ...prev };
      delete copy[qid];
      return copy;
    });
    setEliminatedByQ((prev) => {
      const copy = { ...prev };
      delete copy[qid];
      return copy;
    });
    setHintsByQ((prev) => {
      const copy = { ...prev };
      delete copy[qid];
      return copy;
    });
  };

  const toggleFlag = () => {
    setFlaggedIds((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-5 pb-14">
      {/* Top Bar Sesi */}
      <div className="rounded-2xl border border-white/10 bg-[#161820] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-18 z-20 shadow-lg">
        <div className="flex items-center gap-3 min-w-0">
          {confirmExit ? (
            <div className="min-h-[44px] inline-flex items-center gap-2 text-xs bg-rose-500/15 border border-rose-400/50 px-3 py-1 rounded-xl">
              <span className="font-semibold text-rose-200">Keluar sesi?</span>
              <button
                type="button"
                onClick={onExit}
                className="font-bold text-rose-200 underline px-1"
              >
                Keluar
              </button>
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="text-white hover:underline px-1"
              >
                Lanjut
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmExit(true)}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#A1A8B8] hover:text-[#F4F5F8]"
            >
              <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
              Keluar
            </button>
          )}
          <span className="text-white/15" aria-hidden="true">|</span>
          <img
            src={theme.artPath}
            alt={course.shortName}
            width={32}
            height={32}
            className="hidden sm:block w-8 h-8 rounded-lg object-cover border border-white/15 shrink-0"
          />
          <div className="text-xs md:text-sm font-bold text-[#F4F5F8] truncate">
            <span style={{ color: theme.tintText }}>{theme.cardTitle}</span>{' '}
            <span className="font-normal text-[#A1A8B8]">
              • {filterType === 'mixed' ? 'Campuran' : currentMeta?.shortLabel}
              {topicFilter ? ` • ${topicFilter}` : ''}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs font-bold tabular-nums border ${
              mode === 'exam' && remainingSeconds <= 120
                ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                : 'bg-[#121319] border-white/10 text-[#F4F5F8]'
            }`}
          >
            <Clock className="w-3.5 h-3.5 text-[#A1A8B8]" weight="duotone" aria-hidden="true" />
            {clockStr}
          </div>
        </div>
      </div>

      {/* Layout Arena 2 Kolom: Kiri Kartu Soal, Kanan Pendamping & Bantuan Gratis */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_296px] gap-6 items-start">
        <div className="space-y-5 min-w-0">
          {/* Bar Pendamping Ringkas di Mobile/Tablet */}
          <div className="lg:hidden">
            <QuizCompanionDock
              mode={mode}
              questionType={currentQuestion.type}
              isChecked={isChecked}
              isCorrect={currentGrade?.isCorrect}
              currentIndex={currentIndex}
              total={activeQuestions.length}
              eliminatedUsedOnCurrent={Boolean(eliminatedByQ[currentQuestion.id])}
              hintUsedOnCurrent={Boolean(hintsByQ[currentQuestion.id])}
              canChangeNumbers={canChangeNumbers}
              numberVariantCount={currentVariantIdx}
              maxNumberVariants={MAX_NUMBER_VARIANTS}
              onUseFiftyFifty={handleUseFiftyFifty}
              onUseHint={handleUseHint}
              onOpenFormulaHelper={() => setFormulaOpen(true)}
              onChangeNumbers={handleChangeNumbers}
            />
          </div>

          {/* Navigasi Nomor Soal (Minimal 44x44px) */}
          <div className="console-surface rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {activeQuestions.map((q, idx) => {
                const active = idx === currentIndex;
                const answered = isAnswerComplete(q, answers[q.id]);
                const checked = Boolean(checkedIds[q.id]);
                const flagged = Boolean(flaggedIds[q.id]);
                const ok = checked ? gradeQuestion(q, answers[q.id]).isCorrect : false;

                let cls =
                  'border-white/10 bg-[#121319] text-[#A1A8B8] hover:text-[#F4F5F8] hover:border-white/30';
                let style: React.CSSProperties | undefined;

                if (active) {
                  cls = 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]';
                } else if (checked) {
                  cls = ok
                    ? 'border-emerald-400/55 bg-emerald-500/15 text-emerald-200'
                    : 'border-rose-400/55 bg-rose-500/15 text-rose-200';
                } else if (flagged) {
                  cls = 'border-amber-400/60 bg-amber-400/15 text-[#FCD34D]';
                } else if (answered) {
                  cls = 'border-white/30 bg-[#1F222D] text-[#F4F5F8]';
                  style = { borderColor: theme.accentHex };
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    aria-label={`Soal ${idx + 1}${checked ? (ok ? ', benar' : ', kurang tepat') : answered ? ', terisi' : ''}`}
                    onClick={() => setCurrentIndex(idx)}
                    style={style}
                    className={`w-11 h-11 rounded-xl border font-mono text-xs font-bold transition-colors relative flex items-center justify-center ${cls}`}
                  >
                    <span>{idx + 1}</span>
                    {checked && !active && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0D0E12] border border-white/20 flex items-center justify-center"
                      >
                        {ok ? (
                          <Check className="w-2.5 h-2.5 text-emerald-400" weight="bold" />
                        ) : (
                          <X className="w-2.5 h-2.5 text-rose-400" weight="bold" />
                        )}
                      </span>
                    )}
                    {flagged && !active && !checked && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#F59E0B] text-[#0D0E12] flex items-center justify-center"
                      >
                        <Flag className="w-2.5 h-2.5" weight="fill" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#A1A8B8] font-mono tabular-nums">
              Soal <strong className="text-[#F4F5F8]">{currentIndex + 1}/{activeQuestions.length}</strong> • Terisi:{' '}
              <strong className="text-[#F4F5F8]">{answeredCount}/{activeQuestions.length}</strong>
            </span>
          </div>

          {/* Kartu Soal Aktif */}
          <div className="console-surface rounded-3xl p-5 sm:p-6 md:p-8 relative">
            <QuestionRenderer
              question={currentQuestion}
              typeMeta={currentMeta}
              value={currentAnswer}
              onChange={handleAnswerChange}
              mode={mode === 'practice' && isChecked ? 'review' : 'interactive'}
              accentHex={theme.accentHex}
              tintBg={theme.tintBg}
              tintText={theme.tintText}
              showExplanation={mode === 'practice' && isChecked}
              isCorrect={currentGrade?.isCorrect}
              numberLabel={`Soal ${currentIndex + 1}`}
              variantBadge={
                currentVariantIdx > 0
                  ? `Angka Baru ${currentVariantIdx}/${MAX_NUMBER_VARIANTS}`
                  : undefined
              }
              eliminatedMcqIndices={eliminatedByQ[currentQuestion.id]}
              revealedHint={hintsByQ[currentQuestion.id]}
            />

            {/* Bar Tombol Aksi */}
            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-white/15 bg-[#1F222D] hover:bg-[#2A2E3C] text-[#F4F5F8] disabled:opacity-40"
                >
                  <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
                  Sebelumnya
                </button>

                {mode === 'practice' && (
                  <button
                    type="button"
                    onClick={() => setFormulaOpen(true)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-sky-400/35 bg-[#121319] hover:border-sky-400/70 hover:bg-[#1F222D] text-[#F4F5F8] transition-colors"
                  >
                    <FunctionIcon className="w-4 h-4 text-[#7DD3FC]" weight="duotone" aria-hidden="true" />
                    Rumus Bab Ini
                  </button>
                )}

                {canChangeNumbers && (
                  <button
                    type="button"
                    disabled={currentVariantIdx >= MAX_NUMBER_VARIANTS}
                    onClick={handleChangeNumbers}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border border-sky-400/35 bg-[#121319] hover:border-sky-400/70 hover:bg-[#1F222D] disabled:opacity-50 text-[#F4F5F8] transition-colors tabular-nums"
                  >
                    <ArrowsClockwise className="w-4 h-4 text-[#7DD3FC]" weight="duotone" aria-hidden="true" />
                    Ganti Angka ({currentVariantIdx}/{MAX_NUMBER_VARIANTS})
                  </button>
                )}

                {mode === 'exam' && (
                  <button
                    type="button"
                    onClick={toggleFlag}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border ${
                      flaggedIds[currentQuestion.id]
                        ? 'border-amber-400/60 bg-amber-400/15 text-[#FCD34D]'
                        : 'border-white/15 bg-[#1F222D] text-[#A1A8B8] hover:text-[#F4F5F8]'
                    }`}
                  >
                    <Flag className="w-4 h-4" weight="duotone" aria-hidden="true" />
                    {flaggedIds[currentQuestion.id] ? 'Ditandai Ragu' : 'Tandai Ragu'}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {mode === 'practice' && !isChecked && (
                  <button
                    type="button"
                    disabled={!isComplete}
                    onClick={handleCheckPractice}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-bold text-[#0D0E12] bg-[#F4F5F8] hover:bg-zinc-200 disabled:opacity-40 transition-colors"
                  >
                    <CheckCircle className="w-4 h-4" weight="fill" aria-hidden="true" />
                    Periksa Jawaban
                  </button>
                )}

                {currentIndex < activeQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] transition-colors"
                  >
                    Selanjutnya
                    <ArrowRight className="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => finishSession(elapsedSeconds)}
                    className="min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] transition-colors"
                  >
                    <PaperPlaneRight className="w-4 h-4" weight="fill" aria-hidden="true" />
                    Selesaikan dan Nilai
                  </button>
                )}
              </div>
            </div>
          </div>

          {mode === 'exam' &&
            answeredCount === activeQuestions.length &&
            currentIndex < activeQuestions.length - 1 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => finishSession(elapsedSeconds)}
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold bg-[#F4F5F8] text-[#0D0E12] hover:bg-zinc-200"
                >
                  <PaperPlaneRight className="w-4 h-4" weight="fill" aria-hidden="true" />
                  Semua Soal Terisi, Kumpulkan Sekarang
                </button>
              </div>
            )}
        </div>

        {/* Kolom Kanan Desktop: Pendamping Belajar + Bantuan Gratis */}
        <QuizCompanionDock
          mode={mode}
          questionType={currentQuestion.type}
          isChecked={isChecked}
          isCorrect={currentGrade?.isCorrect}
          currentIndex={currentIndex}
          total={activeQuestions.length}
          eliminatedUsedOnCurrent={Boolean(eliminatedByQ[currentQuestion.id])}
          hintUsedOnCurrent={Boolean(hintsByQ[currentQuestion.id])}
          canChangeNumbers={canChangeNumbers}
          numberVariantCount={currentVariantIdx}
          maxNumberVariants={MAX_NUMBER_VARIANTS}
          onUseFiftyFifty={handleUseFiftyFifty}
          onUseHint={handleUseHint}
          onOpenFormulaHelper={() => setFormulaOpen(true)}
          onChangeNumbers={handleChangeNumbers}
        />
      </div>

      {formulaOpen && mode === 'practice' && (
        <FormulaDrawerModal
          course={course}
          activeTopic={currentQuestion.topic}
          onClose={() => setFormulaOpen(false)}
        />
      )}
    </div>
  );
}
