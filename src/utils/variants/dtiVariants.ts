import type { FillBlankQuestion, McqQuestion, Question } from '../../types/quiz';
import { fmtIdDec, fmtIdInt, numAnswers, type VariantGenerator } from './helpers';

function pickParam<T>(params: readonly T[], variantIndex: number): T {
  const len = params.length;
  const idx = (((variantIndex - 1) % len) + len) % len;
  return params[idx];
}

function buildMcqOptions(
  correct: string,
  wrongs: readonly [string, string, string],
  correctIndex: number,
): string[] {
  const opts: string[] = [];
  let wIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctIndex) {
      opts.push(correct);
    } else {
      opts.push(wrongs[wIdx]);
      wIdx++;
    }
  }
  return opts;
}

function formatSciFromMillions(totalMillions: number): string {
  const expBase = 6;
  const digits = String(Math.round(totalMillions));
  const extraExp = digits.length - 1;
  const exp = expBase + extraExp;
  const trimmed = digits.slice(1).replace(/0+$/, '');
  const mantissa = trimmed.length > 0 ? `${digits[0]}{,}${trimmed}` : digits[0];
  return `${mantissa} \\times 10^{${exp}}`;
}

function pow2SumTerms(n: number): string {
  const bin = n.toString(2);
  const terms: string[] = [];
  for (let i = 0; i < bin.length; i++) {
    if (bin[i] === '1') {
      terms.push(String(2 ** (bin.length - 1 - i)));
    }
  }
  return terms.join(' + ');
}

function positionalPowExpansion(rawDigits: string, base: 2 | 8 | 16): {
  symbolic: string;
  values: string;
  decimal: number;
} {
  const digits = rawDigits.toUpperCase();
  const decimal = parseInt(digits, base);
  const len = digits.length;
  const symParts: string[] = [];
  const valParts: string[] = [];

  for (let i = 0; i < len; i++) {
    const d = parseInt(digits[i], base);
    const power = len - 1 - i;
    const weight = base ** power;
    if (base === 16) {
      symParts.push(power === 0 ? String(d) : `${d}(${weight})`);
    } else {
      symParts.push(`${d}(${base}^${power})`);
    }
    valParts.push(fmtIdInt(d * weight));
  }

  return {
    symbolic: symParts.join(' + '),
    values: valParts.join(' + '),
    decimal,
  };
}

function formatRatioLatex(n: number): string {
  const fixed = Number(n.toFixed(4));
  return String(fixed).replace('.', '{,}');
}

function pctNumAnswers(pct: number): string[] {
  return numAnswers(pct, [`${fmtIdDec(pct, 2)}%`, `${Number(pct.toFixed(2))}%`]);
}

// ============================================================================
// 1. dti-023: Processor clock frequency (MHz / GHz) -> total clock cycles
// ============================================================================
interface ClockParam {
  freqLatex: string;
  mhz: number;
  seconds: number;
  isGhz: boolean;
}

const dti023Params: readonly ClockParam[] = [
  { freqLatex: '400\\text{ MHz}', mhz: 400, seconds: 5, isGhz: false },
  { freqLatex: '1{,}5\\text{ GHz}', mhz: 1500, seconds: 2, isGhz: true },
  { freqLatex: '800\\text{ MHz}', mhz: 800, seconds: 3, isGhz: false },
  { freqLatex: '2{,}4\\text{ GHz}', mhz: 2400, seconds: 5, isGhz: true },
  { freqLatex: '350\\text{ MHz}', mhz: 350, seconds: 6, isGhz: false },
];

