import type { LogicGateKind, LogicGateNode } from '../../types/quiz';
import { fmtIdInt, fmtRp, numAnswers, type VariantGenerator } from './helpers';

function pickVariant<T>(items: readonly T[], variantIndex: number): T {
  const n = items.length;
  const idx = (((variantIndex - 1) % n) + n) % n;
  return items[idx];
}

function formatSet(nums: readonly number[]): string {
  return `\\{${nums.join(', ')}\\}`;
}

function formatLinearTerm(coeff: number, variable: string, isLeading: boolean): string {
  if (coeff === 0) return '';
  if (isLeading) {
    if (coeff === 1) return variable;
    if (coeff === -1) return `-${variable}`;
    return `${coeff}${variable}`;
  }
  const abs = Math.abs(coeff);
  const mag = abs === 1 ? variable : `${abs}${variable}`;
  return coeff > 0 ? ` + ${mag}` : ` - ${mag}`;
}

function formatConstTerm(c: number): string {
  if (c === 0) return '';
  return c > 0 ? ` + ${c}` : ` - ${Math.abs(c)}`;
}

function formatLinearFactor(root: number): string {
  if (root === 0) return 'x';
  if (root > 0) return `(x - ${root})`;
  return `(x + ${Math.abs(root)})`;
}

function evalGate(gate: LogicGateKind, vals: number[]): number {
  const a = vals[0] ?? 0;
  const b = vals[1] ?? 0;
  switch (gate) {
    case 'NOT':
      return a === 1 ? 0 : 1;
    case 'AND':
      return vals.every((v) => v === 1) ? 1 : 0;
    case 'OR':
      return vals.some((v) => v === 1) ? 1 : 0;
    case 'NAND':
      return vals.every((v) => v === 1) ? 0 : 1;
    case 'NOR':
      return vals.some((v) => v === 1) ? 0 : 1;
    case 'XOR':
      return a !== b ? 1 : 0;
    case 'XNOR':
      return a === b ? 1 : 0;
  }
}

function describeGateStep(node: LogicGateNode, inputVals: number[], result: number): string {
  const args = inputVals.join(', ');
  if (node.gate === 'NAND') {
    const prod = inputVals.every((v) => v === 1) ? 1 : 0;
    return `\\text{NAND}(${args}) = \\overline{${inputVals.join(' \\cdot ')}} = \\overline{${prod}} = ${result}`;
  }
  if (node.gate === 'NOR') {
    const sum = inputVals.some((v) => v === 1) ? 1 : 0;
    return `\\text{NOR}(${args}) = \\overline{${inputVals.join(' + ')}} = \\overline{${sum}} = ${result}`;
  }
  return `\\text{${node.gate}}(${args}) = ${result}`;
}

// =========================================================================
// 1. matpem-029: Kardinalitas domain fungsi nilai kebenaran 2^n
// =========================================================================
const truthDomainVariants = [
  { n: 4, varList: 'p, q, r, s' },
  { n: 5, varList: 'p, q, r, s, t' },
  { n: 6, varList: 'p_1, p_2, p_3, p_4, p_5, p_6' },
  { n: 7, varList: 'p_1, p_2, \\dots, p_7' },
  { n: 8, varList: 'p_1, p_2, \\dots, p_8' },
] as const;

const genMatpem029: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const { n, varList } = pickVariant(truthDomainVariants, variantIndex);
  const total = 2 ** n;

  return {
    ...base,
    prompt: `Fungsi nilai kebenaran untuk proposisi majemuk dengan $n$ variabel dinyatakan sebagai $f: \\{B, S\\}^n \\to \\{B, S\\}$. Jika sebuah proposisi majemuk memuat $${n}$ variabel ($${varList}$), banyaknya pasangan/tupel kombinasi nilai kebenaran dalam domain $\\{B, S\\}^${n}$ adalah ...`,
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(total) } : blank,
    ),
    explanation: `Setiap variabel memiliki 2 kemungkinan nilai ($B$ atau $S$), sehingga untuk $n = ${n}$ variabel terdapat $2^${n} = ${total}$ tupel pada domain $\\{B, S\\}^${n}$.`,
  };
};

