import {
  fmtIdInt,
  fmtRp,
  fmtUsd,
  numAnswers,
  scaleMonetaryQuestion,
  type ScaleMonetaryOptions,
  type VariantGenerator,
} from './helpers';

const STD_FACTORS = [1.5, 2, 2.5, 0.5, 3] as const;
const UP_FACTORS = [1.5, 2, 2.5, 3, 4] as const;
const CLEAN_DECIMAL_FACTORS = [1.2, 1.5, 2, 2.5, 3] as const;
const AGING_FACTORS = [1.2, 1.6, 2, 2.4, 3] as const;
const INT_USD_FACTORS = [2, 3, 4, 5, 6] as const;
const RECON_FACTORS = [1.2, 1.5, 2, 0.5, 3] as const;

function pickFactor(factors: readonly number[], variantIndex: number): number {
  return factors[Math.max(0, Math.min(factors.length - 1, variantIndex - 1))];
}

function scaled(factors: readonly number[], opts?: ScaleMonetaryOptions): VariantGenerator {
  return (variantIndex, base) => scaleMonetaryQuestion(base, pickFactor(factors, variantIndex), opts);
}

const gen015: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const invStart = Math.round(40_000_000 * f);
  const purchases = Math.round(120_000_000 * f);
  const freightIn = Math.round(6_000_000 * f);
  const returns = Math.round(4_000_000 * f);
  const discounts = Math.round(2_000_000 * f);
  const invEnd = Math.round(35_000_000 * f);
  const netPurchases = purchases + freightIn - returns - discounts;
  const goodsAvail = invStart + netPurchases;
  const hpp = goodsAvail - invEnd;

  return {
    ...base,
    type: 'fill-blank',
    visual: {
      kind: 'table',
      title: 'Data Persediaan dan Pembelian PD Harmoni (Tahun 2025)',
      headers: ['Komponen', 'Nominal (Rp)'],
      rows: [
        ['Persediaan Awal (1 Jan 2025)', fmtIdInt(invStart)],
        ['Pembelian', fmtIdInt(purchases)],
        ['Beban Angkut Pembelian', fmtIdInt(freightIn)],
        ['Retur Pembelian', fmtIdInt(returns)],
        ['Potongan Pembelian', fmtIdInt(discounts)],
        ['Persediaan Akhir (31 Des 2025)', fmtIdInt(invEnd)],
      ],
    },
    blanks: [
      {
        label: 'Pembelian Bersih',
        prefix: 'Rp',
        placeholder: `Contoh: ${netPurchases}`,
        acceptedAnswers: numAnswers(netPurchases),
        mode: 'number',
      },
      {
        label: 'Beban Pokok Penjualan (HPP)',
        prefix: 'Rp',
        placeholder: `Contoh: ${hpp}`,
        acceptedAnswers: numAnswers(hpp),
        mode: 'number',
      },
    ],
    explanation: `Rumus: $\\text{Pembelian Bersih} = ${fmtIdInt(purchases)} + ${fmtIdInt(freightIn)} - ${fmtIdInt(returns)} - ${fmtIdInt(discounts)} = \\text{Rp}${fmtIdInt(netPurchases)}$. Barang Tersedia untuk Dijual = ${fmtRp(invStart)} + ${fmtRp(netPurchases)} = ${fmtRp(goodsAvail)}. Maka $\\text{HPP} = ${fmtIdInt(goodsAvail)} - ${fmtIdInt(invEnd)} = \\text{Rp}${fmtIdInt(hpp)}$.`,
  };
};