const genDti023: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const p = pickParam(dti023Params, variantIndex);
  const totalMillions = p.mhz * p.seconds;
  const unitNote = p.isGhz
    ? '$1\\text{ GHz} = 1.000\\text{ MHz}$ dan $1\\text{ MHz} = 1.000.000$ siklus per detik'
    : '$1\\text{ MHz} = 1.000.000$ siklus per detik';
  const convStep = p.isGhz
    ? `Konversi frekuensi: $${p.freqLatex} = ${fmtIdInt(p.mhz)}\\text{ MHz} = ${fmtIdInt(p.mhz)}\\text{ juta siklus/detik}$. `
    : '';
  const sci = formatSciFromMillions(totalMillions);

  return {
    ...q,
    prompt: `Diketahui ${unitNote}. Jika sebuah prosesor bekerja pada frekuensi system clock $${p.freqLatex}$, berapa juta siklus clock yang dihasilkan selama $${p.seconds}$ detik?`,
    blanks: [
      {
        ...q.blanks[0],
        acceptedAnswers: numAnswers(totalMillions),
      },
    ],
    explanation: `${convStep}Total siklus $= ${fmtIdInt(p.mhz)}\\text{ juta siklus/detik} \\times ${p.seconds}\\text{ detik} = ${fmtIdInt(totalMillions)}\\text{ juta siklus}$ (setara dengan $${sci}$ siklus clock).`,
  };
};

// ============================================================================
// 2. dti-036: 4-bit binary addition MCQ
// ============================================================================
interface BinAddParam {
  a: number;
  b: number;
  wrongOffsets: readonly [number, number, number];
  correctIndex: number;
}

const dti036Params: readonly BinAddParam[] = [
  { a: 9, b: 5, wrongOffsets: [-1, 1, 2], correctIndex: 1 },
  { a: 13, b: 7, wrongOffsets: [-2, -1, 1], correctIndex: 2 },
  { a: 12, b: 9, wrongOffsets: [-2, -1, 1], correctIndex: 0 },
  { a: 14, b: 11, wrongOffsets: [-2, -1, 1], correctIndex: 3 },
  { a: 15, b: 8, wrongOffsets: [-2, -1, 2], correctIndex: 1 },
];

const genDti036: VariantGenerator = (variantIndex, base) => {
  const q = base as McqQuestion;
  const p = pickParam(dti036Params, variantIndex);
  const aBin = p.a.toString(2).padStart(4, '0');
  const bBin = p.b.toString(2).padStart(4, '0');
  const sum = p.a + p.b;
  const sumBin = sum.toString(2);
  const wrongs: [string, string, string] = [
    `$${(sum + p.wrongOffsets[0]).toString(2)}_2$`,
    `$${(sum + p.wrongOffsets[1]).toString(2)}_2$`,
    `$${(sum + p.wrongOffsets[2]).toString(2)}_2$`,
  ];

  const aTerms = pow2SumTerms(p.a);
  const bTerms = pow2SumTerms(p.b);
  const sumTerms = pow2SumTerms(sum);
  const aDecText = aTerms.includes('+') ? `${aTerms} = ${p.a}` : `${p.a}`;
  const bDecText = bTerms.includes('+') ? `${bTerms} = ${p.b}` : `${p.b}`;
  const sumBinText = sumTerms.includes('+') ? `${sumTerms} = ${sumBin}_2` : `${sumBin}_2`;

  return {
    ...q,
    prompt: `Berapakah hasil penjumlahan biner $${aBin}_2 + ${bBin}_2$?`,
    options: buildMcqOptions(`$${sumBin}_2$`, wrongs, p.correctIndex),
    correctIndex: p.correctIndex,
    explanation: `Cek dalam desimal: $${aBin}_2 = ${aDecText}$ dan $${bBin}_2 = ${bDecText}$. Jumlahnya $${p.a} + ${p.b} = ${sum}_{10}$. Konversi kembali ke biner: $${sumBinText}$.`,
  };
};

// ============================================================================
// 3. dti-037: Decimal to Hexadecimal MCQ
// ============================================================================
interface DecToHexParam {
  dec: number;
  wrongOffsets: readonly [number, number];
  correctIndex: number;
}

const dti037Params: readonly DecToHexParam[] = [
  { dec: 158, wrongOffsets: [4, -4], correctIndex: 2 },
  { dec: 203, wrongOffsets: [4, -4], correctIndex: 1 },
  { dec: 218, wrongOffsets: [3, -5], correctIndex: 3 },
  { dec: 236, wrongOffsets: [3, -5], correctIndex: 0 },
  { dec: 245, wrongOffsets: [-4, -16], correctIndex: 2 },
];

