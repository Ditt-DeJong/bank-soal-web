import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { McqQuestion as McqQuestionType } from '../../types/quiz';
import { playSelect } from '../../utils/sound';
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
  accentHex,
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

        let borderClass =
          'border-white/10 bg-[#121319] hover:border-white/25 hover:bg-[#1F222D] active:scale-[0.99]';
        let badgeStyle: React.CSSProperties = {};

        if (isEliminated) {
          borderClass = 'border-white/[0.05] bg-[#101116] opacity-45';
        } else if (locked) {
          if (isCorrect) {
            borderClass = 'border-emerald-400/70 bg-emerald-500/15';
          } else if (isSelected && !isCorrect) {
            borderClass = 'border-rose-400/70 bg-rose-500/15';
          } else {
            borderClass = 'border-white/[0.06] bg-[#101116] opacity-65';
          }
        } else if (isSelected) {
          borderClass = 'bg-[#1F222D]';
          badgeStyle = { backgroundColor: '#F59E0B', color: '#0D0E12', borderColor: '#F59E0B' };
        }

        return (
          <button
            key={idx}
            type="button"
            disabled={isDisabled}
            onClick={() => {
              playSelect();
              onChange(idx);
            }}
            style={!locked && !isEliminated && isSelected ? { borderColor: accentHex } : undefined}
            className={`w-full min-h-[48px] text-left flex items-start gap-3.5 rounded-xl border p-4 transition-all ${borderClass}`}
          >
            <span
              style={badgeStyle}
              className={`shrink-0 w-7 h-7 rounded-lg border text-xs font-mono font-bold flex items-center justify-center mt-0.5 ${
                locked && isCorrect
                  ? 'bg-emerald-400 text-[#0D0E12] border-emerald-400'
                  : locked && isSelected && !isCorrect
                  ? 'bg-rose-500 text-white border-rose-500'
                  : 'border-white/15 text-[#A1A8B8] bg-[#181920]'
              }`}
            >
              {LETTERS[idx] ?? idx + 1}
            </span>
            <span
              className={`flex-1 text-sm leading-relaxed ${
                isEliminated ? 'line-through text-[#8E95A6]' : 'text-[#F4F5F8]'
              }`}
            >
              <MathText text={opt} />
            </span>
            {isEliminated && (
              <span className="shrink-0 text-[11px] font-mono text-[#8E95A6] self-center">
                Dieliminasi
              </span>
            )}
            {locked && isCorrect && (
              <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
            )}
            {locked && isSelected && !isCorrect && (
              <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </div>
  );
}
