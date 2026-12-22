import type { FillBlankQuestion, McqQuestion, Question } from '../../types/quiz';
import {
  type VariantGenerator,
  fmtIdDec,
  fmtIdInt,
  fmtRpSpace,
  numAnswers,
} from './helpers';

function pickTuple<T>(variantIndex: number, tuples: readonly T[]): T {
  const len = tuples.length;
  const idx = (((Math.max(1, Math.floor(variantIndex)) - 1) % len) + len) % len;
  return tuples[idx];
}

function cleanNum(n: number, decimals = 6): number {
  return Number(n.toFixed(decimals));
}

function fmtTexInt(n: number): string {
  return fmtIdInt(n);
}

function fmtTexDec(n: number, maxDec = 3): string {
  return fmtIdDec(cleanNum(n, maxDec), maxDec).replace(',', '{,}');
}

function fmtTexFixed(n: number, dec = 1): string {
  const rounded = Number(n.toFixed(dec));
  const neg = rounded < 0;
  const [intPart, decPart] = Math.abs(rounded).toFixed(dec).split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${neg ? '-' : ''}${formattedInt}${decPart ? `{,}${decPart}` : ''}`;
}

function fmtIdFixed(n: number, dec = 1): string {
  const rounded = Number(n.toFixed(dec));
  const neg = rounded < 0;
  const [intPart, decPart] = Math.abs(rounded).toFixed(dec).split('.');
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${neg ? '-' : ''}${formattedInt}${decPart ? `,${decPart}` : ''}`;
}

function fmtSigned(n: number): string {
  return n > 0 ? `+${fmtIdInt(n)}` : fmtIdInt(n);
}

function fmtBudgetLabel(val: number): string {
  if (val > 0) return `surplus sebesar ${fmtIdInt(val)} miliar`;
  if (val < 0) return `defisit sebesar ${fmtIdInt(Math.abs(val))} miliar`;
  return 'berimbang (0)';
}

function fmtTradeLabel(val: number): string {
  if (val > 0) return `surplus perdagangan sebesar ${fmtIdInt(val)}`;
  if (val < 0) return `defisit perdagangan sebesar ${fmtIdInt(Math.abs(val))}`;
  return 'neraca perdagangan seimbang';
}

function ensureDistinctOptions(options: string[], id: string): string[] {
  const seen = new Set<string>(options);
  if (seen.size !== options.length) {
    throw new Error(`Duplicate MCQ options generated for ${id}: ${options.join(' | ')}`);
  }
  return options;
}

function asMcq(base: Question): McqQuestion {
  if (base.type !== 'mcq') {
    throw new Error(`Expected mcq question for ${base.id}`);
  }
  return base;
}

function asFill(base: Question): FillBlankQuestion {
  if (base.type !== 'fill-blank') {
    throw new Error(`Expected fill-blank question for ${base.id}`);
  }
  return base;
}

// ---------------------------------------------------------------------------
// BAB 2: Penghitungan Pendapatan Nasional
// ---------------------------------------------------------------------------

const genEkonomi002: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [1800, 600, 650, 420, 350, 180, 140],
    [2100, 750, 800, 500, 410, 220, 160],
    [1200, 380, 440, 310, 270, 130, 100],
    [2500, 900, 720, 640, 520, 260, 210],
    [1650, 520, 610, 490, 430, 190, 150],
  ] as const;
  const [c, i, g, x, m, tax, dep] = pickTuple(variantIndex, tuples);
  const domestic = c + i + g;
  const nx = x - m;
  const pdb = domestic + nx;
  const wrongDep = pdb - dep;
  const wrongTax = pdb + tax;
  const wrongAddM = c + i + g + x + m;

  const options = ensureDistinctOptions(
    [
      `${fmtRpSpace(pdb)} triliun`,
      `${fmtRpSpace(wrongDep)} triliun`,
      `${fmtRpSpace(wrongTax)} triliun`,
      `${fmtRpSpace(wrongAddM)} triliun`,
    ],
    q.id,
  );

  return {
    ...q,
    visual: {
      kind: 'table',
      title: 'Komponen Makroekonomi Negara X (dalam Rp triliun)',
      headers: ['Komponen', 'Nilai (Rp triliun)'],
      rows: [
        ['Pengeluaran konsumsi rumah tangga ($C$)', fmtIdInt(c)],
        ['Investasi bruto sektor swasta ($I$)', fmtIdInt(i)],
        ['Pengeluaran konsumsi dan investasi pemerintah ($G$)', fmtIdInt(g)],
        ['Ekspor barang dan jasa ($X$)', fmtIdInt(x)],
        ['Impor barang dan jasa ($M$)', fmtIdInt(m)],
        ['Pajak tak langsung', fmtIdInt(tax)],
        ['Depresiasi barang modal', fmtIdInt(dep)],
      ],
    },
    options,
    correctIndex: 0,
    explanation: `Dengan pendekatan pengeluaran, PDB dihitung melalui rumus $PDB = C + I + G + (X - M)$. Maka $PDB = ${fmtTexInt(c)} + ${fmtTexInt(i)} + ${fmtTexInt(g)} + (${fmtTexInt(x)} - ${fmtTexInt(m)}) = ${fmtTexInt(domestic)} + ${fmtTexInt(nx)} = ${fmtTexInt(pdb)}$ triliun rupiah. Pajak tak langsung dan depresiasi tidak dimasukkan secara terpisah dalam penjumlahan komponen pengeluaran.`,
  };
};

const genEkonomi003: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [250, 600, 1050, 1600],
    [300, 720, 1200, 1850],
    [150, 380, 700, 1100],
    [400, 900, 1500, 2300],
    [280, 640, 1120, 1740],
  ] as const;
  const [o1, o2, o3, o4] = pickTuple(variantIndex, tuples);
  const va1 = o1;
  const va2 = o2 - o1;
  const va3 = o3 - o2;
  const va4 = o4 - o3;
  const totalVa = va1 + va2 + va3 + va4;

  return {
    ...q,
    visual: {
      kind: 'table',
      title: 'Rantai Produksi Industri Pakaian Jadi (dalam Rp miliar)',
      headers: ['Tahap Produksi', 'Nilai Output', 'Nilai Bahan Antara', 'Nilai Tambah'],
      rows: [
        ['1. Perkebunan kapas', fmtIdInt(o1), '0', fmtIdInt(va1)],
        ['2. Pemintalan benang', fmtIdInt(o2), fmtIdInt(o1), fmtIdInt(va2)],
        ['3. Penenunan kain', fmtIdInt(o3), fmtIdInt(o2), '?'],
        ['4. Konveksi pakaian jadi', fmtIdInt(o4), fmtIdInt(o3), fmtIdInt(va4)],
      ],
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(va3) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(totalVa) },
    ],
    explanation: `Nilai tambah pada tahap penenunan kain adalah $\\text{Nilai Output} - \\text{Bahan Antara} = ${fmtTexInt(o3)} - ${fmtTexInt(o2)} = ${fmtTexInt(va3)}$ miliar. Total nilai tambah seluruh tahap adalah $${fmtTexInt(va1)} + ${fmtTexInt(va2)} + ${fmtTexInt(va3)} + ${fmtTexInt(va4)} = ${fmtTexInt(totalVa)}$ miliar rupiah, yang nilainya persis sama dengan nilai barang akhir (pakaian jadi).`,
  };
};

const genEkonomi005: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [5400, 380, 220, 310],
    [6200, 450, 290, 360],
    [3900, 260, 180, 240],
    [7500, 540, 620, 420],
    [5800, 410, 250, 340],
  ] as const;
  const [pdb, wna, wni, dep] = pickTuple(variantIndex, tuples);
  const pfnln = wni - wna;
  const pnb = pdb + pfnln;
  const pnn = pnb - dep;

  return {
    ...q,
    visual: {
      kind: 'table',
      title: 'Data Agregat Pendapatan Negara Y (Rp miliar)',
      headers: ['Pos Data', 'Nilai (Rp miliar)'],
      rows: [
        ['Produk Domestik Bruto (PDB)', fmtIdInt(pdb)],
        ['Pendapatan faktor produksi WNA di dalam negeri', fmtIdInt(wna)],
        ['Pendapatan faktor produksi WNI di luar negeri', fmtIdInt(wni)],
        ['Penyusutan (Depresiasi) barang modal', fmtIdInt(dep)],
      ],
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(pnb) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(pnn) },
    ],
    explanation: `Pendapatan Faktor Neto dari Luar Negeri (PFNLN) = Pendapatan WNI di LN $-$ Pendapatan WNA di DN $= ${fmtTexInt(wni)} - ${fmtTexInt(wna)} = ${fmtTexInt(pfnln)}$. Maka $PNB = PDB + PFNLN = ${fmtTexInt(pdb)} + (${fmtTexInt(pfnln)}) = ${fmtTexInt(pnb)}$ miliar. Selanjutnya, $PNN = PNB - \\text{Depresiasi} = ${fmtTexInt(pnb)} - ${fmtTexInt(dep)} = ${fmtTexInt(pnn)}$ miliar rupiah.`,
  };
};