const genDti037: VariantGenerator = (variantIndex, base) => {
  const q = base as McqQuestion;
  const p = pickParam(dti037Params, variantIndex);
  const qHex = Math.floor(p.dec / 16);
  const rHex = p.dec % 16;
  const correctHex = p.dec.toString(16).toUpperCase();
  const swappedHex = (rHex * 16 + qHex).toString(16).toUpperCase();
  const wrongA = (p.dec + p.wrongOffsets[0]).toString(16).toUpperCase();
  const wrongB = (p.dec + p.wrongOffsets[1]).toString(16).toUpperCase();

  const letterNotes: string[] = [];
  if (qHex >= 10) letterNotes.push(`$${qHex} = \\text{${qHex.toString(16).toUpperCase()}}$`);
  if (rHex >= 10 && rHex !== qHex) {
    letterNotes.push(`$${rHex} = \\text{${rHex.toString(16).toUpperCase()}}$`);
  }
  const hexNote =
    letterNotes.length > 0 ? `Dalam heksadesimal, ${letterNotes.join(' dan ')}, sehingga ` : 'Sehingga ';

  return {
    ...q,
    prompt: `Hasil konversi bilangan desimal $${p.dec}_{10}$ ke dalam basis heksadesimal adalah:`,
    options: buildMcqOptions(
      `$\\text{${correctHex}}_{16}$`,
      [`$\\text{${swappedHex}}_{16}$`, `$\\text{${wrongA}}_{16}$`, `$\\text{${wrongB}}_{16}$`],
      p.correctIndex,
    ),
    correctIndex: p.correctIndex,
    explanation: `Bagi $${p.dec}$ dengan $16$: $${p.dec} = ${qHex} \\times 16 + ${rHex}$. ${hexNote}hasilnya $\\text{${correctHex}}_{16}$.`,
  };
};

// ============================================================================
// 4. dti-038: Two binary -> decimal blanks (4-bit and 5-bit)
// ============================================================================
const dti038Params: readonly (readonly [string, string])[] = [
  ['1010', '10101'],
  ['1100', '11001'],
  ['1011', '10110'],
  ['1110', '11011'],
  ['1101', '11101'],
];

const genDti038: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [binA, binB] = pickParam(dti038Params, variantIndex);
  const expA = positionalPowExpansion(binA, 2);
  const expB = positionalPowExpansion(binB, 2);

  return {
    ...q,
    prompt: `Hitunglah nilai desimal dari bilangan biner berikut: (a) $${binA}_2$ dan (b) $${binB}_2$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Nilai desimal dari ${binA}_2`,
        acceptedAnswers: numAnswers(expA.decimal, [`${expA.decimal}_10`]),
      },
      {
        ...q.blanks[1],
        label: `Nilai desimal dari ${binB}_2`,
        acceptedAnswers: numAnswers(expB.decimal, [`${expB.decimal}_10`]),
      },
    ],
    explanation: `(a) $${binA}_2 = ${expA.symbolic} = ${expA.values} = ${expA.decimal}$. (b) $${binB}_2 = ${expB.symbolic} = ${expB.values} = ${expB.decimal}$.`,
  };
};

// ============================================================================
// 5. dti-039: Two binary -> decimal blanks (3-to-4-bit and 4-bit)
// ============================================================================
const dti039Params: readonly (readonly [string, string])[] = [
  ['110', '1010'],
  ['111', '1110'],
  ['100', '1011'],
  ['1000', '1111'],
  ['1001', '1100'],
];

