import { useMemo, useState } from 'react';
import { CheckCircle, Link, LinkBreak, XCircle } from '@phosphor-icons/react';
import type { MatchingQuestion as MatchingType } from '../../types/quiz';
import { deterministicShuffleIndices } from '../../utils/sessionBuilder';
import { playSelect } from '../../utils/sound';
import { MathText } from '../MathText';

interface Props {
  question: MatchingType;
  value: Record<number, number> | undefined;
  onChange: (val: Record<number, number>) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
}

const PAIR_COLORS = [
  'bg-sky-500/20 text-sky-300 border-sky-400/50',
  'bg-emerald-500/20 text-emerald-300 border-emerald-400/50',
  'bg-amber-500/20 text-amber-300 border-amber-400/50',
  'bg-rose-500/20 text-rose-300 border-rose-400/50',
  'bg-violet-500/20 text-violet-300 border-violet-400/50',
  'bg-teal-500/20 text-teal-300 border-teal-400/50',
];

export function MatchingQuestion({ question, value = {}, onChange, mode, accentHex }: Props) {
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
    playSelect();
    if (selectedLeft === leftIdx) {
      setSelectedLeft(null);
      return;
    }
    setSelectedLeft(leftIdx);
  };

  const handleRightClick = (rightOrigIdx: number) => {
    if (locked) return;
    playSelect();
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
    playSelect();
    const next = { ...value };
    delete next[leftIdx];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {!locked && (
        <p className="text-xs text-[#9EA3B0]">
          Klik satu item di <strong className="text-white">Kolom Kiri</strong>, lalu klik pasangannya di <strong className="text-white">Kolom Kanan</strong>.
        </p>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2.5 min-w-0">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C909E]">Kolom Kiri</div>
          {question.pairs.map((pair, leftIdx) => {
            const matchedRightOrig = value[leftIdx];
            const isPaired = matchedRightOrig !== undefined;
            const isSelected = selectedLeft === leftIdx;
            const isCorrect = matchedRightOrig === leftIdx;
            const colorCls = PAIR_COLORS[leftIdx % PAIR_COLORS.length];

            return (
              <div
                key={leftIdx}
                className={`rounded-2xl border p-3.5 transition-all flex items-start justify-between gap-2 min-w-0 ${
                  locked
                    ? isCorrect
                      ? 'border-emerald-400/70 bg-emerald-500/15'
                      : 'border-rose-400/70 bg-rose-500/15'
                    : isSelected
                    ? 'bg-[#1E2029] ring-1'
                    : 'border-white/[0.08] bg-[#121319]'
                }`}
                style={!locked && isSelected ? { borderColor: accentHex, boxShadow: `0 0 0 1px ${accentHex}` } : undefined}
              >
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => handleLeftClick(leftIdx)}
                  className={`flex-1 min-w-0 text-left flex items-start gap-2.5 overflow-x-auto ${locked ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <span className={`shrink-0 px-2 py-0.5 rounded-lg border text-xs font-mono font-bold ${colorCls}`}>
                    {leftIdx + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm text-[#F4F5F8] leading-snug break-words">
                    <MathText text={pair.left} />
                  </span>
                </button>
                {!locked && isPaired && (
                  <button
                    type="button"
                    onClick={() => clearPair(leftIdx)}
                    aria-label={`Lepas pasangan ${leftIdx + 1}`}
                    title="Lepas pasangan"
                    className="w-9 h-9 rounded-lg text-[#A1A8B8] hover:text-[#F4F5F8] inline-flex items-center justify-center shrink-0"
                  >
                    <LinkBreak className="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                )}
                {locked && (
                  isCorrect ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" weight="fill" aria-hidden="true" />
                  )
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-2.5 min-w-0">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C909E]">Kolom Kanan</div>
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
                className={`w-full min-w-0 text-left rounded-2xl border p-3.5 transition-all flex items-start justify-between gap-2 ${
                  locked
                    ? pairedLeft === origIdx
                      ? 'border-emerald-400/70 bg-emerald-500/15'
                      : 'border-rose-400/70 bg-rose-500/15'
                    : selectedLeft !== null
                    ? 'border-white/20 bg-[#121319] hover:border-white/50 cursor-pointer'
                    : isPaired
                    ? 'border-white/20 bg-[#1A1B23] cursor-pointer'
                    : 'border-white/[0.08] bg-[#121319]'
                }`}
              >
                <span className="min-w-0 text-sm text-[#F4F5F8] leading-snug flex-1 break-words">
                  <MathText text={pair.right} />
                </span>
                {isPaired ? (
                  <span className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-xs font-mono font-bold ${colorCls}`}>
                    <Link className="w-3 h-3" weight="bold" aria-hidden="true" />
                    {pairedLeft + 1}
                  </span>
                ) : (
                  <span className="shrink-0 text-[11px] font-mono text-[#8E95A6]">
                    {selectedLeft !== null ? 'Pilih' : 'Kosong'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {locked && mode === 'review' && (
        <div className="rounded-2xl border border-white/[0.08] bg-[#121319] p-3.5 text-xs space-y-1.5">
          <p className="font-mono font-bold text-white uppercase tracking-wider">Pasangan yang Benar:</p>
          {question.pairs.map((p, i) => (
            <div key={i} className="text-[#D1D5DB] flex gap-2">
              <span className="font-mono font-bold text-white">{i + 1}.</span>
              <span>
                <MathText text={p.left} /> → <strong className="text-white"><MathText text={p.right} /></strong>
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