const genEkonomi006: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [4200, 510, 140],
    [5600, 640, 190],
    [2800, 340, 90],
    [6400, 720, 210],
    [4900, 580, 160],
  ] as const;
  const [pnn, tax, sub] = pickTuple(variantIndex, tuples);
  const ni = pnn - tax + sub;
  const wrongRev = pnn + tax - sub;
  const wrongSubBoth = pnn - tax - sub;
  const wrongNoSub = pnn - tax;

  const options = ensureDistinctOptions(
    [
      `${fmtRpSpace(ni)} triliun`,
      `${fmtRpSpace(wrongRev)} triliun`,
      `${fmtRpSpace(wrongSubBoth)} triliun`,
      `${fmtRpSpace(wrongNoSub)} triliun`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Jika Produk Nasional Neto (PNN) atas dasar harga pasar suatu negara adalah ${fmtRpSpace(pnn)} triliun, pajak tak langsung sebesar ${fmtRpSpace(tax)} triliun, dan subsidi pemerintah sebesar ${fmtRpSpace(sub)} triliun, maka besarnya Pendapatan Nasional (National Income / PNN harga faktor) adalah:`,
    options,
    correctIndex: 0,
    explanation: `Konversi dari harga pasar ke biaya faktor dilakukan dengan mengurangkan pajak tak langsung dan menambahkan subsidi: $NI = PNN_{\\text{harga pasar}} - \\text{Pajak Tak Langsung} + \\text{Subsidi} = ${fmtTexInt(pnn)} - ${fmtTexInt(tax)} + ${fmtTexInt(sub)} = ${fmtTexInt(ni)}$ triliun rupiah.`,
  };
};

const genEkonomi007: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [4000, 220, 160, 110, 80, 60, 140, 260],
    [4800, 260, 200, 130, 90, 70, 160, 310],
    [2600, 140, 110, 70, 50, 40, 90, 180],
    [5500, 310, 240, 150, 110, 80, 190, 370],
    [3600, 200, 150, 100, 60, 50, 130, 240],
  ] as const;
  const [ni, corpTax, retained, pension, govInt, consInt, transfer, persTax] = pickTuple(
    variantIndex,
    tuples,
  );
  const sumSub = corpTax + retained + pension;
  const sumAdd = govInt + consInt + transfer;
  const pi = ni - sumSub + sumAdd;
  const yd = pi - persTax;

  return {
    ...q,
    visual: {
      kind: 'table',
      title: 'Komponen Konversi NI ke PI dan Yd (dalam Rp miliar)',
      headers: ['Komponen', 'Nilai (Rp miliar)'],
      rows: [
        ['Pendapatan Nasional (NI)', fmtIdInt(ni)],
        ['Pajak keuntungan perusahaan', fmtIdInt(corpTax)],
        ['Keuntungan yang tidak dibagikan (laba ditahan)', fmtIdInt(retained)],
        ['Iuran dana pensiun', fmtIdInt(pension)],
        ['Bunga pinjaman pemerintah', fmtIdInt(govInt)],
        ['Bunga pinjaman konsumen', fmtIdInt(consInt)],
        ['Pembayaran pindahan (transfer payment)', fmtIdInt(transfer)],
        ['Pajak pendapatan perseorangan', fmtIdInt(persTax)],
      ],
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(pi) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(yd) },
    ],
    explanation: `Pertama, hitung $PI = NI - (\\text{pajak keuntungan perusahaan} + \\text{keuntungan tak dibagi} + \\text{dana pensiun}) + (\\text{bunga pinjaman pemerintah} + \\text{bunga pinjaman konsumen} + \\text{transfer payment}) = ${fmtTexInt(ni)} - (${fmtTexInt(corpTax)} + ${fmtTexInt(retained)} + ${fmtTexInt(pension)}) + (${fmtTexInt(govInt)} + ${fmtTexInt(consInt)} + ${fmtTexInt(transfer)}) = ${fmtTexInt(ni)} - ${fmtTexInt(sumSub)} + ${fmtTexInt(sumAdd)} = ${fmtTexInt(pi)}$ miliar. Kedua, $Y_d = PI - \\text{pajak pendapatan perseorangan} = ${fmtTexInt(pi)} - ${fmtTexInt(persTax)} = ${fmtTexInt(yd)}$ miliar.`,
  };
};

const genEkonomi011: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [2100, 350, 240, 710, 260],
    [2450, 420, 280, 850, 320],
    [1320, 210, 150, 460, 170],
    [2900, 480, 310, 960, 380],
    [1880, 310, 220, 640, 230],
  ] as const;
  const [wages, rent, interest, profit, dep] = pickTuple(variantIndex, tuples);
  const ni = wages + rent + interest + profit;

  return {
    ...q,
    visual: {
      kind: 'table',
      title: 'Pendapatan Faktor Produksi Negara Z (Rp miliar)',
      headers: ['Jenis Pendapatan / Pos', 'Nilai (Rp miliar)'],
      rows: [
        ['Upah dan gaji pekerja', fmtIdInt(wages)],
        ['Sewa tanah dan bangunan', fmtIdInt(rent)],
        ['Bunga neto atas modal', fmtIdInt(interest)],
        ['Keuntungan perusahaan & usaha perorangan', fmtIdInt(profit)],
        ['Depresiasi barang modal (informasi tambahan)', fmtIdInt(dep)],
      ],
    },
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(ni) }],
    explanation: `Pendekatan pendapatan menjumlahkan seluruh balas jasa pemilik faktor produksi (sewa, upah, bunga neto, dan keuntungan): $NI = ${fmtTexInt(wages)} + ${fmtTexInt(rent)} + ${fmtTexInt(interest)} + ${fmtTexInt(profit)} = ${fmtTexInt(ni)}$ miliar rupiah. Depresiasi tidak dijumlahkan ke dalam pendapatan faktor produksi neto.`,
  };
};

const genEkonomi012: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [10000, 10500],
    [15000, 15600],
    [8000, 8640],
    [20000, 21100],
    [16000, 16720],
  ] as const;
  const [pdbPrev, pdbCurr] = pickTuple(variantIndex, tuples);
  const diff = pdbCurr - pdbPrev;
  const g = cleanNum((diff / pdbPrev) * 100, 2);
  const wrongDen = cleanNum((diff / pdbCurr) * 100, 2);
  const wrongMult = cleanNum(g * 1.2, 2);
  const wrongDouble = cleanNum(g * 2, 2);

  const options = ensureDistinctOptions(
    [
      `${fmtIdFixed(g, 1)}%`,
      `${fmtIdFixed(wrongDen, 2)}%`,
      `${fmtIdFixed(wrongMult, 1)}%`,
      `${fmtIdFixed(wrongDouble, 1)}%`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `PDB atas dasar harga tetap (PDB riil) suatu negara meningkat dari ${fmtRpSpace(pdbPrev)} triliun pada tahun 2023 menjadi ${fmtRpSpace(pdbCurr)} triliun pada tahun 2024. Berapakah laju pertumbuhan ekonomi negara tersebut pada tahun 2024?`,
    options,
    correctIndex: 0,
    explanation: `Laju pertumbuhan ekonomi riil dihitung dari perubahan persentase PDB harga tetap: $g = \\frac{PDB_{2024} - PDB_{2023}}{PDB_{2023}} \\times 100\\% = \\frac{${fmtTexInt(pdbCurr)} - ${fmtTexInt(pdbPrev)}}{${fmtTexInt(pdbPrev)}} \\times 100\\% = \\frac{${fmtTexInt(diff)}}{${fmtTexInt(pdbPrev)}} \\times 100\\% = ${fmtTexFixed(g, 1)}\\%$.`,
  };
};

const genEkonomi013: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [7800, 125],
    [9100, 130],
    [5520, 115],
    [11520, 128],
    [8400, 140],
  ] as const;
  const [nominal, index] = pickTuple(variantIndex, tuples);
  const real = Math.round((nominal * 100) / index);

  return {
    ...q,
    prompt: `Diketahui PDB atas dasar harga berlaku pada tahun $t$ sebesar ${fmtRpSpace(nominal)} triliun, sedangkan indeks harga (Deflator PDB, tahun dasar $= 100$) pada tahun tersebut adalah $${fmtTexInt(index)}$. Hitunglah besarnya PDB atas dasar harga tetap (PDB riil) pada tahun $t$.`,
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(real) }],
    explanation: `Untuk mendeflasikan PDB harga berlaku ke harga tahun dasar, digunakan rumus $PDB_{\\text{riil}} = \\frac{100}{\\text{Indeks Harga}} \\times PDB_{\\text{berlaku}} = \\frac{100}{${fmtTexInt(index)}} \\times ${fmtTexInt(nominal)} = ${fmtTexInt(real)}$ triliun rupiah.`,
  };
};

const genEkonomi018: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [2400, 160],
    [3600, 200],
    [4200, 175],
    [5600, 280],
    [6300, 210],
  ] as const;
  const [pdbTril, popJuta] = pickTuple(variantIndex, tuples);
  const perCap = Math.round(pdbTril / popJuta);

  return {
    ...q,
    prompt: `Pada tahun tertentu, PDB riil suatu negara tercatat sebesar ${fmtRpSpace(pdbTril)} triliun dan jumlah penduduknya adalah ${fmtIdInt(popJuta)} juta jiwa. Berapakah pendapatan per kapita negara tersebut?`,
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(perCap) }],
    explanation: `Pendapatan per kapita $= \\frac{\\text{PDB}}{\\text{Jumlah Penduduk}} = \\frac{${fmtTexInt(pdbTril)} \\times 10^{12}}{${fmtTexInt(popJuta)} \\times 10^{6}} = ${fmtTexInt(perCap)} \\times 10^{6} = \\text{Rp } ${fmtTexInt(perCap)}$ juta per jiwa.`,
  };
};

const genEkonomi022: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [8, 5, 3],
    [12, 4, 2],
    [6, 8, 2],
    [9, 5, 4],
    [11, 3, 2],
  ] as const;
  const [gNom, infl, gPop] = pickTuple(variantIndex, tuples);
  const gReal = cleanNum(((1 + gNom / 100) / (1 + infl / 100) - 1) * 100, 2);
  const gPerCap = cleanNum(((1 + gReal / 100) / (1 + gPop / 100) - 1) * 100, 2);
  const approxReal = gNom - infl;

  const gNomDec = fmtTexFixed(1 + gNom / 100, 2);
  const inflDec = fmtTexFixed(1 + infl / 100, 2);
  const gRealTex = fmtTexFixed(gReal, 2);
  const gPerCapAbsTex = fmtTexFixed(Math.abs(gPerCap), 2);

  let correctOpt: string;
  let conclusionExpl: string;
  if (gReal < 0) {
    correctOpt = `Pendapatan riil per kapita menurun sekitar $${gPerCapAbsTex}\\%$, karena inflasi ($${infl}\\%$) melampaui pertumbuhan nominal sehingga output riil menyusut ($\\approx ${gRealTex}\\%$) sementara penduduk naik ($${gPop}\\%$).`;
    conclusionExpl = `Karena pertumbuhan output riil negatif ($\\approx ${gRealTex}\\%$) dan jumlah penduduk bertambah $${gPop}\\%$, pendapatan riil per kapita turun sekitar $${gPerCapAbsTex}\\%$.`;
  } else if (gReal < gPop) {
    correctOpt = `Pendapatan riil per kapita cenderung stagnan atau sedikit menurun, karena pertumbuhan output riil ($\\approx ${gRealTex}\\%$) hampir seluruhnya terserap oleh pertumbuhan penduduk ($${gPop}\\%$).`;
    conclusionExpl = `Karena pertumbuhan penduduk sebesar $${gPop}\\%$, kenaikan output riil ($\\approx ${gRealTex}\\%$) terbagi oleh pertambahan jumlah penduduk sehingga pendapatan riil per kapita praktis stagnan atau turun tipis ($\\approx ${fmtTexFixed(gPerCap, 2)}\\%$).`;
  } else {
    correctOpt = `Pendapatan riil per kapita meningkat nyata sekitar $${gPerCapAbsTex}\\%$, karena pertumbuhan output riil ($\\approx ${gRealTex}\\%$) melampaui laju pertambahan penduduk ($${gPop}\\%$).`;
    conclusionExpl = `Karena pertumbuhan output riil ($\\approx ${gRealTex}\\%$) lebih tinggi daripada pertumbuhan penduduk ($${gPop}\\%$), pendapatan riil per kapita meningkat sekitar $${gPerCapAbsTex}\\%$ per tahun.`;
  }

  const options = ensureDistinctOptions(
    [
      correctOpt,
      `Kemakmuran riil penduduk melonjak sebesar $${gNom}\\%$ karena seluruh kenaikan PDB mencerminkan barang baru.`,
      `Pendapatan riil per kapita pasti naik sebesar $${infl}\\%$ karena inflasi meningkatkan daya beli masyarakat.`,
      `Pendapatan riil per kapita turun drastis sebesar $${gNom}\\%$ akibat tingginya laju pertumbuhan penduduk.`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Dalam satu tahun, PDB harga berlaku suatu negara tumbuh sebesar $${gNom}\\%$, sementara tingkat inflasi (kenaikan indeks harga) tercatat $${infl}\\%$ dan laju pertambahan penduduk adalah $${gPop}\\%$. Kesimpulan paling tepat mengenai perkembangan kemakmuran ekonomi riil per kapita pada tahun tersebut adalah:`,
    options,
    correctIndex: 0,
    explanation: `Laju pertumbuhan PDB riil dapat dihitung dengan $\\frac{${gNomDec}}{${inflDec}} - 1 \\approx ${gRealTex}\\%$ (atau aproksimasi $${gNom}\\% - ${infl}\\% = ${approxReal}\\%$). ${conclusionExpl}`,
  };
};

const genEkonomi023: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [6400, 420, 510, 150],
    [7800, 480, 620, 180],
    [4100, 290, 340, 90],
    [8500, 550, 680, 230],
    [5900, 380, 460, 140],
  ] as const;
  const [pnb, dep, indTax, sub] = pickTuple(variantIndex, tuples);
  const pnn = pnb - dep;
  const netBeforeSub = pnn - indTax;
  const ni = netBeforeSub + sub;

  return {
    ...q,
    visual: {
      kind: 'table',
      title: 'Data Agregat Nasional Negara W (Rp miliar)',
      headers: ['Komponen', 'Nilai (Rp miliar)'],
      rows: [
        ['Produk Nasional Bruto (PNB)', fmtIdInt(pnb)],
        ['Depresiasi (Penyusutan)', fmtIdInt(dep)],
        ['Pajak Tak Langsung', fmtIdInt(indTax)],
        ['Pendapatan Nasional (NI / PNN biaya faktor)', fmtIdInt(ni)],
      ],
    },
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(sub) }],
    explanation: `Pertama hitung $PNN_{\\text{harga pasar}} = PNB - \\text{Depresiasi} = ${fmtTexInt(pnb)} - ${fmtTexInt(dep)} = ${fmtTexInt(pnn)}$ miliar. Gunakan hubungan $NI = PNN_{\\text{harga pasar}} - \\text{Pajak Tak Langsung} + \\text{Subsidi} \\Rightarrow ${fmtTexInt(ni)} = ${fmtTexInt(pnn)} - ${fmtTexInt(indTax)} + \\text{Subsidi} \\Rightarrow ${fmtTexInt(ni)} = ${fmtTexInt(netBeforeSub)} + \\text{Subsidi}$, sehingga $\\text{Subsidi} = ${fmtTexInt(sub)}$ miliar rupiah.`,
  };
};

// ---------------------------------------------------------------------------
// BAB 4: Keseimbangan Ekonomi 2 Sektor
// ---------------------------------------------------------------------------

