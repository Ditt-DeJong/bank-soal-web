import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { TruthTableQuestion as TruthTableType } from '../../types/quiz';
import { playSelect } from '../../utils/sound';
import { MathText } from '../MathText';

interface Props {
  question: TruthTableType;
  value: string[] | undefined;
  onChange: (val: string[]) => void;
  mode: 'interactive' | 'review' | 'example';
  accentHex: string;
}

export function TruthTableQuestion({ question, value = [], onChange, mode, accentHex: _accentHex }: Props) {
  const locked = mode !== 'interactive';
  const [tVal, fVal] = question.valueLabels;

  const setCell = (rowIdx: number, chosen: string) => {
    if (locked) return;
    playSelect();
    const next = question.rows.map((_, i) => (i === rowIdx ? chosen : value[i] ?? ''));
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      {!locked && (
        <p className="text-xs text-[#9EA3B0]">
          Klik tombol <span className="font-mono font-bold text-white">{tVal}</span> atau{' '}
          <span className="font-mono font-bold text-white">{fVal}</span> pada tiap baris untuk melengkapi tabel.
        </p>
      )}
      <div className="rounded-2xl border border-white/[0.08] bg-[#121319] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#1B1D26] border-b border-white/[0.08]">
                {question.variables.map((v, i) => (
                  <th key={i} className="px-4 py-2.5 text-center font-mono font-bold text-[#9EA3B0]">
                    <MathText text={v} />
                  </th>
                ))}
                <th className="px-4 py-2.5 text-center font-mono font-bold text-white bg-white/[0.04]">
                  <MathText text={question.targetHeader} />
                </th>
                {locked && <th className="px-3 py-2.5 text-center text-xs font-semibold text-[#8C909E]">Status</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {question.rows.map((row, rIdx) => {
                const current = value[rIdx] ?? '';
                const isRight = current === row.expected;

                return (
                  <tr key={rIdx} className="hover:bg-white/[0.02]">
                    {row.inputs.map((inp, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-2.5 text-center font-mono font-semibold text-[#E5E7EB]"
                      >
                        {inp}
                      </td>
                    ))}
                    <td className="px-4 py-2 text-center bg-white/[0.02]">
                      <div className="inline-flex rounded-xl border border-white/10 bg-[#0D0E12] p-1 gap-1">
                        {[tVal, fVal].map((opt) => {
                          const active = current === opt;
                          const isExpectedOpt = row.expected === opt;
                          let btnCls = 'text-[#A1A8B8] hover:bg-white/10 hover:text-[#F4F5F8]';
                          let style: React.CSSProperties | undefined;

                          if (locked) {
                            if (isExpectedOpt) {
                              btnCls = 'bg-emerald-400 text-[#0D0E12]';
                            } else if (active && !isExpectedOpt) {
                              btnCls = 'bg-rose-500 text-white';
                            } else {
                              btnCls = 'text-[#8E95A6] opacity-55';
                            }
                          } else if (active) {
                            btnCls = 'bg-[#F59E0B] text-[#0D0E12]';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={locked}
                              onClick={() => setCell(rIdx, opt)}
                              style={style}
                              className={`min-w-[44px] h-9 rounded-lg font-mono text-xs font-bold transition-colors ${btnCls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    {locked && (
                      <td className="px-3 py-2 text-center">
                        {isRight ? (
                          <CheckCircle className="w-4 h-4 text-emerald-400 inline" weight="fill" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 inline" weight="fill" aria-hidden="true" />
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
