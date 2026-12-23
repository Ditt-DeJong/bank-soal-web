import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowsClockwise,
  Check,
  CheckCircle,
  CircleNotch,
  Clock,
  Flag,
  Function as FunctionIcon,
  Lightbulb,
  PaperPlaneRight,
  Question as QuestionIcon,
  Scissors,
  WarningCircle,
  X,
} from '@phosphor-icons/react';
import type {
  CourseDefinition,
  EssayUserAnswer,
  Question,
  QuestionTypeId,
  QuizMode,
  UserAnswer,
} from '../types/quiz';
import { gradeQuestion, isAnswerComplete } from '../utils/grading';
import { gradeEssayWithAI } from '../utils/essayGrader';
import { buildConceptHint, COURSE_THEMES } from '../utils/courseThemes';
import {
  getQuestionVariant,
  hasNumberVariants,
  MAX_NUMBER_VARIANTS,
} from '../utils/variants';
import { QuestionRenderer } from '../components/questions/QuestionRenderer';
import { SessionResult } from '../components/SessionResult';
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
  const [helpMenuOpen, setHelpMenuOpen] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [gradingIds, setGradingIds] = useState<Record<string, boolean>>({});
  const [isSubmittingSession, setIsSubmittingSession] = useState(false);

  const submittedRef = useRef(false);
  const helpMenuRef = useRef<HTMLDivElement>(null);
  const totalExamSeconds = examMinutes * 60;
  const theme = COURSE_THEMES[course.id];

  const activeQuestions = useMemo(
    () => questions.map((q) => getQuestionVariant(q, variantIndexByQ[q.id] ?? 0)),
    [questions, variantIndexByQ],
  );

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPreparing(false);
      return;
    }
    const t = window.setTimeout(() => setPreparing(false), 160);
    return () => window.clearTimeout(t);
  }, [questions]);

  const finishSession = useCallback(
    async (finalDuration: number) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      setIsSubmittingSession(true);

      const finalAnswers: Record<string, UserAnswer> = { ...answers };
      const pendingEssays = activeQuestions.filter((q) => {
        if (q.type !== 'essay') return false;
        const val = finalAnswers[q.id] as EssayUserAnswer | undefined;
        return Boolean(val?.text && val.text.trim().length >= 5 && !val.grade);
      });

      if (pendingEssays.length > 0) {
        const gradedPairs = await Promise.all(
          pendingEssays.map(async (q) => {
            const val = finalAnswers[q.id] as EssayUserAnswer;
            const essayQ = q.type === 'essay' ? q : null;
            if (!essayQ) return null;
            const grade = await gradeEssayWithAI(essayQ, val.text);
            return { qid: q.id, nextVal: { text: val.text, grade } as EssayUserAnswer };
          }),
        );
        for (const pair of gradedPairs) {
          if (pair) finalAnswers[pair.qid] = pair.nextVal;
        }
        setAnswers(finalAnswers);
      }

      setIsSubmittingSession(false);
      setConfirmFinishOpen(false);
      setIsFinished(true);
      const results = activeQuestions.map((q) => ({
        questionId: q.id,
        correct: gradeQuestion(q, finalAnswers[q.id]).isCorrect,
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

  useEffect(() => {
    if (!helpMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setHelpMenuOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (helpMenuRef.current && !helpMenuRef.current.contains(e.target as Node)) {
        setHelpMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClickOutside);
    };
  }, [helpMenuOpen]);

  useEffect(() => {
    if (!confirmFinishOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setConfirmFinishOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [confirmFinishOpen]);

  const activeQuestion = activeQuestions[currentIndex];
  const isCurrentChecked = activeQuestion ? Boolean(checkedIds[activeQuestion.id]) : false;

  useEffect(() => {
    if (
      isFinished ||
      preparing ||
      formulaOpen ||
      confirmFinishOpen ||
      !activeQuestion ||
      activeQuestion.type !== 'mcq'
    ) {
      return;
    }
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
  }, [activeQuestion, confirmFinishOpen, eliminatedByQ, formulaOpen, isCurrentChecked, isFinished, mode, preparing]);

  if (preparing) {
    return (
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10" aria-live="polite" aria-busy="true">
        <div className="card-daylight rounded-3xl p-8 space-y-5">
          <div className="flex items-center gap-3">
            <img
              src={theme.artPath}
              alt={course.shortName}
              width={48}
              height={48}
              className="w-12 h-12 rounded-xl object-cover border border-[#D5E6F3]"
            />
            <div>
              <div className="text-sm font-bold text-[#102A43]">
                Menyiapkan soal {course.shortName}...
              </div>
              <div className="text-xs text-[#486581]">
                {topicFilter
                  ? `Memilih soal untuk bab ${topicFilter}.`
                  : 'Memilih paket soal sesuai riwayat latihan Anda.'}
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="h-4 w-1/3 rounded-lg bg-[#E6F0F8]" />
            <div className="h-16 w-full rounded-xl bg-[#EEF5FB]" />
            <div className="h-12 w-full rounded-xl bg-[#EEF5FB]" />
            <div className="h-12 w-full rounded-xl bg-[#EEF5FB]" />
          </div>
        </div>
      </div>
    );
  }

  if (activeQuestions.length === 0) {
    return (
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-10">
        <div className="card-daylight rounded-3xl p-8 text-center space-y-4">
          <p className="text-[#486581]">Soal belum tersedia untuk pilihan ini.</p>
          <button
            type="button"
            onClick={onExit}
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#145399] text-white text-sm font-bold"
          >
            Kembali ke Mata Kuliah
          </button>
        </div>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="px-4 sm:px-6 pt-6">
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
      </div>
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
  const canUseFiftyFifty =
    mode === 'practice' &&
    !isChecked &&
    currentQuestion.type === 'mcq' &&
    !eliminatedByQ[currentQuestion.id] &&
    currentQuestion.options.length >= 3;
  const hintUsed = Boolean(hintsByQ[currentQuestion.id]);

  const answeredCount = activeQuestions.filter((q) => isAnswerComplete(q, answers[q.id])).length;
  const unansweredIndices = activeQuestions
    .map((q, idx) => (!isAnswerComplete(q, answers[q.id]) ? idx : -1))
    .filter((idx) => idx !== -1);
  const flaggedIndices = activeQuestions
    .map((q, idx) => (flaggedIds[q.id] ? idx : -1))
    .filter((idx) => idx !== -1);
  const progressPct = Math.round(((currentIndex + 1) / Math.max(1, activeQuestions.length)) * 100);

  const remainingSeconds = Math.max(0, totalExamSeconds - elapsedSeconds);
  const displaySeconds = mode === 'exam' ? remainingSeconds : elapsedSeconds;
  const mins = Math.floor(displaySeconds / 60);
  const secs = displaySeconds % 60;
  const clockStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const handleAnswerChange = (val: UserAnswer) => {
    if (mode === 'practice' && isChecked) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: val }));
  };

  const handleCheckPractice = async () => {
    setHelpMenuOpen(false);
    const q = currentQuestion;
    if (q.type === 'essay') {
      const val = answers[q.id] as EssayUserAnswer | undefined;
      const text = val?.text ?? '';
      if (text.trim().length < 5) return;
      setGradingIds((prev) => ({ ...prev, [q.id]: true }));
      try {
        const grade = await gradeEssayWithAI(q, text);
        setAnswers((prev) => ({ ...prev, [q.id]: { text, grade } }));
        setCheckedIds((prev) => ({ ...prev, [q.id]: true }));
      } finally {
        setGradingIds((prev) => {
          const copy = { ...prev };
          delete copy[q.id];
          return copy;
        });
      }
      return;
    }
    setCheckedIds((prev) => ({ ...prev, [q.id]: true }));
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
    setHelpMenuOpen(false);
  };

  const handleUseHint = () => {
    if (mode !== 'practice' || isChecked || hintsByQ[currentQuestion.id]) return;
    const hint = buildConceptHint(currentQuestion);
    setHintsByQ((prev) => ({ ...prev, [currentQuestion.id]: hint }));
    setHelpMenuOpen(false);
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
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 pt-5 pb-16 space-y-4">
      {/* Slim Quiet Top Session Bar */}
      <div className="rounded-2xl border border-[#D5E6F3] bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2.5 shadow-sm sticky top-[72px] z-20 space-y-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {confirmExit ? (
              <div className="min-h-[40px] inline-flex items-center gap-2 text-xs bg-[#FFF1F2] border border-[#FDA4AF] px-3 py-1 rounded-xl">
                <span className="font-semibold text-[#9F1239]">Keluar?</span>
                <button
                  type="button"
                  onClick={onExit}
                  className="font-bold text-[#BE123C] underline px-1"
                >
                  Ya
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmExit(false)}
                  className="text-[#334E68] hover:text-[#102A43] px-1"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmExit(true)}
                className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-semibold text-[#486581] hover:text-[#102A43] pr-1 shrink-0"
              >
                <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            )}
            <span className="text-[#CBDCEB]" aria-hidden="true">|</span>
            <div className="text-xs sm:text-sm font-bold text-[#102A43] truncate">
              <span style={{ color: theme.tintText }}>{theme.cardTitle}</span>
              <span className="hidden sm:inline font-normal text-[#486581]">
                {' '}• {filterType === 'mixed' ? 'Campuran' : currentMeta?.shortLabel}
                {topicFilter ? ` • ${topicFilter}` : ''}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono font-semibold text-[#334E68] tabular-nums hidden sm:inline">
              {currentIndex + 1}/{activeQuestions.length}
            </span>
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-xs font-bold tabular-nums border ${
                mode === 'exam' && remainingSeconds <= 120
                  ? 'bg-[#FFF1F2] border-[#FDA4AF] text-[#BE123C]'
                  : 'bg-[#F4FAFF] border-[#D5E6F3] text-[#102A43]'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-[#486581]" weight="duotone" aria-hidden="true" />
              {clockStr}
            </div>
          </div>
        </div>

        <div className="w-full h-1.5 rounded-full bg-[#E6F0F8] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%`, backgroundColor: '#145399' }}
          />
        </div>
      </div>

      {/* Compact Centered Question Number Strip */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 py-1" aria-label="Navigasi nomor soal">
        {activeQuestions.map((q, idx) => {
          const active = idx === currentIndex;
          const answered = isAnswerComplete(q, answers[q.id]);
          const checked = Boolean(checkedIds[q.id]);
          const flagged = Boolean(flaggedIds[q.id]);
          const ok = checked ? gradeQuestion(q, answers[q.id]).isCorrect : false;

          let cls =
            'border-[#BFD4E6] bg-white text-[#486581] hover:text-[#102A43] hover:border-[#145399]';

          if (active) {
            cls = 'bg-[#145399] text-white border-[#145399] shadow-sm';
          } else if (checked) {
            cls = ok
              ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
              : 'border-[#F43F5E] bg-[#FFF1F2] text-[#9F1239]';
          } else if (flagged) {
            cls = 'border-[#F59E0B] bg-[#FFFBEB] text-[#92400E]';
          } else if (answered) {
            cls = 'border-[#145399]/60 bg-[#E6F4FF] text-[#145399]';
          }

          return (
            <button
              key={q.id}
              type="button"
              aria-label={`Soal ${idx + 1}${checked ? (ok ? ', benar' : ', kurang tepat') : answered ? ', terisi' : ''}`}
              onClick={() => {
                setHelpMenuOpen(false);
                setCurrentIndex(idx);
              }}
              className={`w-11 h-11 rounded-full border font-mono text-xs font-bold transition-colors relative flex items-center justify-center ${cls}`}
            >
              <span>{idx + 1}</span>
              {checked && !active && (
                <span
                  aria-hidden="true"
                  className={`absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full border border-white flex items-center justify-center ${
                    ok ? 'bg-[#059669]' : 'bg-[#E11D48]'
                  }`}
                >
                  {ok ? (
                    <Check className="w-2.5 h-2.5 text-white" weight="bold" />
                  ) : (
                    <X className="w-2.5 h-2.5 text-white" weight="bold" />
                  )}
                </span>
              )}
              {flagged && !active && !checked && (
                <span
                  aria-hidden="true"
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#F59E0B] text-[#102A43] flex items-center justify-center border border-white"
                >
                  <Flag className="w-2.5 h-2.5" weight="fill" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Single Calm Centered White Study Canvas */}
      <div className="card-daylight rounded-[28px] p-5 sm:p-8 md:p-9">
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
          numberLabel={`Soal ${currentIndex + 1} dari ${activeQuestions.length}`}
          variantBadge={
            currentVariantIdx > 0
              ? `Angka baru ${currentVariantIdx}/${MAX_NUMBER_VARIANTS}`
              : undefined
          }
          eliminatedMcqIndices={eliminatedByQ[currentQuestion.id]}
          revealedHint={hintsByQ[currentQuestion.id]}
          isGradingEssay={Boolean(gradingIds[currentQuestion.id])}
        />

        {/* Quiet Uncluttered Bottom Action Bar */}
        <div className="mt-7 pt-5 border-t border-[#E6F0F8] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => {
                setHelpMenuOpen(false);
                setCurrentIndex((i) => Math.max(0, i - 1));
              }}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#BFD4E6] bg-white hover:bg-[#F4FAFF] text-[#334E68] hover:text-[#102A43] disabled:opacity-40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            {mode === 'practice' && (
              <div className="relative" ref={helpMenuRef}>
                <button
                  type="button"
                  aria-expanded={helpMenuOpen}
                  aria-haspopup="menu"
                  onClick={() => setHelpMenuOpen((v) => !v)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#8EB3D1] bg-[#F4FAFF] hover:bg-[#E6F4FF] text-[#145399] transition-colors"
                >
                  <QuestionIcon className="w-4 h-4" weight="duotone" aria-hidden="true" />
                  <span>Bantuan</span>
                </button>

                {helpMenuOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 bottom-12 z-30 w-60 rounded-2xl bg-white border border-[#D5E6F3] shadow-xl p-1.5 space-y-1 animate-pop-in"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setHelpMenuOpen(false);
                        setFormulaOpen(true);
                      }}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-semibold text-[#102A43] hover:bg-[#F4FAFF] flex items-center gap-2.5"
                    >
                      <FunctionIcon className="w-4 h-4 text-[#145399] shrink-0" weight="duotone" aria-hidden="true" />
                      <span>Rumus dan Kaidah</span>
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      disabled={isChecked || hintUsed}
                      onClick={handleUseHint}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-semibold text-[#102A43] hover:bg-[#FFFBEB] disabled:opacity-45 flex items-center gap-2.5"
                    >
                      <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0" weight="duotone" aria-hidden="true" />
                      <span>{hintUsed ? 'Petunjuk sudah dibuka' : 'Petunjuk Konsep'}</span>
                    </button>

                    {currentQuestion.type === 'mcq' && (
                      <button
                        type="button"
                        role="menuitem"
                        disabled={!canUseFiftyFifty}
                        onClick={handleUseFiftyFifty}
                        className="w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-semibold text-[#102A43] hover:bg-[#F4FAFF] disabled:opacity-45 flex items-center gap-2.5"
                      >
                        <Scissors className="w-4 h-4 text-[#0F766E] shrink-0" weight="duotone" aria-hidden="true" />
                        <span>
                          {eliminatedByQ[currentQuestion.id]
                            ? '50:50 sudah dipakai'
                            : 'Eliminasi 50:50'}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {canChangeNumbers && (
              <button
                type="button"
                disabled={currentVariantIdx >= MAX_NUMBER_VARIANTS}
                onClick={handleChangeNumbers}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#8EB3D1] bg-white hover:bg-[#F4FAFF] disabled:opacity-50 text-[#102A43] transition-colors tabular-nums"
              >
                <ArrowsClockwise className="w-4 h-4 text-[#145399]" weight="bold" aria-hidden="true" />
                <span>Ganti Angka ({currentVariantIdx}/{MAX_NUMBER_VARIANTS})</span>
              </button>
            )}

            {mode === 'exam' && (
              <button
                type="button"
                onClick={toggleFlag}
                className={`min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  flaggedIds[currentQuestion.id]
                    ? 'border-[#F59E0B] bg-[#FFFBEB] text-[#92400E]'
                    : 'border-[#BFD4E6] bg-white text-[#486581] hover:text-[#102A43]'
                }`}
              >
                <Flag className="w-4 h-4" weight="duotone" aria-hidden="true" />
                <span>{flaggedIds[currentQuestion.id] ? 'Ditandai Ragu' : 'Tandai Ragu'}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {mode === 'practice' && !isChecked && (
              <button
                type="button"
                disabled={!isComplete || Boolean(gradingIds[currentQuestion.id])}
                onClick={() => void handleCheckPractice()}
                className="btn-3d-cobalt min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-40"
              >
                {gradingIds[currentQuestion.id] ? (
                  <>
                    <CircleNotch className="w-4 h-4 animate-spin" weight="bold" aria-hidden="true" />
                    <span>Menilai esai...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4" weight="fill" aria-hidden="true" />
                    <span>Periksa</span>
                  </>
                )}
              </button>
            )}

            {currentIndex < activeQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  setHelpMenuOpen(false);
                  setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1));
                }}
                className="btn-3d-sun min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold"
              >
                <span>Selanjutnya</span>
                <ArrowRight className="w-4 h-4" weight="bold" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setHelpMenuOpen(false);
                  setConfirmFinishOpen(true);
                }}
                className="btn-3d-sun min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold"
              >
                <PaperPlaneRight className="w-4 h-4" weight="fill" aria-hidden="true" />
                <span>Selesaikan</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-[#486581] tabular-nums">
        Terisi {answeredCount} dari {activeQuestions.length} soal
        {currentQuestion.type === 'mcq' && mode === 'practice' && !isChecked
          ? ' • Pintasan tombol 1-4 untuk memilih opsi'
          : ''}
      </p>

      {mode === 'exam' &&
        answeredCount === activeQuestions.length &&
        currentIndex < activeQuestions.length - 1 && (
          <div className="flex justify-center pt-1">
            <button
              type="button"
              onClick={() => {
                setHelpMenuOpen(false);
                setConfirmFinishOpen(true);
              }}
              className="btn-3d-cobalt min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold"
            >
              <PaperPlaneRight className="w-4 h-4" weight="fill" aria-hidden="true" />
              <span>Semua Soal Terisi, Kumpulkan Sekarang</span>
            </button>
          </div>
        )}

      {confirmFinishOpen && !isFinished && (
        <div
          className="fixed inset-0 z-50 bg-[#102A43]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-finish-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setConfirmFinishOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-3xl bg-white border border-[#D5E6F3] shadow-2xl p-6 space-y-5 animate-pop-in relative">
            <button
              type="button"
              onClick={() => setConfirmFinishOpen(false)}
              aria-label="Tutup konfirmasi selesai"
              className="absolute top-4 right-4 w-11 h-11 rounded-xl border border-[#D5E6F3] bg-[#F4FAFF] hover:bg-[#E6F4FF] text-[#102A43] inline-flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" weight="bold" aria-hidden="true" />
            </button>

            {unansweredIndices.length > 0 ? (
              <>
                <div className="flex items-start gap-3.5 pr-11">
                  <span className="w-11 h-11 rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] flex items-center justify-center shrink-0">
                    <WarningCircle className="w-6 h-6 text-[#B45309]" weight="fill" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h2
                      id="confirm-finish-title"
                      className="font-display text-lg font-bold text-[#102A43] leading-snug"
                    >
                      Masih ada {unansweredIndices.length} soal belum dijawab
                    </h2>
                    <p className="text-xs sm:text-sm text-[#486581] leading-relaxed">
                      Anda baru menjawab {answeredCount} dari {activeQuestions.length} soal. Ingin
                      melengkapi soal yang masih kosong dulu, atau tetap mengosongkan dan menyelesaikan
                      sesi ini?
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#334E68]">
                    Klik nomor untuk langsung menuju soal yang kosong:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {unansweredIndices.map((idx) => (
                      <button
                        key={activeQuestions[idx].id}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setConfirmFinishOpen(false);
                        }}
                        className="min-h-[44px] px-3 rounded-xl border border-[#FCD34D] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#92400E] font-mono text-xs font-bold transition-colors"
                      >
                        Soal {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={isSubmittingSession}
                    onClick={() => void finishSession(elapsedSeconds)}
                    className="min-h-[44px] flex-1 px-4 py-2.5 rounded-xl border border-[#FDA4AF] bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#9F1239] text-xs font-bold transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
                  >
                    {isSubmittingSession ? (
                      <>
                        <CircleNotch className="w-4 h-4 animate-spin" weight="bold" aria-hidden="true" />
                        <span>Menilai esai...</span>
                      </>
                    ) : (
                      <span>Tetap Kosongkan &amp; Selesaikan</span>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={isSubmittingSession}
                    onClick={() => {
                      setCurrentIndex(unansweredIndices[0]);
                      setConfirmFinishOpen(false);
                    }}
                    className="btn-3d-cobalt min-h-[44px] flex-1 px-4 py-2.5 rounded-xl text-xs font-bold disabled:opacity-50"
                  >
                    Lengkapi Soal Kosong
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-3.5 pr-11">
                  <span className="w-11 h-11 rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] flex items-center justify-center shrink-0">
                    <CheckCircle className="w-6 h-6 text-[#047857]" weight="fill" aria-hidden="true" />
                  </span>
                  <div className="space-y-1">
                    <h2
                      id="confirm-finish-title"
                      className="font-display text-lg font-bold text-[#102A43] leading-snug"
                    >
                      Selesaikan sesi sekarang?
                    </h2>
                    <p className="text-xs sm:text-sm text-[#486581] leading-relaxed">
                      Seluruh {activeQuestions.length} soal sudah terisi.
                      {flaggedIndices.length > 0
                        ? ` Masih ada ${flaggedIndices.length} soal yang ditandai ragu.`
                        : ' Pastikan jawaban Anda sudah sesuai sebelum melihat nilai dan pembahasan.'}
                    </p>
                  </div>
                </div>

                {flaggedIndices.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#334E68]">
                      Soal yang masih ditandai ragu:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {flaggedIndices.map((idx) => (
                        <button
                          key={activeQuestions[idx].id}
                          type="button"
                          onClick={() => {
                            setCurrentIndex(idx);
                            setConfirmFinishOpen(false);
                          }}
                          className="min-h-[44px] px-3 rounded-xl border border-[#FCD34D] bg-[#FFFBEB] hover:bg-[#FEF3C7] text-[#92400E] font-mono text-xs font-bold transition-colors"
                        >
                          Soal {idx + 1}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    disabled={isSubmittingSession}
                    onClick={() => setConfirmFinishOpen(false)}
                    className="min-h-[44px] flex-1 px-4 py-2.5 rounded-xl border border-[#8EB3D1] bg-white hover:bg-[#F4FAFF] text-[#102A43] text-xs font-bold transition-colors disabled:opacity-50"
                  >
                    Periksa Lagi
                  </button>
                  <button
                    type="button"
                    disabled={isSubmittingSession}
                    onClick={() => void finishSession(elapsedSeconds)}
                    className="btn-3d-sun min-h-[44px] flex-1 px-4 py-2.5 rounded-xl text-xs font-bold disabled:opacity-50 inline-flex items-center justify-center gap-1.5"
                  >
                    {isSubmittingSession ? (
                      <>
                        <CircleNotch className="w-4 h-4 animate-spin" weight="bold" aria-hidden="true" />
                        <span>Menilai esai...</span>
                      </>
                    ) : (
                      <span>Ya, Selesaikan</span>
                    )}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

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
