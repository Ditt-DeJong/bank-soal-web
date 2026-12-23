import type { CourseDefinition, SolvedExample } from '../../types/quiz';
import { englishQuestionsPart1 } from './part1';
import { englishQuestionsPart2 } from './part2';
import { englishEssayExample, englishEssayQuestions } from './essays';

const solvedExamples: SolvedExample[] = [
  {
    type: 'mcq',
    note: 'Membedakan Present Perfect (pengalaman umum tanpa waktu pasti) dan Past Simple (waktu lampau spesifik) pada Unit 3A.',
    question: {
      id: 'english-ex-01',
      courseId: 'english',
      topic: 'Unit 3: Money',
      type: 'mcq',
      difficulty: 'mudah',
      instruction: 'Pilihlah bentuk kata kerja yang paling tepat untuk melengkapi dialog berikut.',
      prompt: 'A: "Have you ever been to Singapore?"\nB: "Yes, I have. I ___ there with my family last year."',
      options: ['have gone', 'have been', 'went', 'go'],
      correctIndex: 2,
      explanation:
        'Pertanyaan A memakai Present Perfect ("Have you ever been...") karena menanyakan pengalaman secara umum. Pada jawaban B, terdapat keterangan waktu spesifik "last year", sehingga wajib menggunakan Past Simple ("went").',
    },
  },
  {
    type: 'fill-blank',
    note: 'Mengisi perbedaan krusial antara "mustn\'t" (larangan) dan "don\'t have to" (tidak wajib) pada Unit 5A.',
    question: {
      id: 'english-ex-02',
      courseId: 'english',
      topic: 'Unit 5: Work',
      type: 'fill-blank',
      difficulty: 'sedang',
      instruction: 'Lengkapi peraturan tempat kerja berikut menggunakan "mustn\'t" atau "don\'t have to".',
      prompt: '1. You ___ bring a laptop—the office already provides one on every desk.\n2. You ___ share your company password with anyone outside the team.',
      blanks: [
        {
          label: 'Nomor 1 (tidak perlu)',
          placeholder: '3 kata',
          acceptedAnswers: ['don\'t have to', 'do not have to'],
          mode: 'text',
        },
        {
          label: 'Nomor 2 (dilarang keras)',
          placeholder: '2 kata',
          acceptedAnswers: ['mustn\'t', 'must not'],
          mode: 'text',
        },
      ],
      explanation:
        'Pada kalimat pertama, membawa laptop sendiri tidak diwajibkan karena sudah tersedia, sehingga memakai "don\'t have to". Pada kalimat kedua, membagikan kata sandi adalah larangan keras, sehingga memakai "mustn\'t".',
    },
  },
  {
    type: 'matching',
    note: 'Menjodohkan penggunaan future forms ("going to", Present Continuous, "will", "Shall") dengan fungsi komunikatifnya pada Unit 4A–4B.',
    question: {
      id: 'english-ex-03',
      courseId: 'english',
      topic: 'Unit 4: Social Life',
      type: 'matching',
      difficulty: 'sedang',
      instruction: 'Pasangkan setiap kalimat di kolom kiri dengan fungsi future yang tepat di kolom kanan.',
      prompt: 'Cocokkan kalimat percakapan sosial berikut dengan maknanya:',
      pairs: [
        { left: 'I\'m meeting Dina at 7 p.m. tonight.', right: 'Fixed arrangement (sudah disepakati/dipesan)' },
        { left: 'I\'m going to buy a new coat soon.', right: 'Personal plan/intention (belum diatur waktunya)' },
        { left: 'Don\'t worry, I\'ll carry those bags.', right: 'Offer / spontaneous decision (saat berbicara)' },
        { left: 'Shall we try the new Thai café?', right: 'Suggestion (saran untuk bersama)' },
      ],
      explanation:
        'Present Continuous dipakai untuk jadwal tetap bersama orang lain; "be going to" untuk niat pribadi; "will/\'ll" untuk tawaran atau keputusan spontan; dan "Shall we...?" untuk memberi saran.',
    },
  },
  {
    type: 'ordering',
    note: 'Menyusun urutan percakapan pembayaran di kasir (Everyday English Unit 3C) dari awal hingga akhir.',
    question: {
      id: 'english-ex-04',
      courseId: 'english',
      topic: 'Unit 3: Money',
      type: 'ordering',
      difficulty: 'mudah',
      instruction: 'Susunlah giliran percakapan pembayaran di kasir berikut dari awal hingga akhir.',
      prompt: 'Urutkan dialog antara kasir dan pelanggan berikut ini:',
      items: [
        'Cashier: Who\'s next, please?',
        'Customer: I am! Just this jumper, please.',
        'Cashier: That\'s GBP 25. How would you like to pay?',
        'Customer: By card, please.',
        'Cashier: Can you put your card in and enter your PIN, please?',
      ],
      explanation:
        'Percakapan di kasir dimulai dengan panggilan antrean ("Who\'s next, please?"), dilanjutkan penyerahan barang, penawaran metode pembayaran ("How would you like to pay?"), pilihan pelanggan ("By card"), dan instruksi memasukkan kartu serta PIN.',
    },
  },
  {
    type: 'true-false',
    note: 'Mengevaluasi kesalahan umum pada pola kata kerja dan kosakata pekerjaan (Unit 5A & 5B).',
    question: {
      id: 'english-ex-05',
      courseId: 'english',
      topic: 'Unit 5: Work',
      type: 'true-false',
      difficulty: 'sedang',
      instruction: 'Tentukan apakah kalimat bahasa Inggris berikut BENAR atau SALAH secara tata bahasa.',
      prompt: 'Periksalah ketepatan ungkapan profesi dan penggunaan modal pada kalimat berikut:',
      statement: 'My brother is an IT worker, and he might to move to Singapore next year.',
      correctAnswer: false,
      explanation:
        'Salah. Pertama, menurut Empower B1 Unit 5A, cara alami menyebut pekerjaan di bidang TI adalah "works in IT" (bukan "is an IT worker"). Kedua, modal "might" langsung diikuti kata kerja dasar tanpa "to" ("might move").',
    },
  },
  englishEssayExample,
];

