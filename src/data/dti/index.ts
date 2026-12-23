import type { CourseDefinition, SolvedExample } from '../../types/quiz';
import { dtiQuestionsPart1 } from './part1';
import { dtiQuestionsPart2 } from './part2';
import { dtiEssayExample, dtiEssayQuestions } from './essays';

const solvedExamples: SolvedExample[] = [
  {
    type: 'mcq',
    note: 'Contoh Pilihan Ganda: Membedakan empat tahap siklus mesin (machine cycle) pada prosesor.',
    question: {
      id: 'dti-ex-01',
      courseId: 'dti',
      topic: 'Arsitektur Komputer, Hardware & Storage',
      type: 'mcq',
      difficulty: 'mudah',
      instruction: 'Pilih satu jawaban yang paling tepat.',
      prompt:
        'Dalam siklus mesin (machine cycle) CPU, tahap ketika hasil operasi aritmatika dari ALU dituliskan kembali ke register atau memori utama disebut:',
      options: ['Fetch', 'Decode', 'Execute', 'Store'],
      correctIndex: 3,
      explanation:
        'Empat tahap siklus mesin berjalan berurutan: Fetch (ambil instruksi dari memori), Decode (terjemahkan instruksi), Execute (jalankan operasi oleh ALU/CU), dan Store (simpan hasil kembali ke register atau memori).',
    },
  },
  {
    type: 'fill-blank',
    note: 'Contoh Isian Singkat: Konversi bilangan heksadesimal ke desimal dan pengelompokan biner ke oktal.',
    question: {
      id: 'dti-ex-02',
      courseId: 'dti',
      topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
      type: 'fill-blank',
      difficulty: 'sedang',
      instruction: 'Isilah setiap kotak jawaban dengan hasil konversi yang tepat.',
      prompt:
        'Konversikan bilangan heksadesimal $\\text{1F}_{16}$ ke dalam desimal (basis 10), dan ubahlah bilangan biner $110101_2$ ke dalam oktal (basis 8) menggunakan pengelompokan 3 bit!',
      blanks: [
        {
          label: 'Nilai desimal dari 1F_16',
          placeholder: 'Angka desimal',
          acceptedAnswers: ['31', '31_10'],
          mode: 'number',
        },
        {
          label: 'Nilai oktal dari 110101_2',
          placeholder: 'Dua digit oktal',
          acceptedAnswers: ['65', '65_8'],
          mode: 'text',
        },
      ],
      explanation:
        'Untuk $\\text{1F}_{16}$: $1(16^1) + 15(16^0) = 16 + 15 = 31_{10}$. Untuk biner ke oktal, kelompokkan 3 bit dari kanan: $(110)_2(101)_2 = 65_8$ (cek desimal: $32 + 16 + 4 + 1 = 53 = 6 \\times 8 + 5$).',
    },
  },
  {
    type: 'matching',
    note: 'Contoh Menjodohkan: Memetakan standar kriptografi dengan fungsi pengamanan data yang tepat.',
    question: {
      id: 'dti-ex-03',
      courseId: 'dti',
      topic: 'Keamanan Sistem Informasi',
      type: 'matching',
      difficulty: 'mudah',
      instruction: 'Pasangkan setiap standar keamanan di kiri dengan fungsi utamanya di kanan.',
      prompt: 'Jodohkan standar pengamanan data dan akses berikut dengan perannya:',
      pairs: [
        { left: 'AES-256', right: 'Enkripsi data yang tersimpan (data at rest) di basis data atau disk' },
        { left: 'TLS 1.3', right: 'Pengamanan jalur transmisi data (data in transit) antara klien dan server' },
        { left: 'SHA-256', right: 'Fungsi hash satu arah untuk memverifikasi integritas/keutuhan file' },
        { left: 'MFA', right: 'Verifikasi identitas menggunakan kombinasi lebih dari satu faktor autentikasi' },
      ],
      explanation:
        'AES-256 menjaga kerahasiaan data tersimpan, TLS 1.3 mengamankan data saat dikirim melalui jaringan, SHA-256 memastikan data tidak termodifikasi, dan MFA memperkuat proses autentikasi pengguna.',
    },
  },
  {
    type: 'true-false',
    note: 'Contoh Benar / Salah: Memahami makna paradigma In-Situ pada arsitektur Big Data.',
    question: {
      id: 'dti-ex-04',
      courseId: 'dti',
      topic: 'Big Data, Data Mining & Machine Learning',
      type: 'true-false',
      difficulty: 'mudah',
      instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
      prompt: 'Evaluasi pernyataan mengenai prinsip pemrosesan data terdistribusi.',
      statement:
        'Paradigma pemrosesan In-Situ pada Big Data menerapkan prinsip membawa logika komputasi ke lokasi penyimpanan data (bring computation to data) untuk mengurangi beban pemindahan data berukuran sangat besar melalui jaringan.',
      correctAnswer: true,
      explanation:
        'Benar. Memindahkan data berukuran terabyte atau petabyte antarserver sangat mahal dan lambat. Dengan pemrosesan In-Situ, setiap node memproses bagian data lokalnya sendiri secara paralel.',
    },
  },
  {
    type: 'multi-select',
    note: 'Contoh Pilihan Ganda Kompleks: Mengidentifikasi dimensi 7V Big Data dan membedakannya dari istilah perangkat keras.',
    question: {
      id: 'dti-ex-05',
      courseId: 'dti',
      topic: 'Big Data, Data Mining & Machine Learning',
      type: 'multi-select',
      difficulty: 'sedang',
      instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
      prompt: 'Manakah yang termasuk karakteristik dalam kerangka 7V Big Data?',
      options: [
        'Volume dan Velocity',
        'Variety dan Veracity',
        'Value',
        'Variability dan Visualization',
        'Volatility pada memori SRAM',
      ],
      correctIndices: [0, 1, 2, 3],
      explanation:
        'Tujuh dimensi 7V Big Data terdiri dari Volume, Velocity, Variety, Veracity, Value, Variability, dan Visualization. Volatility adalah karakteristik daya simpan memori komputer, bukan bagian dari 7V Big Data.',
    },
  },
];

