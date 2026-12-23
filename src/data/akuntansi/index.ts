import type { CourseDefinition } from '../../types/quiz';
import { akuntansiQuestionsPart1 } from './part1';
import { akuntansiQuestionsPart2 } from './part2';
import { akuntansiEssayQuestions, akuntansiEssayExample } from './essays';

export const akuntansiCourse: CourseDefinition = {
  id: 'akuntansi',
  name: 'Akuntansi Dasar',
  shortName: 'Akuntansi',
  subtitle: 'Perusahaan Dagang, Jurnal Khusus, Aset Tetap, Piutang, dan Rekonsiliasi Bank',
  accentHex: '#1D4ED8',
  accentSoft: '#DBEAFE',
  accentBorder: '#BFDBFE',
  iconName: 'Calculator',
  topics: [
    'Akuntansi Dagang & Jurnal Khusus',
    'Aset Tetap & Penyusutan',
    'Piutang & Kerugian Piutang',
    'Kas, Pengendalian Internal & Rekonsiliasi Bank',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'Pilihan Ganda',
      description: 'Memilih satu analisis konsep, metode, atau hasil perhitungan akuntansi yang paling tepat.',
      howToAnswer: 'Baca kasus transaksi atau tabel laporan dengan cermat, lalu klik satu opsi jawaban yang paling tepat.',
    },
    {
      type: 'journal-entry',
      label: 'Jurnal Akuntansi',
      shortLabel: 'Jurnal',
      description: 'Menyusun ayat jurnal transaksi, penyesuaian, maupun penutup dengan posisi Debit dan Kredit yang seimbang.',
      howToAnswer: 'Pilih posisi (Debit/Kredit), pilih nama akun dari daftar, masukkan nominal angka bulat, dan pastikan total Debit sama dengan total Kredit.',
    },
    {
      type: 'fill-blank',
      label: 'Isian Singkat',
      shortLabel: 'Isian',
      description: 'Menghitung nilai numerik (HPP, penyusutan, taksiran piutang, saldo kas benar) atau menuliskan istilah akun yang tepat.',
      howToAnswer: 'Ketikkan angka hasil perhitungan (misalnya 2400000 atau 2.400.000) atau istilah akun yang diminta pada setiap kolom isian.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Menjodohkan',
      description: 'Memasangkan akun, metode akuntansi, prinsip pengendalian internal, atau item rekonsiliasi dengan perlakuannya.',
      howToAnswer: 'Pilih pasangan yang paling tepat di kolom kanan untuk setiap pernyataan di kolom kiri.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'Benar/Salah',
      description: 'Mengevaluasi ketepatan pernyataan prinsip akuntansi keuangan dan standar pelaporan.',
      howToAnswer: 'Tentukan apakah pernyataan yang disajikan bernilai Benar atau Salah berdasarkan konsep akuntansi yang berlaku.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menguraikan konsep akuntansi, langkah perhitungan, serta penjelasan ayat jurnal secara tertulis dan terstruktur.',
      howToAnswer: 'Tuliskan jawaban Anda minimal 25 kata mencakup analisis konsep, angka perhitungan, dan posisi Debit/Kredit yang seimbang.',
    },
  ],
  questions: [...akuntansiQuestionsPart1, ...akuntansiQuestionsPart2, ...akuntansiEssayQuestions],
  solvedExamples: [
    {
      type: 'mcq',
      note: 'Contoh Pilihan Ganda: Menghitung Beban Pokok Penjualan (HPP) dan Laba Kotor perusahaan dagang pada sistem periodik.',
      question: {
        id: 'akuntansi-ex-01',
        courseId: 'akuntansi',
        topic: 'Akuntansi Dagang & Jurnal Khusus',
        type: 'mcq',
        difficulty: 'sedang',
        instruction: 'Pilih satu jawaban yang paling tepat berdasarkan data laporan laba rugi berikut.',
        prompt: 'PD Nusantara (sistem periodik) mencatat Penjualan Bersih Rp150.000.000, Persediaan Awal Rp20.000.000, Pembelian Bersih Rp95.000.000, dan Persediaan Akhir Rp25.000.000. Berapakah Laba Kotor (Gross Profit) perusahaan?',
        options: [
          'Rp55.000.000',
          'Rp60.000.000',
          'Rp90.000.000',
          'Rp65.000.000',
        ],
        correctIndex: 1,
        explanation:
          'Langkah pertama adalah menghitung Beban Pokok Penjualan (HPP): $\\text{HPP} = \\text{Persediaan Awal} + \\text{Pembelian Bersih} - \\text{Persediaan Akhir} = 20.000.000 + 95.000.000 - 25.000.000 = \\text{Rp}90.000.000$. Selanjutnya, $\\text{Laba Kotor} = \\text{Penjualan Bersih} - \\text{HPP} = 150.000.000 - 90.000.000 = \\text{Rp}60.000.000$.',
      },
    },
    {
      type: 'journal-entry',
      note: 'Contoh Jurnal Akuntansi: Menyusun ayat jurnal penyesuaian rekonsiliasi bank sisi buku perusahaan yang melibatkan lebih dari dua baris akun.',
      question: {
        id: 'akuntansi-ex-02',
        courseId: 'akuntansi',
        topic: 'Kas, Pengendalian Internal & Rekonsiliasi Bank',
        type: 'journal-entry',
        difficulty: 'sedang',
        instruction: 'Susunlah ayat jurnal penyesuaian atas penagihan wesel tagih oleh bank berikut ini.',
        prompt: 'Berdasarkan laporan rekonsiliasi bank per 31 Desember, bank telah menagih wesel tagih milik perusahaan senilai pokok Rp20.000.000 ditambah bunga Rp800.000, dan memotong biaya penagihan bank Rp50.000, sehingga rekening perusahaan dikredit bersih sebesar Rp20.750.000. Buatlah jurnal penyesuaiannya!',
        currency: 'Rp',
        availableAccounts: [
          'Kas',
          'Beban Administrasi Bank',
          'Wesel Tagih',
          'Pendapatan Bunga',
          'Piutang Dagang',
          'Beban Bunga',
          'Kas Kecil',
        ],
        expectedEntries: [
          { side: 'debit', account: 'Kas', amount: 20750000 },
          { side: 'debit', account: 'Beban Administrasi Bank', amount: 50000 },
          { side: 'credit', account: 'Wesel Tagih', amount: 20000000 },
          { side: 'credit', account: 'Pendapatan Bunga', amount: 800000 },
        ],
        explanation:
          'Kas di bank bertambah bersih Rp20.750.000 (Debit) dan biaya jasa bank Rp50.000 diakui di Debit sebagai Beban Administrasi Bank. Di sisi Kredit, Wesel Tagih berkurang Rp20.000.000 karena telah tertagih dan bunga wesel diakui sebagai Pendapatan Bunga Rp800.000. Total Debit = Total Kredit = Rp20.800.000.',
      },
    },
    {
      type: 'fill-blank',
      note: 'Contoh Isian Singkat: Menghitung depresiasi tahun parsial untuk metode Garis Lurus dan Saldo Menurun Ganda.',
      question: {
        id: 'akuntansi-ex-03',
        courseId: 'akuntansi',
        topic: 'Aset Tetap & Penyusutan',
        type: 'fill-blank',
        difficulty: 'sedang',
        instruction: 'Hitunglah beban depresiasi tahun pertama (parsial 3 bulan) untuk kedua metode berikut.',
        prompt: 'Pada 1 Oktober 2025, perusahaan membeli peralatan seharga Rp60.000.000 dengan nilai residu Rp12.000.000 dan masa manfaat 4 tahun. Hitunglah beban depresiasi periode 1 Oktober – 31 Desember 2025 (3/12 tahun) dengan metode: (1) Garis Lurus, dan (2) Saldo Menurun Ganda (tarif ganda 50%)!',
        blanks: [
          {
            label: 'Depresiasi 2025 — Metode Garis Lurus',
            prefix: 'Rp',
            acceptedAnswers: ['3000000', '3.000.000'],
            mode: 'number',
          },
          {
            label: 'Depresiasi 2025 — Metode Saldo Menurun Ganda',
            prefix: 'Rp',
            acceptedAnswers: ['7500000', '7.500.000'],
            mode: 'number',
          },
        ],
        explanation:
          '(1) Garis Lurus: beban setahun = $\\frac{60.000.000 - 12.000.000}{4} = \\text{Rp}12.000.000$; untuk 3 bulan = $\\text{Depresiasi } 2025 = \\text{Rp}12.000.000 \\times \\frac{3}{12} = \\text{Rp}3.000.000$. (2) Saldo Menurun Ganda: tarif ganda = $2 \\times 25\\% = 50\\%$ atas Kos penuh; untuk 3 bulan = $\\text{Depresiasi } 2025 = 50\\% \\times \\text{Rp}60.000.000 \\times \\frac{3}{12} = \\text{Rp}7.500.000$.',
      },
    },
    {
      type: 'matching',
      note: 'Contoh Menjodohkan: Memahami perbedaan metode penaksiran kerugian piutang dan cara pencatatannya.',
      question: {
        id: 'akuntansi-ex-04',
        courseId: 'akuntansi',
        topic: 'Piutang & Kerugian Piutang',
        type: 'matching',
        difficulty: 'mudah',
        instruction: 'Pasangkan setiap metode pencatatan piutang dengan karakteristik yang tepat.',
        prompt: 'Cocokkan keempat istilah akuntansi piutang di bawah ini dengan penjelasannya:',
        pairs: [
          { left: 'Metode Langsung', right: 'Menghapus piutang dengan langsung mendebit Kerugian Piutang' },
          { left: 'Metode Cadangan', right: 'Menghapus piutang dengan mendebit Cadangan Kerugian Piutang' },
          { left: 'Metode Dinaikkan Menjadi', right: 'Menyesuaikan CKP sebesar selisih dari saldo CKP awal' },
          { left: 'Analisa Umur Piutang', right: 'Menetapkan tarif kerugian lebih tinggi untuk tunggakan lebih lama' },
        ],
        explanation:
          'Metode Langsung tidak memakai akun cadangan sehingga penghapusan langsung menjadi beban Kerugian Piutang, sedangkan Metode Cadangan memotong saldo CKP. Pada metode Dinaikkan Menjadi dan Analisa Umur Piutang, saldo awal CKP diperhitungkan saat membuat jurnal penyesuaian.',
      },
    },
    {
      type: 'true-false',
      note: 'Contoh Benar / Salah: Membedakan pencatatan ongkos angkut pembelian antara sistem perpetual dan periodik.',
      question: {
        id: 'akuntansi-ex-05',
        courseId: 'akuntansi',
        topic: 'Akuntansi Dagang & Jurnal Khusus',
        type: 'true-false',
        difficulty: 'mudah',
        instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
        prompt: 'Evaluasi pernyataan mengenai pencatatan ongkos kirim pembelian pada syarat FOB Shipping Point.',
        statement: 'Dalam sistem perpetual, pembeli yang membayar ongkos angkut pembelian (FOB Shipping Point) mencatatnya dengan mendebit akun Persediaan, bukan akun Beban Angkut Pembelian.',
        correctAnswer: true,
        explanation:
          'Benar. Sistem perpetual tidak menggunakan akun Beban Angkut Pembelian (Freight-In); seluruh biaya perolehan persediaan termasuk ongkos angkut pembelian langsung didebit ke akun Persediaan.',
      },
    },
    akuntansiEssayExample,
  ],
};