// =========================================================================
// 2. matpem-047: Evaluasi rangkaian gerbang logika dari base.visual
// =========================================================================
const logicGateInputVariants: readonly { x: 0 | 1; y: 0 | 1; z: 0 | 1 }[] = [
  { x: 1, y: 0, z: 0 },
  { x: 1, y: 1, z: 0 },
  { x: 0, y: 1, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: 0, y: 1, z: 1 },
];

const genMatpem047: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank' || base.visual?.kind !== 'logic-gate') return base;
  const inp = pickVariant(logicGateInputVariants, variantIndex);
  const visual = base.visual;
  const wireValues = new Map<string, number>([
    ['x', inp.x],
    ['y', inp.y],
    ['z', inp.z],
  ]);

  const steps: string[] = [];
  for (let i = 0; i < visual.nodes.length; i += 1) {
    const node = visual.nodes[i];
    const argVals = node.inputs.map((ref) => wireValues.get(ref) ?? 0);
    const out = evalGate(node.gate, argVals);
    wireValues.set(node.id, out);
    steps.push(`(${i + 1}) $${describeGateStep(node, argVals, out)}$`);
  }

  const outputName = visual.outputName ?? 'w';
  const result = wireValues.get(visual.outputId) ?? 0;

  return {
    ...base,
    prompt: `Jika diberikan masukan $x = ${inp.x}$, $y = ${inp.y}$, dan $z = ${inp.z}$, berapakah nilai keluaran $${outputName}$ pada rangkaian gerbang logika berikut?`,
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(result) } : blank,
    ),
    explanation: `Langkah evaluasi: ${steps.join('; ')}. Jadi $${outputName} = ${result}$.`,
  };
};

// =========================================================================
// 3. matpem-060: Persamaan kuadrat eksistensial dengan dua akar bulat
// =========================================================================
const quadraticRootVariants: readonly [number, number][] = [
  [2, 5],
  [4, 9],
  [-2, 6],
  [-5, -1],
  [1, 8],
];

const genMatpem060: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const [r1, r2] = pickVariant(quadraticRootVariants, variantIndex);
  const minRoot = Math.min(r1, r2);
  const maxRoot = Math.max(r1, r2);
  const s = minRoot + maxRoot;
  const p = minRoot * maxRoot;
  const poly = `x^2${formatLinearTerm(-s, 'x', false)}${formatConstTerm(p)}`;
  const factored = `${formatLinearFactor(minRoot)}${formatLinearFactor(maxRoot)}`;

  return {
    ...base,
    prompt: `Pernyataan eksistensial $(\\exists x \\in \\mathbb{Z})\\, (${poly} = 0)$ bernilai Benar. Nilai bilangan bulat $x$ **terkecil** yang memenuhi persamaan tersebut adalah ...`,
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(minRoot) } : blank,
    ),
    explanation: `Faktorkan persamaan: $${poly} = ${factored} = 0$, sehingga akarnya adalah $x = ${minRoot}$ dan $x = ${maxRoot}$ (keduanya anggota $\\mathbb{Z}$). Nilai $x$ terkecilnya adalah $${minRoot}$.`,
  };
};

// =========================================================================
// 4. matpem-064: Kardinalitas himpunan kuasa |P(A)| = 2^|A|
// =========================================================================
const powerSetVariants: readonly (readonly string[])[] = [
  ['p', 'q'],
  ['1', '2', '3'],
  ['a', 'b', 'c', 'd', 'e'],
  ['k', 'l', 'm', 'n', 'o', 'p'],
  ['1', '2', '3', '4', '5', '6', '7'],
];

const genMatpem064: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const elements = pickVariant(powerSetVariants, variantIndex);
  const size = elements.length;
  const count = 2 ** size;

  return {
    ...base,
    prompt: `Diketahui himpunan $A = \\{${elements.join(', ')}\\}$. Banyaknya anggota pada himpunan kuasa (**Power Set**) $P(A)$, yaitu $n(P(A))$, adalah ...`,
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(count) } : blank,
    ),
    explanation: `Jika himpunan $A$ memiliki $n(A) = ${size}$ anggota, maka jumlah seluruh himpunan bagian (kardinalitas himpunan kuasa) adalah $n(P(A)) = 2^${size} = ${count}$.`,
  };
};

