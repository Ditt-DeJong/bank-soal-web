import { Plus, Trash } from '@phosphor-icons/react';
import type { JournalEntryQuestion as JournalEntryType } from '../../types/quiz';
import { parseFlexibleNumber } from '../../utils/grading';

type RowItem = { side: 'debit' | 'credit'; account: string; amount: string };

interface Props {
  question: JournalEntryType;
  value: RowItem[] | undefined;
  onChange: (val: RowItem[]) => void;
  mode: 'interactive' | 'review' | 'example';
}

const DEFAULT_ROWS: RowItem[] = [
  { side: 'debit', account: '', amount: '' },
  { side: 'credit', account: '', amount: '' },
];

export function JournalEntryQuestion({ question, value, onChange, mode }: Props) {
  const locked = mode !== 'interactive';
  const rows = value && value.length > 0 ? value : DEFAULT_ROWS;
  const currency = question.currency ?? 'Rp';

  const updateRow = (idx: number, patch: Partial<RowItem>) => {
    const next = rows.map((r, i) => (i === idx ? { ...r, ...patch } : r));
    onChange(next);
  };

  const addRow = () => {
    onChange([...rows, { side: 'credit', account: '', amount: '' }]);
  };

  const removeRow = (idx: number) => {
    if (rows.length <= 2) return;
    onChange(rows.filter((_, i) => i !== idx));
  };

  const totalDebit = rows
    .filter((r) => r.side === 'debit')
    .reduce((acc, r) => acc + (parseFlexibleNumber(r.amount) ?? 0), 0);

  const totalCredit = rows
    .filter((r) => r.side === 'credit')
    .reduce((acc, r) => acc + (parseFlexibleNumber(r.amount) ?? 0), 0);

  const isBalanced = totalDebit > 0 && Math.abs(totalDebit - totalCredit) < 0.01;
  const formatNum = (n: number) => n.toLocaleString('id-ID');

  return (
    <div className="space-y-3">
      <div className="rounded-2xl border border-[#D5E6F3] bg-white overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#E6F4FF] border-b border-[#D5E6F3] text-xs font-mono font-bold text-[#334E68]">
                <th className="px-3 py-2.5 text-left w-28">Posisi</th>
                <th className="px-3 py-2.5 text-left">Nama Akun</th>
                <th className="px-3 py-2.5 text-right w-44">Nominal ({currency})</th>
                {!locked && <th className="px-2 py-2.5 w-11" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6F0F8]">
              {rows.map((row, idx) => (
                <tr key={idx} className={row.side === 'credit' ? 'bg-[#F8FBFF]' : 'bg-white'}>
                  <td className="px-3 py-2">
                    <select
                      disabled={locked}
                      aria-label={`Posisi baris ${idx + 1}`}
                      value={row.side}
                      onChange={(e) => updateRow(idx, { side: e.target.value as 'debit' | 'credit' })}
                      className="w-full min-h-[44px] rounded-lg border border-[#8EB3D1] bg-white px-2 py-1.5 text-xs font-bold text-[#102A43] focus:border-[#145399]"
                    >
                      <option value="debit">Debit</option>
                      <option value="credit">Kredit</option>
                    </select>
                  </td>
                  <td className={`px-3 py-2 ${row.side === 'credit' ? 'pl-7' : ''}`}>
                    <select
                      disabled={locked}
                      aria-label={`Nama akun baris ${idx + 1}`}
                      value={row.account}
                      onChange={(e) => updateRow(idx, { account: e.target.value })}
                      className="w-full min-h-[44px] rounded-lg border border-[#8EB3D1] bg-white px-2.5 py-1.5 text-sm text-[#102A43] focus:border-[#145399]"
                    >
                      <option value="">-- Pilih Akun --</option>
                      {question.availableAccounts.map((acc) => (
                        <option key={acc} value={acc}>
                          {acc}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      disabled={locked}
                      aria-label={`Nominal baris ${idx + 1}`}
                      value={row.amount}
                      onChange={(e) => updateRow(idx, { amount: e.target.value })}
                      placeholder="0"
                      className="w-full min-h-[44px] rounded-lg border border-[#8EB3D1] bg-white px-2.5 py-1.5 text-right text-sm font-mono tabular-nums text-[#102A43] placeholder:text-[#627D98] focus:border-[#145399]"
                    />
                  </td>
                  {!locked && (
                    <td className="px-2 py-2 text-center">
                      <button
                        type="button"
                        disabled={rows.length <= 2}
                        onClick={() => removeRow(idx)}
                        aria-label={`Hapus baris ${idx + 1}`}
                        className="w-11 h-11 rounded-xl text-[#486581] hover:text-[#BE123C] hover:bg-[#FFF1F2] disabled:opacity-35 inline-flex items-center justify-center"
                        title="Hapus baris"
                      >
                        <Trash className="w-4 h-4" weight="duotone" aria-hidden="true" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-3.5 py-2.5 bg-[#F4FAFF] border-t border-[#D5E6F3] flex flex-wrap items-center justify-between gap-2">
          {!locked ? (
            <button
              type="button"
              onClick={addRow}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-bold text-[#102A43] hover:bg-[#E6F4FF] px-3.5 py-1.5 rounded-full border border-[#8EB3D1] bg-white cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
              Tambah Baris
            </button>
          ) : (
            <span className="text-xs font-mono font-semibold text-[#486581]">Ringkasan Jurnal</span>
          )}

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tabular-nums">
            <span className="text-[#486581]">
              D: <strong className="text-[#102A43]">{currency} {formatNum(totalDebit)}</strong>
            </span>
            <span className="text-[#486581]">
              K: <strong className="text-[#102A43]">{currency} {formatNum(totalCredit)}</strong>
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-sans font-bold border ${
                isBalanced
                  ? 'bg-[#ECFDF5] text-[#065F46] border-[#6EE7B7]'
                  : 'bg-[#FFFBEB] text-[#92400E] border-[#FCD34D]'
              }`}
            >
              {isBalanced ? 'Seimbang' : 'Belum Seimbang'}
            </span>
          </div>
        </div>
      </div>

      {mode === 'review' && (
        <div className="rounded-2xl border border-[#6EE7B7] bg-[#ECFDF5] p-3.5 space-y-1.5">
          <p className="text-xs font-mono font-bold text-[#065F46]">
            Kunci Jurnal yang Benar
          </p>
          <div className="space-y-1 text-sm font-mono tabular-nums">
            {question.expectedEntries.map((e, i) => (
              <div
                key={i}
                className={`flex justify-between gap-4 ${
                  e.side === 'credit' ? 'pl-6 text-[#065F46]' : 'text-[#064E3B] font-semibold'
                }`}
              >
                <span>
                  ({e.side === 'debit' ? 'D' : 'K'}) {e.account}
                </span>
                <span>
                  {currency} {formatNum(e.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