export const englishCourse: CourseDefinition = {
  id: 'english',
  name: 'General English (Empower B1)',
  shortName: 'General English',
  subtitle: 'Cambridge Empower B1: Unit 3 (Money), Unit 4 (Social Life), dan Unit 5 (Work)',
  accentHex: '#BE123C',
  accentSoft: '#FFE4E6',
  accentBorder: '#FECDD3',
  iconName: 'Languages',
  topics: ['Unit 3: Money', 'Unit 4: Social Life', 'Unit 5: Work'],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'Pilihan Ganda',
      description: 'Menguji grammar, kosakata, kolokasi, serta ungkapan Everyday English dan Wordpower Unit 3–5.',
      howToAnswer: 'Pilih satu dari empat opsi bahasa Inggris yang paling tepat secara tata bahasa dan konteks.',
    },
    {
      type: 'fill-blank',
      label: 'Isian Singkat',
      shortLabel: 'Isian',
      description: 'Melengkapi kalimat atau dialog dengan bentuk kata kerja, modal, preposisi, atau kosakata yang tepat.',
      howToAnswer: 'Ketik jawaban bahasa Inggris yang sesuai pada setiap kotak isian (huruf besar/kecil tidak berpengaruh).',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Memasangkan bentuk V1–V3, kolokasi, definisi profesi, frasa Wordpower, dan fungsi ujaran.',
      howToAnswer: 'Klik satu item di Kolom Kiri, lalu klik pasangannya yang sesuai di Kolom Kanan.',
    },
    {
      type: 'ordering',
      label: 'Menyusun Kalimat & Dialog',
      shortLabel: 'Urutkan',
      description: 'Menyusun urutan kata menjadi kalimat yang gramatikal atau mengurutkan giliran dialog secara kronologis.',
      howToAnswer: 'Gunakan tombol panah atas/bawah untuk menyusun urutan yang benar dari atas ke bawah.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'Benar/Salah',
      description: 'Menilai ketepatan tata bahasa (error spotting) atau memahami teks bacaan/email Unit 3–5.',
      howToAnswer: 'Tentukan apakah pernyataan yang diberikan bernilai Benar atau Salah.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menulis paragraf, email, aturan kerja, atau rencana singkat bahasa Inggris sesuai grammar Empower B1 Unit 3–5.',
      howToAnswer: 'Ikuti instruksi bahasa Indonesia, lalu tulis jawaban dalam bahasa Inggris lengkap sebelum dinilai berdasarkan rubrik.',
    },
  ],
  questions: [...englishQuestionsPart1, ...englishQuestionsPart2, ...englishEssayQuestions],
  solvedExamples,
};