// =========================================================================
// 5. matpem-065: Beda setangkup terampatkan 3 himpunan (A1 (+) A2 (+) A3)
// =========================================================================
const symDiffVariants: readonly {
  a1: readonly number[];
  a2: readonly number[];
  a3: readonly number[];
  correctSlot: number;
}[] = [
  { a1: [-3, -1, 1, 3], a2: [-1, 0, 1, 2], a3: [-3, -1, 2, 4], correctSlot: 2 },
  { a1: [1, 2, 4, 5], a2: [2, 3, 4, 6], a3: [1, 2, 3, 7], correctSlot: 1 },
  { a1: [-5, -2, 0, 4], a2: [-2, 0, 2, 5], a3: [-5, 0, 2, 6], correctSlot: 4 },
  { a1: [2, 3, 5, 8], a2: [3, 5, 6, 9], a3: [2, 5, 6, 10], correctSlot: 0 },
  { a1: [-6, -3, 1, 3, 5], a2: [-3, 0, 1, 4, 5], a3: [-6, -3, 4, 7], correctSlot: 3 },
];

const genMatpem065: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'mcq') return base;
  const { a1, a2, a3, correctSlot } = pickVariant(symDiffVariants, variantIndex);

  const counts = new Map<number, number>();
  for (const s of [a1, a2, a3]) {
    for (const el of new Set(s)) {
      counts.set(el, (counts.get(el) ?? 0) + 1);
    }
  }

  const allElements = Array.from(counts.keys()).sort((x, y) => x - y);
  const symDiff = allElements.filter((el) => (counts.get(el) ?? 0) % 2 === 1);
  const tripleInter = allElements.filter((el) => counts.get(el) === 3);
  const uniqueOnly = allElements.filter((el) => counts.get(el) === 1);
  const evenOnly = allElements.filter((el) => (counts.get(el) ?? 0) % 2 === 0);

  const correctStr = `$${formatSet(symDiff)}$`;
  const distractors = [
    `$${formatSet(allElements)}$`,
    `$${formatSet(tripleInter)}$`,
    `$${formatSet(uniqueOnly)}$`,
    `$${formatSet(evenOnly)}$`,
  ];

  const options = [...distractors];
  options.splice(correctSlot, 0, correctStr);

  const detail = allElements
    .map((el) => {
      const c = counts.get(el) ?? 0;
      const isOdd = c % 2 === 1;
      return isOdd
        ? `$${el}$ muncul ${c} kali (ganjil, **masuk**)`
        : `$${el}$ muncul ${c} kali (genap, tidak masuk)`;
    })
    .join('; ');

  return {
    ...base,
    prompt: `Diberikan tiga buah himpunan: $A_1 = ${formatSet(a1)}$, $A_2 = ${formatSet(a2)}$, dan $A_3 = ${formatSet(a3)}$. Hasil dari **beda setangkup terampatkan** $\\bigoplus_{i=1}^3 A_i = A_1 \\oplus A_2 \\oplus A_3$ adalah ...`,
    options,
    correctIndex: correctSlot,
    explanation: `Syarat keanggotaan $\\bigoplus_{i=1}^n A_i$ adalah elemen muncul pada **sejumlah ganjil** himpunan $A_i$: ${detail}. Jadi hasilnya $${formatSet(symDiff)}$.`,
  };
};

// =========================================================================
// 6. matpem-066: Inklusi-Eksklusi 2 himpunan (Basket & Volley)
// =========================================================================
const venn2Variants: readonly { total: number; b: number; v: number }[] = [
  { total: 72, b: 48, v: 42 },
  { total: 80, b: 56, v: 45 },
  { total: 95, b: 64, v: 58 },
  { total: 54, b: 36, v: 31 },
  { total: 110, b: 75, v: 64 },
];