const genEkonomi027: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [120, 0.8, 300],
    [180, 0.7, 500],
    [200, 0.6, 500],
    [160, 0.75, 600],
    [100, 0.85, 400],
  ] as const;
  const [a, mpc, step] = pickTuple(variantIndex, tuples);
  const yd1 = step;
  const yd2 = step * 2;
  const yd3 = step * 3;
  const c0 = a;
  const c1 = Math.round(a + mpc * yd1);
  const c2 = Math.round(a + mpc * yd2);
  const c3 = Math.round(a + mpc * yd3);
  const s0 = -a;
  const s1 = yd1 - c1;
  const s2 = yd2 - c2;
  const s3 = yd3 - c3;
  const deltaC = c2 - c1;

  return {
    ...q,
    prompt: `Perhatikan tabel skedul konsumsi dan tabungan rumah tangga di atas. Hitunglah nilai kecenderungan mengonsumsi marjinal ($MPC$) dan besarnya tabungan ($S$) ketika pendapatan disposebel $Y_d = ${fmtTexInt(yd3)}$.`,
    visual: {
      kind: 'table',
      title: 'Skedul Konsumsi dan Tabungan (dalam Rp miliar)',
      headers: ['Pendapatan Disposebel ($Y_d$)', 'Konsumsi ($C$)', 'Tabungan ($S$)'],
      rows: [
        ['0', fmtIdInt(c0), fmtIdInt(s0)],
        [fmtIdInt(yd1), fmtIdInt(c1), fmtIdInt(s1)],
        [fmtIdInt(yd2), fmtIdInt(c2), fmtIdInt(s2)],
        [fmtIdInt(yd3), fmtIdInt(c3), '?'],
      ],
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(mpc) },
      {
        ...q.blanks[1],
        label: `Tabungan (S) saat Yd = ${fmtIdInt(yd3)}`,
        acceptedAnswers: numAnswers(s3),
      },
    ],
    explanation: `Nilai $MPC = \\frac{\\Delta C}{\\Delta Y_d} = \\frac{${fmtTexInt(c2)} - ${fmtTexInt(c1)}}{${fmtTexInt(yd2)} - ${fmtTexInt(yd1)}} = \\frac{${fmtTexInt(deltaC)}}{${fmtTexInt(step)}} = ${fmtTexDec(mpc, 2)}$. Pada saat $Y_d = ${fmtTexInt(yd3)}$ dan $C = ${fmtTexInt(c3)}$, besarnya tabungan adalah $S = Y_d - C = ${fmtTexInt(yd3)} - ${fmtTexInt(c3)} = ${fmtTexInt(s3)}$ miliar rupiah.`,
  };
};

const genEkonomi029: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [180, 0.75],
    [360, 0.75],
    [240, 0.7],
    [400, 0.8],
    [360, 0.6],
  ] as const;
  const [a, b] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - b, 2);
  const yd = Math.round(a / mps);

  return {
    ...q,
    prompt: `Diketahui fungsi konsumsi rumah tangga adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$. Pada tingkat pendapatan disposebel ($Y_d$) berapakah rumah tangga mencapai titik impas (tabungan $S = 0$)?`,
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(yd) }],
    explanation: `Titik impas terjadi saat seluruh pendapatan habis dikonsumsi ($C = Y_d$, atau $S = 0$). Dari $Y_d = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, diperoleh $${fmtTexDec(mps, 2)}Y_d = ${fmtTexInt(a)} \\Rightarrow Y_d = \\frac{${fmtTexInt(a)}}{${fmtTexDec(mps, 2)}} = ${fmtTexInt(yd)}$.`,
  };
};

const genEkonomi033: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [240, 0.75, 1200],
    [150, 0.8, 1500],
    [200, 0.6, 1000],
    [140, 0.75, 2000],
    [280, 0.7, 2000],
  ] as const;
  const [a, b, yd] = pickTuple(variantIndex, tuples);
  const c = Math.round(a + b * yd);
  const s = yd - c;
  const apc = cleanNum(c / yd, 4);
  const aps = cleanNum(s / yd, 4);

  return {
    ...q,
    prompt: `Diketahui fungsi konsumsi rumah tangga adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$. Hitunglah nilai $APC$ dan $APS$ ketika tingkat pendapatan disposebel $Y_d = ${fmtTexInt(yd)}$.`,
    blanks: [
      {
        ...q.blanks[0],
        label: `Nilai APC saat Yd = ${fmtIdInt(yd)}`,
        acceptedAnswers: numAnswers(apc),
      },
      {
        ...q.blanks[1],
        label: `Nilai APS saat Yd = ${fmtIdInt(yd)}`,
        acceptedAnswers: numAnswers(aps),
      },
    ],
    explanation: `Saat $Y_d = ${fmtTexInt(yd)}$, konsumsi $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(${fmtTexInt(yd)}) = ${fmtTexInt(c)}$, sehingga $APC = \\frac{${fmtTexInt(c)}}{${fmtTexInt(yd)}} = ${fmtTexDec(apc, 2)}$. Tabungan $S = ${fmtTexInt(yd)} - ${fmtTexInt(c)} = ${fmtTexInt(s)}$, sehingga $APS = \\frac{${fmtTexInt(s)}}{${fmtTexInt(yd)}} = ${fmtTexDec(aps, 2)}$ (dan memenuhi $APC + APS = 1$).`,
  };
};

const genEkonomi035: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [1200, 700, 600, 10],
    [1500, 800, 900, 10],
    [1400, 600, 600, 20],
    [900, 500, 500, 10],
    [1500, 800, 800, 5],
  ] as const;
  const [cost, pv1, pv2, rPct] = pickTuple(variantIndex, tuples);
  const factor1 = cleanNum(1 + rPct / 100, 2);
  const factor2 = cleanNum(factor1 * factor1, 4);
  const y1 = Math.round(pv1 * factor1);
  const y2 = Math.round(pv2 * factor2);
  const ns = pv1 + pv2;
  const verdict =
    ns > cost
      ? `Karena $NS > \\text{biaya mesin } (${fmtTexInt(cost)}\\text{ juta})$, proyek ini menguntungkan.`
      : ns < cost
        ? `Karena $NS < \\text{biaya mesin } (${fmtTexInt(cost)}\\text{ juta})$, proyek ini tidak menguntungkan.`
        : `Karena $NS = \\text{biaya mesin } (${fmtTexInt(cost)}\\text{ juta})$, proyek ini berada pada titik impas.`;

  return {
    ...q,
    prompt: `Sebuah perusahaan mempertimbangkan membeli mesin seharga ${fmtRpSpace(cost)} juta. Mesin tersebut diperkirakan menghasilkan pendapatan bersih sebesar $Y_1 = \\text{Rp } ${fmtTexInt(y1)}$ juta pada akhir tahun ke-1 dan $Y_2 = \\text{Rp } ${fmtTexInt(y2)}$ juta pada akhir tahun ke-2 (setelah itu tidak bernilai). Jika suku bunga berlaku $r = ${rPct}\\%$ per tahun, berapakah Nilai Sekarang ($NS$) dari seluruh pendapatan masa depan tersebut?`,
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(ns) }],
    explanation: `Rumus Nilai Sekarang adalah $NS = \\frac{Y_1}{(1+r)^1} + \\frac{Y_2}{(1+r)^2}$. Dengan $r = ${fmtTexFixed(rPct / 100, 2)}$, diperoleh $NS = \\frac{${fmtTexInt(y1)}}{${fmtTexDec(factor1, 2)}} + \\frac{${fmtTexInt(y2)}}{(${fmtTexDec(factor1, 2)})^2} = ${fmtTexInt(pv1)} + \\frac{${fmtTexInt(y2)}}{${fmtTexDec(factor2, 4)}} = ${fmtTexInt(pv1)} + ${fmtTexInt(pv2)} = ${fmtTexInt(ns)}$ juta rupiah. ${verdict}`,
  };
};

const genEkonomi038: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [160, 0.75, 240],
    [200, 0.8, 300],
    [180, 0.7, 270],
    [240, 0.6, 480],
    [150, 0.8, 290],
  ] as const;
  const [a, b, inv] = pickTuple(variantIndex, tuples);
  const autoSum = a + inv;
  const mps = cleanNum(1 - b, 2);
  const ye = Math.round(autoSum / mps);
  const inducedC = Math.round(b * ye);
  const ce = a + inducedC;

  return {
    ...q,
    prompt: `Perhatikan diagram keseimbangan $Y = AE$ di atas untuk perekonomian 2 sektor. Jika fungsi konsumsi adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y$ dan investasi otonomi $I = ${fmtTexInt(inv)}$, hitunglah pendapatan nasional keseimbangan ($Y_e$) dan besarnya konsumsi keseimbangan ($C_e$).`,
    visual: {
      kind: 'econ-chart',
      title: 'Keseimbangan Pendapatan Nasional 2 Sektor (Y = C + I)',
      chartType: 'ae-y',
      annotations: { ae: 'AE = C + I', ye: 'Ye' },
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(ce) },
    ],
    explanation: `Syarat keseimbangan adalah $Y = C + I \\Rightarrow Y = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y + ${fmtTexInt(inv)} = ${fmtTexInt(autoSum)} + ${fmtTexDec(b, 2)}Y$. Maka $${fmtTexDec(mps, 2)}Y = ${fmtTexInt(autoSum)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Substitusi ke fungsi konsumsi menghasilkan $C_e = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(${fmtTexInt(ye)}) = ${fmtTexInt(a)} + ${fmtTexInt(inducedC)} = ${fmtTexInt(ce)}$.`,
  };
};

const genEkonomi039: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [180, 0.25, 270],
    [200, 0.25, 400],
    [120, 0.2, 200],
    [240, 0.3, 420],
    [300, 0.4, 700],
  ] as const;
  const [s0Abs, s, inv] = pickTuple(variantIndex, tuples);
  const sum = s0Abs + inv;
  const ye = Math.round(sum / s);

  return {
    ...q,
    prompt: `Berdasarkan pendekatan suntikan dan bocoran ($I = S$) pada grafik di atas, diketahui fungsi tabungan rumah tangga adalah $S = -${fmtTexInt(s0Abs)} + ${fmtTexDec(s, 2)}Y$ dan investasi otonomi perusahaan $I = ${fmtTexInt(inv)}$. Hitunglah pendapatan nasional keseimbangan ($Y_e$).`,
    visual: {
      kind: 'econ-chart',
      title: 'Pendekatan Suntikan - Bocoran 2 Sektor (I = S)',
      chartType: 'injection-leakage',
      annotations: { inj: `I = ${fmtIdInt(inv)}`, leak: 'S', ye: 'Ye' },
    },
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(ye) }],
    explanation: `Pada keseimbangan 2 sektor, suntikan sama dengan bocoran ($I = S$): $${fmtTexInt(inv)} = -${fmtTexInt(s0Abs)} + ${fmtTexDec(s, 2)}Y \\Rightarrow ${fmtTexDec(s, 2)}Y = ${fmtTexInt(sum)} \\Rightarrow Y_e = \\frac{${fmtTexInt(sum)}}{${fmtTexDec(s, 2)}} = ${fmtTexInt(ye)}$.`,
  };
};

