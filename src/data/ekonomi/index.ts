import type { CourseDefinition, SolvedExample } from '../../types/quiz';
import { ekonomiQuestionsPart1 } from './part1';
import { ekonomiQuestionsPart2 } from './part2';
import { ekonomiEssayQuestions, ekonomiEssayExample } from './essays';

const solvedExamples: SolvedExample[] = [
  {
    type: 'mcq',
    note: 'Contoh konversi PDB menjadi PNB dan PNN dengan memperhatikan aliran pendapatan faktor produksi luar negeri serta penyusutan barang modal.',
    question: {
      id: 'ekonomi-ex-01',
      courseId: 'ekonomi',
      topic: 'BAB 2: Penghitungan Pendapatan Nasional',
      type: 'mcq',
      difficulty: 'mudah',
      instruction: 'Pilih satu jawaban yang paling tepat.',
      prompt:
        'Diketahui Produk Domestik Bruto (PDB) suatu negara sebesar Rp 5.000 triliun, pendapatan faktor produksi warga negara di luar negeri sebesar Rp 220 triliun, pendapatan faktor produksi warga negara asing di dalam negeri sebesar Rp 350 triliun, dan penyusutan barang modal sebesar Rp 300 triliun. Berapakah Produk Nasional Neto (PNN) atas dasar harga pasar?',
      options: ['Rp 4.570 triliun', 'Rp 4.870 triliun', 'Rp 5.130 triliun', 'Rp 4.830 triliun'],
      correctIndex: 0,
      explanation:
        'Pertama, hitung Pendapatan Faktor Neto dari Luar Negeri $= 220 - 350 = -130$ triliun. Maka $PNB = 5.000 + (-130) = 4.870$ triliun. Selanjutnya, $PNN = PNB - \\text{Penyusutan} = 4.870 - 300 = 4.570$ triliun rupiah.',
    },
  },
  {
    type: 'fill-blank',
    note: 'Contoh penyelesaian keseimbangan ekonomi 2 sektor secara aljabar maupun visual menggunakan grafik Y = AE.',
    question: {
      id: 'ekonomi-ex-02',
      courseId: 'ekonomi',
      topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
      type: 'fill-blank',
      difficulty: 'sedang',
      instruction: 'Isilah setiap kotak jawaban dengan angka yang tepat.',
      prompt:
        'Dalam suatu perekonomian 2 sektor, diketahui fungsi konsumsi $C = 150 + 0{,}75Y_d$ dan investasi otonomi perusahaan $I = 250$. Berdasarkan grafik keseimbangan $Y = AE$ di atas, hitunglah pendapatan nasional keseimbangan ($Y_e$) dan besarnya pengeluaran konsumsi pada titik keseimbangan ($C_e$).',
      visual: {
        kind: 'econ-chart',
        title: 'Contoh Grafik Keseimbangan 2 Sektor',
        chartType: 'ae-y',
        annotations: { ae: 'AE = C + I', ye: 'Ye' },
      },
      blanks: [
        {
          label: 'Pendapatan nasional keseimbangan (Ye)',
          prefix: 'Ye =',
          acceptedAnswers: ['1600'],
          mode: 'number',
        },
        {
          label: 'Konsumsi keseimbangan (Ce)',
          prefix: 'Ce =',
          acceptedAnswers: ['1350'],
          mode: 'number',
        },
      ],
      explanation:
        'Pada ekonomi 2 sektor berlaku $Y = Y_d$, sehingga syarat keseimbangan $Y = C + I$ menghasilkan $Y = 150 + 0{,}75Y + 250 = 400 + 0{,}75Y \\Rightarrow 0{,}25Y = 400 \\Rightarrow Y_e = 1.600$. Dengan demikian $C_e = 150 + 0{,}75(1.600) = 1.350$, dan tabungan $S_e = 1.600 - 1.350 = 250 = I$.',
    },
  },
  {
    type: 'matching',
    note: 'Contoh penjodohan konsep perpajakan dan kebijakan fiskal dalam perekonomian 3 sektor.',
    question: {
      id: 'ekonomi-ex-03',
      courseId: 'ekonomi',
      topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
      type: 'matching',
      difficulty: 'mudah',
      instruction: 'Pasangkan setiap istilah di kiri dengan penjelasan yang tepat di kanan.',
      prompt: 'Jodohkan konsep-konsep kebijakan fiskal 3 sektor berikut dengan pengertiannya:',
      pairs: [
        {
          left: 'Jurang Deflasi',
          right: 'Kekurangan pengeluaran agregat pada tingkat kesempatan kerja penuh ($AE < Y_f$)',
        },
        {
          left: 'Jurang Inflasi',
          right: 'Kelebihan pengeluaran agregat melampaui kapasitas penuh sehingga memicu kenaikan harga',
        },
        {
          left: 'Pajak Proporsional',
          right: 'Pemungutan pajak dengan persentase tarif tetap atas pendapatan ($T = tY$)',
        },
        {
          left: 'Kebijakan Fiskal Ekspansif',
          right: 'Langkah menambah belanja pemerintah ($G$) atau menurunkan pajak ($T$) saat resesi',
        },
      ],
      explanation:
        'Pemahaman atas kesenjangan output (jurang deflasi vs jurang inflasi) menentukan apakah pemerintah perlu menerapkan kebijakan fiskal ekspansif atau kontraktif.',
    },
  },
  {
    type: 'true-false',
    note: 'Contoh analisis perbandingan angka pengganda (multiplier) antara perekonomian tertutup dan terbuka.',
    question: {
      id: 'ekonomi-ex-04',
      courseId: 'ekonomi',
      topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
      type: 'true-false',
      difficulty: 'sedang',
      instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
      prompt: 'Evaluasi pengaruh bocoran impor ($m$) terhadap besarnya efek pengganda.',
      statement:
        'Apabila kecenderungan mengimpor marjinal ($MPM = m$) bernilai positif, maka angka pengganda pengeluaran otonomi pada perekonomian terbuka akan lebih kecil dibandingkan angka pengganda pada perekonomian tertutup.',
      correctAnswer: true,
      explanation:
        'Pernyataan tersebut benar. Pada ekonomi terbuka, sebagian dari setiap tambahan pendapatan bocor untuk membeli barang impor ($m > 0$). Akibatnya penyebut multiplier bertambah menjadi $1 - b(1-t) + m$, sehingga nilai angkanya lebih kecil dibandingkan ekonomi tertutup.',
    },
  },
  {
    type: 'multi-select',
    note: 'Contoh analisis multikonsep mengenai keseimbangan dan neraca perdagangan pada perekonomian 4 sektor.',
    question: {
      id: 'ekonomi-ex-05',
      courseId: 'ekonomi',
      topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
      type: 'multi-select',
      difficulty: 'sulit',
      instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
      prompt:
        'Diketahui suatu perekonomian terbuka berada pada keseimbangan $Y_e = 1.000$ dengan $I = 150$, $G = 200$, $T = 180$, $X = 160$, dan $M = 190$. Pernyataan manakah yang benar mengenai kondisi makroekonomi tersebut?',
      options: [
        'Anggaran pemerintah mengalami defisit sebesar $20$ karena $G > T$.',
        'Neraca perdagangan mengalami defisit sebesar $30$ karena $M > X$.',
        'Besarnya tabungan swasta ($S$) pada kondisi keseimbangan tersebut adalah $140$.',
        'Total suntikan perekonomian ($I + G + X$) bernilai $510$.',
        'Neraca perdagangan mengalami surplus karena impor lebih besar daripada ekspor.',
      ],
      correctIndices: [0, 1, 2, 3],
      explanation:
        'Posisi anggaran pemerintah $T - G = 180 - 200 = -20$ (defisit 20). Neraca perdagangan $X - M = 160 - 190 = -30$ (defisit 30). Total suntikan $I + G + X = 150 + 200 + 160 = 510$. Dari syarat keseimbangan $S + T + M = 510 \\Rightarrow S + 180 + 190 = 510 \\Rightarrow S = 140$.',
    },
  },
];

