import { useEffect, useMemo } from 'react';
import { ArrowDown, ArrowUp, CheckCircle, XCircle } from '@phosphor-icons/react';
import type { OrderingQuestion as OrderingType } from '../../types/quiz';
import { deterministicShuffleIndices } from '../../utils/sessionBuilder';
import { playSelect } from '../../utils/sound';
import { MathText } from '../MathText';

interface Props {
  question: OrderingType;
  value: number[] | undefined;
  onChange: (val: number[]) => void;
  mode: 'interactive' | 'review' | 'example';
}

export function OrderingQuestion({ question, value, onChange, mode }: Props) {
  const locked = mode !== 'interactive';

  const initialOrder = useMemo(
    () => deterministicShuffleIndices(question.items.length, question.id),
    [question.id, question.items.length],
  );

  useEffect(() => {
    if (!locked && (!value || value.length !== question.items.length)) {
      onChange(initialOrder);
    }
  }, [locked, value, initialOrder, onChange, question.items.length]);

  const order = value && value.length === question.items.length ? value : initialOrder;

  const move = (pos: number, dir: -1 | 1) => {
    if (locked) return;
    const target = pos + dir;
    if (target < 0 || target >= order.length) return;
    playSelect();
    const next = [...order];
    [next[pos], next[target]] = [next[target], next[pos]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {!locked && (
        <p className="text-xs text-[#9EA3B0]">
          Gunakan tombol panah untuk menyusun urutan yang tepat dari atas ke bawah.
        </p>
      )}
      <div className="space-y-2">
        {order.map((origIdx, pos) => {
          const isRightSpot = origIdx === pos;
          return (
            <div
              key={`${origIdx}-${pos}`}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 transition-colors ${
                locked
                  ? isRightSpot
                    ? 'border-emerald-400/70 bg-emerald-500/15'
                    : 'border-rose-400/70 bg-rose-500/15'
                  : 'border-white/[0.08] bg-[#121319]'
              }`}
            >
              <span className="shrink-0 w-7 h-7 rounded-lg bg-[#1E2029] border border-white/10 text-xs font-mono font-bold text-white flex items-center justify-center">
                {pos + 1}
              </span>
              <span className="flex-1 text-sm text-[#F4F5F8]">
                <MathText text={question.items[origIdx]} />
              </span>
              {!locked ? (
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={pos === 0}
                    onClick={() => move(pos, -1)}
                    aria-label={`Naikkan urutan ${pos + 1}`}
                    className="w-11 h-11 rounded-xl border border-white/15 bg-[#1F222D] text-[#F4F5F8] hover:bg-[#2A2E3C] disabled:opacity-35 inline-flex items-center justify-center"
                    title="Naikkan"
                  >
                    <ArrowUp className="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={pos === order.length - 1}
                    onClick={() => move(pos, 1)}
                    aria-label={`Turunkan urutan ${pos + 1}`}
                    className="w-11 h-11 rounded-xl border border-white/15 bg-[#1F222D] text-[#F4F5F8] hover:bg-[#2A2E3C] disabled:opacity-35 inline-flex items-center justify-center"
                    title="Turunkan"
                  >
                    <ArrowDown className="w-4 h-4" weight="bold" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="shrink-0 flex items-center gap-1.5">
                  {!isRightSpot && (
                    <span className="text-[11px] font-mono text-rose-300">
                      (seharusnya #{origIdx + 1})
                    </span>
                  )}
                  {isRightSpot ? (
                    <CheckCircle className="w-4 h-4 text-emerald-400" weight="fill" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-400" weight="fill" aria-hidden="true" />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {mode === 'review' && order.some((orig, pos) => orig !== pos) && (
        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-3.5 text-xs space-y-1">
          <p className="font-mono font-bold uppercase tracking-wider text-emerald-300">Urutan yang Benar:</p>
          {question.items.map((item, i) => (
            <div key={i} className="text-[#F4F5F8]">
              <span className="font-mono font-bold mr-1.5 text-emerald-300">{i + 1}.</span>
              <MathText text={item} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
