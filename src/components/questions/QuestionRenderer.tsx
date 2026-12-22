import { BookOpenText, CheckCircle, Info, Lightbulb, XCircle } from '@phosphor-icons/react';
import type { Question, QuestionTypeMeta, UserAnswer } from '../../types/quiz';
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
}

const DIFFICULTY_BADGE: Record<string, { label: string; cls: string }> = {
  mudah: { label: 'Mudah', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35' },
  sedang: { label: 'Sedang', cls: 'bg-amber-500/15 text-amber-300 border-amber-400/35' },
  sulit: { label: 'Sulit', cls: 'bg-rose-500/15 text-rose-300 border-rose-400/35' },
};

export function QuestionRenderer({
  question,
  typeMeta,
  value,
  onChange,
  mode,
  accentHex,
  tintBg = 'rgba(245, 158, 11, 0.16)',
  tintText = '#FCD34D',
  showExplanation,
  isCorrect,
  numberLabel,
  variantBadge,
  eliminatedMcqIndices,
  revealedHint,
}: QuestionRendererProps) {
  const diff = DIFFICULTY_BADGE[question.difficulty] ?? DIFFICULTY_BADGE.sedang;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {numberLabel && (
            <span
              className="px-3 py-1 rounded-lg text-xs font-mono font-bold border border-white/15"
              style={{ backgroundColor: tintBg, color: tintText }}
            >
              {numberLabel}
            </span>
          )}
          {variantBadge && (
            <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-sky-500/15 text-[#7DD3FC] border border-sky-400/35">
              {variantBadge}
            </span>
          )}
          <span className="px-3 py-1 rounded-lg text-xs font-mono font-semibold bg-[#1F222D] text-[#F4F5F8] border border-white/10">
            {typeMeta?.shortLabel ?? question.type}
          </span>
          <span className="px-3 py-1 rounded-lg text-xs font-medium bg-[#121319] text-[#A1A8B8] border border-white/[0.08]">
            {question.topic}
          </span>
        </div>
        <span className={`px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-semibold border ${diff.cls}`}>
          {diff.label}
        </span>
      </div>

      <div className="flex items-start gap-2.5 text-xs font-medium text-[#E5E7EB] bg-[#121319] border border-white/[0.08] rounded-xl px-3.5 py-2.5">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#A1A8B8]" weight="duotone" aria-hidden="true" />
        <span className="min-w-0 flex-1 leading-relaxed">
          <MathText text={question.instruction} />
        </span>
      </div>

      {revealedHint && !showExplanation && (
        <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 flex items-start gap-2.5 animate-pop-in">
          <Lightbulb className="w-4 h-4 text-[#FCD34D] shrink-0 mt-0.5" weight="duotone" aria-hidden="true" />
          <div className="min-w-0 text-xs sm:text-sm text-[#FEF3C7] leading-relaxed">
            <span className="font-mono font-bold text-[#FCD34D] block text-[11px] uppercase tracking-wider mb-0.5">
              Petunjuk Konsep
            </span>
            <MathText text={revealedHint} />
          </div>
        </div>
      )}

      <div className="text-base md:text-[17px] leading-relaxed text-[#F4F5F8] font-medium">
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
      </div>

      {showExplanation && (
        <div
          className={`rounded-2xl border p-4 space-y-1.5 animate-pop-in ${
            mode === 'example'
              ? 'border-white/15 bg-[#121319]'
              : isCorrect
              ? 'border-emerald-400/50 bg-emerald-500/12'
              : 'border-rose-400/50 bg-rose-500/12'
          }`}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider">
            {mode === 'example' ? (
              <>
                <BookOpenText className="w-4 h-4 text-[#FCD34D]" weight="duotone" aria-hidden="true" />
                <span className="text-[#F4F5F8]">Pembahasan Contoh Soal</span>
              </>
            ) : isCorrect ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-400" weight="fill" aria-hidden="true" />
                <span className="text-emerald-300">Jawaban Benar: Pembahasan</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-400" weight="fill" aria-hidden="true" />
                <span className="text-rose-300">Jawaban Kurang Tepat: Pembahasan</span>
              </>
            )}
          </div>
          <div className="text-sm leading-relaxed text-[#E5E7EB]">
            <MathText text={question.explanation} />
          </div>
        </div>
      )}
    </div>
  );
}