const genMatpem066: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const { total, b, v } = pickVariant(venn2Variants, variantIndex);
  const sumBV = b + v;
  const both = sumBV - total;

  return {
    ...base,
    prompt: `Diketahui $${b}$ orang menyukai basket ($B$) dan $${v}$ orang menyukai volley ($V$). Jika seluruh anggota yang terdaftar berjumlah $${total}$ orang (masing-masing menyukai minimal satu cabang olahraga), berapakah banyak anggota yang menyukai **keduanya** ($|B \\cap V|$)?`,
    visual: {
      kind: 'venn',
      title: `Diagram Venn Hobi Olahraga (Total U = ${total})`,
      sets: 2,
      labels: [`Basket (${b})`, `Volley (${v})`],
      regions: {
        onlyA: `${b} - x`,
        both: 'x = ?',
        onlyB: `${v} - x`,
        outside: '0',
      },
    },
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(both) } : blank,
    ),
    explanation: `Dengan Prinsip Inklusi-Eksklusi 2 himpunan: $|B \\cup V| = |B| + |V| - |B \\cap V| \\implies ${total} = ${b} + ${v} - x \\implies x = ${sumBV} - ${total} = ${both}$ orang.`,
  };
};

// =========================================================================
// 7. matpem-067: Inklusi-Eksklusi 3 himpunan (Python, Java, C++)
// =========================================================================
const venn3Variants: readonly {
  total: number;
  p: number;
  j: number;
  c: number;
  pj: number;
  pc: number;
  jc: number;
}[] = [
  { total: 120, p: 66, j: 58, c: 50, pj: 25, pc: 22, jc: 19 },
  { total: 90, p: 50, j: 44, c: 38, pj: 19, pc: 16, jc: 14 },
  { total: 150, p: 82, j: 74, c: 66, pj: 32, pc: 28, jc: 26 },
  { total: 80, p: 45, j: 40, c: 35, pj: 18, pc: 15, jc: 12 },
  { total: 135, p: 76, j: 65, c: 58, pj: 28, pc: 25, jc: 21 },
];

const genMatpem067: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const { total, p, j, c, pj, pc, jc } = pickVariant(venn3Variants, variantIndex);
  const sumSingles = p + j + c;
  const sumPairs = pj + pc + jc;
  const baseDiff = sumSingles - sumPairs;
  const bothAll = total - baseDiff;

  return {
    ...base,
    prompt: `Dari $${total}$ mahasiswa yang disurvei mengenai bahasa pemrograman (semuanya menguasai minimal satu bahasa), diketahui $${p}$ menguasai Python ($P$), $${j}$ menguasai Java ($J$), dan $${c}$ menguasai C++ ($C$). Selain itu, $${pj}$ menguasai Python & Java, $${pc}$ menguasai Python & C++, serta $${jc}$ menguasai Java & C++. Berapa banyak mahasiswa yang menguasai **ketiga bahasa** tersebut ($|P \\cap J \\cap C|$)?`,
    visual: {
      kind: 'venn',
      title: `Diagram Venn Penguasaan Bahasa Pemrograman (Total = ${total})`,
      sets: 3,
      labels: [`Python (${p})`, `Java (${j})`, `C++ (${c})`],
      regions: {
        A: 'P',
        B: 'J',
        C: 'C++',
        AB: `${pj}-x`,
        AC: `${pc}-x`,
        BC: `${jc}-x`,
        ABC: 'x = ?',
      },
    },
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(bothAll) } : blank,
    ),
    explanation: `Dengan Prinsip Inklusi-Eksklusi 3 himpunan: $|P \\cup J \\cup C| = |P| + |J| + |C| - |P \\cap J| - |P \\cap C| - |J \\cap C| + |P \\cap J \\cap C|$. Substitusi nilai: $${total} = ${p} + ${j} + ${c} - ${pj} - ${pc} - ${jc} + x = ${sumSingles} - ${sumPairs} + x = ${baseDiff} + x \\implies x = ${bothAll}$ mahasiswa.`,
  };
};

// =========================================================================
// 8. matpem-068: Inklusi-Eksklusi 2 himpunan dengan komplemen (outside)
// =========================================================================
const vennCompVariants: readonly { total: number; pria: number; tt: number; both: number }[] = [
  { total: 60, pria: 36, tt: 40, both: 24 },
  { total: 75, pria: 44, tt: 48, both: 26 },
  { total: 80, pria: 45, tt: 50, both: 29 },
  { total: 45, pria: 26, tt: 30, both: 18 },
  { total: 90, pria: 52, tt: 56, both: 34 },
];

