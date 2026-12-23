import type { CourseDefinition } from '../../types/quiz';
import { pancasilaQuestionsPart1 } from './part1';
import { pancasilaQuestionsPart2 } from './part2';
import { pancasilaEssayQuestions, pancasilaEssayExample } from './essays';

export const pancasilaCourse: CourseDefinition = {
  id: 'pancasila',
  name: 'Pendidikan Pancasila',
  shortName: 'Pancasila',
  subtitle: 'Landasan & Tujuan, Etika & Filsafat Pancasila, Hukum Dasar, Pembukaan & Batang Tubuh UUD 1945, Lembaga Negara, HAM, serta Amandemen',
  accentHex: '#EA580C',
  accentSoft: '#FFEDD5',
  accentBorder: '#FED7AA',
  iconName: 'BookOpen',
  topics: [
    'Landasan & Tujuan Pendidikan Pancasila',
    'Pancasila sebagai Sistem Etika & Politik',
    'Pancasila sebagai Sistem Filsafat',
    'Hukum Dasar & Kedudukan UUD 1945',
    'Pembukaan UUD 1945 & Pokok Pikiran',
    'Sistem Pemerintahan, Lembaga Negara & HAM',
    'Lambang Negara, Amandemen & Aturan Peralihan',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu jawaban paling tepat mengenai etika, filsafat, hukum dasar, Pembukaan & Batang Tubuh UUD 1945, lembaga negara, HAM, serta amandemen.',
      howToAnswer: 'Cermati perbedaan konseptual, kewenangan pasal, atau studi kasus yang diberikan, lalu pilih satu opsi yang paling akurat.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B/S',
      description: 'Menilai ketepatan pernyataan tentang landasan, etika, filsafat, sifat UUD 1945, pokok pikiran, lembaga negara, HAM, atau amandemen.',
      howToAnswer: 'Periksa kesesuaian pernyataan dengan prinsip dasar materi dan pasal UUD 1945, terutama kata pembatas seperti "hanya" atau "tidak dapat", lalu pilih Benar atau Salah.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'PGK',
      description: 'Mengidentifikasi seluruh ciri, unsur, sifat konstitusi, kewenangan lembaga, atau pasal HAM yang benar dari daftar pilihan.',
      howToAnswer: 'Centang semua opsi yang sesuai dengan materi; setiap soal memiliki lebih dari satu jawaban benar.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Menghubungkan istilah kunci, landasan, norma, pokok pikiran, lembaga negara, pasal HAM, atau simbol negara dengan maknanya.',
      howToAnswer: 'Klik satu item di Kolom Kiri, lalu klik pasangannya yang sesuai di Kolom Kanan hingga keempat pasangan terhubung.',
    },
    {
      type: 'ordering',
      label: 'Mengurutkan',
      shortLabel: 'Urutan',
      description: 'Menyusun hierarki peraturan perundang-undangan, alur transformasi nilai, urutan alinea/pokok pikiran, tonggak HAM, prosedur Pasal 37, atau kronologi amandemen.',
      howToAnswer: 'Gunakan tombol panah naik/turun untuk menyusun urutan yang benar dari posisi #1 di atas ke bawah.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menulis uraian analisis mengenai etika, filsafat Pancasila, hukum dasar UUD 1945, lembaga negara, HAM, lambang negara, dan amandemen.',
      howToAnswer: 'Tulis jawaban terstruktur dengan poin konsep dan rujukan pasal utama; sistem menilai otomatis berdasarkan rubrik materi.',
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
      note: 'Bedakan uji materiil di MA (peraturan di bawah UU terhadap UU) dengan di MK (UU terhadap UUD 1945), serta fungsi MPR dan DPR.',
      question: {
        id: 'pancasila-ex-04',
        courseId: 'pancasila',
        topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
        type: 'matching',
        difficulty: 'mudah',
        instruction: 'Pasangkan setiap lembaga negara di kolom kiri dengan kewenangan utamanya menurut UUD 1945 di kolom kanan.',
        prompt: 'Hubungkan keempat lembaga negara berikut dengan tugas konstitusionalnya.',
        pairs: [
          { left: 'MPR (Pasal 2-3)', right: 'Mengubah dan menetapkan UUD serta melantik Presiden dan Wakil Presiden' },
          { left: 'DPR (Pasal 19-22B)', right: 'Menjalankan fungsi legislasi, anggaran (APBN), dan pengawasan pemerintahan' },
          { left: 'MA (Pasal 24, 24A)', right: 'Mengadili pada tingkat kasasi dan menguji peraturan di bawah UU terhadap UU' },
          { left: 'MK (Pasal 24C)', right: 'Menguji UU terhadap UUD 1945 serta memutus sengketa kewenangan lembaga dan hasil pemilu' },
        ],
        explanation:
          'Pasca-amandemen, keempat lembaga ini sejajar dan saling mengimbangi: MPR berwenang atas UUD dan pelantikan Presiden/Wapres, DPR menjalankan legislasi-anggaran-pengawasan, MA menguji peraturan di bawah UU, dan MK menguji UU terhadap UUD 1945.',
      },
    },
    {
      type: 'ordering',
      note: 'Ingat asas *lex superior derogat legi inferiori*: letakkan norma hukum dasar tertinggi di urutan #1 hingga peraturan daerah di posisi bawah.',
      question: {
        id: 'pancasila-ex-05',
        courseId: 'pancasila',
        topic: 'Hukum Dasar & Kedudukan UUD 1945',
        type: 'ordering',
        difficulty: 'mudah',
        instruction: 'Susunlah empat jenis peraturan perundang-undangan berikut menurut hierarki UU No. 12 Tahun 2011 Pasal 7 dari tingkat tertinggi (#1) ke tingkat lebih rendah (#4).',
        prompt: 'Urutkan tata urutan peraturan perundang-undangan di Indonesia dari puncak hierarki ke bawah.',
        items: [
          'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
          'Ketetapan Majelis Permusyawaratan Rakyat (TAP MPR)',
          'Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang (UU/Perppu)',
          'Peraturan Pemerintah (PP)',
        ],
        explanation:
          'Hierarki lengkap UU No. 12 Tahun 2011 Pasal 7 adalah UUD NRI 1945, TAP MPR, UU/Perppu, PP, Perpres, Perda Provinsi, dan Perda Kabupaten/Kota. Peraturan lebih rendah tidak boleh bertentangan dengan yang lebih tinggi.',
      },
    },
    pancasilaEssayExample,
  ],
};