const gen037: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const cost = Math.round(13_000 * f);
  const residual = Math.round(1_000 * f);
  const depreciable = cost - residual;
  const usefulLife = 5;
  const totalMiles = 100_000;
  const slPerYear = depreciable / usefulLife;
  const ratePerMile = Number((depreciable / totalMiles).toFixed(2));
  const rateFixedDot = ratePerMile.toFixed(2);
  const rateFixedComma = rateFixedDot.replace('.', ',');
  const rateLatex = rateFixedDot.replace('.', '{,}');

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Sebuah truk pengiriman dibeli tanggal 1 Januari seharga ${fmtUsd(cost)}, taksiran nilai residu ${fmtUsd(residual)}, masa manfaat 5 tahun, dan estimasi total jarak tempuh 100.000 mil. Hitunglah: (1) Beban depresiasi per tahun dengan metode Garis Lurus, dan (2) Tarif biaya depresiasi per mil dengan metode Unit Aktivitas!`,
    blanks: [
      {
        label: 'Depresiasi Garis Lurus per Tahun',
        prefix: 'USD',
        acceptedAnswers: numAnswers(slPerYear),
        mode: 'number',
      },
      {
        label: 'Tarif Depresiasi per Mil (Unit Aktivitas)',
        prefix: 'USD',
        suffix: '/ mil',
        acceptedAnswers: numAnswers(ratePerMile, [rateFixedDot, rateFixedComma]),
        mode: 'number',
      },
    ],
    explanation: `Dasar depresiasi (Depreciable Cost) = $\\text{USD } ${fmtIdInt(cost)} - \\text{USD } ${fmtIdInt(residual)} = \\text{USD } ${fmtIdInt(depreciable)}$. (1) Garis Lurus = $\\frac{\\text{USD } ${fmtIdInt(depreciable)}}{5} = \\text{USD } ${fmtIdInt(slPerYear)}$ per tahun. (2) Tarif per mil = $\\frac{\\text{USD } ${fmtIdInt(depreciable)}}{100.000\\text{ mil}} = \\text{USD } ${rateLatex}$ per mil.`,
  };
};

const gen039: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const cost = Math.round(80_000_000 * f);
  const residual = Math.round(8_000_000 * f);
  const d1 = cost / 2;
  const bv1 = cost - d1;
  const d2 = bv1 / 2;
  const bv2 = bv1 - d2;
  const d3 = bv2 / 2;
  const bv3 = bv2 - d3;
  const rawD4 = bv3 / 2;
  const rawBv4 = bv3 - rawD4;
  const d4 = bv3 - residual;

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Perhatikan jadwal penyusutan mesin dengan metode Saldo Menurun Ganda berikut ini (Kos ${fmtRp(cost)}, Nilai Residu ${fmtRp(residual)}, Umur 4 tahun, Tarif SMG 50%). Lengkapi beban depresiasi Tahun ke-3 dan Tahun ke-4 (ingat aturan pembatasan nilai residu di tahun terakhir)!`,
    visual: {
      kind: 'table',
      title: 'Jadwal Penyusutan Metode Saldo Menurun Ganda (Tarif 50%)',
      headers: ['Tahun', 'Nilai Buku Awal (Rp)', 'Tarif', 'Beban Depresiasi (Rp)', 'Nilai Buku Akhir (Rp)'],
      rows: [
        ['1', fmtIdInt(cost), '50%', fmtIdInt(d1), fmtIdInt(bv1)],
        ['2', fmtIdInt(bv1), '50%', fmtIdInt(d2), fmtIdInt(bv2)],
        ['3', fmtIdInt(bv2), '50%', '?', '?'],
        ['4', '?', 'Plug ke Residu', '?', fmtIdInt(residual)],
      ],
    },
    blanks: [
      {
        label: 'Beban Depresiasi Tahun ke-3',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(d3),
        mode: 'number',
      },
      {
        label: 'Beban Depresiasi Tahun ke-4 (Tahun Terakhir)',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(d4),
        mode: 'number',
      },
    ],
    explanation: `Tahun ke-3: 50% x ${fmtRp(bv2)} = ${fmtRp(d3)}, sehingga Nilai Buku Akhir Tahun ke-3 = ${fmtRp(bv3)}. Pada Tahun ke-4, jika dikalikan 50% hasilnya ${fmtRp(rawD4)} yang membuat nilai buku menjadi ${fmtRp(rawBv4)} (di bawah nilai residu ${fmtRp(residual)}). Oleh karena itu, beban tahun ke-4 di-plug sebesar ${fmtRp(bv3)} - ${fmtRp(residual)} = ${fmtRp(d4)}.`,
  };
};