const genMatpem068: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const { total, pria, tt, both } = pickVariant(vennCompVariants, variantIndex);
  const onlyA = pria - both;
  const onlyB = tt - both;
  const union = both + onlyA + onlyB;
  const outside = total - union;

  return {
    ...base,
    prompt: `Sebanyak $${total}$ mahasiswa mengambil Matematika Diskrit sebagai semesta $U$. Himpunan $A$ terdiri dari $${pria}$ mahasiswa pria (sisanya wanita), dan himpunan $B$ terdiri dari $${tt}$ mahasiswa TT (sisanya mahasiswa AK). Jika diketahui mahasiswa TT yang pria berjumlah $${both}$ orang, berapakah jumlah mahasiswa **AK yang berjenis kelamin wanita**?`,
    visual: {
      kind: 'venn',
      title: `Diagram Venn Mahasiswa Pria (A) dan TT (B), |U| = ${total}`,
      sets: 2,
      labels: [`Pria (A=${pria})`, `TT (B=${tt})`],
      regions: {
        onlyA: String(onlyA),
        both: String(both),
        onlyB: String(onlyB),
        outside: '?',
      },
    },
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(outside) } : blank,
    ),
    explanation: `Mahasiswa TT pria ($A \\cap B$) = $${both}$. Maka AK pria ($A - B$) = $${pria} - ${both} = ${onlyA}$, dan TT wanita ($B - A$) = $${tt} - ${both} = ${onlyB}$. Total $|A \\cup B| = ${both} + ${onlyA} + ${onlyB} = ${union}$. Jadi mahasiswa AK wanita ($(A \\cup B)^c = A^c \\cap B^c$) berjumlah $${total} - ${union} = ${outside}$ orang.`,
  };
};

// =========================================================================
// 9. matpem-073: Perkalian Kartesius terampatkan |D1 x D2 x D3|
// =========================================================================
const cartesianVariants: readonly {
  d1: readonly number[];
  d2: readonly number[];
  d3: readonly number[];
  nonMember: readonly [number, number, number];
  correctSlot: number;
}[] = [
  { d1: [-2, 1], d2: [0, 2, 4], d3: [-1, 3], nonMember: [1, 3, 0], correctSlot: 1 },
  { d1: [1, 2], d2: [-1, 0, 3, 5], d3: [2, 6], nonMember: [2, 1, 6], correctSlot: 3 },
  { d1: [-3, 0, 2], d2: [1, 4, 6], d3: [-2, 5], nonMember: [0, 2, 5], correctSlot: 0 },
  { d1: [0, 1], d2: [-3, -1, 2], d3: [1, 2, 3, 4], nonMember: [0, 3, 2], correctSlot: 4 },
  { d1: [-4, -1, 1], d2: [0, 2, 5], d3: [-2, 3, 7], nonMember: [-1, 3, 7], correctSlot: 2 },
];

