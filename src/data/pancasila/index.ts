import type { CourseDefinition } from '../../types/quiz';
import { pancasilaQuestionsPart1 } from './part1';
import { pancasilaQuestionsPart2 } from './part2';
import { pancasilaEssayQuestions, pancasilaEssayExample } from './essays';

export const pancasilaCourse: CourseDefinition = {
  id: 'pancasila',
  name: 'Pendidikan Pancasila',
  shortName: 'Pancasila',
  subtitle: 'Landasan & Tujuan Pendidikan, Sistem Etika & Politik, serta Pancasila sebagai Sistem Filsafat',
  accentHex: '#EA580C',
  accentSoft: '#FFEDD5',
  accentBorder: '#FED7AA',
  iconName: 'BookOpen',
  topics: [
    'Landasan & Tujuan Pendidikan Pancasila',
    'Pancasila sebagai Sistem Etika & Politik',
    'Pancasila sebagai Sistem Filsafat',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu jawaban paling tepat mengenai landasan dan tujuan pendidikan, etika politik, serta filsafat Pancasila.',
      howToAnswer: 'Cermati perbedaan konseptual atau studi kasus yang diberikan, lalu pilih satu opsi yang paling akurat.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B/S',
      description: 'Menilai ketepatan suatu pernyataan konseptual tentang landasan, norma, etika berbangsa, atau sistem filsafat Pancasila.',
      howToAnswer: 'Periksa kesesuaian pernyataan dengan prinsip dasar materi, terutama kata pembatas seperti "hanya" atau "tidak memerlukan", lalu pilih Benar atau Salah.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'PGK',
      description: 'Mengidentifikasi seluruh ciri, unsur, sikap, atau faktor yang benar dari daftar pilihan yang tersedia.',
      howToAnswer: 'Centang semua opsi yang sesuai dengan materi; setiap soal memiliki lebih dari satu jawaban benar.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Menghubungkan istilah kunci, landasan, norma, cabang filsafat, atau contoh kasus dengan maknanya yang tepat.',
      howToAnswer: 'Klik satu item di Kolom Kiri, lalu klik pasangannya yang sesuai di Kolom Kanan hingga keempat pasangan terhubung.',
    },
    {
      type: 'ordering',
      label: 'Mengurutkan',
      shortLabel: 'Urutan',
      description: 'Menyusun hierarki tujuan, tahapan transformasi nilai menjadi hukum, gradasi norma, atau susunan hierarkis-piramidal sila Pancasila.',
      howToAnswer: 'Gunakan tombol panah naik/turun untuk menyusun urutan yang benar dari posisi #1 di atas ke bawah.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menulis uraian analisis landasan pendidikan, etika politik, dan sistem filsafat Pancasila berdasarkan materi.',
      howToAnswer: 'Tulis jawaban terstruktur dengan poin konsep utama; sistem menilai otomatis berdasarkan rubrik materi.',
    },
  ],
  questions: [...pancasilaQuestionsPart1, ...pancasilaQuestionsPart2, ...pancasilaEssayQuestions],
  solvedExamples: [
    {
      type: 'mcq',
      note: 'Bedakan apakah suatu tindakan dinilai dari kesopanan lahiriah (etiket) atau substansi baik-buruk moral (etika).',
      question: {
        id: 'pancasila-ex-01',
        courseId: 'pancasila',
        topic: 'Pancasila sebagai Sistem Etika & Politik',
        type: 'mcq',
        difficulty: 'mudah',
        instruction: 'Pilih satu jawaban yang paling tepat berdasarkan perbedaan etika dan etiket.',
        prompt:
          'Seorang panitia kegiatan mahasiswa selalu menyapa peserta dengan ramah dan berpakaian rapi, namun diam-diam menggelembungkan nota pembelian konsumsi. Bagaimana penilaian paling tepat terhadap perilaku tersebut?',
        options: [
          'Memenuhi etika moral sekaligus etiket pergaulan',
          'Memenuhi etiket lahiriah, tetapi melanggar substansi etika',
          'Melanggar etiket berpakaian, tetapi tidak menyalahi etika',
          'Tidak berkaitan dengan etika maupun etiket karena terjadi di kampus',
        ],
        correctIndex: 1,
        explanation:
          'Etiket (*etiquette*) menyangkut tata krama dan sopan santun lahiriah, sedangkan etika (*ethos*) menilai substansi moral suatu perbuatan. Sikap ramah tidak menghapus pelanggaran etika berupa kecurangan nota.',
      },
    },
    {
      type: 'true-false',
      note: 'Periksa apakah pernyataan menyempitkan asal-usul Pancasila menjadi gagasan individu tunggal atau mewajibkannya hanya bagi jurusan tertentu.',
      question: {
        id: 'pancasila-ex-02',
        courseId: 'pancasila',
        topic: 'Landasan & Tujuan Pendidikan Pancasila',
        type: 'true-false',
        difficulty: 'mudah',
        instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
        prompt: 'Evaluasi pernyataan mengenai landasan kultural Pendidikan Pancasila berikut.',
        statement:
          'Berdasarkan landasan kultural, nilai-nilai Pancasila merupakan refleksi filosofis kolektif bangsa Indonesia yang tumbuh dari budaya bersama, bukan karya perseorangan.',
        correctAnswer: true,
        explanation:
          'Benar. Landasan kultural menegaskan bahwa Pancasila digali dari pandangan hidup, adat istiadat, dan budaya bersama bangsa Indonesia sebagai refleksi filosofis kolektif.',
      },
    },
    {
      type: 'multi-select',
      note: 'Ingat tiga pasang kodrat manusia *monopluralis*: susunan (jasmani-rohani), sifat (individu-sosial), dan kedudukan (pribadi berdiri sendiri-makhluk Tuhan YME).',
      question: {
        id: 'pancasila-ex-03',
        courseId: 'pancasila',
        topic: 'Pancasila sebagai Sistem Filsafat',
        type: 'multi-select',
        difficulty: 'sedang',
        instruction: 'Pilih SEMUA pernyataan yang tepat mengenai hakikat manusia *monopluralis* dalam dasar ontologis Pancasila.',
        prompt:
          'Manakah pasangan kodrat yang benar-benar membentuk manusia sebagai makhluk *monopluralis*?',
        options: [
          'Susunan kodrat jasmani (raga) dan rohani (jiwa)',
          'Sifat kodrat makhluk individu dan makhluk sosial',
          'Kedudukan kodrat makhluk pribadi berdiri sendiri dan makhluk Tuhan YME',
          'Kedudukan kodrat sebagai makhluk ekonomi semata tanpa tanggung jawab moral',
        ],
        correctIndices: [0, 1, 2],
        explanation:
          'Manusia *monopluralis* mencakup kesatuan susunan kodrat (jasmani-rohani), sifat kodrat (individu-sosial), dan kedudukan kodrat (pribadi berdiri sendiri-makhluk Tuhan YME).',
      },
    },
    {
      type: 'matching',
      note: 'Cocokkan kata kunci yang paling jelas lebih dulu: *kausa materialis* merujuk pada historis, sedangkan MKPK wajib lintas jenjang merujuk pada yuridis.',
      question: {
        id: 'pancasila-ex-04',
        courseId: 'pancasila',
        topic: 'Landasan & Tujuan Pendidikan Pancasila',
        type: 'matching',
        difficulty: 'mudah',
        instruction: 'Pasangkan keempat landasan Pendidikan Pancasila di kolom kiri dengan makna utamanya di kolom kanan.',
        prompt: 'Hubungkan setiap landasan Pendidikan Pancasila berikut dengan karakteristik intinya.',
        pairs: [
          { left: 'Landasan Historis', right: 'Menjadikan sejarah dan perjuangan bangsa sebagai *kausa materialis* nilai Pancasila' },
          { left: 'Landasan Yuridis', right: 'Dasar hukum yang mewajibkan MKPK Pancasila lintas jenjang pendidikan' },
          { left: 'Landasan Kultural', right: 'Refleksi filosofis kolektif bangsa dari tradisi dan budaya bersama' },
          { left: 'Landasan Filosofis', right: 'Dasar seluruh sistem ketatanegaraan dan kehidupan bermasyarakat' },
        ],
        explanation:
          'Keempat landasan Pendidikan Pancasila saling melengkapi: historis (*kausa materialis*), yuridis (kewajiban MKPK lintas jenjang), kultural (refleksi kolektif budaya), dan filosofis (dasar ketatanegaraan dan masyarakat).',
      },
    },
    {
      type: 'ordering',
      note: 'Pastikan Anda membaca arah urutan dengan teliti: apakah dari nilai abstrak menuju aturan konkret atau sebaliknya.',
      question: {
        id: 'pancasila-ex-05',
        courseId: 'pancasila',
        topic: 'Pancasila sebagai Sistem Filsafat',
        type: 'ordering',
        difficulty: 'mudah',
        instruction: 'Susunlah ketiga tingkatan nilai aksiologis Pancasila dari kebutuhan fisik dasar (#1) menuju dimensi batin/rohani (#3).',
        prompt: 'Urutkan kategori nilai aksiologi Pancasila berikut dari tingkat material ke kerohanian.',
        items: [
          'Nilai material (berguna bagi unsur jasmani/fisik manusia)',
          'Nilai vital (berguna untuk melaksanakan aktivitas/kegiatan hidup)',
          'Nilai kerohanian (kebenaran, keindahan, kebaikan moral, dan religius)',
        ],
        explanation:
          'Dalam dasar aksiologis Pancasila, nilai disusun bertingkat dari nilai material (jasmani), nilai vital (penunjang aktivitas), hingga nilai kerohanian (kebenaran, keindahan, kebaikan moral, dan religius).',
      },
    },
    pancasilaEssayExample,
  ],
};
