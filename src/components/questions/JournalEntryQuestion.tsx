import { Plus, Trash } from '@phosphor-icons/react';
import type { JournalEntryQuestion as JournalEntryType } from '../../types/quiz';
import { parseFlexibleNumber } from '../../utils/grading';
import { playClick } from '../../utils/sound';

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
    playClick();
    onChange([...rows, { side: 'credit', account: '', amount: '' }]);
  };

  const removeRow = (idx: number) => {
    if (rows.length <= 2) return;
    playClick();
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
      <div className="rounded-2xl border border-white/[0.08] bg-[#121319] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#1B1D26] border-b border-white/[0.08] text-xs font-mono font-bold text-[#9EA3B0]">
                <th className="px-3 py-2.5 text-left w-28">Posisi</th>
                <th className="px-3 py-2.5 text-left">Nama Akun</th>
                <th className="px-3 py-2.5 text-right w-44">Nominal ({currency})</th>
                {!locked && <th className="px-2 py-2.5 w-10" />}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {rows.map((row, idx) => (
                <tr key={idx} className={row.side === 'credit' ? 'bg-white/[0.015]' : ''}>
                  <td className="px-3 py-2">
                    <select
                      disabled={locked}
                      aria-label={`Posisi baris ${idx + 1}`}
                      value={row.side}
                      onChange={(e) => updateRow(idx, { side: e.target.value as 'debit' | 'credit' })}
                      className="w-full min-h-[40px] rounded-lg border border-white/15 bg-[#0D0E12] px-2 py-1.5 text-xs font-bold text-[#F4F5F8] focus:border-[#F59E0B]"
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
                      className="w-full min-h-[40px] rounded-lg border border-white/15 bg-[#0D0E12] px-2.5 py-1.5 text-sm text-[#F4F5F8] focus:border-[#F59E0B]"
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
                      className="w-full min-h-[40px] rounded-lg border border-white/15 bg-[#0D0E12] px-2.5 py-1.5 text-right text-sm font-mono tabular-nums text-[#F4F5F8] placeholder:text-[#8E95A6] focus:border-[#F59E0B]"
                    />
                  </td>
                  {!locked && (
                    <td className="px-2 py-2 text-center">
                      <button
                        type="button"
                        disabled={rows.length <= 2}
                        onClick={() => removeRow(idx)}
                        aria-label={`Hapus baris ${idx + 1}`}
                        className="w-9 h-9 rounded-lg text-[#A1A8B8] hover:text-rose-400 disabled:opacity-35 inline-flex items-center justify-center"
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

        <div className="px-3.5 py-2.5 bg-[#1B1D26] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2">
          {!locked ? (
            <button
              type="button"
              onClick={addRow}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:bg-white/10 px-3 py-1.5 rounded-full border border-white/15 bg-[#121319] cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
              Tambah Baris
            </button>
          ) : (
            <span className="text-xs font-mono font-bold text-[#8C909E]">RINGKASAN JURNAL</span>
          )}

          <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
            <span className="text-[#9EA3B0]">
              D: <strong className="text-white">{currency} {formatNum(totalDebit)}</strong>
            </span>
            <span className="text-[#9EA3B0]">
              K: <strong className="text-white">{currency} {formatNum(totalCredit)}</strong>
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full font-sans font-bold ${
                isBalanced
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                  : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
              }`}
            >
              {isBalanced ? 'Seimbang' : 'Belum Seimbang'}
            </span>
          </div>
        </div>
      </div>

      {mode === 'review' && (
        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-3.5 space-y-1.5">
          <p className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
            Kunci Jurnal yang Benar
          </p>
          <div className="space-y-1 text-sm font-mono tabular-nums">
            {question.expectedEntries.map((e, i) => (
              <div
                key={i}
                className={`flex justify-between gap-4 ${
                  e.side === 'credit' ? 'pl-6 text-[#D1D5DB]' : 'text-white font-semibold'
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