const genDti039: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [binA, binB] = pickParam(dti039Params, variantIndex);
  const expA = positionalPowExpansion(binA, 2);
  const expB = positionalPowExpansion(binB, 2);

  return {
    ...q,
    prompt: `Hitunglah nilai desimal dari (a) $${binA}_2$ dan (b) $${binB}_2$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Nilai desimal dari ${binA}_2`,
        acceptedAnswers: numAnswers(expA.decimal, [`${expA.decimal}_10`]),
      },
      {
        ...q.blanks[1],
        label: `Nilai desimal dari ${binB}_2`,
        acceptedAnswers: numAnswers(expB.decimal, [`${expB.decimal}_10`]),
      },
    ],
    explanation: `(a) $${binA}_2 = ${expA.values} = ${expA.decimal}$. (b) $${binB}_2 = ${expB.values} = ${expB.decimal}$.`,
  };
};

// ============================================================================
// 6. dti-040: Two 4-digit octal -> decimal blanks
// ============================================================================
const dti040Params: readonly (readonly [string, string])[] = [
  ['1035', '1031'],
  ['1120', '1104'],
  ['1205', '1213'],
  ['1047', '1052'],
  ['2014', '2006'],
];

const genDti040: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [octA, octB] = pickParam(dti040Params, variantIndex);
  const expA = positionalPowExpansion(octA, 8);
  const expB = positionalPowExpansion(octB, 8);

  return {
    ...q,
    prompt: `Hitunglah nilai desimal dari (a) $${octA}_8$ dan (b) $${octB}_8$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Nilai desimal dari ${octA}_8`,
        acceptedAnswers: numAnswers(expA.decimal, [`${expA.decimal}_10`]),
      },
      {
        ...q.blanks[1],
        label: `Nilai desimal dari ${octB}_8`,
        acceptedAnswers: numAnswers(expB.decimal, [`${expB.decimal}_10`]),
      },
    ],
    explanation: `(a) $${octA}_8 = ${expA.symbolic} = ${expA.values} = ${fmtIdInt(expA.decimal)}$. (b) $${octB}_8 = ${expB.symbolic} = ${expB.values} = ${fmtIdInt(expB.decimal)}$.`,
  };
};

// ============================================================================
// 7. dti-041: Two octal -> decimal blanks (2-digit and 3-digit)
// ============================================================================
const dti041Params: readonly (readonly [string, string])[] = [
  ['36', '154'],
  ['53', '241'],
  ['62', '315'],
  ['74', '163'],
  ['47', '256'],
];

const genDti041: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [octA, octB] = pickParam(dti041Params, variantIndex);
  const expA = positionalPowExpansion(octA, 8);
  const expB = positionalPowExpansion(octB, 8);

  return {
    ...q,
    prompt: `Hitunglah nilai desimal dari (a) $${octA}_8$ dan (b) $${octB}_8$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Nilai desimal dari ${octA}_8`,
        acceptedAnswers: numAnswers(expA.decimal, [`${expA.decimal}_10`]),
      },
      {
        ...q.blanks[1],
        label: `Nilai desimal dari ${octB}_8`,
        acceptedAnswers: numAnswers(expB.decimal, [`${expB.decimal}_10`]),
      },
    ],
    explanation: `(a) $${octA}_8 = ${expA.symbolic} = ${expA.values} = ${expA.decimal}$. (b) $${octB}_8 = ${expB.symbolic} = ${expB.values} = ${expB.decimal}$.`,
  };
};

// ============================================================================
// 8. dti-042: One 2-digit hex + one 4-digit hex -> decimal blanks
// ============================================================================
const dti042Params: readonly (readonly [string, string])[] = [
  ['4C', 'A2B5'],
  ['7A', 'C1E3'],
  ['5F', 'B492'],
  ['8D', 'D0F6'],
  ['9B', 'E5A8'],
];

const genDti042: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [hexA, hexB] = pickParam(dti042Params, variantIndex);
  const expA = positionalPowExpansion(hexA, 16);
  const expB = positionalPowExpansion(hexB, 16);

  return {
    ...q,
    prompt: `Hitunglah nilai desimal dari (a) $\\text{${hexA}}_{16}$ dan (b) $\\text{${hexB}}_{16}$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Nilai desimal dari ${hexA}_16`,
        acceptedAnswers: numAnswers(expA.decimal, [`${expA.decimal}_10`]),
      },
      {
        ...q.blanks[1],
        label: `Nilai desimal dari ${hexB}_16`,
        acceptedAnswers: numAnswers(expB.decimal, [`${expB.decimal}_10`]),
      },
    ],
    explanation: `(a) $\\text{${hexA}}_{16} = ${expA.symbolic} = ${expA.values} = ${fmtIdInt(expA.decimal)}$. (b) $\\text{${hexB}}_{16} = ${expB.symbolic} = ${expB.values} = ${fmtIdInt(expB.decimal)}$.`,
  };
};