const genEkonomi040: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [1800, 1960],
    [2200, 2020],
    [1400, 1550],
    [2500, 2260],
    [2000, 2210],
  ] as const;
  const [y, ae] = pickTuple(variantIndex, tuples);
  const diff = Math.abs(ae - y);
  const isExpand = ae > y;

  const options = isExpand
    ? ensureDistinctOptions(
        [
          `Persediaan barang perusahaan menyusut tidak terencana sebesar ${fmtIdInt(diff)}, sehingga perusahaan akan menaikkan produksi (ekspansi) menuju keseimbangan.`,
          `Persediaan barang perusahaan menumpuk sebesar ${fmtIdInt(diff)}, sehingga perusahaan mengurangi jumlah produksi dan tenaga kerja.`,
          `Tabungan rumah tangga lebih besar daripada investasi perusahaan sebesar ${fmtIdInt(diff)}.`,
          'Perekonomian sudah berada dalam keseimbangan jangka panjang dan tidak ada perubahan output.',
        ],
        q.id,
      )
    : ensureDistinctOptions(
        [
          `Persediaan barang perusahaan menumpuk tidak terencana sebesar ${fmtIdInt(diff)}, sehingga perusahaan akan mengurangi produksi (kontraksi) menuju keseimbangan.`,
          `Persediaan barang perusahaan menyusut sebesar ${fmtIdInt(diff)}, sehingga perusahaan menaikkan jumlah produksi dan tenaga kerja.`,
          `Investasi perusahaan lebih besar daripada tabungan rumah tangga sebesar ${fmtIdInt(diff)}.`,
          'Perekonomian sudah berada dalam keseimbangan jangka panjang dan tidak ada perubahan output.',
        ],
        q.id,
      );

  const explanation = isExpand
    ? `Karena $AE > Y$ ($${fmtTexInt(ae)} > ${fmtTexInt(y)}$), permintaan agregat melebihi produksi saat ini sehingga stok persediaan perusahaan berkurang sebesar $${fmtTexInt(diff)}$. Hal ini memberi sinyal bagi perusahaan untuk memperluas produksi hingga tercapai $Y = AE$.`
    : `Karena $AE < Y$ ($${fmtTexInt(ae)} < ${fmtTexInt(y)}$), produksi saat ini melebihi permintaan agregat sehingga stok persediaan perusahaan menumpuk sebesar $${fmtTexInt(diff)}$. Hal ini mendorong perusahaan memangkas produksi (kontraksi) hingga tercapai $Y = AE$.`;

  return {
    ...q,
    prompt: `Dalam perekonomian 2 sektor, pada tingkat produksi $Y = ${fmtTexInt(y)}$, pengeluaran agregat yang direncanakan ($AE = C + I$) ternyata sebesar $${fmtTexInt(ae)}$. Bagaimana mekanisme penyesuaian yang akan terjadi di sektor perusahaan?`,
    options,
    correctIndex: 0,
    explanation,
  };
};

const genEkonomi042: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [0.75, 120],
    [0.6, 150],
    [0.5, 180],
    [0.8, 160],
    [0.9, 70],
  ] as const;
  const [mpc, dI] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - mpc, 2);
  const k = cleanNum(1 / mps, 2);
  const dY = Math.round(k * dI);

  return {
    ...q,
    prompt: `Dalam suatu perekonomian 2 sektor, diketahui kecenderungan mengonsumsi marjinal $MPC = ${fmtTexDec(mpc, 2)}$. Apabila investasi swasta bertambah sebesar $\\Delta I = \\text{Rp } ${fmtTexInt(dI)}$ miliar, berapakah angka pengganda (*multiplier*) dan pertambahan pendapatan nasional keseimbangan ($\\Delta Y$)?`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(k) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(dY) },
    ],
    explanation: `Angka pengganda 2 sektor adalah $k = \\frac{1}{1 - MPC} = \\frac{1}{1 - ${fmtTexDec(mpc, 2)}} = \\frac{1}{${fmtTexDec(mps, 2)}} = ${fmtTexDec(k, 2)}$. Dengan tambahan investasi $\\Delta I = ${fmtTexInt(dI)}$ miliar, pendapatan nasional bertambah sebesar $\\Delta Y = k \\times \\Delta I = ${fmtTexDec(k, 2)} \\times ${fmtTexInt(dI)} = ${fmtTexInt(dY)}$ miliar rupiah.`,
  };
};

const genEkonomi046: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [240, 160, 0.8, 260],
    [180, 120, 0.75, 220],
    [300, 200, 0.75, 400],
    [220, 140, 0.6, 380],
    [280, 190, 0.8, 320],
  ] as const;
  const [a1, a2, b, inv] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - b, 2);
  const y1 = Math.round((a1 + inv) / mps);
  const ae2Auto = a2 + inv;
  const y2 = Math.round(ae2Auto / mps);
  const drop = y1 - y2;
  const inducedS2 = Math.round(mps * y2);
  const s2 = -a2 + inducedS2;

  return {
    ...q,
    prompt: `Awalnya suatu ekonomi 2 sektor memiliki $C = ${fmtTexInt(a1)} + ${fmtTexDec(b, 2)}Y$ dan $I = ${fmtTexInt(inv)}$, sehingga keseimbangan awal $Y_1 = ${fmtTexInt(y1)}$ dan $S_1 = ${fmtTexInt(inv)}$. Kemudian rumah tangga menjadi lebih hemat sehingga fungsi konsumsi turun menjadi $C_2 = ${fmtTexInt(a2)} + ${fmtTexDec(b, 2)}Y$ sementara $I$ tetap $${fmtTexInt(inv)}$. Hitunglah pendapatan keseimbangan baru ($Y_2$) dan jumlah tabungan keseimbangan baru ($S_2$).`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(y2) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(s2) },
    ],
    explanation: `Pada fungsi baru, $AE_2 = ${fmtTexInt(a2)} + ${fmtTexDec(b, 2)}Y + ${fmtTexInt(inv)} = ${fmtTexInt(ae2Auto)} + ${fmtTexDec(b, 2)}Y$. Dari $Y_2 = AE_2$ diperoleh $${fmtTexDec(mps, 2)}Y_2 = ${fmtTexInt(ae2Auto)} \\Rightarrow Y_2 = ${fmtTexInt(y2)}$ (turun ${fmtTexInt(drop)} dari $Y_1$). Sedangkan tabungan keseimbangan baru adalah $S_2 = -${fmtTexInt(a2)} + ${fmtTexDec(mps, 2)}(${fmtTexInt(y2)}) = -${fmtTexInt(a2)} + ${fmtTexInt(inducedS2)} = ${fmtTexInt(s2)} = I$, tidak bertambah sama sekali.`,
  };
};

// ---------------------------------------------------------------------------
// BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal
// ---------------------------------------------------------------------------

const genEkonomi052: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [140, 0.75, 80, 1200],
    [180, 0.8, 100, 1500],
    [200, 0.7, 60, 1000],
    [160, 0.75, 120, 1600],
    [220, 0.6, 150, 1400],
  ] as const;
  const [a, b, tax, yEval] = pickTuple(variantIndex, tuples);
  const taxEffect = Math.round(b * tax);
  const newIntercept = a - taxEffect;
  const cEval = Math.round(newIntercept + b * yEval);

  return {
    ...q,
    prompt: `Diketahui fungsi konsumsi awal sebelum pajak adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$. Jika pemerintah memungut pajak tetap sebesar $T = ${fmtTexInt(tax)}$, tentukan nilai intersep baru fungsi konsumsi terhadap pendapatan nasional ($Y$) serta besarnya konsumsi ($C$) ketika $Y = ${fmtTexInt(yEval)}$.`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(newIntercept) },
      {
        ...q.blanks[1],
        label: `Besarnya konsumsi (C) saat Y = ${fmtIdInt(yEval)}`,
        acceptedAnswers: numAnswers(cEval),
      },
    ],
    explanation: `Substitusikan $Y_d = Y - T = Y - ${fmtTexInt(tax)}$ ke fungsi konsumsi: $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(Y - ${fmtTexInt(tax)}) = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y - ${fmtTexInt(taxEffect)} = ${fmtTexInt(newIntercept)} + ${fmtTexDec(b, 2)}Y$. Intersep barunya menjadi $${fmtTexInt(newIntercept)}$. Saat $Y = ${fmtTexInt(yEval)}$, konsumsi $C = ${fmtTexInt(newIntercept)} + ${fmtTexDec(b, 2)}(${fmtTexInt(yEval)}) = ${fmtTexInt(cEval)}$.`,
  };
};

const genEkonomi055: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [180, 0.8, 100, 260, 240],
    [200, 0.75, 120, 250, 240],
    [160, 0.75, 80, 180, 170],
    [220, 0.8, 150, 220, 260],
    [240, 0.6, 100, 320, 260],
  ] as const;
  const [a, b, tax, inv, gov] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - b, 2);
  const aNet = Math.round(a - b * tax);
  const autoSum = aNet + inv + gov;
  const ye = Math.round(autoSum / mps);
  const yd = ye - tax;
  const se = Math.round(-a + mps * yd);
  const inj = inv + gov;

  return {
    ...q,
    prompt: `Perhatikan diagram keseimbangan $Y = AE$ untuk perekonomian 3 sektor di atas. Diketahui $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, pajak tetap $T = ${fmtTexInt(tax)}$, investasi $I = ${fmtTexInt(inv)}$, dan belanja pemerintah $G = ${fmtTexInt(gov)}$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) dan tabungan rumah tangga pada keseimbangan ($S_e$).`,
    visual: {
      kind: 'econ-chart',
      title: 'Keseimbangan Ekonomi 3 Sektor (Pajak Tetap)',
      chartType: 'ae-y',
      annotations: { ae: 'AE = C + I + G', ye: 'Ye' },
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(se) },
    ],
    explanation: `Fungsi konsumsi terhadap $Y$ adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(Y - ${fmtTexInt(tax)}) = ${fmtTexInt(aNet)} + ${fmtTexDec(b, 2)}Y$. Dari $Y = C + I + G$ diperoleh $Y = ${fmtTexInt(aNet)} + ${fmtTexDec(b, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(gov)} = ${fmtTexInt(autoSum)} + ${fmtTexDec(b, 2)}Y \\Rightarrow ${fmtTexDec(mps, 2)}Y = ${fmtTexInt(autoSum)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Pada $Y_e = ${fmtTexInt(ye)}$, $Y_d = ${fmtTexInt(ye)} - ${fmtTexInt(tax)} = ${fmtTexInt(yd)}$, sehingga $S_e = -${fmtTexInt(a)} + ${fmtTexDec(mps, 2)}(${fmtTexInt(yd)}) = ${fmtTexInt(se)}$ (memenuhi $S + T = ${fmtTexInt(se)} + ${fmtTexInt(tax)} = ${fmtTexInt(inj)} = I + G$).`,
  };
};

const genEkonomi057: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [180, 0.75, 0.2, 220, 200],
    [240, 0.8, 0.25, 360, 400],
    [240, 0.5, 0.2, 360, 480],
    [200, 0.8, 0.25, 320, 440],
    [220, 0.75, 0.2, 260, 400],
  ] as const;
  const [a, b, t, inv, gov] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const slope = cleanNum(b * oneMinusT, 2);
  const denom = cleanNum(1 - slope, 2);
  const autoSum = a + inv + gov;
  const ye = Math.round(autoSum / denom);
  const taxTotal = Math.round(t * ye);
  const bud = taxTotal - gov;
  const budStatus =
    bud > 0 ? 'surplus anggaran' : bud < 0 ? 'defisit anggaran' : 'anggaran berimbang';

  return {
    ...q,
    prompt: `Merujuk pada grafik suntikan-bocoran $I + G = S + T$ di atas, diketahui $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, pajak proporsional $T = ${fmtTexDec(t, 2)}Y$, investasi $I = ${fmtTexInt(inv)}$, dan pengeluaran pemerintah $G = ${fmtTexInt(gov)}$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) serta saldo anggaran pemerintah ($T - G$) pada posisi keseimbangan.`,
    visual: {
      kind: 'econ-chart',
      title: 'Pendekatan Suntikan - Bocoran 3 Sektor (Pajak Proporsional)',
      chartType: 'injection-leakage',
      annotations: { inj: 'I + G', leak: 'S + T', ye: 'Ye' },
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(bud) },
    ],
    explanation: `Karena $T = ${fmtTexDec(t, 2)}Y$, maka $Y_d = ${fmtTexDec(oneMinusT, 2)}Y$ dan $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(${fmtTexDec(oneMinusT, 2)}Y) = ${fmtTexInt(a)} + ${fmtTexDec(slope, 2)}Y$. Pada keseimbangan $Y = C + I + G \\Rightarrow Y = ${fmtTexInt(a)} + ${fmtTexDec(slope, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(gov)} = ${fmtTexInt(autoSum)} + ${fmtTexDec(slope, 2)}Y \\Rightarrow ${fmtTexDec(denom, 2)}Y = ${fmtTexInt(autoSum)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Pajak yang terkumpul $T = ${fmtTexDec(t, 2)}(${fmtTexInt(ye)}) = ${fmtTexInt(taxTotal)}$, sehingga saldo anggaran $T - G = ${fmtTexInt(taxTotal)} - ${fmtTexInt(gov)} = ${fmtSigned(bud)}$ (${budStatus}).`,
  };
};

