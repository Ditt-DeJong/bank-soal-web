import { Check, CheckCircle, XCircle } from '@phosphor-icons/react';
import type { MultiSelectQuestion as MultiSelectType } from '../../types/quiz';
import { MathText } from '../MathText';

interface Props {
  question: MultiSelectType;
  value: number[] | undefined;
  onChange: (val: number[]) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
}

export function MultiSelectQuestion({ question, value = [], onChange, mode, accentHex: _accentHex }: Props) {
  const locked = mode !== 'interactive';
  const selectedSet = new Set(value);
  const correctSet = new Set(question.correctIndices);

  const toggle = (idx: number) => {
    if (locked) return;
    const next = new Set(selectedSet);
    if (next.has(idx)) next.delete(idx);
    else next.add(idx);
    onChange(Array.from(next).sort((a, b) => a - b));
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-[#486581] font-medium">
          Pilih semua jawaban yang tepat ({question.correctIndices.length} pilihan benar).
        </span>
        <span className="font-mono font-semibold text-[#102A43] tabular-nums">
          Dipilih: {value.length}/{question.correctIndices.length}
        </span>
      </div>
      {question.options.map((opt, idx) => {
        const isSelected = selectedSet.has(idx);
        const isCorrect = correctSet.has(idx);

        let containerClass = 'border-[#BFD4E6] bg-white hover:border-[#145399] hover:bg-[#F4FAFF]';
        let boxClass = 'border-[#8EB3D1] bg-[#F4FAFF] text-white';

        if (locked) {
          if (isCorrect && isSelected) {
            containerClass = 'border-[#059669] bg-[#ECFDF5]';
            boxClass = 'bg-[#059669] border-[#059669] text-white';
          } else if (isCorrect && !isSelected) {
            containerClass = 'border-[#059669] border-dashed bg-[#ECFDF5]';
            boxClass = 'bg-[#059669] border-[#059669] text-white';
          } else if (!isCorrect && isSelected) {
            containerClass = 'border-[#E11D48] bg-[#FFF1F2]';
            boxClass = 'bg-[#E11D48] border-[#E11D48] text-white';
          } else {
            containerClass = 'border-[#E2ECF4] bg-[#F8FBFF] opacity-70';
          }
        } else if (isSelected) {
          containerClass = 'border-[#145399] bg-[#EBF5FF] ring-1 ring-[#145399]/25';
          boxClass = 'bg-[#145399] border-[#145399] text-white';
        }

        return (
          <button
            key={idx}
            type="button"
            disabled={locked}
            onClick={() => toggle(idx)}
            className={`w-full min-h-[50px] text-left flex items-start gap-3.5 rounded-2xl border p-4 transition-colors ${containerClass} ${
              locked ? 'cursor-default' : 'cursor-pointer'
            }`}
          >
            <span className={`shrink-0 w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 ${boxClass}`}>
              {(isSelected || (locked && isCorrect)) && <Check className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />}
            </span>
            <span className="flex-1 text-sm sm:text-[15px] leading-relaxed text-[#102A43]">
              <MathText text={opt} />
            </span>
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
