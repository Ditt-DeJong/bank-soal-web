import { CheckCircle, XCircle } from '@phosphor-icons/react';
import type { TruthTableQuestion as TruthTableType } from '../../types/quiz';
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
    const next = question.rows.map((_, i) => (i === rowIdx ? chosen : value[i] ?? ''));
    onChange(next);
  };

  return (
    <div className="space-y-2.5">
      {!locked && (
        <p className="text-xs text-[#486581]">
          Klik tombol <span className="font-mono font-bold text-[#102A43]">{tVal}</span> atau{' '}
          <span className="font-mono font-bold text-[#102A43]">{fVal}</span> pada tiap baris untuk melengkapi tabel.
        </p>
      )}
      <div className="rounded-2xl border border-[#D5E6F3] bg-white overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#E6F4FF] border-b border-[#D5E6F3]">
                {question.variables.map((v, i) => (
                  <th key={i} className="px-4 py-2.5 text-center font-mono font-bold text-[#334E68]">
                    <MathText text={v} />
                  </th>
                ))}
                <th className="px-4 py-2.5 text-center font-mono font-bold text-[#102A43] bg-[#D9ECFF]">
                  <MathText text={question.targetHeader} />
                </th>
                {locked && <th className="px-3 py-2.5 text-center text-xs font-semibold text-[#334E68]">Status</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6F0F8]">
              {question.rows.map((row, rIdx) => {
                const current = value[rIdx] ?? '';
                const isRight = current === row.expected;

                return (
                  <tr key={rIdx} className="hover:bg-[#F8FBFF]">
                    {row.inputs.map((inp, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-2.5 text-center font-mono font-semibold text-[#102A43]"
                      >
                        {inp}
                      </td>
                    ))}
                    <td className="px-4 py-2 text-center bg-[#F4FAFF]">
                      <div className="inline-flex rounded-xl border border-[#BFD4E6] bg-white p-1 gap-1">
                        {[tVal, fVal].map((opt) => {
                          const active = current === opt;
                          const isExpectedOpt = row.expected === opt;
                          let btnCls = 'text-[#334E68] hover:bg-[#E6F4FF] hover:text-[#102A43]';

                          if (locked) {
                            if (isExpectedOpt) {
                              btnCls = 'bg-[#059669] text-white';
                            } else if (active && !isExpectedOpt) {
                              btnCls = 'bg-[#E11D48] text-white';
                            } else {
                              btnCls = 'text-[#64748B] opacity-50';
                            }
                          } else if (active) {
                            btnCls = 'bg-[#145399] text-white';
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={locked}
                              onClick={() => setCell(rIdx, opt)}
                              className={`min-w-[44px] min-h-[40px] rounded-lg font-mono text-xs font-bold transition-colors ${btnCls}`}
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
                          <CheckCircle className="w-4 h-4 text-[#059669] inline" weight="fill" aria-hidden="true" />
                        ) : (
                          <XCircle className="w-4 h-4 text-[#E11D48] inline" weight="fill" aria-hidden="true" />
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