// ============================================================================
// 9. dti-043: 3-digit hex -> decimal blank + decimal -> binary text blank
// ============================================================================
const dti043Params: readonly (readonly [string, number])[] = [
  ['B27', 37],
  ['C1A', 54],
  ['9D3', 45],
  ['D0E', 58],
  ['8F6', 49],
];

const genDti043: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [hexA, decB] = pickParam(dti043Params, variantIndex);
  const expA = positionalPowExpansion(hexA, 16);
  const binB = decB.toString(2);

  return {
    ...q,
    prompt: `Tentukan: (a) nilai desimal dari $\\text{${hexA}}_{16}$, dan (b) bentuk biner dari $${decB}_{10}$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Desimal dari ${hexA}_16`,
        acceptedAnswers: numAnswers(expA.decimal, [`${expA.decimal}_10`]),
      },
      {
        ...q.blanks[1],
        label: `Biner dari ${decB}_10`,
        placeholder: `Mis. ${binB}`,
        acceptedAnswers: [binB, `${binB}_2`],
        mode: 'text',
      },
    ],
    explanation: `(a) $\\text{${hexA}}_{16} = ${expA.symbolic} = ${expA.values} = ${fmtIdInt(expA.decimal)}$. (b) $${decB} = ${pow2SumTerms(decB)} = ${binB}_2$.`,
  };
};

// ============================================================================
// 10. dti-044: Binary -> octal (3-bit grouping) + binary -> hex (4-bit grouping)
// ============================================================================
const dti044Params: readonly (readonly [string, string])[] = [
  ['110011', '10111100'],
  ['100111', '11101001'],
  ['111010', '10101111'],
  ['101100', '11001101'],
  ['110101', '11111010'],
];

