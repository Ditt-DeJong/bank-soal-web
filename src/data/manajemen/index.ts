import type { CourseDefinition } from '../../types/quiz';
import { manajemenQuestionsPart1 } from './part1';
import { manajemenQuestionsPart2 } from './part2';
import { manajemenQuestionsPart3 } from './part3';
import { manajemenEssayQuestions, manajemenEssayExample } from './essays';

export const manajemenCourse: CourseDefinition = {
  id: 'manajemen',
  name: 'Dasar Manajemen',
  shortName: 'Manajemen',
  subtitle: 'Kepemimpinan dalam Organisasi, Motivasi dalam Manajemen, serta Manajemen Personalia',
  accentHex: '#0F766E',
  accentSoft: '#CCFBF1',
  accentBorder: '#99F6E4',
  iconName: 'TrendingUp',
  topics: [
    'Kepemimpinan dalam Organisasi',
    'Motivasi dalam Manajemen',
    'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu jawaban paling tepat tentang kepemimpinan, motivasi kerja, dan fungsi manajemen personalia.',
      howToAnswer: 'Cermati konteks kasus organisasi atau perbedaan konsep pada soal, lalu pilih satu opsi yang paling akurat.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B/S',
      description: 'Menilai ketepatan pernyataan mengenai gaya kepemimpinan, jenis dan teori motivasi, serta perencanaan SDM.',
      howToAnswer: 'Periksa kata pembatas seperti "hanya" atau "selalu", cocokkan dengan konsep dasar materi, lalu pilih Benar atau Salah.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'PGK',
      description: 'Mengidentifikasi seluruh peran pemimpin, fungsi motivasi, syarat perencanaan SDM, atau aktivitas personalia yang tepat.',
      howToAnswer: 'Centang semua opsi yang sesuai dengan materi; setiap soal memiliki lebih dari satu jawaban benar.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Menghubungkan gaya kepemimpinan, teori dan bentuk motivasi, serta fungsi manajemen/operasional personalia dengan maknanya.',
      howToAnswer: 'Klik satu item di Kolom Kiri, lalu klik pasangannya yang sesuai di Kolom Kanan hingga keempat pasangan terhubung.',
    },
    {
      type: 'ordering',
      label: 'Mengurutkan',
      shortLabel: 'Urutan',
      description: 'Menyusun tahapan perencanaan SDM, alur fungsi manajemen, langkah peningkatan motivasi, atau siklus aktivitas personalia.',
      howToAnswer: 'Gunakan tombol panah naik/turun untuk menyusun urutan yang benar dari posisi #1 di atas ke bawah.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menulis uraian analisis kasus kepemimpinan, teori motivasi, dan manajemen personalia berdasarkan materi kuliah.',
      howToAnswer: 'Tulis jawaban terstruktur dengan poin konsep dan alasan penerapan; sistem menilai otomatis berdasarkan rubrik materi.',
    },
  ],
  questions: [
    ...manajemenQuestionsPart1,
    ...manajemenQuestionsPart2,
    ...manajemenQuestionsPart3,
    ...manajemenEssayQuestions,
  ],
  solvedExamples: [
    {
      type: 'mcq',
      note: 'Sesuaikan gaya kepemimpinan dengan situasi kerja: kondisi darurat menuntut arahan cepat, sedangkan inovasi membutuhkan partisipasi anggota.',
      question: {
        id: 'manajemen-ex-01',
        courseId: 'manajemen',
        topic: 'Kepemimpinan dalam Organisasi',
        type: 'mcq',
        difficulty: 'mudah',
        instruction: 'Pilih satu jawaban yang paling tepat berdasarkan pendekatan kepemimpinan situasional.',
        prompt:
          'Saat terjadi gangguan keselamatan mendadak di fasilitas produksi, keputusan evakuasi harus diambil dalam hitungan detik agar seluruh pekerja selamat. Pendekatan kepemimpinan manakah yang paling tepat pada situasi tersebut?',
        options: [
          'Memberi kebebasan penuh (*laissez-faire*) kepada setiap pekerja untuk menentukan langkah sendiri',
          'Menggunakan gaya direktif/otoriter dengan instruksi tegas, jelas, dan cepat',
          'Menunda keputusan hingga seluruh anggota menyelesaikan rapat voting panjang',
          'Fokus membahas penghargaan akhir tahun terlebih dahulu sebelum bertindak',
        ],
        correctIndex: 1,
        explanation:
          'Dalam pendekatan situasional, tidak ada satu gaya yang selalu terbaik. Pada situasi mendesak yang menyangkut keselamatan, gaya yang lebih direktif/otoriter efektif karena memastikan keputusan cepat dan arahan yang seragam.',
      },
    },
    {
      type: 'true-false',
      note: 'Bedakan sumber dorongan dari dalam diri (intrinsik) dengan dorongan yang berasal dari luar diri pekerja (ekstrinsik).',
      question: {
        id: 'manajemen-ex-02',
        courseId: 'manajemen',
        topic: 'Motivasi dalam Manajemen',
        type: 'true-false',
        difficulty: 'mudah',
        instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
        prompt: 'Evaluasi pernyataan mengenai pembagian sumber motivasi kerja berikut.',
        statement:
          'Seseorang yang bekerja tekun karena sadar pekerjaannya bermanfaat besar bagi masyarakat dan memberi kepuasan batin sedang digerakkan oleh motivasi intrinsik.',
        correctAnswer: true,
        explanation:
          'Benar. Motivasi intrinsik bersumber dari dalam diri pekerja sebagai individu karena kesadaran atas arti penting atau manfaat pekerjaan yang dijalankannya, berbeda dengan motivasi ekstrinsik yang datang dari faktor luar.',
      },
    },
    {
      type: 'multi-select',
      note: 'Pisahkan aktivitas yang termasuk fungsi operasional personalia (pengadaan hingga pemeliharaan) dari aktivitas pemasaran atau produksi.',
      question: {
        id: 'manajemen-ex-03',
        courseId: 'manajemen',
        topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
        type: 'multi-select',
        difficulty: 'sedang',
        instruction: 'Pilih SEMUA fungsi yang termasuk dalam lima fungsi operasional manajemen personalia.',
        prompt:
          'Manakah di antara kegiatan berikut yang merupakan bagian dari fungsi operasional manajemen personalia?',
        options: [
          'Pengadaan tenaga kerja (*procurement*)',
          'Pengembangan tenaga kerja (*training development*)',
          'Pemberian kompensasi (*compensation*)',
          'Pengintegrasian (*integration*) dan pemeliharaan (*maintenance*)',
          'Penetapan harga jual produk untuk kampanye promosi pasar',
        ],
        correctIndices: [0, 1, 2, 3],
        explanation:
          'Lima fungsi operasional manajemen personalia meliputi pengadaan (*procurement*), pengembangan (*training development*), kompensasi (*compensation*), pengintegrasian (*integration*), dan pemeliharaan (*maintenance*). Penetapan harga jual adalah tugas manajemen pemasaran.',
      },
    },
    {
      type: 'matching',
      note: 'Cocokkan kata kunci utama: ketidakpuasan vs motivator (Dua Faktor), kekuatan harapan (Harapan), dan perlakuan adil (Keadilan).',
      question: {
        id: 'manajemen-ex-04',
        courseId: 'manajemen',
        topic: 'Motivasi dalam Manajemen',
        type: 'matching',
        difficulty: 'mudah',
        instruction: 'Pasangkan setiap konsep teori atau jenis motivasi di kolom kiri dengan inti maknanya di kolom kanan.',
        prompt: 'Hubungkan empat konsep utama motivasi dalam manajemen berikut dengan penjelasan yang tepat.',
        pairs: [
          { left: 'Teori Dua Faktor', right: 'Membedakan faktor penyebab ketidakpuasan dengan faktor pemuas seperti prestasi dan tanggung jawab' },
          { left: 'Teori Harapan (*Expectancy Theory*)', right: 'Dorongan bertindak ditentukan oleh kekuatan harapan untuk menghasilkan kinerja yang baik' },
          { left: 'Teori Keadilan (*Equity Theory*)', right: 'Karyawan termotivasi oleh keinginan untuk diperlakukan secara adil dalam pekerjaannya' },
          { left: 'Motivasi Positif', right: 'Dorongan melalui harapan menguntungkan seperti gaji, tunjangan, fasilitas, dan jenjang karier' },
        ],
        explanation:
          'Ketiga teori motivasi menyoroti faktor pemuas vs ketidakpuasan (Dua Faktor), kekuatan harapan kinerja (Harapan), dan rasa keadilan perlakuan (Keadilan), sedangkan motivasi positif mendorong lewat imbalan yang menggembirakan.',
      },
    },
    {
      type: 'ordering',
      note: 'Ikuti alur manajemen yang logis: mulai dari menetapkan rencana SDM, mengumpulkan serta menganalisis data, memilih alternatif terbaik, lalu menyampaikannya untuk dijalankan.',
      question: {
        id: 'manajemen-ex-05',
        courseId: 'manajemen',
        topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
        type: 'ordering',
        difficulty: 'sedang',
        instruction: 'Susunlah tahapan awal hingga akhir dalam perencanaan SDM yang baik dari langkah pertama (#1) hingga keempat (#4).',
        prompt: 'Urutkan alur ringkas tahapan perencanaan SDM berikut secara berurutan.',
        items: [
          'Menetapkan secara jelas kualitas dan kuantitas SDM yang dibutuhkan',
          'Mengumpulkan, mengelompokkan, dan menganalisis data informasi SDM',
          'Menetapkan beberapa alternatif lalu memilih alternatif terbaik',
          'Menginformasikan rencana terpilih kepada karyawan agar direalisasikan',
        ],
        explanation:
          'Dalam perencanaan SDM, organisasi terlebih dahulu menetapkan kebutuhan kualitas dan kuantitas, mengumpulkan serta menganalisis data SDM, merumuskan dan memilih alternatif terbaik, kemudian mengomunikasikan rencana terpilih untuk dilaksanakan.',
      },
    },
    manajemenEssayExample,
  ],
};