const genEkonomi059: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [0.8, 0.15, true],
    [0.625, 0.2, true],
    [0.75, 0.5, true],
    [0.8, 0.2, false],
    [0.8, 0.3, false],
  ] as const;
  const [b, t, exact] = pickTuple(variantIndex, tuples);
  const bt = cleanNum(b * t, 4);
  const mps = cleanNum(1 - b, 4);
  const denom = cleanNum(mps + bt, 4);
  const kG = exact ? cleanNum(1 / denom, 3) : cleanNum(1 / denom, 2);
  const wrongLump = cleanNum(1 / mps, 2);
  const wrongNoB = cleanNum(1 / (mps + t), 2);
  const wrongDouble = cleanNum(kG + 1.2, 2);

  const decK = exact ? (Number.isInteger(kG) ? 1 : kG.toString().split('.')[1].length) : 2;
  const eqSign = exact ? '=' : '\\approx';
  const decB = b.toString().split('.')[1]?.length ?? 1;
  const decT = t.toString().split('.')[1]?.length ?? 2;

  const fmtOpt = (val: number, d: number) =>
    Number.isInteger(val) ? fmtIdFixed(val, 1) : fmtIdDec(val, d);

  const options = ensureDistinctOptions(
    [
      fmtOpt(kG, decK),
      fmtOpt(wrongLump, 2),
      fmtOpt(wrongNoB, 2),
      fmtOpt(wrongDouble, 2),
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Dalam perekonomian 3 sektor dengan pajak proporsional, diketahui kecenderungan mengonsumsi marjinal $MPC = ${fmtTexDec(b, decB)}$ dan tarif pajak proporsional $t = ${fmtTexFixed(t, Math.max(2, decT))}$. Berapakah besarnya angka pengganda (*multiplier*) pengeluaran pemerintah ($k_G$)?`,
    options,
    correctIndex: 0,
    explanation: `Rumus multiplier belanja pemerintah dengan pajak proporsional adalah $k_G = \\frac{1}{1 - b + bt} = \\frac{1}{1 - b(1 - t)}$. Dengan $b = ${fmtTexDec(b, decB)}$ dan $t = ${fmtTexFixed(t, Math.max(2, decT))}$, diperoleh $k_G = \\frac{1}{1 - ${fmtTexDec(b, decB)} + ${fmtTexDec(b, decB)}(${fmtTexFixed(t, Math.max(2, decT))})} = \\frac{1}{${fmtTexDec(mps, 3)} + ${fmtTexDec(bt, 3)}} = \\frac{1}{${fmtTexDec(denom, 3)}} ${eqSign} ${fmtTexFixed(kG, decK)}$.`,
  };
};

const genEkonomi060: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [2600, 3200, 0.75],
    [3000, 3800, 0.8],
    [1800, 2300, 0.6],
    [3200, 4100, 0.75],
    [2200, 2700, 0.8],
  ] as const;
  const [y0, yf, mpc] = pickTuple(variantIndex, tuples);
  const kG = cleanNum(1 / (1 - mpc), 2);
  const diff = yf - y0;
  const gap = Math.round(diff / kG);

  return {
    ...q,
    prompt: `Grafik di atas menggambarkan kondisi perekonomian di bawah kapasitas kesempatan kerja penuh ($Y_0 < Y_f$). Diketahui keseimbangan saat ini $Y_0 = ${fmtTexInt(y0)}$, pendapatan nasional kesempatan kerja penuh $Y_f = ${fmtTexInt(yf)}$, $MPC = ${fmtTexDec(mpc, 2)}$, dan pajak bersifat tetap. Hitunglah besarnya jurang deflasi (*deflationary gap*), yang juga merupakan tambahan belanja pemerintah ($\\Delta G$) untuk mencapai $Y_f$.`,
    visual: {
      kind: 'econ-chart',
      title: 'Jurang Deflasi pada Kesempatan Kerja Penuh (Yf)',
      chartType: 'gap',
    },
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(gap) }],
    explanation: `Pada pajak tetap dengan $MPC = ${fmtTexDec(mpc, 2)}$, multiplier adalah $k_G = \\frac{1}{1 - ${fmtTexDec(mpc, 2)}} = ${fmtTexDec(kG, 2)}$. Kekurangan output menuju kesempatan kerja penuh adalah $Y_f - Y_0 = ${fmtTexInt(yf)} - ${fmtTexInt(y0)} = ${fmtTexInt(diff)}$. Maka jurang deflasi (kekurangan pengeluaran agregat pada $Y_f$) sekaligus kebutuhan $\\Delta G$ adalah $\\frac{${fmtTexInt(diff)}}{${fmtTexDec(kG, 2)}} = ${fmtTexInt(gap)}$.`,
  };
};

const genEkonomi061: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [0.8, 1000],
    [0.75, 900],
    [0.6, 600],
    [0.8, 600],
    [0.75, 1500],
  ] as const;
  const [b, dY] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - b, 2);
  const kT = cleanNum(-b / mps, 2);
  const dT = Math.round(dY / kT);
  const absT = Math.abs(dT);
  const wrongG = Math.round(dY * mps);
  const wrongMpc = Math.round(dY * b);

  const options = ensureDistinctOptions(
    [
      `Menurunkan pajak tetap sebesar ${fmtRpSpace(absT)} miliar ($\\Delta T = -${fmtTexInt(absT)}$)`,
      `Menurunkan pajak tetap sebesar ${fmtRpSpace(wrongG)} miliar ($\\Delta T = -${fmtTexInt(wrongG)}$)`,
      `Menaikkan pajak tetap sebesar ${fmtRpSpace(absT)} miliar ($\\Delta T = +${fmtTexInt(absT)}$)`,
      `Menurunkan pajak tetap sebesar ${fmtRpSpace(wrongMpc)} miliar ($\\Delta T = -${fmtTexInt(wrongMpc)}$)`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Untuk mengatasi pengangguran dalam sistem pajak tetap dengan $MPC = ${fmtTexDec(b, 2)}$, pemerintah ingin menaikkan pendapatan nasional keseimbangan sebesar $\\Delta Y = ${fmtTexInt(dY)}$ miliar **hanya** melalui instrumen perubahan pajak ($\\Delta T$). Kebijakan pajak apakah yang harus ditempuh?`,
    options,
    correctIndex: 0,
    explanation: `Multiplier pajak tetap adalah $k_T = \\frac{-MPC}{1 - MPC} = \\frac{-${fmtTexDec(b, 2)}}{1 - ${fmtTexDec(b, 2)}} = ${fmtTexDec(kT, 2)}$. Agar $\\Delta Y = +${fmtTexInt(dY)}$, diperlukan $\\Delta T = \\frac{\\Delta Y}{k_T} = \\frac{${fmtTexInt(dY)}}{${fmtTexDec(kT, 2)}} = -${fmtTexInt(absT)}$ miliar (pajak diturunkan sebesar ${fmtRpSpace(absT)} miliar).`,
  };
};

const genEkonomi063: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [5000, 4400, 0.75, -90],
    [3900, 3200, 0.8, -60],
    [4800, 4000, 0.75, -110],
    [5200, 4200, 0.8, -120],
    [3900, 3400, 0.6, -110],
  ] as const;
  const [ye, yf, b, dG] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - b, 2);
  const kG = cleanNum(1 / mps, 2);
  const kT = cleanNum(-b / mps, 2);
  const diff = ye - yf;
  const gap = Math.round(diff / kG);
  const dYfromG = Math.round(kG * dG);
  const remY = -diff - dYfromG;
  const dT = Math.round(remY / kT);

  return {
    ...q,
    prompt: `Suatu perekonomian mengalami tekanan inflasi dengan keseimbangan $Y_e = ${fmtTexInt(ye)}$, melampaui pendapatan nasional kesempatan kerja penuh $Y_f = ${fmtTexInt(yf)}$. Diketahui $MPC = ${fmtTexDec(b, 2)}$ dan sistem pajak adalah pajak tetap. Hitunglah besarnya jurang inflasi (*inflationary gap*), lalu jika pemerintah hanya memangkas belanja negara sebesar $\\Delta G = ${fmtTexInt(dG)}$, berapa kenaikan pajak ($\\Delta T$) yang masih dibutuhkan untuk tepat mencapai $Y_f$?`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(gap) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(dT) },
    ],
    explanation: `Dengan $MPC = ${fmtTexDec(b, 2)}$, $k_G = ${fmtTexDec(kG, 2)}$ dan $k_T = ${fmtTexDec(kT, 2)}$. Kelebihan output adalah $${fmtTexInt(ye)} - ${fmtTexInt(yf)} = ${fmtTexInt(diff)}$, sehingga jurang inflasi $= \\frac{${fmtTexInt(diff)}}{${fmtTexDec(kG, 2)}} = ${fmtTexInt(gap)}$. Pemangkasan $\\Delta G = ${fmtTexInt(dG)}$ menurunkan pendapatan sebesar $${fmtTexDec(kG, 2)} \\times (${fmtTexInt(dG)}) = ${fmtTexInt(dYfromG)}$. Sisa penurunan yang diperlukan adalah $${fmtTexInt(remY)}$, yang dicapai melalui kenaikan pajak $\\Delta T = \\frac{${fmtTexInt(remY)}}{${fmtTexDec(kT, 2)}} = +${fmtTexInt(dT)}$.`,
  };
};