const genDti044: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [binOct, binHex] = pickParam(dti044Params, variantIndex);
  const octHi = binOct.slice(0, 3);
  const octLo = binOct.slice(3, 6);
  const octVal = parseInt(binOct, 2).toString(8);

  const hexHi = binHex.slice(0, 4);
  const hexLo = binHex.slice(4, 8);
  const hexHiDec = parseInt(hexHi, 2);
  const hexLoDec = parseInt(hexLo, 2);
  const hexVal = parseInt(binHex, 2).toString(16).toUpperCase();
  const hexLower = hexVal.toLowerCase();

  return {
    ...q,
    prompt: `Gunakan pengelompokan 3 bit untuk mengubah $${binOct}_2$ ke oktal (basis 8), dan pengelompokan 4 bit untuk mengubah $${binHex}_2$ ke heksadesimal (basis 16).`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Oktal dari ${binOct}_2`,
        acceptedAnswers: [octVal, `${octVal}_8`],
        mode: 'text',
      },
      {
        ...q.blanks[1],
        label: `Heksadesimal dari ${binHex}_2`,
        acceptedAnswers: [hexVal, hexLower, `${hexVal}_16`, `${hexLower}_16`],
        mode: 'text',
      },
    ],
    explanation: `Untuk oktal: $(${octHi})_2(${octLo})_2 = ${octVal}_8$. Untuk heksadesimal: $(${hexHi})_2(${hexLo})_2 = ${hexHiDec}\\text{ dan }${hexLoDec} = \\text{${hexVal}}_{16}$.`,
  };
};

// ============================================================================
// 11. dti-089: Association rule Support % & Confidence % from N transactions
// ============================================================================
interface AssocSupportConfParam {
  nTotal: number;
  itemA: string;
  nA: number;
  itemB: string;
  nB: number;
  nAB: number;
}

const dti089Params: readonly AssocSupportConfParam[] = [
  { nTotal: 250, itemA: 'Kopi', nA: 100, itemB: 'Gula', nB: 125, nAB: 50 },
  { nTotal: 400, itemA: 'Mie Instan', nA: 160, itemB: 'Telur', nB: 220, nAB: 88 },
  { nTotal: 300, itemA: 'Buku Tulis', nA: 120, itemB: 'Pulpen', nB: 150, nAB: 84 },
  { nTotal: 500, itemA: 'Sabun', nA: 200, itemB: 'Sampo', nB: 250, nAB: 130 },
  { nTotal: 600, itemA: 'Teh', nA: 150, itemB: 'Biskuit', nB: 240, nAB: 96 },
];

const genDti089: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const p = pickParam(dti089Params, variantIndex);
  const supRatio = p.nAB / p.nTotal;
  const confRatio = p.nAB / p.nA;
  const supPct = Number((supRatio * 100).toFixed(2));
  const confPct = Number((confRatio * 100).toFixed(2));

  return {
    ...q,
    prompt: `Dari $${fmtIdInt(p.nTotal)}$ transaksi supermarket, diketahui $${fmtIdInt(p.nA)}$ transaksi membeli ${p.itemA} ($A$), $${fmtIdInt(p.nB)}$ transaksi membeli ${p.itemB} ($B$), dan $${fmtIdInt(p.nAB)}$ transaksi membeli ${p.itemA} sekaligus ${p.itemB} ($A \\cap B$). Hitunglah nilai $\\text{Support}(A \\to B)$ dan $\\text{Confidence}(A \\to B)$ dalam persen!`,
    blanks: [
      {
        ...q.blanks[0],
        acceptedAnswers: pctNumAnswers(supPct),
      },
      {
        ...q.blanks[1],
        acceptedAnswers: pctNumAnswers(confPct),
      },
    ],
    explanation: `$\\text{Support}(A \\to B) = \\frac{n(A \\cap B)}{N} = \\frac{${p.nAB}}{${p.nTotal}} = ${supRatio.toFixed(2).replace('.', '{,}')} = ${fmtIdDec(supPct, 2)}\\%$. Sedangkan $\\text{Confidence}(A \\to B) = \\frac{n(A \\cap B)}{n(A)} = \\frac{${p.nAB}}{${p.nA}} = ${confRatio.toFixed(2).replace('.', '{,}')} = ${fmtIdDec(confPct, 2)}\\%$.`,
  };
};

// ============================================================================
// 12. dti-090: Association rule Support %, Confidence %, and Lift Ratio
// ============================================================================
const dti090Params: readonly AssocSupportConfParam[] = [
  { nTotal: 400, itemA: 'Teh Tarik', nA: 160, itemB: 'Roti Bakar', nB: 200, nAB: 96 },
  { nTotal: 250, itemA: 'Matcha Latte', nA: 100, itemB: 'Donat', nB: 100, nAB: 70 },
  { nTotal: 600, itemA: 'Espresso', nA: 150, itemB: 'Cookie', nB: 300, nAB: 60 },
  { nTotal: 800, itemA: 'Cappuccino', nA: 200, itemB: 'Muffin', nB: 320, nAB: 128 },
  { nTotal: 1000, itemA: 'Americano', nA: 300, itemB: 'Sandwich', nB: 400, nAB: 120 },
];

const genDti090: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const p = pickParam(dti090Params, variantIndex);
  const supABRatio = p.nAB / p.nTotal;
  const confRatio = p.nAB / p.nA;
  const supBRatio = p.nB / p.nTotal;
  const supABPct = Number((supABRatio * 100).toFixed(2));
  const confPct = Number((confRatio * 100).toFixed(2));
  const supBPct = Number((supBRatio * 100).toFixed(2));
  const lift = Number((confRatio / supBRatio).toFixed(4));

  let liftNote = 'menunjukkan tidak ada asosiasi/saling independen karena Lift = 1';
  if (lift > 1) {
    liftNote = 'menunjukkan asosiasi positif karena Lift > 1';
  } else if (lift < 1) {
    liftNote = 'menunjukkan asosiasi negatif karena Lift < 1';
  }

  const liftExtras = Number.isInteger(lift) ? [`${lift}.0`, `${lift},0`] : [];

  return {
    ...q,
    prompt: `Pada $${fmtIdInt(p.nTotal)}$ struk transaksi kedai kopi, $${fmtIdInt(p.nA)}$ struk memuat ${p.itemA} ($A$), $${fmtIdInt(p.nB)}$ struk memuat ${p.itemB} ($B$), dan $${fmtIdInt(p.nAB)}$ struk memuat keduanya ($A \\cap B$). Hitunglah $\\text{Support}(A \\to B)$, $\\text{Confidence}(A \\to B)$, serta $\\text{Lift}(A \\to B)$!`,
    blanks: [
      {
        ...q.blanks[0],
        acceptedAnswers: pctNumAnswers(supABPct),
      },
      {
        ...q.blanks[1],
        acceptedAnswers: pctNumAnswers(confPct),
      },
      {
        ...q.blanks[2],
        acceptedAnswers: numAnswers(lift, liftExtras),
      },
    ],
    explanation: `$\\text{Support}(A \\to B) = \\frac{${p.nAB}}{${fmtIdInt(p.nTotal)}} = ${fmtIdDec(supABPct, 2)}\\%$. $\\text{Confidence}(A \\to B) = \\frac{${p.nAB}}{${fmtIdInt(p.nA)}} = ${fmtIdDec(confPct, 2)}\\%$. $\\text{Support}(B) = \\frac{${fmtIdInt(p.nB)}}{${fmtIdInt(p.nTotal)}} = ${fmtIdDec(supBPct, 2)}\\%$. Maka $\\text{Lift} = \\frac{${confRatio.toFixed(2).replace('.', '{,}')}}{${supBRatio.toFixed(2).replace('.', '{,}')}} = ${formatRatioLatex(lift)}$ (${liftNote}).`,
  };
};

// ============================================================================
// 13. dti-092: Given Support(A ∩ B) and Support(A), compute Confidence %
// ============================================================================
const dti092Params: readonly (readonly [number, number])[] = [
  [18, 36],
  [21, 30],
  [15, 60],
  [36, 48],
  [14, 35],
];

const genDti092: VariantGenerator = (variantIndex, base) => {
  const q = base as FillBlankQuestion;
  const [supAB, supA] = pickParam(dti092Params, variantIndex);
  const confRatio = supAB / supA;
  const confPct = Number((confRatio * 100).toFixed(2));

  return {
    ...q,
    prompt: `Diketahui $\\text{Support}(A \\cap B) = ${supAB}\\%$ dan $\\text{Support}(A) = ${supA}\\%$ pada sebuah dataset transaksi. Berapakah nilai $\\text{Confidence}(A \\to B)$ dalam persen?`,
    blanks: [
      {
        ...q.blanks[0],
        acceptedAnswers: pctNumAnswers(confPct),
      },
    ],
    explanation: `$\\text{Confidence}(A \\to B) = \\frac{\\text{Support}(A \\cap B)}{\\text{Support}(A)} = \\frac{${supAB}\\%}{${supA}\\%} = ${confRatio.toFixed(2).replace('.', '{,}')} = ${fmtIdDec(confPct, 2)}\\%$.`,
  };
};

export const dtiVariantMap: Record<string, VariantGenerator> = {
  'dti-023': genDti023,
  'dti-036': genDti036,
  'dti-037': genDti037,
  'dti-038': genDti038,
  'dti-039': genDti039,
  'dti-040': genDti040,
  'dti-041': genDti041,
  'dti-042': genDti042,
  'dti-043': genDti043,
  'dti-044': genDti044,
  'dti-089': genDti089,
  'dti-090': genDti090,
  'dti-092': genDti092,
};

export function generateDtiVariant(variantIndex: number, base: Question): Question {
  const gen = dtiVariantMap[base.id];
  return gen ? gen(variantIndex, base) : base;
}
