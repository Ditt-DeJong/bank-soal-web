import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { McqQuestion as McqQuestionType } from '../../types/quiz';
import { MathText } from '../MathText';

interface Props {
  question: McqQuestionType;
  value: number | undefined;
  onChange: (val: number) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
  eliminatedIndices?: number[];
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function McqQuestion({
  question,
  value,
  onChange,
  mode,
  accentHex: _accentHex,
  eliminatedIndices = [],
}: Props) {
  const locked = mode !== 'interactive';
  const eliminatedSet = new Set(eliminatedIndices);

  return (
    <div className="space-y-2.5">
      {question.options.map((opt, idx) => {
        const isEliminated = mode === 'interactive' && eliminatedSet.has(idx);
        const isDisabled = locked || isEliminated;
        const isSelected = value === idx;
        const isCorrect = idx === question.correctIndex;

        let containerCls =
          'border-[#BFD4E6] bg-white hover:border-[#145399] hover:bg-[#F4FAFF]';
        let badgeCls = 'border-[#94B4CE] text-[#334E68] bg-[#F4FAFF]';

        if (isEliminated) {
          containerCls = 'border-[#E2E8F0] bg-[#F8FAFC] opacity-60';
          badgeCls = 'border-[#CBD5E1] text-[#64748B] bg-[#F1F5F9]';
        } else if (locked) {
          if (isCorrect) {
            containerCls = 'border-[#059669] bg-[#ECFDF5]';
            badgeCls = 'bg-[#059669] text-white border-[#059669]';
          } else if (isSelected && !isCorrect) {
            containerCls = 'border-[#E11D48] bg-[#FFF1F2]';
            badgeCls = 'bg-[#E11D48] text-white border-[#E11D48]';
          } else {
            containerCls = 'border-[#E2ECF4] bg-[#F8FBFF] opacity-75';
          }
        } else if (isSelected) {
          containerCls = 'border-[#145399] bg-[#EBF5FF] ring-1 ring-[#145399]/25';
          badgeCls = 'bg-[#145399] text-white border-[#145399]';
        }

        return (
          <button
            key={idx}
            type="button"
            disabled={isDisabled}
            onClick={() => onChange(idx)}
            className={`w-full min-h-[50px] text-left flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${containerCls}`}
          >
            <span
              className={`shrink-0 w-7 h-7 rounded-lg border text-xs font-mono font-bold flex items-center justify-center mt-0.5 ${badgeCls}`}
            >
              {LETTERS[idx] ?? idx + 1}
            </span>
            <span
              className={`flex-1 text-sm sm:text-[15px] leading-relaxed ${
                isEliminated
                  ? 'line-through text-[#64748B]'
                  : locked && isCorrect
                  ? 'text-[#065F46] font-medium'
                  : locked && isSelected && !isCorrect
                  ? 'text-[#9F1239]'
                  : 'text-[#102A43]'
              }`}
            >
              <MathText text={opt} />
            </span>
            {isEliminated && (
              <span className="shrink-0 text-[11px] font-mono text-[#486581] self-center">
                Dieliminasi
              </span>
            )}
            {locked && isCorrect && (
              <CheckCircle className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
            )}
            {locked && isSelected && !isCorrect && (
              <XCircle className="w-5 h-5 text-[#E11D48] shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}