const gen040: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const cost = Math.round(100_000_000 * f);
  const residual = Math.round(10_000_000 * f);
  const d2025 = Math.round(cost * 0.4 * (6 / 12));
  const bv2025 = cost - d2025;
  const d2026 = Math.round(bv2025 * 0.4);

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Pada 1 Juli 2025, PT Kencana membeli mesin seharga ${fmtRp(cost)} dengan nilai residu ${fmtRp(residual)} dan umur manfaat 5 tahun. Metode penyusutan yang digunakan adalah Saldo Menurun Ganda (tarif ganda 40%). Hitunglah beban depresiasi untuk tahun 2025 (6 bulan) dan tahun 2026 (setahun penuh)!`,
    blanks: [
      {
        label: 'Beban Depresiasi Tahun 2025 (1 Jul - 31 Des 2025)',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(d2025),
        mode: 'number',
      },
      {
        label: 'Beban Depresiasi Tahun 2026',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(d2026),
        mode: 'number',
      },
    ],
    explanation: `Tarif SMG = $2 \\times \\frac{1}{5} = 40\\%$. Tahun 2025 (6 bulan dari 1 Juli): $\\text{Depresiasi } 2025 = 40\\% \\times ${fmtIdInt(cost)} \\times \\frac{6}{12} = \\text{Rp}${fmtIdInt(d2025)}$. Nilai Buku akhir 2025 = ${fmtRp(cost)} - ${fmtRp(d2025)} = ${fmtRp(bv2025)}. Tahun 2026 (setahun penuh): 40% x ${fmtRp(bv2025)} = ${fmtRp(d2026)}.`,
  };
};

const gen042: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const cost = Math.round(65_000_000 * f);
  const residual = Math.round(5_000_000 * f);
  const annual = (cost - residual) / 5;
  const accum2 = annual * 2;
  const bv2 = cost - accum2;

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Sebuah peralatan dibeli pada 1 Januari 2024 seharga ${fmtRp(cost)} dengan nilai residu ${fmtRp(residual)} dan masa manfaat 5 tahun menggunakan metode Garis Lurus. Berapakah Nilai Buku (Book Value) peralatan tersebut per 31 Desember 2025 (setelah 2 tahun penuh)?`,
    blanks: [
      {
        label: 'Nilai Buku Akhir Tahun ke-2',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(bv2),
        mode: 'number',
      },
    ],
    explanation: `Depresiasi per tahun = $\\frac{${fmtIdInt(cost)} - ${fmtIdInt(residual)}}{5} = \\text{Rp}${fmtIdInt(annual)}$ (perhatikan rumus $\\text{Depresiasi} = \\frac{\\text{Kos} - \\text{Residu}}{\\text{Umur}}$). Akumulasi depresiasi selama 2 tahun = 2 x ${fmtRp(annual)} = ${fmtRp(accum2)}. Maka $\\text{Nilai Buku} = ${fmtIdInt(cost)} - ${fmtIdInt(accum2)} = \\text{Rp}${fmtIdInt(bv2)}$.`,
  };
};