export const ekonomiCourse: CourseDefinition = {
  id: 'ekonomi',
  name: 'Ekonomi (Makroekonomi)',
  shortName: 'Ekonomi',
  subtitle: 'Pendapatan Nasional, Ekonomi 2 Sektor, Ekonomi 3 Sektor & Fiskal, dan Ekonomi Terbuka 4 Sektor',
  accentHex: '#B45309',
  accentSoft: '#FEF3C7',
  accentBorder: '#FDE68A',
  iconName: 'TrendingUp',
  topics: [
    'BAB 2: Penghitungan Pendapatan Nasional',
    'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    'BAB 6: Keseimbangan Perekonomian Terbuka',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu konsep, analisis grafik, atau hasil perhitungan makroekonomi yang paling tepat.',
      howToAnswer: 'Klik satu dari empat pilihan jawaban yang tersedia.',
    },
    {
      type: 'fill-blank',
      label: 'Isian Numerik',
      shortLabel: 'Isian',
      description: 'Menghitung nilai PDB, pendapatan keseimbangan, multiplier, jurang deflasi/inflasi, atau saldo anggaran.',
      howToAnswer: 'Ketik angka hasil perhitungan Anda (desimal dapat memakai titik atau koma).',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Memasangkan konsep, rumus multiplier, atau kebijakan ekonomi dengan definisi dan dampaknya.',
      howToAnswer: 'Pilih pasangan yang sesuai di sisi kanan untuk setiap item di sisi kiri.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B / S',
      description: 'Menguji ketepatan teori pendapatan nasional, paradoks berhemat, kebijakan fiskal, dan efek bocoran impor.',
      howToAnswer: 'Pilih Benar jika pernyataan tepat sepenuhnya, atau Salah jika ada kekeliruan.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'Multi',
      description: 'Mengidentifikasi beberapa komponen, sifat kurva, atau kesimpulan numerik yang benar sekaligus.',
      howToAnswer: 'Centang semua pilihan jawaban yang benar (lebih dari satu).',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menjelaskan konsep, analisis kebijakan, atau langkah perhitungan makroekonomi secara tertulis dan terstruktur.',
      howToAnswer: 'Tuliskan jawaban Anda minimal 25 kata mencakup rumus, langkah hitung, serta kesimpulan konsep yang diminta.',
    },
  ],
  questions: [...ekonomiQuestionsPart1, ...ekonomiQuestionsPart2, ...ekonomiEssayQuestions],
  solvedExamples: [...solvedExamples, ekonomiEssayExample],
};