const genMatpem073: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'mcq') return base;
  const { d1, d2, d3, nonMember, correctSlot } = pickVariant(cartesianVariants, variantIndex);

  const card = d1.length * d2.length * d3.length;
  const wrongCard = d1.length + d2.length + d3.length;

  const validTuples: [number, number, number][] = [
    [d1[0], d2[0], d3[0]],
    [d1[d1.length - 1], d2[d2.length - 1], d3[d3.length - 1]],
    [d1[0], d2[d2.length - 1], d3[0]],
    [d1[d1.length - 1], d2[0], d3[d3.length - 1]],
  ];

  const fmtTuple = (t: readonly [number, number, number]) => `$(${t.join(', ')})$`;
  const correctStr = `Kardinalitas $${card}$; yang bukan anggota adalah ${fmtTuple(nonMember)}`;
  const distractors = [
    `Kardinalitas $${wrongCard}$; yang bukan anggota adalah ${fmtTuple(validTuples[0])}`,
    `Kardinalitas $${card}$; yang bukan anggota adalah ${fmtTuple(validTuples[1])}`,
    `Kardinalitas $${wrongCard}$; yang bukan anggota adalah ${fmtTuple(validTuples[2])}`,
    `Kardinalitas $${card}$; yang bukan anggota adalah ${fmtTuple(validTuples[3])}`,
  ];

  const options = [...distractors];
  options.splice(correctSlot, 0, correctStr);

  const badReasons: string[] = [];
  if (!d1.includes(nonMember[0])) {
    badReasons.push(`elemen pertama bernilai $${nonMember[0]} \\notin D_1 = ${formatSet(d1)}$`);
  }
  if (!d2.includes(nonMember[1])) {
    badReasons.push(`elemen kedua bernilai $${nonMember[1]} \\notin D_2 = ${formatSet(d2)}$`);
  }
  if (!d3.includes(nonMember[2])) {
    badReasons.push(`elemen ketiga bernilai $${nonMember[2]} \\notin D_3 = ${formatSet(d3)}$`);
  }

  return {
    ...base,
    prompt: `Diberikan himpunan $D_1 = ${formatSet(d1)}$, $D_2 = ${formatSet(d2)}$, dan $D_3 = ${formatSet(d3)}$. Berapakah kardinalitas dari perkalian Kartesius terampatkan $\\prod_{i=1}^3 D_i = D_1 \\times D_2 \\times D_3$, dan manakah pasangan tupel-3 yang **bukan** anggotanya?`,
    options,
    correctIndex: correctSlot,
    explanation: `$|\\prod_{i=1}^3 D_i| = |D_1| \\times |D_2| \\times |D_3| = ${d1.length} \\times ${d2.length} \\times ${d3.length} = ${card}$. Setiap tupel $(a_1, a_2, a_3)$ harus memenuhi $a_1 \\in D_1, a_2 \\in D_2, a_3 \\in D_3$. Pada ${fmtTuple(nonMember)}, ${badReasons.join(' dan ')}.`,
  };
};

// =========================================================================
// 10. matpem-078: Jumlah pasangan relasi a R b <=> sqrt(a) = b
// =========================================================================
const sqrtRelVariants: readonly { maxA: number; maxB: number }[] = [
  { maxA: 30, maxB: 10 },
  { maxA: 45, maxB: 12 },
  { maxA: 60, maxB: 10 },
  { maxA: 90, maxB: 15 },
  { maxA: 120, maxB: 8 },
];

const genMatpem078: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const { maxA, maxB } = pickVariant(sqrtRelVariants, variantIndex);

  const pairs: [number, number][] = [];
  for (let b = 1; b <= maxB; b += 1) {
    const a = b * b;
    if (a >= 1 && a <= maxA) {
      pairs.push([a, b]);
    }
  }

  const pairList = pairs.map(([a, b]) => `(${a}, ${b})`).join(', ');
  const nextB = pairs.length + 1;
  const limitReason =
    pairs.length === maxB
      ? `Karena $b = ${nextB} \\notin B$ (batas maksimum $B$ adalah $${maxB}$)`
      : `Karena $${nextB}^2 = ${nextB * nextB} > ${maxA}$`;

  return {
    ...base,
    prompt: `Diketahui $A = \\{n \\in \\mathbb{N} \\mid 1 \\le n \\le ${maxA}\\}$ dan $B = \\{n \\in \\mathbb{N} \\mid 1 \\le n \\le ${maxB}\\}$. Didefinisikan relasi $R$ dari $A$ ke $B$ dengan aturan $a \\,R\\, b \\iff \\sqrt{a} = b$. Banyaknya pasangan terurut $(a, b) \\in R$ adalah ...`,
    blanks: base.blanks.map((blank, idx) =>
      idx === 0 ? { ...blank, acceptedAnswers: numAnswers(pairs.length) } : blank,
    ),
    explanation: `Pasangan $(a, b) \\in A \\times B$ yang memenuhi $\\sqrt{a} = b$ (atau $a = b^2$ dengan $1 \\le a \\le ${maxA}$ dan $1 \\le b \\le ${maxB}$) adalah $${pairList}$. ${limitReason}, hanya terdapat $${pairs.length}$ pasangan terurut.`,
  };
};