const genEkonomi066: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [120, 0.25, 0.2],
    [160, 0.2, 0.2],
    [200, 0.25, 0.4],
    [150, 0.4, 0.25],
    [180, 0.3, 0.2],
  ] as const;
  const [s0Abs, s, t] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const newSlope = cleanNum(s * oneMinusT, 2);
  const wrongAdd = cleanNum(s * (1 + t), 2);
  const wrongIntUp = Math.round(s0Abs * (1 + t));
  const wrongIntDown = Math.round(s0Abs * oneMinusT);

  const options = ensureDistinctOptions(
    [
      `$S = -${fmtTexInt(s0Abs)} + ${fmtTexFixed(newSlope, 2)}Y$`,
      `$S = -${fmtTexInt(s0Abs)} + ${fmtTexFixed(wrongAdd, 2)}Y$`,
      `$S = -${fmtTexInt(wrongIntUp)} + ${fmtTexFixed(s, 2)}Y$`,
      `$S = -${fmtTexInt(wrongIntDown)} + ${fmtTexFixed(newSlope, 2)}Y$`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Diketahui fungsi tabungan rumah tangga sebelum pajak adalah $S = -${fmtTexInt(s0Abs)} + ${fmtTexDec(s, 2)}Y_d$. Jika pemerintah menerapkan pajak proporsional sebesar $T = ${fmtTexDec(t, 2)}Y$, bagaimanakah bentuk fungsi tabungan terhadap pendapatan nasional ($Y$)?`,
    options,
    correctIndex: 0,
    explanation: `Dengan $T = ${fmtTexDec(t, 2)}Y$, pendapatan disposebel menjadi $Y_d = Y - ${fmtTexDec(t, 2)}Y = ${fmtTexDec(oneMinusT, 2)}Y$. Substitusikan ke fungsi tabungan: $S = -${fmtTexInt(s0Abs)} + ${fmtTexDec(s, 2)}(${fmtTexDec(oneMinusT, 2)}Y) = -${fmtTexInt(s0Abs)} + ${fmtTexFixed(newSlope, 2)}Y$.`,
  };
};

const genEkonomi067: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [160, 0.75, 0.2, 240, 320, 1200, 2400],
    [200, 0.8, 0.25, 300, 300, 1500, 2500],
    [140, 0.75, 0.2, 180, 160, 800, 1600],
    [240, 0.8, 0.25, 320, 400, 1800, 3000],
    [300, 0.5, 0.2, 300, 360, 1000, 2000],
  ] as const;
  const [a, b, t, inv, gov, yLow, yHigh] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const slope = cleanNum(b * oneMinusT, 2);
  const denom = cleanNum(1 - slope, 2);
  const inj = inv + gov;
  const aeAuto = a + inj;
  const ye = Math.round(aeAuto / denom);
  const te = Math.round(t * ye);
  const ce = Math.round(a + slope * ye);
  const se = Math.round(ye - te - ce);

  const rowFor = (y: number): string[] => {
    const tv = Math.round(t * y);
    const ydv = y - tv;
    const cv = Math.round(a + b * ydv);
    const sv = ydv - cv;
    const aev = cv + inj;
    return [
      fmtIdInt(y),
      fmtIdInt(tv),
      fmtIdInt(ydv),
      fmtIdInt(cv),
      fmtIdInt(sv),
      fmtIdInt(inj),
      fmtIdInt(aev),
    ];
  };

  return {
    ...q,
    prompt: `Diketahui perekonomian 3 sektor memiliki fungsi $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, pajak proporsional $T = ${fmtTexDec(t, 2)}Y$, investasi $I = ${fmtTexInt(inv)}$, dan belanja pemerintah $G = ${fmtTexInt(gov)}$. Berdasarkan skedul pada tabel di atas, tentukan pendapatan nasional keseimbangan ($Y_e$) dan besarnya penerimaan pajak ($T$) pada keseimbangan tersebut.`,
    visual: {
      kind: 'table',
      title: 'Skedul Keseimbangan Ekonomi 3 Sektor (Rp miliar)',
      headers: [`Y`, `T = ${fmtIdDec(t, 2)}Y`, 'Yd', 'C', 'S', 'I + G', 'AE = C + I + G'],
      rows: [rowFor(yLow), ['?', '?', '?', '?', '?', fmtIdInt(inj), '?'], rowFor(yHigh)],
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(te) },
    ],
    explanation: `Karena $T = ${fmtTexDec(t, 2)}Y$, maka $Y_d = ${fmtTexDec(oneMinusT, 2)}Y$ dan $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(${fmtTexDec(oneMinusT, 2)}Y) = ${fmtTexInt(a)} + ${fmtTexDec(slope, 2)}Y$. Pengeluaran agregat $AE = ${fmtTexInt(a)} + ${fmtTexDec(slope, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(gov)} = ${fmtTexInt(aeAuto)} + ${fmtTexDec(slope, 2)}Y$. Pada keseimbangan $Y = AE \\Rightarrow ${fmtTexDec(denom, 2)}Y = ${fmtTexInt(aeAuto)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Saat $Y_e = ${fmtTexInt(ye)}$, pajak $T = ${fmtTexDec(t, 2)}(${fmtTexInt(ye)}) = ${fmtTexInt(te)}$, $C = ${fmtTexInt(ce)}$, $S = ${fmtTexInt(se)}$, dan $S + T = ${fmtTexInt(inj)} = I + G$.`,
  };
};

const genEkonomi068: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [0.8, 150, 0.25],
    [0.75, 200, 0.2],
    [0.75, 160, 0.2],
    [0.8, 250, 0.25],
    [0.8, 320, 0.15],
  ] as const;
  const [b, dG, t] = pickTuple(variantIndex, tuples);
  const mps = cleanNum(1 - b, 2);
  const kFixed = cleanNum(1 / mps, 2);
  const dYFixed = Math.round(kFixed * dG);
  const oneMinusT = cleanNum(1 - t, 2);
  const slopeProp = cleanNum(b * oneMinusT, 4);
  const denomProp = cleanNum(1 - slopeProp, 4);
  const kProp = cleanNum(1 / denomProp, 3);
  const dYProp = Math.round(kProp * dG);
  const diff = dYFixed - dYProp;

  const wrongFixed = Math.round((kFixed - 1) * dG);
  const wrongDiffSmall = Math.round(diff * 0.4);
  const wrongPropLow = Math.max(50, dYProp - wrongDiffSmall);

  const options = ensureDistinctOptions(
    [
      `Pada pajak tetap $\\Delta Y = ${fmtTexInt(dYFixed)}$, sedangkan pada pajak proporsional $\\Delta Y = ${fmtTexInt(dYProp)}$ (lebih kecil ${fmtIdInt(diff)} miliar).`,
      `Pada pajak tetap $\\Delta Y = ${fmtTexInt(wrongFixed)}$, sedangkan pada pajak proporsional $\\Delta Y = ${fmtTexInt(dYFixed)}$ (lebih besar ${fmtIdInt(dYFixed - wrongFixed)} miliar).`,
      `Keduanya menghasilkan pertambahan yang sama persis sebesar $\\Delta Y = ${fmtTexInt(dYFixed)}$ miliar.`,
      `Pada pajak tetap $\\Delta Y = ${fmtTexInt(dYProp)}$, sedangkan pada pajak proporsional $\\Delta Y = ${fmtTexInt(wrongPropLow)}$ (lebih kecil ${fmtIdInt(dYProp - wrongPropLow)} miliar).`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Dalam suatu perekonomian dengan $MPC = ${fmtTexDec(b, 2)}$, pemerintah menaikkan belanja negara sebesar $\\Delta G = ${fmtTexInt(dG)}$ miliar. Berapakah selisih pertambahan pendapatan nasional ($\\Delta Y$) antara sistem pajak tetap dibandingkan sistem pajak proporsional dengan tarif $t = ${fmtTexFixed(t, 2)}$?`,
    options,
    correctIndex: 0,
    explanation: `Pada pajak tetap: $k_G = \\frac{1}{1 - ${fmtTexDec(b, 2)}} = ${fmtTexDec(kFixed, 2)}$, sehingga $\\Delta Y = ${fmtTexDec(kFixed, 2)} \\times ${fmtTexInt(dG)} = ${fmtTexInt(dYFixed)}$. Pada pajak proporsional ($t = ${fmtTexFixed(t, 2)}$): $k_G = \\frac{1}{1 - ${fmtTexDec(b, 2)}(1 - ${fmtTexFixed(t, 2)})} = \\frac{1}{1 - ${fmtTexDec(slopeProp, 2)}} = ${fmtTexDec(kProp, 3)}$, sehingga $\\Delta Y = ${fmtTexDec(kProp, 3)} \\times ${fmtTexInt(dG)} = ${fmtTexInt(dYProp)}$. Jadi dampak pada pajak proporsional lebih kecil ${fmtIdInt(diff)} miliar karena sebagian pendapatan bocor ke pajak.`,
  };
};

const genEkonomi073: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [0.8, 0.25, -80],
    [0.75, 0.2, -80],
    [0.75, 0.2, -120],
    [0.8, 0.25, -120],
    [0.8, 0.15, -100],
  ] as const;
  const [b, t, dT0] = pickTuple(variantIndex, tuples);
  const bt = cleanNum(b * t, 4);
  const denom = cleanNum(1 - b + bt, 4);
  const kT0 = cleanNum(-b / denom, 3);
  const dY = Math.round(kT0 * dT0);
  const absT0 = Math.abs(dT0);

  return {
    ...q,
    prompt: `Suatu ekonomi 3 sektor menerapkan sistem pajak campuran $T = T_0 + ${fmtTexDec(t, 2)}Y$ dengan $MPC = ${fmtTexDec(b, 2)}$. Jika pemerintah menurunkan komponen pajak tetap $T_0$ sebesar $${fmtTexInt(absT0)}$ miliar ($\\Delta T_0 = ${fmtTexInt(dT0)}$), berapakah pertambahan pendapatan nasional keseimbangan ($\\Delta Y$)?`,
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(dY) }],
    explanation: `Multiplier terhadap perubahan $T_0$ pada pajak campuran adalah $k_{T_0} = \\frac{-b}{1 - b + bt} = \\frac{-${fmtTexDec(b, 2)}}{1 - ${fmtTexDec(b, 2)} + ${fmtTexDec(b, 2)}(${fmtTexDec(t, 2)})} = \\frac{-${fmtTexDec(b, 2)}}{${fmtTexDec(denom, 2)}} = ${fmtTexDec(kT0, 3)}$. Jadi $\\Delta Y = ${fmtTexDec(kT0, 3)} \\times (${fmtTexInt(dT0)}) = +${fmtTexInt(dY)}$ miliar rupiah.`,
  };
};

// ---------------------------------------------------------------------------
// BAB 6: Keseimbangan Perekonomian Terbuka
// ---------------------------------------------------------------------------

const genEkonomi078: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [180, 0.75, 80, 240, 220, 260, 0.1],
    [200, 0.8, 100, 220, 240, 200, 0.1],
    [140, 0.75, 80, 160, 180, 210, 0.1],
    [160, 0.75, 80, 200, 220, 320, 0.15],
    [180, 0.7, 100, 280, 320, 290, 0.1],
  ] as const;
  const [a, b, tax, inv, gov, exp, m] = pickTuple(variantIndex, tuples);
  const aNet = Math.round(a - b * tax);
  const aeAuto = aNet + inv + gov + exp;
  const slope = cleanNum(b - m, 2);
  const denom = cleanNum(1 - slope, 2);
  const ye = Math.round(aeAuto / denom);
  const me = Math.round(m * ye);
  const nx = exp - me;

  return {
    ...q,
    prompt: `Perhatikan diagram keseimbangan $Y = AE$ untuk perekonomian terbuka di atas. Diketahui $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, pajak tetap $T = ${fmtTexInt(tax)}$, investasi $I = ${fmtTexInt(inv)}$, belanja pemerintah $G = ${fmtTexInt(gov)}$, ekspor $X = ${fmtTexInt(exp)}$, dan impor $M = ${fmtTexDec(m, 2)}Y$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) serta saldo neraca perdagangan ($X - M$) pada keseimbangan tersebut.`,
    visual: {
      kind: 'econ-chart',
      title: 'Keseimbangan Perekonomian Terbuka 4 Sektor',
      chartType: 'ae-y',
      annotations: { ae: 'AE = C+I+G+(X-M)', ye: 'Ye' },
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(nx) },
    ],
    explanation: `Fungsi konsumsi terhadap $Y$ adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(Y - ${fmtTexInt(tax)}) = ${fmtTexInt(aNet)} + ${fmtTexDec(b, 2)}Y$. Maka $AE = ${fmtTexInt(aNet)} + ${fmtTexDec(b, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(gov)} + ${fmtTexInt(exp)} - ${fmtTexDec(m, 2)}Y = ${fmtTexInt(aeAuto)} + ${fmtTexDec(slope, 2)}Y$. Dari $Y = AE$ diperoleh $${fmtTexDec(denom, 2)}Y = ${fmtTexInt(aeAuto)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Impor pada keseimbangan adalah $M = ${fmtTexDec(m, 2)}(${fmtTexInt(ye)}) = ${fmtTexInt(me)}$, sehingga neraca perdagangan $X - M = ${fmtTexInt(exp)} - ${fmtTexInt(me)} = ${fmtTexInt(nx)}$ (${fmtTradeLabel(nx)}).`,
  };
};

const genEkonomi081: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [180, 0.8, 0.25, 300, 380, 340, 100, 0.1],
    [220, 0.75, 0.2, 280, 420, 360, 80, 0.1],
    [160, 0.8, 0.25, 220, 320, 280, 80, 0.1],
    [200, 0.75, 0.2, 280, 480, 370, 80, 0.1],
    [180, 0.8, 0.25, 240, 460, 220, 300, 0.1],
  ] as const;
  const [a, b, t, inv, gov, exp, m0, m] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const cSlope = cleanNum(b * oneMinusT, 2);
  const aeSlope = cleanNum(cSlope - m, 2);
  const denom = cleanNum(1 - aeSlope, 2);
  const aeAuto = a + inv + gov + exp - m0;
  const ye = Math.round(aeAuto / denom);
  const te = Math.round(t * ye);
  const bud = te - gov;
  const budNote = bud > 0 ? 'surplus' : bud < 0 ? 'defisit' : 'berimbang';

  return {
    ...q,
    prompt: `Perhatikan diagram suntikan-bocoran $I + G + X = S + T + M$ di atas. Diketahui $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, pajak proporsional $T = ${fmtTexDec(t, 2)}Y$, investasi $I = ${fmtTexInt(inv)}$, belanja pemerintah $G = ${fmtTexInt(gov)}$, ekspor $X = ${fmtTexInt(exp)}$, dan impor $M = ${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}Y$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) dan saldo anggaran pemerintah ($T - G$) pada posisi keseimbangan.`,
    visual: {
      kind: 'econ-chart',
      title: 'Pendekatan Suntikan - Bocoran Ekonomi Terbuka',
      chartType: 'injection-leakage',
      annotations: { inj: 'I + G + X', leak: 'S + T + M', ye: 'Ye' },
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(bud) },
    ],
    explanation: `Dari $T = ${fmtTexDec(t, 2)}Y$, diperoleh $Y_d = ${fmtTexDec(oneMinusT, 2)}Y$ dan $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(${fmtTexDec(oneMinusT, 2)}Y) = ${fmtTexInt(a)} + ${fmtTexDec(cSlope, 2)}Y$. Maka $AE = ${fmtTexInt(a)} + ${fmtTexDec(cSlope, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(gov)} + ${fmtTexInt(exp)} - (${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}Y) = ${fmtTexInt(aeAuto)} + ${fmtTexDec(aeSlope, 2)}Y$. Pada keseimbangan $Y = AE \\Rightarrow ${fmtTexDec(denom, 2)}Y = ${fmtTexInt(aeAuto)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Pajak $T = ${fmtTexDec(t, 2)}(${fmtTexInt(ye)}) = ${fmtTexInt(te)}$, sehingga saldo anggaran pemerintah $T - G = ${fmtTexInt(te)} - ${fmtTexInt(gov)} = ${fmtSigned(bud)}$ (${budNote}).`,
  };
};