const gen064: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const rowsBase: Array<[string, number, number]> = [
    ['2011', 150_000_000, 2_000_000],
    ['2012', 200_000_000, 2_100_000],
    ['2013', 180_000_000, 1_500_000],
    ['2014', 210_000_000, 2_200_000],
    ['2015', 190_000_000, 1_900_000],
  ];
  const rows = rowsBase.map(([yr, sales, loss]) => [
    yr,
    fmtIdInt(Math.round(sales * f)),
    fmtIdInt(Math.round(loss * f)),
  ]);
  const totalSales = rowsBase.reduce((acc, [, s]) => acc + Math.round(s * f), 0);
  const totalLoss = rowsBase.reduce((acc, [, , l]) => acc + Math.round(l * f), 0);
  const sales2016 = Math.round(250_000_000 * f);
  const estLoss = Math.round(sales2016 * 0.01);
  rows.push(['Jumlah', fmtIdInt(totalSales), fmtIdInt(totalLoss)]);

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Berdasarkan tabel data penjualan kredit dan kerugian piutang PT Purnama tahun 2011-2015 (total penjualan kredit ${fmtRp(totalSales)} dan total kerugian piutang ${fmtRp(totalLoss)}), hitunglah: (1) persentase kerugian piutang historis dibulatkan ke bilangan bulat persen terdekat, dan (2) taksiran kerugian piutang tahun 2016 jika penjualan kredit tahun 2016 sebesar ${fmtRp(sales2016)}!`,
    visual: {
      kind: 'table',
      title: 'Data Historis Penjualan Kredit dan Kerugian Piutang PT Purnama',
      headers: ['Tahun', 'Penjualan Kredit (Rp)', 'Jumlah Kerugian Piutang (Rp)'],
      rows,
    },
    blanks: [
      {
        label: 'Persentase Kerugian Piutang (dibulatkan ke % terdekat)',
        suffix: '%',
        acceptedAnswers: ['1'],
        mode: 'number',
      },
      {
        label: 'Taksiran Kerugian Piutang Tahun 2016',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(estLoss),
        mode: 'number',
      },
    ],
    explanation: `Persentase kerugian historis = $\\frac{${fmtIdInt(totalLoss)}}{${fmtIdInt(totalSales)}} \\times 100\\% = 1{,}04\\% \\approx 1\\%$. Dengan tarif 1%, taksiran kerugian piutang tahun 2016 = 1% x ${fmtRp(sales2016)} = ${fmtRp(estLoss)}.`,
  };
};

const gen065: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(AGING_FACTORS, variantIndex);
  const buckets: Array<[string, number, string, number]> = [
    ['Belum Jatuh Tempo', 12_500_000, '0,5%', 0.005],
    ['Lewat 1-30 hari', 23_500_000, '2%', 0.02],
    ['Lewat 31-60 hari', 12_000_000, '5%', 0.05],
    ['Lewat 61-90 hari', 6_500_000, '10%', 0.1],
    ['Lewat > 90 hari', 5_500_000, '20%', 0.2],
  ];
  const scaledBuckets = buckets.map(([label, amt, pctLabel, rate]) => {
    const sAmt = Math.round(amt * f);
    const sLoss = Math.round(sAmt * rate);
    return { label, sAmt, pctLabel, sLoss };
  });
  const totalEst = scaledBuckets.reduce((acc, b) => acc + b.sLoss, 0);
  const beginCkp = Math.round(700_000 * f);
  const adjustment = totalEst - beginCkp;

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Perhatikan tabel Analisa Umur Piutang berikut. Hitunglah (1) total taksiran kerugian piutang berdasarkan umur piutang, dan (2) beban Kerugian Piutang yang harus dijurnal apabila saldo awal CKP bersaldo Kredit sebesar ${fmtRp(beginCkp)}!`,
    visual: {
      kind: 'table',
      title: 'Rekapitulasi Umur Piutang - 31 Desember 2016',
      headers: ['Kelompok Umur', 'Saldo Piutang (Rp)', '% Kerugian'],
      rows: scaledBuckets.map((b) => [b.label, fmtIdInt(b.sAmt), b.pctLabel]),
    },
    blanks: [
      {
        label: 'Total Taksiran Kerugian Umur Piutang',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(totalEst),
        mode: 'number',
      },
      {
        label: `Beban Kerugian Piutang yang Dijurnal (CKP Awal Kredit ${fmtRp(beginCkp)})`,
        prefix: 'Rp',
        acceptedAnswers: numAnswers(adjustment),
        mode: 'number',
      },
    ],
    explanation: `Rincian taksiran: ${scaledBuckets.map((b) => fmtRp(b.sLoss)).join(' + ')} = ${fmtRp(totalEst)}. Karena saldo awal CKP sudah Kredit ${fmtRp(beginCkp)}, maka beban Kerugian Piutang yang dijurnal sebesar selisihnya: ${fmtRp(totalEst)} - ${fmtRp(beginCkp)} = ${fmtRp(adjustment)}.`,
  };
};