// =========================================================================
// 11. matpem-093: Komposisi fungsi (f o g)(x0) dengan f(x) = ax^2 + b, g(x) = cx + d
// =========================================================================
const compositionVariants: readonly { a: number; b: number; c: number; d: number; x0: number }[] = [
  { a: 1, b: -3, c: 1, d: 5, x0: 2 },
  { a: 2, b: 1, c: 1, d: 2, x0: 3 },
  { a: 1, b: 4, c: 2, d: -1, x0: 4 },
  { a: 1, b: -5, c: 3, d: 1, x0: 2 },
  { a: 2, b: -4, c: 2, d: 1, x0: 1 },
];

const genMatpem093: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'fill-blank') return base;
  const { a, b, c, d, x0 } = pickVariant(compositionVariants, variantIndex);

  const gVal = c * x0 + d;
  const sqVal = gVal * gVal;
  const aSqVal = a * sqVal;
  const result = aSqVal + b;

  const fExpr = `${formatLinearTerm(a, 'x^2', true)}${formatConstTerm(b)}`;
  const gExpr = `${formatLinearTerm(c, 'x', true)}${formatConstTerm(d)}`;

  const gCalc =
    c === 1 ? `${x0}${formatConstTerm(d)}` : `${c}(${x0})${formatConstTerm(d)}`;
  const fCalc =
    a === 1
      ? `${gVal}^2${formatConstTerm(b)} = ${sqVal}${formatConstTerm(b)}`
      : `${a}(${gVal}^2)${formatConstTerm(b)} = ${a}(${sqVal})${formatConstTerm(b)} = ${aSqVal}${formatConstTerm(b)}`;

  return {
    ...base,
    prompt: `Diketahui $f: \\mathbb{Z} \\to \\mathbb{Z}$ dengan $f(x) = ${fExpr}$ dan $g: \\mathbb{Z} \\to \\mathbb{Z}$ dengan $g(x) = ${gExpr}$. Berapakah nilai dari komposisi fungsi $(f \\circ g)(${x0})$?`,
    blanks: base.blanks.map((blank, idx) =>
      idx === 0
        ? {
            ...blank,
            label: `Nilai (f o g)(${x0})`,
            acceptedAnswers: numAnswers(result),
          }
        : blank,
    ),
    explanation: `Pada komposisi fungsi $(f \\circ g)(x) = f(g(x))$, fungsi $g$ dikerjakan terlebih dahulu: $g(${x0}) = ${gCalc} = ${gVal}$, kemudian $f(${gVal}) = ${fCalc} = ${result}$.`,
  };
};

// =========================================================================
// 12. matpem-096: Fungsi bertingkat logistik (g o f)(weight) dan sifatnya
// =========================================================================
type WeightCategory = 'Kargo' | 'Besar' | 'Sedang' | 'Kecil';

interface LogisticConfig {
  sender: string;
  weight: number;
  kargoMin: number;
  besarMin: number;
  sedangMin: number;
  fees: Record<WeightCategory, number>;
  correctSlot: number;
}

const logisticVariants: readonly LogisticConfig[] = [
  {
    sender: 'Rina',
    weight: 6,
    kargoMin: 25,
    besarMin: 12,
    sedangMin: 4,
    fees: { Kargo: 180000, Besar: 110000, Sedang: 55000, Kecil: 25000 },
    correctSlot: 2,
  },
  {
    sender: 'Dimas',
    weight: 28,
    kargoMin: 22,
    besarMin: 10,
    sedangMin: 5,
    fees: { Kargo: 200000, Besar: 120000, Sedang: 60000, Kecil: 25000 },
    correctSlot: 1,
  },
  {
    sender: 'Fajar',
    weight: 2,
    kargoMin: 20,
    besarMin: 11,
    sedangMin: 4,
    fees: { Kargo: 165000, Besar: 95000, Sedang: 50000, Kecil: 22000 },
    correctSlot: 4,
  },
  {
    sender: 'Salsa',
    weight: 17,
    kargoMin: 24,
    besarMin: 12,
    sedangMin: 4,
    fees: { Kargo: 175000, Besar: 105000, Sedang: 52000, Kecil: 24000 },
    correctSlot: 0,
  },
  {
    sender: 'Bima',
    weight: 9,
    kargoMin: 30,
    besarMin: 15,
    sedangMin: 5,
    fees: { Kargo: 225000, Besar: 135000, Sedang: 70000, Kecil: 30000 },
    correctSlot: 3,
  },
];

