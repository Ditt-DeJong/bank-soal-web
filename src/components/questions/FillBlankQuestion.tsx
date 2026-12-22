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
                className="block text-xs font-semibold text-[#334E68]"
              >
                <MathText text={blank.label} />
              </label>
            )}
            <div
              className={`flex items-center rounded-xl border bg-white overflow-hidden transition-colors ${
                locked
                  ? ok
                    ? 'border-[#059669] bg-[#ECFDF5]'
                    : 'border-[#E11D48] bg-[#FFF1F2]'
                  : 'border-[#8EB3D1] focus-within:border-[#145399] focus-within:ring-2 focus-within:ring-[#145399]/25'
              }`}
            >
              {blank.prefix && (
                <span className="px-3.5 py-2.5 bg-[#E6F4FF] border-r border-[#C9DFEF] text-xs font-mono font-bold text-[#102A43]">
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
                className="flex-1 min-h-[46px] px-3.5 py-2.5 text-sm font-mono bg-transparent text-[#102A43] placeholder:text-[#627D98]"
              />
              {blank.suffix && (
                <span className="px-3.5 py-2.5 bg-[#E6F4FF] border-l border-[#C9DFEF] text-xs font-mono font-bold text-[#102A43]">
                  {blank.suffix}
                </span>
              )}
              {locked && (
                <span className="pr-3">
                  {ok ? (
                    <CheckCircle className="w-4 h-4 text-[#059669]" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#E11D48]" weight="fill" aria-hidden="true" />
                  )}
                </span>
              )}
            </div>
            {locked && !ok && (
              <p className="text-xs text-[#065F46] font-medium">
                Kunci jawaban:{' '}
                <span className="font-mono font-bold text-[#047857]">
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