const gen066: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const ar = Math.round(90_000_000 * f);
  const beginCkp = Math.round(700_000 * f);
  const expense = Math.round(ar * 0.01);
  const endCkp = beginCkp + expense;

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Saldo Piutang Dagang per 31 Desember 2016 adalah ${fmtRp(ar)} dan saldo awal Cadangan Kerugian Piutang (Kredit) sebesar ${fmtRp(beginCkp)}. Perusahaan menetapkan taksiran kerugian piutang sebesar 1% dari saldo akhir piutang menggunakan metode "dinaikkan dengan". Berapakah beban Kerugian Piutang yang dicatat pada jurnal penyesuaian dan berapa saldo akhir CKP setelah penyesuaian?`,
    blanks: [
      {
        label: 'Beban Kerugian Piutang yang Dijurnal',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(expense),
        mode: 'number',
      },
      {
        label: 'Saldo Akhir CKP Setelah Penyesuaian',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(endCkp),
        mode: 'number',
      },
    ],
    explanation: `Pada metode "dinaikkan dengan", beban Kerugian Piutang dijurnal sebesar 1% x ${fmtRp(ar)} = ${fmtRp(expense)} tanpa melihat saldo awal. Akibatnya, saldo akhir CKP menjadi $\\text{Rp}${fmtIdInt(beginCkp)} + \\text{Rp}${fmtIdInt(expense)} = \\text{Rp}${fmtIdInt(endCkp)}$.`,
  };
};

const gen083: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'journal-entry') return base;
  const f = pickFactor(INT_USD_FACTORS, variantIndex);
  const fund = 100 * f;
  const postage = 44 * f;
  const freight = 38 * f;
  const misc = 5 * f;
  const totalVouchers = postage + freight + misc;
  const expectedCash = fund - totalVouchers;
  const actualCash = 12 * f;
  const cashShort = expectedCash - actualCash;
  const replenish = fund - actualCash;

  return {
    ...base,
    type: 'journal-entry',
    currency: 'USD',
    prompt: `Laird Company memiliki dana kas kecil sistem Imprest sebesar ${fmtUsd(fund)}. Pada 15 Maret, pemegang kas kecil mengajukan pengisian kembali dengan rincian kuitansi: Beban Prangko ${fmtUsd(postage)}, Beban Angkut Penjualan ${fmtUsd(freight)}, dan Beban Lain-lain ${fmtUsd(misc)}. Uang tunai yang tersisa di kotak kas kecil hanya ${fmtUsd(actualCash)} (sehingga cek pengisian kembali diterbitkan sebesar ${fmtUsd(replenish)}). Buatlah jurnal pengisian kembali kas kecil tersebut!`,
    expectedEntries: [
      { side: 'debit', account: 'Beban Prangko', amount: postage },
      { side: 'debit', account: 'Beban Angkut Penjualan', amount: freight },
      { side: 'debit', account: 'Beban Lain-lain', amount: misc },
      { side: 'debit', account: 'Selisih Kas (Cash Over and Short)', amount: cashShort },
      { side: 'credit', account: 'Kas', amount: replenish },
    ],
    explanation: `Total bukti pengeluaran = USD ${fmtIdInt(postage)} + ${fmtIdInt(freight)} + ${fmtIdInt(misc)} = ${fmtUsd(totalVouchers)}, sehingga uang tunai seharusnya tersisa ${fmtUsd(expectedCash)}. Karena fisik uang hanya ${fmtUsd(actualCash)}, terjadi kekurangan kas ${fmtUsd(cashShort)} yang didebit ke akun Selisih Kas (Cash Over and Short). Total kas yang diisi kembali melalui akun Kas (bukan Kas Kecil) adalah ${fmtUsd(replenish)}.`,
  };
};

const CHECK_ERROR_CASES = [
  { actual: 1_347_000, recorded: 1_374_000 },
  { actual: 2_438_000, recorded: 2_483_000 },
  { actual: 1_528_000, recorded: 1_582_000 },
  { actual: 2_618_000, recorded: 2_681_000 },
  { actual: 3_108_000, recorded: 3_180_000 },
] as const;

const gen087: VariantGenerator = (variantIndex, base) => {
  if (base.type !== 'journal-entry') return base;
  const pair = CHECK_ERROR_CASES[Math.max(0, Math.min(CHECK_ERROR_CASES.length - 1, variantIndex - 1))];
  const diff = pair.recorded - pair.actual;

  return {
    ...base,
    type: 'journal-entry',
    currency: 'Rp',
    prompt: `Berdasarkan pemeriksaan rekonsiliasi bank, cek No. 443 untuk pelunasan utang dagang kepada pemasok sebenarnya bernilai ${fmtRp(pair.actual)} (sesuai bukti bayar dan rekening koran bank), namun oleh bagian akuntansi perusahaan keliru dicatat sebagai pengeluaran sebesar ${fmtRp(pair.recorded)}. Buatlah jurnal koreksi atas selisih ${fmtRp(diff)} tersebut!`,
    expectedEntries: [
      { side: 'debit', account: 'Kas', amount: diff },
      { side: 'credit', account: 'Utang Dagang', amount: diff },
    ],
    explanation: `Pengeluaran kas dan pengurangan utang dagang dicatat terlalu besar ${fmtRp(diff)} (${fmtRp(pair.recorded)} - ${fmtRp(pair.actual)}). Untuk mengoreksinya, saldo Kas harus ditambah kembali di Debit sebesar ${fmtRp(diff)} dan saldo Utang Dagang dikembalikan di Kredit sebesar ${fmtRp(diff)}.`,
  };
};

const gen089: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(RECON_FACTORS, variantIndex);
  const bankBal = Math.round(159_070_000 * f);
  const dit = Math.round(22_010_000 * f);
  const oc = Math.round(59_040_000 * f);
  const bookBal = Math.round(115_890_000 * f);
  const noteColl = Math.round(10_350_000 * f);
  const checkErr = Math.round(360_000 * f);
  const nsf = Math.round(4_260_000 * f);
  const fee = Math.round(300_000 * f);
  const adjBal = bankBal + dit - oc;
  const netBookAdj = noteColl + checkErr - nsf - fee;

  return {
    ...base,
    type: 'fill-blank',
    visual: {
      kind: 'table',
      title: 'Data Rekonsiliasi Bank PT Karya Sejati (30 April 2025)',
      headers: ['Keterangan', 'Nominal (Rp)'],
      rows: [
        ['Saldo kas menurut rekening koran bank (30 April)', fmtIdInt(bankBal)],
        ['Setoran dalam perjalanan (Deposit in transit)', fmtIdInt(dit)],
        ['Cek yang masih beredar (Outstanding checks)', fmtIdInt(oc)],
        ['Saldo kas menurut buku perusahaan (30 April)', fmtIdInt(bookBal)],
        ['Penagihan wesel oleh bank (belum dicatat perusahaan)', fmtIdInt(noteColl)],
        [`Koreksi salah catat cek pemasok (terlalu besar dicatat ${fmtRp(checkErr)})`, fmtIdInt(checkErr)],
        ['Cek kosong (NSF) pelanggan', fmtIdInt(nsf)],
        ['Biaya administrasi bank', fmtIdInt(fee)],
      ],
    },
    blanks: [
      {
        label: 'Saldo Kas yang Benar (Adjusted Cash Balance)',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(adjBal),
        mode: 'number',
      },
      {
        label: 'Total Penyesuaian Neto Sisi Buku Perusahaan',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(netBookAdj),
        mode: 'number',
      },
    ],
    explanation: `Sisi Bank: ${fmtRp(bankBal)} + ${fmtRp(dit)} - ${fmtRp(oc)} = ${fmtRp(adjBal)}. Sisi Buku: penyesuaian neto $= +${fmtIdInt(noteColl)} + ${fmtIdInt(checkErr)} - ${fmtIdInt(nsf)} - ${fmtIdInt(fee)} = +\\text{Rp}${fmtIdInt(netBookAdj)}$. Sehingga saldo benar sisi Buku $= ${fmtIdInt(bookBal)} + ${fmtIdInt(netBookAdj)} = \\text{Rp}${fmtIdInt(adjBal)}$ (seimbang).`,
  };
};

const gen090: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(STD_FACTORS, variantIndex);
  const fund = Math.round(2_000_000 * f);
  const cashLeft = Math.round(350_000 * f);
  const vouchers = fund - cashLeft;

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Dana kas kecil dengan sistem Imprest dibentuk sebesar ${fmtRp(fund)}. Pada tanggal 15 Maret 2025, di dalam kotak kas kecil terdapat sisa uang tunai sebesar ${fmtRp(cashLeft)} serta bukti-bukti pengeluaran senilai total ${fmtRp(vouchers)}. Berapakah jumlah kas yang harus dicairkan untuk pengisian kembali kas kecil?`,
    blanks: [
      {
        label: 'Nominal Pengisian Kembali Kas Kecil',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(vouchers),
        mode: 'number',
      },
    ],
    explanation: `Agar saldo fisik kas kecil kembali ke batas tetap ${fmtRp(fund)} dari sisa uang tunai ${fmtRp(cashLeft)}, perusahaan mencairkan dana sebesar $\\text{Rp}${fmtIdInt(fund)} - \\text{Rp}${fmtIdInt(cashLeft)} = \\text{Rp}${fmtIdInt(vouchers)}$ (sama dengan total bukti pengeluaran).`,
  };
};