function classifyWeight(weight: number, cfg: LogisticConfig): WeightCategory {
  if (weight >= cfg.kargoMin) return 'Kargo';
  if (weight >= cfg.besarMin) return 'Besar';
  if (weight >= cfg.sedangMin) return 'Sedang';
  return 'Kecil';
}

const genMatpem096: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'mcq') return base;
  const cfg = pickVariant(logisticVariants, variantIndex);

  const category = classifyWeight(cfg.weight, cfg);
  const fee = cfg.fees[category];
  const feeText = fmtRp(fee);

  const allCategories: WeightCategory[] = ['Kargo', 'Besar', 'Sedang', 'Kecil'];
  const otherFees = allCategories
    .filter((cat) => cat !== category)
    .map((cat) => fmtRp(cfg.fees[cat]));

  const correctStr = `${feeText}; $(g \\circ f)$ bersifat **surjektif (tidak injektif)** karena $f$ surjektif tidak injektif dan $g$ bijektif.`;
  const distractors = [
    `${otherFees[0]}; $(g \\circ f)$ bersifat **bijektif** karena semua biaya berbeda.`,
    `${feeText}; $(g \\circ f)$ bersifat **injektif** karena tiap kategori memiliki satu tarif.`,
    `${otherFees[1]}; $(g \\circ f)$ bersifat **surjektif** dan **injektif**.`,
    `${feeText}; $(g \\circ f)$ tidak surjektif maupun tidak injektif.`,
  ];

  const options = [...distractors];
  options.splice(cfg.correctSlot, 0, correctStr);

  const ex1 = cfg.kargoMin + 2;
  const ex2 = cfg.kargoMin + 8;

  return {
    ...base,
    prompt: `PT Logistik Cepat Nusantara memetakan berat paket melalui fungsi $f$ ($\\ge ${cfg.kargoMin}\\text{ kg} = \\text{Kargo}$, $${cfg.besarMin}\\text{--}${cfg.kargoMin - 1}\\text{ kg} = \\text{Besar}$, $${cfg.sedangMin}\\text{--}${cfg.besarMin - 1}\\text{ kg} = \\text{Sedang}$, $<${cfg.sedangMin}\\text{ kg} = \\text{Kecil}$), lalu $g$ memetakan Kategori Berat ke Biaya ($\\text{Kargo} = \\text{Rp}${fmtIdInt(cfg.fees.Kargo)}$, $\\text{Besar} = \\text{Rp}${fmtIdInt(cfg.fees.Besar)}$, $\\text{Sedang} = \\text{Rp}${fmtIdInt(cfg.fees.Sedang)}$, $\\text{Kecil} = \\text{Rp}${fmtIdInt(cfg.fees.Kecil)}$). Berapakah $(g \\circ f)(${cfg.weight})$ untuk paket ${cfg.sender} ($${cfg.weight}\\text{ kg}$) serta sifat komposisi $(g \\circ f)$?`,
    options,
    correctIndex: cfg.correctSlot,
    explanation: `Untuk paket $${cfg.weight}\\text{ kg}$: $f(${cfg.weight}) = \\text{${category}}$, lalu $g(\\text{${category}}) = \\text{Rp}${fmtIdInt(fee)}$. Fungsi $f$ bersifat surjektif (semua 4 kategori terjangkau oleh domain berat) tetapi tidak injektif (misal $${ex1}\\text{ kg}$ dan $${ex2}\\text{ kg}$ sama-sama masuk Kargo). Fungsi $g$ bijektif (4 kategori ke 4 biaya secara 1-1). Maka komposisi $(g \\circ f)$ bersifat **surjektif dan tidak injektif**.`,
  };
};

export const matpemVariantMap: Record<string, VariantGenerator> = {
  'matpem-029': genMatpem029,
  'matpem-047': genMatpem047,
  'matpem-060': genMatpem060,
  'matpem-064': genMatpem064,
  'matpem-065': genMatpem065,
  'matpem-066': genMatpem066,
  'matpem-067': genMatpem067,
  'matpem-068': genMatpem068,
  'matpem-073': genMatpem073,
  'matpem-078': genMatpem078,
  'matpem-093': genMatpem093,
  'matpem-096': genMatpem096,
};
