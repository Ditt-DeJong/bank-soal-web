import { Check, CheckCircle, XCircle } from '@phosphor-icons/react';
import type { MultiSelectQuestion as MultiSelectType } from '../../types/quiz';
import { playSelect } from '../../utils/sound';
import { MathText } from '../MathText';

interface Props {
  question: MultiSelectType;
  value: number[] | undefined;
  onChange: (val: number[]) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
}

export function MultiSelectQuestion({ question, value = [], onChange, mode, accentHex }: Props) {
  const locked = mode !== 'interactive';
  const selectedSet = new Set(value);
  const correctSet = new Set(question.correctIndices);

  const toggle = (idx: number) => {
    if (locked) return;
    playSelect();
    const next = new Set(selectedSet);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    onChange(Array.from(next).sort((a, b) => a - b));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#9EA3B0] font-medium">
          Pilih semua jawaban yang tepat ({question.correctIndices.length} pilihan benar).
        </span>
        <span className="font-mono font-bold text-white">
          Dipilih: {value.length}/{question.correctIndices.length}
        </span>
      </div>
      {question.options.map((opt, idx) => {
        const isSelected = selectedSet.has(idx);
        const isCorrect = correctSet.has(idx);

        let containerClass =
          'border-white/[0.08] bg-[#121319] hover:border-white/25 hover:bg-[#1E2029]';
        if (locked) {
          if (isCorrect && isSelected) {
            containerClass = 'border-emerald-400/70 bg-emerald-500/15';
          } else if (isCorrect && !isSelected) {
            containerClass = 'border-emerald-400/50 border-dashed bg-emerald-500/10';
          } else if (!isCorrect && isSelected) {
            containerClass = 'border-rose-400/70 bg-rose-500/15';
          } else {
            containerClass = 'border-white/[0.05] bg-[#101116] opacity-60';
          }
        } else if (isSelected) {
          containerClass = 'bg-[#1E2029]';
        }

        return (
          <button
            key={idx}
            type="button"
            disabled={locked}
            onClick={() => toggle(idx)}
            style={!locked && isSelected ? { borderColor: accentHex } : undefined}
            className={`w-full text-left flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${containerClass} ${
              locked ? 'cursor-default' : 'cursor-pointer'
            }`}
          >
            <span
              style={!locked && isSelected ? { backgroundColor: '#F59E0B', borderColor: '#F59E0B' } : undefined}
              className={`shrink-0 w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 ${
                locked && isCorrect
                  ? 'bg-emerald-400 border-emerald-400 text-[#0D0E12]'
                  : locked && isSelected && !isCorrect
                  ? 'bg-rose-500 border-rose-500 text-white'
                  : isSelected
                  ? 'text-[#0D0E12]'
                  : 'border-white/25 bg-[#181920]'
              }`}
            >
              {(isSelected || (locked && isCorrect)) && <Check className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />}
            </span>
            <span className="flex-1 text-sm leading-relaxed text-[#F4F5F8]">
              <MathText text={opt} />
            </span>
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
