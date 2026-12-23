import type { CourseDefinition } from '../../types/quiz';
import { simQuestionsPart1 } from './part1';
import { simQuestionsPart2 } from './part2';
import { simEssayExample, simEssayQuestions } from './essays';

export const simCourse: CourseDefinition = {
  id: 'sim',
  name: 'Sistem Informasi Manajemen',
  shortName: 'SIM',
  subtitle: 'SI Bisnis Global, Etika & Sosial, Infrastruktur TI, Basis Data & BI, serta E-Commerce',
  accentHex: '#DB2777',
  accentSoft: '#FCE7F3',
  accentBorder: '#FBCFE8',
  iconName: 'TrendingUp',
  topics: [
    'Bab 1: Sistem Informasi dalam Bisnis Global',
    'Bab 4: Isu Etika & Sosial Sistem Informasi',
    'Bab 5: Infrastruktur TI & Teknologi Baru',
    'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    'Bab 10: E-Commerce, Pasar & Barang Digital',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu jawaban paling tepat dari beberapa opsi analisis kasus bisnis dan konsep utama SIM.',
      howToAnswer: 'Cermati konteks kasus bisnis, dimensi SI, atau perbedaan istilah teknis, lalu klik satu pilihan terbaik.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B/S',
      description: 'Menilai ketepatan pernyataan mengenai regulasi privasi, arsitektur cloud, basis data, maupun ekonomi digital.',
      howToAnswer: 'Periksa kemungkinan pembalikan konsep (misalnya *opt-in* vs *opt-out* atau *IaaS* vs *SaaS*), lalu pilih Benar atau Salah.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'PGK',
      description: 'Mengidentifikasi seluruh komponen, prinsip, atau karakteristik sistem informasi yang benar dari daftar opsi.',
      howToAnswer: 'Centang semua pernyataan yang tepat; setiap soal memiliki minimal dua jawaban benar.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Menghubungkan istilah teknis, model bisnis, mekanisme B2B, atau alat analitik BI dengan deskripsi atau kasusnya.',
      howToAnswer: 'Klik satu item di Kolom Kiri, lalu klik pasangannya yang sesuai di Kolom Kanan hingga keempat pasangan cocok.',
    },
    {
      type: 'ordering',
      label: 'Mengurutkan',
      shortLabel: 'Urutan',
      description: 'Menyusun siklus aktivitas SI, langkah analisis etika, evolusi infrastruktur TI, hierarki data, atau alur desain e-commerce.',
      howToAnswer: 'Gunakan tombol panah naik/turun untuk menempatkan item dari urutan #1 di atas hingga urutan terakhir di bawah.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menjawab studi kasus bisnis, etika TI, arsitektur cloud, basis data/BI, dan e-commerce dalam paragraf analitis.',
      howToAnswer: 'Uraikan konsep kunci sesuai rubrik lalu kaitkan langsung dengan contoh kasus sebelum mengirim jawaban untuk dinilai.',
    },
  ],
  questions: [...simQuestionsPart1, ...simQuestionsPart2, ...simEssayQuestions],
  solvedExamples: [
    {
      type: 'mcq',
      note: 'Bedakan antara tujuan menciptakan model bisnis baru, efisiensi biaya operasional, dan keunggulan kompetitif yang bertahan dibanding pesaing.',
      question: {
        id: 'sim-ex-01',
        courseId: 'sim',
        topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
        type: 'mcq',
        difficulty: 'sedang',
        instruction: 'Pilih satu jawaban yang paling tepat berdasarkan konsep enam tujuan strategis sistem informasi.',
        prompt:
          'Sebuah jaringan kedai kopi menerapkan aplikasi pemesanan seluler yang memungkinkan pelanggan memesan minuman sebelum tiba, membayar otomatis, dan mengumpulkan poin loyalitas. Ketika pesaing lokal belum mampu meniru kecepatan layanan dan retensi pelanggan serupa, kondisi ini paling tepat mencerminkan...',
        options: [
          'Kegagalan akibat ketiadaan aset komplementer sosial',
          'Keunggulan kompetitif (*competitive advantage*) yang lahir dari pelayanan lebih cepat dan biaya lebih efisien',
          'Kewajiban *survival* semata karena regulasi perpajakan baru',
          'Pemisahan tampilan logis dan fisik basis data',
        ],
        correctIndex: 1,
        explanation:
          'Keunggulan kompetitif (*competitive advantage*) tercapai ketika perusahaan mampu berkinerja lebih baik daripada pesaing (harga lebih rendah, layanan lebih cepat, atau loyalitas lebih kuat) berkat pemanfaatan sistem informasi strategis.',
      },
    },
    {
      type: 'true-false',
      note: 'Perhatikan kata kunci *opt-in* (wajib izin eksplisit sebelumnya) vs *opt-out* (pengguna harus menolak sendiri) saat menganalisis soal regulasi privasi.',
      question: {
        id: 'sim-ex-02',
        courseId: 'sim',
        topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
        type: 'true-false',
        difficulty: 'mudah',
        instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
        prompt: 'Periksa penerapan prinsip *informed consent* dalam kebijakan privasi Uni Eropa.',
        statement:
          'Di bawah rezim perlindungan data Uni Eropa, perusahaan wajib memperoleh persetujuan sadar (*opt-in*) dari pelanggan sebelum mengumpulkan atau memproses data pribadi mereka untuk tujuan pemasaran.',
        correctAnswer: true,
        explanation:
          'Benar. Regulasi Uni Eropa menerapkan prinsip *informed consent* (*opt-in*) yang ketat sehingga pengumpulan data pribadi tidak boleh dilakukan diam-diam tanpa izin eksplisit pengguna.',
      },
    },
    {
      type: 'multi-select',
      note: 'Pada soal PGK, eliminasi opsi yang mencampurkan konsep perangkat lunak siap pakai (*SaaS*) dengan tanggung jawab server fisik.',
      question: {
        id: 'sim-ex-03',
        courseId: 'sim',
        topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
        type: 'multi-select',
        difficulty: 'sedang',
        instruction: 'Pilih SEMUA keuntungan bisnis dari pemanfaatan *virtualization* di pusat data perusahaan.',
        prompt: 'Mengapa banyak perusahaan mengadopsi teknologi *virtualization* pada server pusat data mereka?',
        options: [
          'Meningkatkan rasio utilisasi satu server fisik dengan menjalankan banyak sistem operasi secara bersamaan',
          'Mengurangi konsumsi listrik, kebutuhan pendinginan, serta ruang fisik rak server (*green computing*)',
          'Menghilangkan sama sekali kebutuhan akan koneksi jaringan listrik dan sistem operasi',
          'Mempermudah pemindahan dan pemulihan server virtual ketika terjadi gangguan perangkat keras',
        ],
        correctIndices: [0, 1, 3],
        explanation:
          'Virtualisasi mengonsolidasikan beban banyak server ke lebih sedikit mesin fisik sehingga utilisasi meningkat, konsumsi energi dan ruang berkurang, serta pemulihan bencana (*failover*) menjadi jauh lebih fleksibel.',
      },
    },
    {
      type: 'matching',
      note: 'Ingat kata kunci tiap operasi RDBMS: *SELECT* menyaring baris, *PROJECT* memilih kolom, dan *JOIN* menggabungkan tabel.',
      question: {
        id: 'sim-ex-04',
        courseId: 'sim',
        topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
        type: 'matching',
        difficulty: 'mudah',
        instruction: 'Pasangkan konsep manipulasi dan desain basis data relasional di kolom kiri dengan fungsinya di kolom kanan.',
        prompt: 'Cocokkan keempat konsep RDBMS berikut dengan tindakan yang dilakukannya.',
        pairs: [
          { left: 'SELECT', right: 'Menyaring baris (*record*) yang memenuhi syarat kriteria tertentu dari sebuah tabel' },
          { left: 'PROJECT', right: 'Memilih kolom (*attribute*) tertentu untuk membentuk tabel hasil yang lebih ringkas' },
          { left: 'JOIN', right: 'Menggabungkan dua tabel relasional berdasarkan nilai kunci yang cocok (*PK-FK*)' },
          { left: 'Normalization', right: 'Merapikan struktur tabel agar redundansi minimal dan anomali pembaruan data dapat dicegah' },
        ],
        explanation:
          '*SELECT* bekerja secara horizontal (baris), *PROJECT* bekerja secara vertikal (kolom), *JOIN* menyambungkan antartabel lewat kunci relasi, dan *normalization* mencegah duplikasi serta inkonsistensi struktur data.',
      },
    },
    {
      type: 'ordering',
      note: 'Selalu urutkan langkah perancangan dari tingkat paling strategis (*tujuan bisnis*) menuju spesifikasi teknis (*kebutuhan informasi*).',
      question: {
        id: 'sim-ex-05',
        courseId: 'sim',
        topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
        type: 'ordering',
        difficulty: 'mudah',
        instruction: 'Susun tiga lapis perancangan fungsional situs e-commerce dari lapisan strategis hingga rincian data.',
        prompt: 'Urutkan ketiga elemen utama desain situs e-commerce berikut dari #1 hingga #3.',
        items: [
          'Business Objectives (tujuan bisnis yang ingin dicapai situs)',
          'System Functionality (kapabilitas sistem untuk mewujudkan tujuan bisnis)',
          'Information Requirements (daftar elemen informasi yang dibutuhkan setiap fitur sistem)',
        ],
        explanation:
          'Desain situs e-commerce selalu diawali penentuan tujuan bisnis (*business objectives*), dilanjutkan pemilihan fungsi sistem (*system functionality*), lalu dirinci menjadi kebutuhan informasi (*information requirements*).',
      },
    },
    simEssayExample,
  ],
};