const gen091: VariantGenerator = (variantIndex, base) => {
  const f = pickFactor(AGING_FACTORS, variantIndex);
  const bankBal = Math.round(84_500_000 * f);
  const dit = Math.round(12_000_000 * f);
  const oc = Math.round(18_500_000 * f);
  const custColl = Math.round(11_075_000 * f);
  const interest = Math.round(750_000 * f);
  const fee = Math.round(250_000 * f);
  const adjBal = bankBal + dit - oc;
  const netBookAdj = custColl + interest - fee;
  const bookBalBefore = adjBal - netBookAdj;

  return {
    ...base,
    type: 'fill-blank',
    prompt: `Pada 31 Desember 2025, rekening koran bank menunjukkan saldo ${fmtRp(bankBal)}. Diketahui terdapat setoran dalam perjalanan ${fmtRp(dit)} dan cek beredar ${fmtRp(oc)}. Sementara itu, pihak bank telah mengkredit rekening perusahaan ${fmtRp(custColl)} atas pelunasan piutang pelanggan dan ${fmtRp(interest)} jasa giro, serta mendebit ${fmtRp(fee)} biaya administrasi bank yang ketiganya belum dicatat perusahaan. Hitunglah: (1) Saldo kas yang benar, dan (2) Saldo kas menurut buku perusahaan SEBELUM rekonsiliasi!`,
    blanks: [
      {
        label: 'Saldo Kas yang Benar (31 Des 2025)',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(adjBal),
        mode: 'number',
      },
      {
        label: 'Saldo Kas Menurut Buku Perusahaan Sebelum Rekonsiliasi',
        prefix: 'Rp',
        acceptedAnswers: numAnswers(bookBalBefore),
        mode: 'number',
      },
    ],
    explanation: `Dari sisi Bank: $\\text{Saldo Benar} = ${fmtIdInt(bankBal)} + ${fmtIdInt(dit)} - ${fmtIdInt(oc)} = \\text{Rp}${fmtIdInt(adjBal)}$. Dari sisi Buku: $\\text{Saldo Buku Awal} + ${fmtIdInt(custColl)} + ${fmtIdInt(interest)} - ${fmtIdInt(fee)} = ${fmtIdInt(adjBal)} \\implies \\text{Saldo Buku Awal} + ${fmtIdInt(netBookAdj)} = ${fmtIdInt(adjBal)} \\implies \\text{Saldo Buku Awal} = \\text{Rp}${fmtIdInt(bookBalBefore)}$.`,
  };
};

