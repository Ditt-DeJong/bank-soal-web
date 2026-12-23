import { BookOpenText, CheckCircle, Info, Lightbulb, XCircle } from '@phosphor-icons/react';
import type { EssayUserAnswer, Question, QuestionTypeMeta, UserAnswer } from '../../types/quiz';
import { MathText } from '../MathText';
import { VisualBlock } from '../VisualBlock';
import { McqQuestion } from './McqQuestion';
import { MultiSelectQuestion } from './MultiSelectQuestion';
import { TrueFalseQuestion } from './TrueFalseQuestion';
import { MatchingQuestion } from './MatchingQuestion';
import { FillBlankQuestion } from './FillBlankQuestion';
import { JournalEntryQuestion } from './JournalEntryQuestion';
import { TruthTableQuestion } from './TruthTableQuestion';
import { OrderingQuestion } from './OrderingQuestion';
import { EssayQuestion } from './EssayQuestion';

interface QuestionRendererProps {
  question: Question;
  typeMeta?: QuestionTypeMeta;
  value: UserAnswer | undefined;
  onChange: (val: UserAnswer) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
  tintBg?: string;
  tintText?: string;
  showExplanation: boolean;
  isCorrect?: boolean;
  numberLabel?: string;
  variantBadge?: string;
  eliminatedMcqIndices?: number[];
  revealedHint?: string;
  isGradingEssay?: boolean;
}

const DIFFICULTY_BADGE: Record<string, { label: string; cls: string }> = {
  mudah: { label: 'Mudah', cls: 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7]' },
  sedang: { label: 'Sedang', cls: 'bg-[#FFFBEB] text-[#92400E] border-[#FCD34D]' },
  sulit: { label: 'Sulit', cls: 'bg-[#FFF1F2] text-[#9F1239] border-[#FDA4AF]' },
};

export function QuestionRenderer({
  question,
  typeMeta,
  value,
  onChange,
  mode,
  accentHex,
  tintBg = '#E6F4FF',
  tintText = '#145399',
  showExplanation,
  isCorrect,
  numberLabel,
  variantBadge,
  eliminatedMcqIndices,
  revealedHint,
  isGradingEssay,
}: QuestionRendererProps) {
  const diff = DIFFICULTY_BADGE[question.difficulty] ?? DIFFICULTY_BADGE.sedang;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {numberLabel && (
            <span
              className="px-3 py-1 rounded-full text-xs font-mono font-bold border border-[#D5E6F3]"
              style={{ backgroundColor: tintBg, color: tintText }}
            >
              {numberLabel}
            </span>
          )}
          {variantBadge && (
            <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-[#E0F2FE] text-[#075985] border border-[#7DD3FC]">
              {variantBadge}
            </span>
          )}
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#F4FAFF] text-[#102A43] border border-[#D5E6F3]">
            {typeMeta?.shortLabel ?? question.type}
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#F8FBFF] text-[#334E68] border border-[#D5E6F3]">
            {question.topic}
          </span>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold border ${diff.cls}`}>
          {diff.label}
        </span>
      </div>

      <div className="flex items-start gap-2.5 text-xs font-medium text-[#334E68] bg-[#F4FAFF] border border-[#D5E6F3] rounded-xl px-3.5 py-2.5">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#145399]" weight="duotone" aria-hidden="true" />
        <span className="min-w-0 flex-1 leading-relaxed">
          <MathText text={question.instruction} />
        </span>
      </div>

      {revealedHint && !showExplanation && (
        <div className="rounded-2xl border border-[#F59E0B] bg-[#FFFBEB] px-4 py-3 flex items-start gap-2.5 animate-pop-in">
          <Lightbulb className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
          <div className="min-w-0 text-xs sm:text-sm text-[#78350F] leading-relaxed">
            <span className="font-mono font-bold text-[#92400E] block text-xs mb-0.5">
              Petunjuk konsep
            </span>
            <MathText text={revealedHint} />
          </div>
        </div>
      )}

      <div className="text-base sm:text-[17px] leading-relaxed text-[#102A43] font-semibold">
        <MathText text={question.prompt} />
      </div>

      {question.visual && <VisualBlock visual={question.visual} accentHex={accentHex} />}

      <div>
        {question.type === 'mcq' && (
          <McqQuestion
            question={question}
            value={value as number | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
            accentHex={accentHex}
            eliminatedIndices={eliminatedMcqIndices}
          />
        )}
        {question.type === 'multi-select' && (
          <MultiSelectQuestion
            question={question}
            value={value as number[] | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
            accentHex={accentHex}
          />
        )}
        {question.type === 'true-false' && (
          <TrueFalseQuestion
            question={question}
            value={value as boolean | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
            accentHex={accentHex}
          />
        )}
        {question.type === 'matching' && (
          <MatchingQuestion
            question={question}
            value={value as Record<number, number> | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
            accentHex={accentHex}
          />
        )}
        {question.type === 'fill-blank' && (
          <FillBlankQuestion
            question={question}
            value={value as string[] | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
          />
        )}
        {question.type === 'journal-entry' && (
          <JournalEntryQuestion
            question={question}
            value={value as { side: 'debit' | 'credit'; account: string; amount: string }[] | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
          />
        )}
        {question.type === 'truth-table' && (
          <TruthTableQuestion
            question={question}
            value={value as string[] | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
            accentHex={accentHex}
          />
        )}
        {question.type === 'ordering' && (
          <OrderingQuestion
            question={question}
            value={value as number[] | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
          />
        )}
        {question.type === 'essay' && (
          <EssayQuestion
            question={question}
            value={value as EssayUserAnswer | undefined}
            onChange={(v) => onChange(v)}
            mode={mode}
            isGrading={isGradingEssay}
          />
        )}
      </div>

      {showExplanation && (
        <div
          className={`rounded-2xl border p-4 space-y-1.5 animate-pop-in ${
            mode === 'example'
              ? 'border-[#BFD4E6] bg-[#F4FAFF]'
              : isCorrect
              ? 'border-[#10B981] bg-[#ECFDF5]'
              : 'border-[#F43F5E] bg-[#FFF1F2]'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold">
            {mode === 'example' ? (
              <>
                <BookOpenText className="w-4 h-4 text-[#145399]" weight="duotone" aria-hidden="true" />
                <span className="text-[#145399]">Pembahasan contoh soal</span>
              </>
            ) : isCorrect ? (
              <>
                <CheckCircle className="w-4 h-4 text-[#059669]" weight="fill" aria-hidden="true" />
                <span className="text-[#065F46]">Jawaban benar: Pembahasan</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-[#E11D48]" weight="fill" aria-hidden="true" />
                <span className="text-[#9F1239]">Jawaban kurang tepat: Pembahasan</span>
              </>
            )}
          </div>
          <div className="text-sm leading-relaxed text-[#102A43]">
            <MathText text={question.explanation} />
          </div>
        </div>
      )}
    </div>
  );
}