const genEkonomi083: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [0.75, 0.25, 140],
    [0.8, 0.05, 120],
    [0.8, 0.12, 160],
    [0.85, 0.05, 90],
    [0.7, 0.1, 160],
  ] as const;
  const [b, m, dX] = pickTuple(variantIndex, tuples);
  const denom = cleanNum(1 - b + m, 4);
  const k4 = cleanNum(1 / denom, 3);
  const dY = Math.round(k4 * dX);

  return {
    ...q,
    prompt: `Suatu perekonomian terbuka menerapkan sistem pajak tetap dengan $MPC = ${fmtTexDec(b, 2)}$ dan kecenderungan mengimpor marjinal $MPM = m = ${fmtTexDec(m, 2)}$. Hitunglah angka pengganda perekonomian terbuka ($k_4$) serta pertambahan pendapatan nasional ($\\Delta Y$) apabila ekspor meningkat sebesar $\\Delta X = ${fmtTexInt(dX)}$ miliar.`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(k4) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(dY) },
    ],
    explanation: `Pada pajak tetap dalam ekonomi terbuka, $k_4 = \\frac{1}{1 - MPC + m} = \\frac{1}{1 - ${fmtTexDec(b, 2)} + ${fmtTexDec(m, 2)}} = \\frac{1}{${fmtTexDec(denom, 2)}} = ${fmtTexDec(k4, 3)}$. Ketika ekspor naik $\\Delta X = ${fmtTexInt(dX)}$ miliar, pendapatan nasional naik sebesar $\\Delta Y = ${fmtTexDec(k4, 3)} \\times ${fmtTexInt(dX)} = ${fmtTexInt(dY)}$ miliar rupiah.`,
  };
};

const genEkonomi086: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [0.8, 0.1, 0.12, 140],
    [0.9, 0.1, 0.06, 120],
    [0.8, 0.25, 0.4, 200],
    [0.8, 0.1, 0.04, 160],
    [0.8, 0.25, 0.1, 220],
  ] as const;
  const [b, t, m, dG] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const cSlope = cleanNum(b * oneMinusT, 2);
  const denom = cleanNum(1 - cSlope + m, 2);
  const k4 = cleanNum(1 / denom, 3);
  const dY = Math.round(k4 * dG);

  return {
    ...q,
    prompt: `Diketahui perekonomian terbuka memiliki $MPC = ${fmtTexDec(b, 2)}$, tarif pajak proporsional $t = ${fmtTexDec(t, 2)}$, dan $MPM = m = ${fmtTexDec(m, 2)}$. Hitunglah angka pengganda perekonomian terbuka ($k_4$) dan kenaikan pendapatan nasional ($\\Delta Y$) jika pemerintah menambah belanja sebesar $\\Delta G = ${fmtTexInt(dG)}$.`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(k4) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(dY) },
    ],
    explanation: `Rumus multiplier ekonomi terbuka dengan pajak proporsional adalah $k_4 = \\frac{1}{1 - b(1 - t) + m} = \\frac{1}{1 - ${fmtTexDec(b, 2)}(1 - ${fmtTexDec(t, 2)}) + ${fmtTexDec(m, 2)}} = \\frac{1}{1 - ${fmtTexDec(cSlope, 2)} + ${fmtTexDec(m, 2)}} = \\frac{1}{${fmtTexDec(denom, 2)}} = ${fmtTexDec(k4, 3)}$. Dengan $\\Delta G = ${fmtTexInt(dG)}$, maka $\\Delta Y = ${fmtTexDec(k4, 3)} \\times ${fmtTexInt(dG)} = ${fmtTexInt(dY)}$.`,
  };
};

const genEkonomi088: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [160, 0.8, 0.25, 280, 320, 300, 60, 0.1, 2400],
    [180, 0.75, 0.2, 320, 340, 340, 80, 0.1, 2500],
    [120, 0.8, 0.25, 240, 260, 240, 60, 0.1, 2000],
    [200, 0.75, 0.2, 350, 390, 300, 40, 0.1, 2600],
    [180, 0.8, 0.25, 240, 480, 250, 100, 0.1, 2400],
  ] as const;
  const [a, b, t, inv, g0, exp, m0, m, yf] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const cSlope = cleanNum(b * oneMinusT, 2);
  const aeSlope = cleanNum(cSlope - m, 2);
  const denom = cleanNum(1 - aeSlope, 2);
  const k4 = cleanNum(1 / denom, 2);
  const aeAuto = a + inv + g0 + exp - m0;
  const ye = Math.round(aeAuto * k4);
  const dY = yf - ye;
  const dG = Math.round(dY / k4);
  const gNew = g0 + dG;
  const tF = Math.round(t * yf);
  const budF = tF - gNew;
  const budStatus = budF > 0 ? 'surplus' : budF < 0 ? 'defisit' : 'berimbang';

  return {
    ...q,
    prompt: `Berdasarkan data perekonomian terbuka pada tabel di atas, diketahui kapasitas kesempatan kerja penuh berada pada $Y_F = ${fmtTexInt(yf)}$. Hitunglah: (1) pendapatan nasional keseimbangan awal ($Y_e$), (2) tambahan belanja pemerintah ($\\Delta G$) yang diperlukan agar perekonomian tepat mencapai $Y_F$, dan (3) saldo anggaran pemerintah ($T - G_{\\text{baru}}$) setelah kebijakan tersebut diterapkan pada $Y_F$.`,
    visual: {
      kind: 'table',
      title: 'Parameter Perekonomian Terbuka 4 Sektor',
      headers: ['Variabel / Fungsi', 'Persamaan / Nilai'],
      rows: [
        ['Fungsi Konsumsi ($C$)', `$${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$`],
        ['Pajak Proporsional ($T$)', `$${fmtTexDec(t, 2)}Y$`],
        ['Investasi Otonomi ($I$)', `$${fmtTexInt(inv)}$`],
        ['Pengeluaran Pemerintah Awal ($G_0$)', `$${fmtTexInt(g0)}$`],
        ['Ekspor Otonomi ($X$)', `$${fmtTexInt(exp)}$`],
        ['Fungsi Impor ($M$)', `$${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}Y$`],
      ],
    },
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      {
        ...q.blanks[1],
        label: `2. Tambahan belanja pemerintah (ΔG) ke YF = ${fmtIdInt(yf)}`,
        acceptedAnswers: numAnswers(dG),
      },
      { ...q.blanks[2], acceptedAnswers: numAnswers(budF) },
    ],
    explanation: `1) $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(${fmtTexDec(oneMinusT, 2)}Y) = ${fmtTexInt(a)} + ${fmtTexDec(cSlope, 2)}Y$. Maka $AE = ${fmtTexInt(a)} + ${fmtTexDec(cSlope, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(g0)} + ${fmtTexInt(exp)} - (${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}Y) = ${fmtTexInt(aeAuto)} + ${fmtTexDec(aeSlope, 2)}Y$. Dari $Y = AE \\Rightarrow ${fmtTexDec(denom, 2)}Y = ${fmtTexInt(aeAuto)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. 2) Multiplier $k_4 = \\frac{1}{1 - ${fmtTexDec(cSlope, 2)} + ${fmtTexDec(m, 2)}} = ${fmtTexDec(k4, 2)}$. Untuk naik $${fmtTexInt(dY)}$ menuju $${fmtTexInt(yf)}$, diperlukan $\\Delta G = \\frac{${fmtTexInt(dY)}}{${fmtTexDec(k4, 2)}} = ${fmtTexInt(dG)}$ (sehingga $G_{\\text{baru}} = ${fmtTexInt(gNew)}$). 3) Pada $Y_F = ${fmtTexInt(yf)}$, pajak $T = ${fmtTexDec(t, 2)}(${fmtTexInt(yf)}) = ${fmtTexInt(tF)}$, sehingga anggaran pemerintah mengalami ${budStatus} $T - G_{\\text{baru}} = ${fmtTexInt(tF)} - ${fmtTexInt(gNew)} = ${fmtSigned(budF)}$.`,
  };
};

const genEkonomi092: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [140, 0.8, 100, 260, 220, 240, 60, 0.1],
    [150, 0.75, 80, 240, 200, 310, 40, 0.15],
    [120, 0.75, 120, 240, 140, 330, 40, 0.15],
    [160, 0.8, 100, 200, 180, 220, 50, 0.1],
    [150, 0.75, 120, 200, 160, 260, 40, 0.15],
  ] as const;
  const [a, b, tax, inv, gov, exp, m0, m] = pickTuple(variantIndex, tuples);
  const aNet = Math.round(a - b * tax);
  const aeAuto = aNet + inv + gov + exp - m0;
  const aeSlope = cleanNum(b - m, 2);
  const denom = cleanNum(1 - aeSlope, 2);
  const ye = Math.round(aeAuto / denom);
  const me = Math.round(m0 + m * ye);
  const nx = exp - me;
  const tradeNote = nx > 0 ? `surplus ${fmtIdInt(nx)}` : nx < 0 ? `defisit ${fmtIdInt(Math.abs(nx))}` : 'seimbang';

  return {
    ...q,
    prompt: `Diketahui fungsi perekonomian 4 sektor: $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}Y_d$, pajak tetap $T = ${fmtTexInt(tax)}$, investasi $I = ${fmtTexInt(inv)}$, belanja pemerintah $G = ${fmtTexInt(gov)}$, ekspor $X = ${fmtTexInt(exp)}$, dan impor $M = ${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}Y$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) dan posisi neraca perdagangan ($X - M$) pada keseimbangan tersebut.`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(ye) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(nx) },
    ],
    explanation: `Konsumsi terhadap $Y$ adalah $C = ${fmtTexInt(a)} + ${fmtTexDec(b, 2)}(Y - ${fmtTexInt(tax)}) = ${fmtTexInt(aNet)} + ${fmtTexDec(b, 2)}Y$. Maka $AE = ${fmtTexInt(aNet)} + ${fmtTexDec(b, 2)}Y + ${fmtTexInt(inv)} + ${fmtTexInt(gov)} + ${fmtTexInt(exp)} - (${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}Y) = ${fmtTexInt(aeAuto)} + ${fmtTexDec(aeSlope, 2)}Y$. Dari $Y = AE$ diperoleh $${fmtTexDec(denom, 2)}Y = ${fmtTexInt(aeAuto)} \\Rightarrow Y_e = ${fmtTexInt(ye)}$. Nilai impor keseimbangan $M = ${fmtTexInt(m0)} + ${fmtTexDec(m, 2)}(${fmtTexInt(ye)}) = ${fmtTexInt(me)}$, sehingga neraca perdagangan $X - M = ${fmtTexInt(exp)} - ${fmtTexInt(me)} = ${fmtTexInt(nx)}$ (${tradeNote}).`,
  };
};

