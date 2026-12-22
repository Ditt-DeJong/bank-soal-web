import { useMemo, useState } from 'react';
import { CheckCircle, Link, LinkBreak, XCircle } from '@phosphor-icons/react';
import type { MatchingQuestion as MatchingType } from '../../types/quiz';
import { deterministicShuffleIndices } from '../../utils/sessionBuilder';
import { MathText } from '../MathText';

interface Props {
  question: MatchingType;
  value: Record<number, number> | undefined;
  onChange: (val: Record<number, number>) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
}

const PAIR_COLORS = [
  'bg-[#E0F2FE] text-[#075985] border-[#7DD3FC]',
  'bg-[#D1FAE5] text-[#065F46] border-[#6EE7B7]',
  'bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]',
  'bg-[#FFE4E6] text-[#9F1239] border-[#FDA4AF]',
  'bg-[#EDE9FE] text-[#5B21B6] border-[#C4B5FD]',
  'bg-[#CCFBF1] text-[#115E59] border-[#5EEAD4]',
];

export function MatchingQuestion({ question, value = {}, onChange, mode, accentHex: _accentHex }: Props) {
  const locked = mode !== 'interactive';
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);

  const rightOrder = useMemo(
    () => deterministicShuffleIndices(question.pairs.length, question.id),
    [question.id, question.pairs.length],
  );

  const rightToLeft = new Map<number, number>();
  Object.entries(value).forEach(([lStr, rIdx]) => {
    rightToLeft.set(rIdx, Number(lStr));
  });

  const handleLeftClick = (leftIdx: number) => {
    if (locked) return;
    if (selectedLeft === leftIdx) {
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(leftIdx);
  };

  const handleRightClick = (rightOrigIdx: number) => {
    if (locked) return;
    if (selectedLeft === null) {
      const existingLeft = rightToLeft.get(rightOrigIdx);
      if (existingLeft !== undefined) {
        const next = { ...value };
        delete next[existingLeft];
        onChange(next);
      }
      return;
    }

    const next = { ...value };
    const prevLeft = rightToLeft.get(rightOrigIdx);
    if (prevLeft !== undefined) {
      delete next[prevLeft];
    }
    next[selectedLeft] = rightOrigIdx;
    onChange(next);

    const nextUnpaired = question.pairs.findIndex((_, i) => i !== selectedLeft && next[i] === undefined);
    setSelectedLeft(nextUnpaired === -1 ? null : nextUnpaired);
  };

  const clearPair = (leftIdx: number) => {
    if (locked) return;
    const next = { ...value };
    delete next[leftIdx];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {!locked && (
        <p className="text-xs text-[#486581]">
          Klik satu item di <strong className="text-[#102A43]">Kolom Kiri</strong>, lalu klik pasangannya di{' '}
          <strong className="text-[#102A43]">Kolom Kanan</strong>.
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2.5 min-w-0">
          <div className="text-xs font-mono font-semibold text-[#486581]">Kolom Kiri</div>
          {question.pairs.map((pair, leftIdx) => {
            const matchedRightOrig = value[leftIdx];
            const isPaired = matchedRightOrig !== undefined;
            const isSelected = selectedLeft === leftIdx;
            const isCorrect = matchedRightOrig === leftIdx;
            const colorCls = PAIR_COLORS[leftIdx % PAIR_COLORS.length];

            return (
              <div
                key={leftIdx}
                className={`rounded-2xl border p-3.5 transition-colors flex items-start justify-between gap-2 min-w-0 ${
                  locked
                    ? isCorrect
                      ? 'border-[#059669] bg-[#ECFDF5]'
                      : 'border-[#E11D48] bg-[#FFF1F2]'
                    : isSelected
                    ? 'border-[#145399] bg-[#EBF5FF] ring-1 ring-[#145399]/30'
                    : 'border-[#BFD4E6] bg-white'
                }`}
              >
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => handleLeftClick(leftIdx)}
                  className={`flex-1 min-w-0 min-h-[44px] text-left flex items-start gap-2.5 overflow-x-auto ${locked ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span className={`shrink-0 px-2 py-0.5 rounded-lg border text-xs font-mono font-bold ${colorCls}`}>
                    {leftIdx + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm text-[#102A43] leading-snug break-words">
                    <MathText text={pair.left} />
                  </span>
                </button>
                {!locked && isPaired && (
                  <button
                    type="button"
                    onClick={() => clearPair(leftIdx)}
                    aria-label={`Lepas pasangan ${leftIdx + 1}`}
                    title="Lepas pasangan"
                    className="w-11 h-11 rounded-xl text-[#486581] hover:text-[#102A43] hover:bg-[#F4FAFF] inline-flex items-center justify-center shrink-0"
                  >
                    <LinkBreak className="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                )}
                {locked && (
                  isCorrect ? (
                    <CheckCircle className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
                  )
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-2.5 min-w-0">
          <div className="text-xs font-mono font-semibold text-[#486581]">Kolom Kanan</div>
          {rightOrder.map((origIdx) => {
            const pair = question.pairs[origIdx];
            const pairedLeft = rightToLeft.get(origIdx);
            const isPaired = pairedLeft !== undefined;
            const colorCls = isPaired ? PAIR_COLORS[pairedLeft % PAIR_COLORS.length] : '';

            return (
              <button
                key={origIdx}
                type="button"
                disabled={locked}
                onClick={() => handleRightClick(origIdx)}
                className={`w-full min-w-0 min-h-[52px] text-left rounded-2xl border p-3.5 transition-colors flex items-start justify-between gap-2 ${
                  locked
                    ? pairedLeft === origIdx
                      ? 'border-[#059669] bg-[#ECFDF5]'
                      : 'border-[#E11D48] bg-[#FFF1F2]'
                    : selectedLeft !== null
                    ? 'border-[#8EB3D1] bg-white hover:border-[#145399] hover:bg-[#F4FAFF] cursor-pointer'
                    : isPaired
                    ? 'border-[#8EB3D1] bg-[#F4FAFF] cursor-pointer'
                    : 'border-[#BFD4E6] bg-white'
                }`}
              >
                <span className="min-w-0 text-sm text-[#102A43] leading-snug flex-1 break-words">
                  <MathText text={pair.right} />
                </span>
                {isPaired ? (
                  <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs font-mono font-bold ${colorCls}`}>
                    <Link className="w-3 h-3" weight="bold" aria-hidden="true" />
                    {pairedLeft + 1}
                  </span>
                ) : (
                  <span className="shrink-0 text-[11px] font-mono text-[#486581]">
                    {selectedLeft !== null ? 'Pilih' : 'Kosong'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {locked && mode === 'review' && (
        <div className="rounded-2xl border border-[#D5E6F3] bg-[#F4FAFF] p-3.5 text-xs space-y-1.5">
          <p className="font-mono font-bold text-[#102A43]">Pasangan yang Benar:</p>
          {question.pairs.map((p, i) => (
            <div key={i} className="text-[#334E68] flex gap-2">
              <span className="font-mono font-bold text-[#102A43]">{i + 1}.</span>
              <span>
                <MathText text={p.left} /> → <strong className="text-[#102A43]"><MathText text={p.right} /></strong>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
