import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { FillBlankQuestion as FillBlankType } from '../../types/quiz';
import { checkBlankAnswer } from '../../utils/grading';
import { MathText } from '../MathText';

interface Props {
  question: FillBlankType;
  value: string[] | undefined;
  onChange: (val: string[]) => void;
  mode: 'interactive' | 'review' | 'example';
}

export function FillBlankQuestion({ question, value = [], onChange, mode }: Props) {
  const locked = mode !== 'interactive';

  const handleChange = (idx: number, raw: string) => {
    const next = question.blanks.map((_, i) => (i === idx ? raw : value[i] ?? ''));
    onChange(next);
  };

  return (
    <div className="space-y-3.5">
      {question.blanks.map((blank, idx) => {
        const current = value[idx] ?? '';
        const ok = locked ? checkBlankAnswer(blank, current) : false;

        return (
          <div key={idx} className="space-y-1.5">
            {blank.label && (
              <label
                htmlFor={`blank-${question.id}-${idx}`}
                className="block text-xs font-semibold text-[#A1A8B8]"
              >
                <MathText text={blank.label} />
              </label>
            )}
            <div
              className={`flex items-center rounded-xl border bg-[#121319] overflow-hidden transition-colors ${
                locked
                  ? ok
                    ? 'border-emerald-400/70 bg-emerald-500/10'
                    : 'border-rose-400/70 bg-rose-500/10'
                  : 'border-white/15 focus-within:border-[#F59E0B] focus-within:ring-2 focus-within:ring-[#F59E0B]/40'
              }`}
            >
              {blank.prefix && (
                <span className="px-3.5 py-2.5 bg-[#1B1D26] border-r border-white/[0.08] text-xs font-mono font-bold text-[#E5E7EB]">
                  {blank.prefix}
                </span>
              )}
              <input
                id={`blank-${question.id}-${idx}`}
                type="text"
                disabled={locked}
                value={current}
                onChange={(e) => handleChange(idx, e.target.value)}
                placeholder={blank.placeholder ?? 'Ketik jawaban Anda...'}
                aria-label={blank.label ? undefined : `Isian ${idx + 1}`}
                style={{ outline: 'none' }}
                className="flex-1 min-h-[44px] px-3.5 py-2.5 text-sm font-mono bg-transparent text-[#F4F5F8] placeholder:text-[#8E95A6]"
              />
              {blank.suffix && (
                <span className="px-3.5 py-2.5 bg-[#1B1D26] border-l border-white/[0.08] text-xs font-mono font-bold text-[#E5E7EB]">
                  {blank.suffix}
                </span>
              )}
              {locked && (
                <span className="pr-3">
                  {ok ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400" weight="fill" aria-hidden="true" />
                  )}
                </span>
              )}
            </div>
            {locked && !ok && (
              <p className="text-xs text-emerald-300 font-medium">
                Kunci jawaban:{' '}
                <span className="font-mono font-bold text-emerald-200">
                  {blank.prefix ? `${blank.prefix} ` : ''}
                  {blank.acceptedAnswers[0]}
                  {blank.suffix ? ` ${blank.suffix}` : ''}
                </span>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