const genEkonomi093: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples = [
    [0.8, 0.25, 0.1, -75],
    [0.75, 0.2, 0.1, -60],
    [0.8, 0.1, 0.12, -50],
    [0.8, 0.1, 0.04, -80],
    [0.9, 0.1, 0.06, -50],
  ] as const;
  const [b, t, m, dT0] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const cSlope = cleanNum(b * oneMinusT, 2);
  const denom = cleanNum(1 - cSlope + m, 2);
  const kT0 = cleanNum(-b / denom, 3);
  const k4 = cleanNum(1 / denom, 3);
  const absT0 = Math.abs(dT0);
  const dY = Math.round(kT0 * dT0);
  const wrongAsG = Math.round(k4 * absT0);
  const wrongDouble = dY * 2;

  const options = ensureDistinctOptions(
    [
      `Bertambah sebesar ${fmtRpSpace(dY)} miliar`,
      `Bertambah sebesar ${fmtRpSpace(wrongAsG)} miliar`,
      `Bertambah sebesar ${fmtRpSpace(wrongDouble)} miliar`,
      `Berkurang sebesar ${fmtRpSpace(dY)} miliar`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Dalam perekonomian terbuka dengan $MPC = ${fmtTexDec(b, 2)}$, tarif pajak proporsional $t = ${fmtTexDec(t, 2)}$, dan $MPM = ${fmtTexDec(m, 2)}$, pemerintah menurunkan pajak tetap $T_0$ sebesar $${fmtTexInt(absT0)}$ miliar ($\\Delta T_0 = ${fmtTexInt(dT0)}$). Berapakah perubahan pendapatan nasional keseimbangan ($\\Delta Y$)?`,
    options,
    correctIndex: 0,
    explanation: `Multiplier terhadap $T_0$ adalah $k_{T_0} = \\frac{-b}{1 - b(1-t) + m} = \\frac{-${fmtTexDec(b, 2)}}{1 - ${fmtTexDec(b, 2)}(${fmtTexDec(oneMinusT, 2)}) + ${fmtTexDec(m, 2)}} = \\frac{-${fmtTexDec(b, 2)}}{1 - ${fmtTexDec(cSlope, 2)} + ${fmtTexDec(m, 2)}} = \\frac{-${fmtTexDec(b, 2)}}{${fmtTexDec(denom, 2)}} = ${fmtTexDec(kT0, 3)}$. Maka $\\Delta Y = ${fmtTexDec(kT0, 3)} \\times (${fmtTexInt(dT0)}) = +${fmtTexInt(dY)}$ miliar rupiah.`,
  };
};

const genEkonomi096: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [480, 400, 320, 350, 290],
    [490, 450, 350, 410, 260],
    [380, 320, 260, 300, 210],
    [600, 520, 400, 490, 320],
    [450, 400, 300, 320, 330],
  ] as const;
  const [s, inv, tax, gov, exp] = pickTuple(variantIndex, tuples);
  const inj = inv + gov + exp;
  const st = s + tax;
  const m = inj - st;
  const nx = exp - m;

  return {
    ...q,
    prompt: `Pada posisi keseimbangan suatu perekonomian terbuka, tercatat tabungan swasta $S = ${fmtTexInt(s)}$, investasi $I = ${fmtTexInt(inv)}$, penerimaan pajak $T = ${fmtTexInt(tax)}$, pengeluaran pemerintah $G = ${fmtTexInt(gov)}$, dan nilai ekspor $X = ${fmtTexInt(exp)}$. Hitunglah besarnya nilai impor ($M$) dan saldo neraca perdagangan ($X - M$).`,
    blanks: [
      { ...q.blanks[0], acceptedAnswers: numAnswers(m) },
      { ...q.blanks[1], acceptedAnswers: numAnswers(nx) },
    ],
    explanation: `Gunakan syarat keseimbangan $I + G + X = S + T + M$: $${fmtTexInt(inv)} + ${fmtTexInt(gov)} + ${fmtTexInt(exp)} = ${fmtTexInt(s)} + ${fmtTexInt(tax)} + M \\Rightarrow ${fmtTexInt(inj)} = ${fmtTexInt(st)} + M \\Rightarrow M = ${fmtTexInt(m)}$. Maka saldo neraca perdagangan adalah $X - M = ${fmtTexInt(exp)} - ${fmtTexInt(m)} = ${fmtTexInt(nx)}$ (${fmtTradeLabel(nx)}).`,
  };
};

interface Ek097Tuple {
  s0: number;
  s: number;
  t: number;
  m0: number;
  m: number;
  inv: number;
  gov: number;
  exp: number;
  yRows: readonly [number, number, number, number];
  eqY: number;
}

const genEkonomi097: VariantGenerator = (variantIndex, base) => {
  const q = asMcq(base);
  const tuples: readonly Ek097Tuple[] = [
    {
      s0: -100, s: 0.2, t: 0.25, m0: 50, m: 0.1,
      inv: 200, gov: 320, exp: 200,
      yRows: [1200, 1600, 1400, 1500],
      eqY: 1400,
    },
    {
      s0: -60, s: 0.2, t: 0.2, m0: 20, m: 0.1,
      inv: 220, gov: 360, exp: 180,
      yRows: [1200, 1400, 1600, 1800],
      eqY: 1600,
    },
    {
      s0: -120, s: 0.2, t: 0.2, m0: 20, m: 0.1,
      inv: 240, gov: 300, exp: 260,
      yRows: [1400, 1800, 1600, 2000],
      eqY: 1800,
    },
    {
      s0: -50, s: 0.2, t: 0.25, m0: 50, m: 0.05,
      inv: 210, gov: 260, exp: 180,
      yRows: [1000, 1100, 1300, 1500],
      eqY: 1300,
    },
    {
      s0: -100, s: 0.2, t: 0.2, m0: 0, m: 0.1,
      inv: 260, gov: 420, exp: 220,
      yRows: [1600, 1800, 2200, 2000],
      eqY: 2000,
    },
  ];
  const cfg = pickTuple(variantIndex, tuples);
  const inj = cfg.inv + cfg.gov + cfg.exp;

  const evalRow = (y: number) => {
    const sv = Math.round(cfg.s0 + cfg.s * y);
    const tv = Math.round(cfg.t * y);
    const mv = Math.round(cfg.m0 + cfg.m * y);
    return { y, sv, tv, mv, leak: sv + tv + mv };
  };

  const rowsData = cfg.yRows.map(evalRow);
  const eq = evalRow(cfg.eqY);
  const others = rowsData.filter((r) => r.y !== cfg.eqY);

  const budEq = eq.tv - cfg.gov;
  const nxEq = cfg.exp - eq.mv;

  const d0 = others[0];
  const d1 = others[1];
  const d2 = others[2];

  const options = ensureDistinctOptions(
    [
      `Keseimbangan terjadi pada $Y = ${fmtTexInt(eq.y)}$ dengan posisi anggaran pemerintah ${fmtBudgetLabel(budEq)} ($T - G = ${fmtTexInt(eq.tv)} - ${fmtTexInt(cfg.gov)}$).`,
      `Keseimbangan terjadi pada $Y = ${fmtTexInt(d0.y)}$ dengan posisi anggaran pemerintah ${fmtBudgetLabel(d0.tv - cfg.gov)}.`,
      `Keseimbangan terjadi pada $Y = ${fmtTexInt(d1.y)}$ dengan posisi anggaran pemerintah ${fmtBudgetLabel(d1.tv - cfg.gov)}.`,
      `Keseimbangan terjadi pada $Y = ${fmtTexInt(d2.y)}$ dengan neraca perdagangan ${fmtTradeLabel(cfg.exp - d2.mv)}.`,
    ],
    q.id,
  );

  return {
    ...q,
    prompt: `Berdasarkan tabel komponen ekonomi 4 sektor (dengan $I = ${fmtTexInt(cfg.inv)}, G = ${fmtTexInt(cfg.gov)}, X = ${fmtTexInt(cfg.exp)}$ tetap pada semua tingkat pendapatan) di atas, pada tingkat pendapatan nasional ($Y$) berapakah perekonomian berada dalam kondisi **keseimbangan** dan bagaimanakah posisi anggarannya?`,
    visual: {
      kind: 'table',
      title: 'Skedul Pendapatan, Bocoran, dan Suntikan 4 Sektor (Rp miliar)',
      headers: ['Y', 'S', 'T', 'M', 'S + T + M', 'I + G + X'],
      rows: rowsData.map((r) => [
        fmtIdInt(r.y),
        fmtIdInt(r.sv),
        fmtIdInt(r.tv),
        fmtIdInt(r.mv),
        fmtIdInt(r.leak),
        fmtIdInt(inj),
      ]),
    },
    options,
    correctIndex: 0,
    explanation: `Keseimbangan suntikan-bocoran terjadi saat $S + T + M = I + G + X = ${fmtTexInt(inj)}$, yaitu pada baris $Y = ${fmtTexInt(eq.y)}$. Pada tingkat tersebut, pajak $T = ${fmtTexInt(eq.tv)}$ dan belanja pemerintah $G = ${fmtTexInt(cfg.gov)}$, sehingga anggaran pemerintah ${fmtBudgetLabel(budEq)} (sedangkan neraca perdagangan $X - M = ${fmtTexInt(cfg.exp)} - ${fmtTexInt(eq.mv)} = ${fmtTexInt(nxEq)}$).`,
  };
};

const genEkonomi099: VariantGenerator = (variantIndex, base) => {
  const q = asFill(base);
  const tuples = [
    [2600, 0.8, 0.25, 0.1, 200],
    [2000, 0.8, 0.1, 0.12, 160],
    [3200, 0.9, 0.1, 0.06, 120],
    [1800, 0.8, 0.25, 0.4, 240],
    [2800, 0.8, 0.1, 0.04, 160],
  ] as const;
  const [y1, b, t, m, dX] = pickTuple(variantIndex, tuples);
  const oneMinusT = cleanNum(1 - t, 2);
  const cSlope = cleanNum(b * oneMinusT, 2);
  const denom = cleanNum(1 - cSlope + m, 2);
  const k4 = cleanNum(1 / denom, 3);
  const dY = Math.round(k4 * dX);
  const y2 = y1 + dY;

  return {
    ...q,
    prompt: `Suatu perekonomian terbuka awalnya berada dalam keseimbangan pada $Y_1 = ${fmtTexInt(y1)}$, dengan $MPC = ${fmtTexDec(b, 2)}$, tarif pajak proporsional $t = ${fmtTexDec(t, 2)}$, dan $MPM = ${fmtTexDec(m, 2)}$. Apabila permintaan dunia terhadap produk negara tersebut meningkat sehingga ekspor naik sebesar $\\Delta X = ${fmtTexInt(dX)}$, berapakah pendapatan nasional keseimbangan yang baru ($Y_2$)?`,
    blanks: [{ ...q.blanks[0], acceptedAnswers: numAnswers(y2) }],
    explanation: `Hitung multiplier 4 sektor: $k_4 = \\frac{1}{1 - ${fmtTexDec(b, 2)}(1 - ${fmtTexDec(t, 2)}) + ${fmtTexDec(m, 2)}} = \\frac{1}{1 - ${fmtTexDec(cSlope, 2)} + ${fmtTexDec(m, 2)}} = \\frac{1}{${fmtTexDec(denom, 2)}} = ${fmtTexDec(k4, 3)}$. Tambahan ekspor $\\Delta X = ${fmtTexInt(dX)}$ menghasilkan $\\Delta Y = ${fmtTexDec(k4, 3)} \\times ${fmtTexInt(dX)} = ${fmtTexInt(dY)}$. Jadi keseimbangan baru adalah $Y_2 = ${fmtTexInt(y1)} + ${fmtTexInt(dY)} = ${fmtTexInt(y2)}$.`,
  };
};

// ---------------------------------------------------------------------------
// Exported registry: 41 numeric economics questions (30 fill-blank + 11 mcq)
// ---------------------------------------------------------------------------

export const ekonomiVariantMap: Record<string, VariantGenerator> = {
  // BAB 2
  'ekonomi-002': genEkonomi002,
  'ekonomi-003': genEkonomi003,
  'ekonomi-005': genEkonomi005,
  'ekonomi-006': genEkonomi006,
  'ekonomi-007': genEkonomi007,
  'ekonomi-011': genEkonomi011,
  'ekonomi-012': genEkonomi012,
  'ekonomi-013': genEkonomi013,
  'ekonomi-018': genEkonomi018,
  'ekonomi-022': genEkonomi022,
  'ekonomi-023': genEkonomi023,
  // BAB 4
  'ekonomi-027': genEkonomi027,
  'ekonomi-029': genEkonomi029,
  'ekonomi-033': genEkonomi033,
  'ekonomi-035': genEkonomi035,
  'ekonomi-038': genEkonomi038,
  'ekonomi-039': genEkonomi039,
  'ekonomi-040': genEkonomi040,
  'ekonomi-042': genEkonomi042,
  'ekonomi-046': genEkonomi046,
  // BAB 5
  'ekonomi-052': genEkonomi052,
  'ekonomi-055': genEkonomi055,
  'ekonomi-057': genEkonomi057,
  'ekonomi-059': genEkonomi059,
  'ekonomi-060': genEkonomi060,
  'ekonomi-061': genEkonomi061,
  'ekonomi-063': genEkonomi063,
  'ekonomi-066': genEkonomi066,
  'ekonomi-067': genEkonomi067,
  'ekonomi-068': genEkonomi068,
  'ekonomi-073': genEkonomi073,
  // BAB 6
  'ekonomi-078': genEkonomi078,
  'ekonomi-081': genEkonomi081,
  'ekonomi-083': genEkonomi083,
  'ekonomi-086': genEkonomi086,
  'ekonomi-088': genEkonomi088,
  'ekonomi-092': genEkonomi092,
  'ekonomi-093': genEkonomi093,
  'ekonomi-096': genEkonomi096,
  'ekonomi-097': genEkonomi097,
  'ekonomi-099': genEkonomi099,
};
