import type { Question, VisualSpec } from '../../types/quiz';

export const MAX_NUMBER_VARIANTS = 5;

export type VariantGenerator = (variantIndex: number, base: Question) => Question;

export function fmtIdInt(n: number): string {
  const neg = n < 0;
  const abs = Math.round(Math.abs(n));
  const formatted = String(abs).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return neg ? `-${formatted}` : formatted;
}

export function fmtIdDec(n: number, maxDec = 2): string {
  const rounded = Number(n.toFixed(maxDec));
  const neg = rounded < 0;
  const [intPart, decPart] = Math.abs(rounded).toString().split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const body = decPart ? `${formattedInt},${decPart}` : formattedInt;
  return neg ? `-${body}` : body;
}

export function fmtRp(n: number): string {
  return `Rp${fmtIdInt(n)}`;
}

export function fmtRpSpace(n: number): string {
  return `Rp ${fmtIdInt(n)}`;
}

export function fmtUsd(n: number, decimals = 0): string {
  if (decimals > 0) {
    const fixed = Math.abs(n).toFixed(decimals);
    const [intPart, decPart] = fixed.split('.');
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${n < 0 ? '-' : ''}USD ${formattedInt},${decPart}`;
  }
  return `${n < 0 ? '-' : ''}USD ${fmtIdInt(n)}`;
}

export function numAnswers(n: number, extras: string[] = []): string[] {
  const clean = Number.isInteger(n) ? String(n) : String(Number(n.toFixed(4)));
  const set = new Set<string>([clean]);
  if (Number.isInteger(n) && Math.abs(n) >= 1000) {
    set.add(fmtIdInt(n));
  } else if (!Number.isInteger(n)) {
    set.add(clean.replace('.', ','));
  }
  for (const ex of extras) {
    if (ex.trim()) set.add(ex.trim());
  }
  return Array.from(set);
}

function parseIdNumericToken(raw: string): { value: number; decimals: number } {
  const trimmed = raw.trim();
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(trimmed)) {
    const normalized = trimmed.replace(/\./g, '').replace(',', '.');
    const dec = trimmed.includes(',') ? trimmed.split(',')[1].length : 0;
    return { value: Number(normalized), decimals: dec };
  }
  if (/^\d+,\d+$/.test(trimmed)) {
    const dec = trimmed.split(',')[1].length;
    return { value: Number(trimmed.replace(',', '.')), decimals: dec };
  }
  return { value: Number(trimmed.replace(/\./g, '')), decimals: 0 };
}

function formatScaledToken(value: number, decimals: number): string {
  if (decimals > 0) {
    const rounded = Number(value.toFixed(decimals));
    const fixed = Math.abs(rounded).toFixed(decimals);
    const [intPart, decPart] = fixed.split('.');
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return `${rounded < 0 ? '-' : ''}${formattedInt},${decPart}`;
  }
  return fmtIdInt(Math.round(value));
}

function scaleCurrencyText(text: string, factor: number): string {
  // Skalakan nominal Rp (dengan/tanpa spasi) dan USD (dengan/tanpa tanda minus sebelum USD atau setelahnya).
  return text.replace(
    /(Rp\s?|USD\s?)(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)/g,
    (full, prefix: string, numStr: string) => {
      const { value, decimals } = parseIdNumericToken(numStr);
      if (!Number.isFinite(value)) return full;
      const scaled = value * factor;
      return `${prefix}${formatScaledToken(scaled, decimals)}`;
    },
  );
}

function isYearToken(s: string): boolean {
  const n = Number(s);
  return /^\d{4}$/.test(s) && n >= 1990 && n <= 2035;
}

function scaleBareNumericCell(cell: string, factor: number): string {
  const trimmed = cell.trim();
  // Jangan sentuh persentase, rasio, tahun, atau label teks campuran.
  if (trimmed.includes('%') || trimmed.includes('/') || trimmed.includes(':')) return cell;
  if (isYearToken(trimmed)) return cell;

  // Format angka murni opsional bertanda minus atau dalam kurung akuntansi: (1.200.000) atau -450
  const parenMatch = trimmed.match(/^\((\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)\)$/);
  if (parenMatch) {
    const { value, decimals } = parseIdNumericToken(parenMatch[1]);
    if (!Number.isFinite(value)) return cell;
    return `(${formatScaledToken(value * factor, decimals)})`;
  }

  const plainMatch = trimmed.match(/^(-?)(\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?)$/);
  if (plainMatch) {
    const sign = plainMatch[1] ? -1 : 1;
    const { value, decimals } = parseIdNumericToken(plainMatch[2]);
    if (!Number.isFinite(value) || value === 0) return cell;
    const scaled = value * factor;
    return `${sign < 0 ? '-' : ''}${formatScaledToken(scaled, decimals)}`;
  }

  return scaleCurrencyText(cell, factor);
}

function scaleVisual(
  visual: VisualSpec | undefined,
  factor: number,
  scaleBareTableNumbers: boolean,
): VisualSpec | undefined {
  if (!visual) return undefined;
  if (visual.kind === 'table') {
    return {
      ...visual,
      title: visual.title ? scaleCurrencyText(visual.title, factor) : undefined,
      rows: visual.rows.map((row) =>
        row.map((cell) =>
          scaleBareTableNumbers ? scaleBareNumericCell(cell, factor) : scaleCurrencyText(cell, factor),
        ),
      ),
    };
  }
  if (visual.kind === 'quote') {
    return {
      ...visual,
      text: scaleCurrencyText(visual.text, factor),
    };
  }
  return visual;
}

export interface ScaleMonetaryOptions {
  /** Indeks blank fill-blank yang ikut diskalakan. Default: seluruh blank mode 'number'. */
  scaleBlankIndices?: number[];
  /** Ikut menskalakan angka murni pada sel tabel visual (kecuali tahun/persentase). */
  scaleBareTableNumbers?: boolean;
  /** Fungsi tambahan opsional untuk mengubah angka non-mata uang (misalnya nilai dalam prompt). */
  transformText?: (text: string, factor: number) => string;
  /** Jumlah desimal pembulatan untuk expectedEntries & blank number. Default: 0 (bilangan bulat). */
  numberDecimals?: number;
}

/**
 * Menskalakan soal akuntansi/moneter secara linear dan konsisten pada prompt,
 * visual tabel, opsi/isian/jurnal, serta pembahasan.
 */
export function scaleMonetaryQuestion(
  base: Question,
  factor: number,
  opts: ScaleMonetaryOptions = {},
): Question {
  const decimals = opts.numberDecimals ?? 0;
  const applyText = (t: string) => {
    const step1 = scaleCurrencyText(t, factor);
    return opts.transformText ? opts.transformText(step1, factor) : step1;
  };

  const roundVal = (n: number) =>
    decimals > 0 ? Number((n * factor).toFixed(decimals)) : Math.round(n * factor);

  const common = {
    ...base,
    instruction: applyText(base.instruction),
    prompt: applyText(base.prompt),
    explanation: applyText(base.explanation),
    visual: scaleVisual(base.visual, factor, Boolean(opts.scaleBareTableNumbers)),
  };

  if (base.type === 'mcq') {
    return {
      ...common,
      type: 'mcq',
      options: base.options.map((o) => applyText(o)),
      correctIndex: base.correctIndex,
    };
  }

  if (base.type === 'journal-entry') {
    return {
      ...common,
      type: 'journal-entry',
      availableAccounts: base.availableAccounts,
      currency: base.currency,
      expectedEntries: base.expectedEntries.map((entry) => ({
        ...entry,
        amount: roundVal(entry.amount),
      })),
    };
  }

  if (base.type === 'fill-blank') {
    return {
      ...common,
      type: 'fill-blank',
      blanks: base.blanks.map((blank, idx) => {
        const shouldScale = opts.scaleBlankIndices
          ? opts.scaleBlankIndices.includes(idx)
          : blank.mode === 'number';
        if (!shouldScale) return blank;
        const primary = blank.acceptedAnswers[0] ?? '';
        const parsed = Number(primary.replace(',', '.'));
        if (!Number.isFinite(parsed)) return blank;
        const isDecimalBlank = primary.includes('.') || primary.includes(',');
        const effDecimals = decimals > 0 ? decimals : isDecimalBlank ? 2 : 0;
        const scaled =
          effDecimals > 0 ? Number((parsed * factor).toFixed(effDecimals)) : Math.round(parsed * factor);
        return {
          ...blank,
          acceptedAnswers: numAnswers(scaled),
        };
      }),
    };
  }

  return common as Question;
}