export const dtiCourse: CourseDefinition = {
  id: 'dti',
  name: 'Dasar Teknologi Informasi',
  shortName: 'DTI',
  subtitle: 'Konsep TI, Arsitektur Komputer, Sistem Bilangan, Software, Keamanan Sistem & Big Data',
  accentHex: '#0284C7',
  accentSoft: '#E0F2FE',
  accentBorder: '#BAE6FD',
  iconName: 'Cpu',
  topics: [
    'Konsep Dasar TI, Komunikasi & SI',
    'Arsitektur Komputer, Hardware & Storage',
    'Sistem Bilangan, Pengkodean & Kapasitas',
    'Perangkat Lunak, OS & Jaringan',
    'Keamanan Sistem Informasi',
    'Big Data, Data Mining & Machine Learning',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu konsep TI, arsitektur sistem, protokol jaringan, keamanan, atau analitik data yang paling tepat.',
      howToAnswer: 'Klik satu dari empat pilihan jawaban yang tersedia.',
    },
    {
      type: 'fill-blank',
      label: 'Isian Singkat',
      shortLabel: 'Isian',
      description: 'Mengonversi sistem bilangan, menghitung siklus clock, jumlah bit/pin, Support/Confidence, atau istilah inti TI.',
      howToAnswer: 'Ketik angka atau istilah singkat sesuai format yang diminta pada setiap kotak.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Memasangkan register, layanan OS, standar keamanan, tangga kapasitas SI, atau metrik Data Mining dengan maknanya.',
      howToAnswer: 'Pilih pasangan yang tepat di sisi kanan untuk setiap item di sisi kiri.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B / S',
      description: 'Menguji ketepatan konsep komunikasi, volatility memori, sistem operasi, kriptografi, dan Machine Learning.',
      howToAnswer: 'Pilih Benar jika pernyataan tepat sepenuhnya, atau Salah jika terdapat kekeliruan.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'Multi',
      description: 'Mengidentifikasi beberapa komponen, layanan, atau karakteristik TI yang benar sekaligus.',
      howToAnswer: 'Centang semua pilihan jawaban yang benar (lebih dari satu).',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menganalisis studi kasus konsep TI, arsitektur komputer, konversi bilangan, keamanan siber, dan analitik Big Data secara tertulis.',
      howToAnswer: 'Tulis jawaban terstruktur minimal 25 kata yang mencakup setiap poin konsep dalam rubrik penilaian.',
    },
  ],
  questions: [...dtiQuestionsPart1, ...dtiQuestionsPart2, ...dtiEssayQuestions],
  solvedExamples: [...solvedExamples, dtiEssayExample],
};
