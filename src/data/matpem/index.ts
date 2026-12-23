import type { CourseDefinition } from '../../types/quiz';
import { matpemQuestionsPart1 } from './part1';
import { matpemQuestionsPart2 } from './part2';
import { matpemEssayExample, matpemEssayQuestions } from './essays';

export const matpemCourse: CourseDefinition = {
  id: 'matpem',
  name: 'Matematika Pemrograman',
  shortName: 'Mat. Pemrograman',
  subtitle: 'Logika Proposisi, Hukum Logika & Parse Tree, Aljabar Boolean, Kuantor, Himpunan, Relasi, dan Fungsi',
  accentHex: '#4338CA',
  accentSoft: '#E0E7FF',
  accentBorder: '#C7D2FE',
  iconName: 'Cpu',
  topics: [
    'Proposisi, Kategorik & Penalaran',
    'Kalkulus Proposisi & Variansi Implikasi',
    'Hukum Logika, Parse Tree & Keabsahan Argumen',
    'Aljabar Boolean & Gerbang Logika',
    'Logika Predikat & Kuantor Berganda',
    'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    'Relasi, Operasi, Komposisi & Graf Berarah',
    'Fungsi, Invers & Komposisi Fungsi',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu jawaban paling tepat dari 5 opsi terkait konsep logika, himpunan, relasi, dan fungsi.',
      howToAnswer: 'Klik satu pilihan jawaban (A–E) yang paling sesuai dengan aturan dan definisi materi.',
    },
    {
      type: 'fill-blank',
      label: 'Isian Singkat',
      shortLabel: 'Isian',
      description: 'Menuliskan nilai numerik, istilah logika, atau hasil perhitungan kardinalitas, relasi, maupun fungsi.',
      howToAnswer: 'Ketik jawaban singkat pada kolom input sesuai format yang diminta.',
    },
    {
      type: 'truth-table',
      label: 'Tabel Kebenaran',
      shortLabel: 'Tabel',
      description: 'Melengkapi nilai kebenaran B/S (logika proposisi) atau 1/0 (aljabar Boolean & gerbang logika).',
      howToAnswer: 'Klik tombol B/S atau 1/0 pada setiap baris untuk menentukan nilai keluaran ekspresi logika.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'Multi',
      description: 'Memilih lebih dari satu pernyataan atau sifat yang benar dari beberapa opsi.',
      howToAnswer: 'Centang seluruh pernyataan yang bernilai benar (bisa lebih dari satu pilihan).',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Memasangkan konsep, hukum logika, sifat relasi, atau notasi simbolik dengan maknanya.',
      howToAnswer: 'Klik satu item di kolom kiri lalu klik pasangannya yang tepat di kolom kanan.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B / S',
      description: 'Menentukan ketepatan suatu pernyataan konseptual dalam logika diskrit.',
      howToAnswer: 'Pilih tombol Benar atau Salah setelah mengevaluasi pernyataan yang diberikan.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menuliskan pembuktian hukum logika, penyederhanaan Boolean, kuantor, perhitungan Inklusi-Eksklusi, analisis relasi, dan komposisi fungsi.',
      howToAnswer: 'Tulis langkah penalaran dan pembuktian minimal 25 kata secara runtut sesuai poin rubrik.',
    },
  ],
  questions: [...matpemQuestionsPart1, ...matpemQuestionsPart2, ...matpemEssayQuestions],
  solvedExamples: [
    {
      type: 'mcq',
      note: 'Periksa syarat fungsi injektif, surjektif, dan bijektif dengan menguji pasangan nilai input-output.',
      question: {
        id: 'matpem-ex-01',
        courseId: 'matpem',
        topic: 'Fungsi, Invers & Komposisi Fungsi',
        type: 'mcq',
        difficulty: 'mudah',
        instruction: 'Pilihlah satu jawaban yang paling tepat.',
        prompt: 'Diketahui $A = \\{1, 2, 3\\}$ dan $B = \\{u, v, w, z\\}$. Fungsi $f = \\{(1, u), (2, w), (3, v)\\}$ termasuk jenis fungsi ...',
        options: [
          'Injektif (satu-ke-satu), tetapi tidak surjektif',
          'Surjektif (onto), tetapi tidak injektif',
          'Bijektif (korespondensi satu-ke-satu)',
          'Bukan merupakan fungsi',
          'Fungsi konstan',
        ],
        correctIndex: 0,
        explanation:
          'Setiap elemen di $A$ memiliki pasangan berbeda di $B$ ($f(1)=u, f(2)=w, f(3)=v$) sehingga bersifat **injektif**. Namun elemen $z \\in B$ tidak memiliki pra-bayangan di $A$ ($\\text{Range} \\ne \\text{Kodomain}$), sehingga $f$ **tidak surjektif**.',
      },
    },
    {
      type: 'fill-blank',
      note: 'Untuk beda setangkup terampatkan, hitung frekuensi kemunculan tiap elemen: hanya elemen dengan kemunculan ganjil yang masuk himpunan hasil.',
      question: {
        id: 'matpem-ex-02',
        courseId: 'matpem',
        topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
        type: 'fill-blank',
        difficulty: 'sedang',
        instruction: 'Isilah dengan bilangan bulat yang tepat.',
        prompt:
          'Diberikan $A_1 = \\{-2, -1, 0\\}$, $A_2 = \\{-2, -1, 0, 1, 2\\}$, dan $A_3 = \\{-1, 0, 1\\}$. Berapakah **banyaknya anggota (kardinalitas)** dari beda setangkup terampatkan $\\bigoplus_{i=1}^3 A_i$?',
        blanks: [
          {
            label: 'Kardinalitas |A1 ⊕ A2 ⊕ A3|',
            placeholder: 'Masukkan angka',
            acceptedAnswers: ['3'],
            mode: 'number',
          },
        ],
        explanation:
          'Cek frekuensi tiap elemen: $-2$ muncul 2 kali (genap, tidak masuk); $-1$ muncul 3 kali (ganjil, **masuk**); $0$ muncul 3 kali (ganjil, **masuk**); $1$ muncul 2 kali (genap, tidak masuk); $2$ muncul 1 kali (ganjil, **masuk**). Jadi $\\bigoplus_{i=1}^3 A_i = \\{-1, 0, 2\\}$ yang beranggotakan $3$ elemen.',
      },
    },
    {
      type: 'truth-table',
      note: 'Evaluasi implikasi p ⇒ q bernilai S hanya jika p = B dan q = S. Bandingkan nilainya dengan ~p ∨ q.',
      question: {
        id: 'matpem-ex-03',
        courseId: 'matpem',
        topic: 'Kalkulus Proposisi & Variansi Implikasi',
        type: 'truth-table',
        difficulty: 'mudah',
        instruction: 'Lengkapi kolom hasil pada tabel kebenaran berikut dengan B atau S.',
        prompt: 'Tunjukkan nilai kebenaran dari bentuk disjungsi yang ekuivalen dengan implikasi: $\\sim p \\vee q$.',
        variables: ['$p$', '$q$'],
        targetHeader: '$\\sim p \\vee q$',
        valueLabels: ['B', 'S'],
        rows: [
          { inputs: ['B', 'B'], expected: 'B' },
          { inputs: ['B', 'S'], expected: 'S' },
          { inputs: ['S', 'B'], expected: 'B' },
          { inputs: ['S', 'S'], expected: 'B' },
        ],
        explanation:
          'Saat $p = \\text{B}$ dan $q = \\text{S}$, $\\sim p = \\text{S}$ sehingga $\\text{S} \\vee \\text{S} = \\text{S}$. Pada tiga baris lainnya minimal satu suku bernilai B sehingga hasilnya B—identik dengan tabel kebenaran $p \\Rightarrow q$.',
      },
    },
    {
      type: 'multi-select',
      note: 'Gunakan aturan bahwa graf berarah dari relasi pada A harus memiliki loop di setiap simpul untuk bersifat refleksif.',
      question: {
        id: 'matpem-ex-04',
        courseId: 'matpem',
        topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
        type: 'multi-select',
        difficulty: 'sedang',
        instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
        prompt: 'Diberikan $A = \\{1, 2, 3\\}$ dengan relasi $R_3 = \\{(1,1), (1,2), (2,3), (1,3), (2,1)\\}$. Sifat manakah yang **dipenuhi** oleh $R_3$?',
        options: [
          'Tidak refleksif (karena $(2,2) \\notin R_3$ dan $(3,3) \\notin R_3$)',
          'Tidak irrefleksif (karena terdapat loop $(1,1) \\in R_3$)',
          'Tidak simetris (karena $(2,3) \\in R_3$ tetapi $(3,2) \\notin R_3$)',
          'Refleksif',
          'Antisimetris',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'Karena $(2,2)$ dan $(3,3)$ tidak ada, $R_3$ tidak refleksif; karena ada $(1,1)$, $R_3$ tidak irrefleksif; karena ada $(2,3)$ tanpa $(3,2)$, $R_3$ tidak simetris; dan karena ada $(1,2)$ sekaligus $(2,1)$, $R_3$ juga tidak antisimetris.',
      },
    },
    {
      type: 'matching',
      note: 'Ingat aturan prioritas operator: negasi (~) paling tinggi, lalu konjungsi (∧), disjungsi (∨), implikasi (⇒), dan biimplikasi (⇔).',
      question: {
        id: 'matpem-ex-05',
        courseId: 'matpem',
        topic: 'Hukum Logika, Parse Tree & Keabsahan Argumen',
        type: 'matching',
        difficulty: 'mudah',
        instruction: 'Pasangkan tingkat prioritas presedens operator di kolom kiri dengan operatornya di kolom kanan.',
        prompt: 'Cocokkan urutan prioritas operator logika dari tingkat 1 (tertinggi) hingga tingkat 5 (terendah).',
        pairs: [
          { left: 'Prioritas 1 (Tertinggi)', right: 'Negasi ($\\sim$)' },
          { left: 'Prioritas 2', right: 'Konjungsi ($\\wedge$)' },
          { left: 'Prioritas 3', right: 'Disjungsi ($\\vee$)' },
          { left: 'Prioritas 4', right: 'Implikasi ($\\Rightarrow$)' },
          { left: 'Prioritas 5 (Terendah)', right: 'Biimplikasi ($\\Leftrightarrow$)' },
        ],
        explanation:
          'Urutan presedens standar operator logika adalah: (1) $\\sim$, (2) $\\wedge$, (3) $\\vee$, (4) $\\Rightarrow$, dan (5) $\\Leftrightarrow$. Operator di dalam tanda kurung selalu dievaluasi lebih dahulu.',
      },
    },
    {
      type: 'true-false',
      note: 'Pada kuantor universal, cukup satu counterexample untuk membuat pernyataan bernilai Salah.',
      question: {
        id: 'matpem-ex-06',
        courseId: 'matpem',
        topic: 'Logika Predikat & Kuantor Berganda',
        type: 'true-false',
        difficulty: 'mudah',
        instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
        prompt: 'Evaluasilah nilai kebenaran pernyataan kuantor pada semesta bilangan bulat.',
        statement: 'Pernyataan $(\\forall x \\in \\mathbb{Z})\\, (x^2 - 2 \\ge 0)$ bernilai Benar.',
        correctAnswer: false,
        explanation:
          'Salah. Cukup diambil satu *counterexample*, misalnya $x = 1 \\in \\mathbb{Z}$ (atau $x = 0$), sehingga $1^2 - 2 = -1 < 0$. Karena tidak berlaku untuk semua $x \\in \\mathbb{Z}$, pernyataan kuantor universal ini bernilai Salah.',
      },
    },
    matpemEssayExample,
  ],
};
