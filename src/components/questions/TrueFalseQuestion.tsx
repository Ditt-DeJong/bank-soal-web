import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { TrueFalseQuestion as TrueFalseType } from '../../types/quiz';
import { MathText } from '../MathText';

interface Props {
  question: TrueFalseType;
  value: boolean | undefined;
  onChange: (val: boolean) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
}

export function TrueFalseQuestion({ question, value, onChange, mode, accentHex: _accentHex }: Props) {
  const locked = mode !== 'interactive';

  const choices: { label: string; val: boolean }[] = [
    { label: 'Benar', val: true },
    { label: 'Salah', val: false },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[#D5E6F3] bg-[#F4FAFF] p-4 text-sm sm:text-[15px] leading-relaxed text-[#102A43] font-medium">
        <MathText text={question.statement} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {choices.map((c) => {
          const isSelected = value === c.val;
          const isCorrect = question.correctAnswer === c.val;

          let cls =
            'border-[#BFD4E6] bg-white hover:border-[#145399] hover:bg-[#F4FAFF] text-[#102A43]';
          if (locked) {
            if (isCorrect) cls = 'border-[#059669] bg-[#ECFDF5] text-[#065F46]';
            else if (isSelected && !isCorrect) cls = 'border-[#E11D48] bg-[#FFF1F2] text-[#9F1239]';
            else cls = 'border-[#E2ECF4] bg-[#F8FBFF] text-[#64748B]';
          } else if (isSelected) {
            cls = 'border-[#145399] bg-[#145399] text-white';
          }

          return (
            <button
              key={String(c.val)}
              type="button"
              disabled={locked}
              onClick={() => onChange(c.val)}
              className={`min-h-[50px] rounded-2xl border px-4 py-3.5 font-bold text-sm flex items-center justify-center gap-2 transition-colors ${cls}`}
            >
              <span>{c.label}</span>
              {locked && isCorrect && <CheckCircle className="w-4 h-4 text-[#059669]" weight="fill" aria-hidden="true" />}
              {locked && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-[#E11D48]" weight="fill" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