export const akuntansiVariantMap: Record<string, VariantGenerator> = {
  // Topik 1: Akuntansi Dagang & Jurnal Khusus (13 soal)
  'akuntansi-002': scaled(STD_FACTORS),
  'akuntansi-007': scaled(CLEAN_DECIMAL_FACTORS, { scaleBareTableNumbers: true }),
  'akuntansi-008': scaled(STD_FACTORS),
  'akuntansi-009': scaled(STD_FACTORS),
  'akuntansi-010': scaled(CLEAN_DECIMAL_FACTORS),
  'akuntansi-011': scaled([2, 3, 4, 5, 1.5]),
  'akuntansi-012': scaled(STD_FACTORS),
  'akuntansi-013': scaled(STD_FACTORS),
  'akuntansi-014': scaled(STD_FACTORS),
  'akuntansi-015': gen015,
  'akuntansi-016': scaled(STD_FACTORS),
  'akuntansi-017': scaled(STD_FACTORS),
  'akuntansi-019': scaled(STD_FACTORS, { scaleBareTableNumbers: true }),

  // Topik 2: Aset Tetap & Penyusutan (11 soal)
  'akuntansi-032': scaled(STD_FACTORS),
  'akuntansi-033': scaled(STD_FACTORS),
  'akuntansi-034': scaled(STD_FACTORS),
  'akuntansi-035': scaled(CLEAN_DECIMAL_FACTORS),
  'akuntansi-036': scaled(STD_FACTORS, { scaleBareTableNumbers: true }),
  'akuntansi-037': gen037,
  'akuntansi-038': scaled(STD_FACTORS, { numberDecimals: 0 }),
  'akuntansi-039': gen039,
  'akuntansi-040': gen040,
  'akuntansi-041': scaled(STD_FACTORS),
  'akuntansi-042': gen042,

  // Topik 3: Piutang & Kerugian Piutang (11 soal)
  'akuntansi-056': scaled(STD_FACTORS, { scaleBareTableNumbers: true }),
  'akuntansi-057': scaled(STD_FACTORS),
  'akuntansi-058': scaled(STD_FACTORS),
  'akuntansi-059': scaled(STD_FACTORS),
  'akuntansi-060': scaled(AGING_FACTORS, { scaleBareTableNumbers: true }),
  'akuntansi-061': scaled(UP_FACTORS),
  'akuntansi-062': scaled(UP_FACTORS),
  'akuntansi-063': scaled(UP_FACTORS),
  'akuntansi-064': gen064,
  'akuntansi-065': gen065,
  'akuntansi-066': gen066,

  // Topik 4: Kas, Pengendalian Internal & Rekonsiliasi Bank (10 soal)
  'akuntansi-082': scaled(STD_FACTORS),
  'akuntansi-083': gen083,
  'akuntansi-084': scaled(INT_USD_FACTORS),
  'akuntansi-085': scaled([1.2, 2, 2.4, 3, 4]),
  'akuntansi-086': scaled([1.5, 2, 2.5, 3, 4]),
  'akuntansi-087': gen087,
  'akuntansi-088': scaled(CLEAN_DECIMAL_FACTORS),
  'akuntansi-089': gen089,
  'akuntansi-090': gen090,
  'akuntansi-091': gen091,
};
