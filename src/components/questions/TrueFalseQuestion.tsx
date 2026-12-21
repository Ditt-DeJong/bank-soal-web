import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { TrueFalseQuestion as TrueFalseType } from '../../types/quiz';
import { playSelect } from '../../utils/sound';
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
      <div className="rounded-2xl border border-white/[0.08] bg-[#121319] p-4 text-sm leading-relaxed text-[#F4F5F8] font-medium">
        <MathText text={question.statement} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        {choices.map((c) => {
          const isSelected = value === c.val;
          const isCorrect = question.correctAnswer === c.val;

          let cls =
            'border-white/[0.08] bg-[#121319] hover:border-white/25 hover:bg-[#1E2029] text-white';
          if (locked) {
            if (isCorrect) cls = 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200';
            else if (isSelected && !isCorrect) cls = 'border-rose-400/70 bg-rose-500/15 text-rose-200';
            else cls = 'border-white/[0.06] bg-[#101116] text-[#8E95A6]';
          } else if (isSelected) {
            cls = 'text-[#0D0E12] font-bold';
          }

          return (
            <button
              key={String(c.val)}
              type="button"
              disabled={locked}
              onClick={() => {
                playSelect();
                onChange(c.val);
              }}
              style={
                !locked && isSelected
                  ? { backgroundColor: '#F59E0B', borderColor: '#F59E0B' }
                  : undefined
              }
              className={`min-h-[48px] rounded-xl border px-4 py-3.5 font-bold text-sm flex items-center justify-center gap-2 transition-colors ${cls}`}
            >
              <span>{c.label}</span>
              {locked && isCorrect && <CheckCircle className="w-4 h-4 text-emerald-400" weight="fill" aria-hidden="true" />}
              {locked && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400" weight="fill" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
