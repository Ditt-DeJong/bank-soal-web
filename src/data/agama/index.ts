import type { CourseDefinition } from '../../types/quiz';
import { agamaQuestionsPart1 } from './part1';
import { agamaQuestionsPart2 } from './part2';
import { agamaEssayQuestions, agamaEssayExample } from './essays';

export const agamaCourse: CourseDefinition = {
  id: 'agama',
  name: 'Pendidikan Agama Islam',
  shortName: 'Agama',
  subtitle: 'Mengenal Tuhan, Peranan IMTAQ, Hakikat Manusia, dan Hukum Islam (BAB I–IV)',
  accentHex: '#0F766E',
  accentSoft: '#CCFBF1',
  accentBorder: '#99F6E4',
  iconName: 'BookOpen',
  topics: [
    'BAB I: Mengenal Tuhan',
    'BAB II: Peranan IMTAQ',
    'BAB III: Hakikat Manusia',
    'BAB IV: Hukum Islam',
  ],
  questionTypeMeta: [
    {
      type: 'mcq',
      label: 'Pilihan Ganda',
      shortLabel: 'PG',
      description: 'Memilih satu jawaban paling tepat dari beberapa opsi mengenai konsep ketuhanan, IMTAQ, manusia, dan hukum Islam.',
      howToAnswer: 'Baca kutipan dalil atau uraian konsep dengan saksama, lalu klik satu pilihan yang paling tepat.',
    },
    {
      type: 'true-false',
      label: 'Benar / Salah',
      shortLabel: 'B/S',
      description: 'Menilai ketepatan suatu pernyataan konseptual, dalil Al-Qur\'an, atau klasifikasi hukum Islam.',
      howToAnswer: 'Bandingkan pernyataan dengan dalil atau definisi materi kuliah, lalu pilih Benar atau Salah.',
    },
    {
      type: 'multi-select',
      label: 'Pilihan Ganda Kompleks',
      shortLabel: 'PGK',
      description: 'Mengidentifikasi seluruh ciri, syarat, unsur, atau dalil yang benar dari daftar pernyataan yang tersedia.',
      howToAnswer: 'Centang semua opsi yang sesuai dengan materi; jawaban benar bisa lebih dari satu.',
    },
    {
      type: 'matching',
      label: 'Menjodohkan',
      shortLabel: 'Jodohkan',
      description: 'Menghubungkan istilah Arab, surah/ayat, dalil akal, atau klasifikasi hukum dengan pasangannya yang tepat.',
      howToAnswer: 'Klik satu item di Kolom Kiri, lalu klik pasangannya yang sesuai di Kolom Kanan hingga semua terpasang.',
    },
    {
      type: 'ordering',
      label: 'Mengurutkan',
      shortLabel: 'Urutan',
      description: 'Menyusun tahapan penciptaan manusia, perkembangan konsep Tuhan, silsilah sanad, atau hierarki sumber hukum.',
      howToAnswer: 'Gunakan tombol panah naik/turun untuk menyusun urutan yang benar dari posisi #1 di atas ke bawah.',
    },
    {
      type: 'essay',
      label: 'Esai Uraian',
      shortLabel: 'Esai',
      description: 'Menulis uraian analisis konsep ketuhanan, IMTAQ, hakikat manusia, dan hukum Islam berdasarkan materi.',
      howToAnswer: 'Tulis jawaban terstruktur dengan poin konsep utama; sistem menilai otomatis berdasarkan rubrik materi.',
    },
  ],
  questions: [...agamaQuestionsPart1, ...agamaQuestionsPart2, ...agamaEssayQuestions],
  solvedExamples: [
    {
      type: 'mcq',
      note: 'Perhatikan kata kunci "sebab pertama" dan "alam mempunyai permulaan" untuk membedakan konsep penciptaan oleh Tuhan dari gagasan bahwa alam bersifat kekal tanpa pencipta.',
      question: {
        id: 'agama-ex-01',
        courseId: 'agama',
        topic: 'BAB I: Mengenal Tuhan',
        type: 'mcq',
        difficulty: 'sedang',
        instruction: 'Pilih satu jawaban yang paling tepat mengenai kedudukan konsep *al-Haqq al-Awwal* dalam filsafat ketuhanan Islam.',
        prompt:
          'Dalam kajian ketuhanan Islam, apakah kedudukan ilmu tentang *al-Haqq al-Awwal* (Yang Benar Pertama) sebagai sebab segala yang ada?',
        visual: {
          kind: 'quote',
          label: 'Konsep Sebab Pertama',
          text: 'Ilmu yang tertinggi dan termulia adalah ilmu utama mengenai Yang Benar Pertama (Tuhan) yang menjadi sebab bagi segala yang benar dan segala wujud di alam semesta.',
          source: 'Materi BAB I: Mengenal Tuhan',
        },
        options: [
          'Cabang ilmu alam yang hanya mengkaji unsur air dan udara',
          'Kajian tertinggi dan termulia karena membahas Tuhan sebagai sebab segala yang benar',
          'Pemikiran yang menyamakan hakikat Tuhan dengan ideologi dan uang',
          'Ilmu yang membuktikan bahwa alam semesta kekal tanpa pencipta',
        ],
        correctIndex: 1,
        explanation:
          'Kajian tentang Tuhan (*al-Haqq al-Awwal*) menempati kedudukan tertinggi dan termulia karena Tuhan adalah sebab bagi segala kebenaran serta pencipta alam semesta yang memiliki permulaan.',
      },
    },
    {
      type: 'true-false',
      note: 'Untuk soal Benar/Salah, periksa apakah ada kata pembatas mutlak seperti "hanya" atau "tidak memerlukan" yang bertentangan dengan materi.',
      question: {
        id: 'agama-ex-02',
        courseId: 'agama',
        topic: 'BAB II: Peranan IMTAQ',
        type: 'true-false',
        difficulty: 'mudah',
        instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah berdasarkan ciri mukmin pada BAB II.',
        prompt: 'Nilai pernyataan berikut merujuk pada tanda-tanda keimanan dalam QS Al-Hujurat ayat 11–12.',
        statement:
          'Menurut QS Al-Hujurat ayat 11–12, seorang mukmin dilarang mencela, memberi gelar buruk, mencari-cari kesalahan orang lain, serta melakukan ghibah.',
        correctAnswer: true,
        explanation:
          'Benar. Materi BAB II merinci tanda-tanda iman berdasarkan QS 49:11 (tidak mencela dan tidak memberi gelar buruk) dan QS 49:12 (tidak mencari kesalahan orang lain dan tidak mengghibah).',
      },
    },
    {
      type: 'multi-select',
      note: 'Pastikan Anda mencentang semua pernyataan yang memang tercantum dalam materi, sambil mengeliminasi opsi pengecoh yang bertentangan dengan prinsip tauhid.',
      question: {
        id: 'agama-ex-03',
        courseId: 'agama',
        topic: 'BAB III: Hakikat Manusia',
        type: 'multi-select',
        difficulty: 'sedang',
        instruction: 'Pilih SEMUA pernyataan yang sesuai dengan dua prinsip hakikat ibadah berdasarkan QS Adz-Dzariyat: 56.',
        prompt:
          'Manakah prinsip-prinsip hakikat ibadah dalam materi tujuan penciptaan manusia (QS Adz-Dzariyat: 56)?',
        visual: {
          kind: 'quote',
          label: 'Tujuan Penciptaan Manusia',
          text: 'Manusia dicipta oleh Allah di muka bumi ini dengan tujuan yang sangat jelas yaitu untuk beribadah sebagaimana disebut Q.S. Adz-Dzariyat ayat 56.',
          source: 'Materi BAB III: Eksistensi dan Martabat Manusia',
        },
        options: [
          'Tertanamnya makna menundukkan dan merendahkan diri kepada Allah dalam jiwanya',
          'Berorientasi kepada Allah dalam segala aktivitas kehidupannya',
          'Memisahkan sama sekali aktivitas kerja duniawi dari niat pengabdian kepada Allah',
          'Menggantungkan nasib hidup kepada selain Allah saat bekerja keras',
        ],
        correctIndices: [0, 1],
        explanation:
          'Dua prinsip hakikat ibadah berdasarkan QS Adz-Dzariyat: 56 meliputi menundukkan dan merendahkan diri kepada Allah dalam jiwa (keikhlasan niat) serta berorientasi kepada Allah dalam segala aktivitas kehidupan sesuai tuntunan syariat.',
      },
    },
    {
      type: 'matching',
      note: 'Pada soal menjodohkan, cocokkan kata kunci paling spesifik terlebih dahulu, misalnya "Bayan ta\'kid" (menguatkan) dan "Bayan tasyri\'" (hukum baru).',
      question: {
        id: 'agama-ex-04',
        courseId: 'agama',
        topic: 'BAB IV: Hukum Islam',
        type: 'matching',
        difficulty: 'sedang',
        instruction: 'Pasangkan konsep kajian hadits dan ushul fiqih di kolom kiri dengan maknanya di kolom kanan.',
        prompt: 'Hubungkan tiga fungsi hadits terhadap Al-Qur\'an berikut dengan penjelasannya pada BAB IV.',
        pairs: [
          { left: 'Bayan Ta\'kid', right: 'Menguatkan dan menegaskan hukum yang sudah ada di Al-Qur\'an' },
          { left: 'Bayan Tafsir', right: 'Memerinci ayat Al-Qur\'an yang maknanya masih bersifat umum' },
          { left: 'Bayan Tasyri\'', right: 'Menetapkan hukum baru yang tidak dijelaskan dalam Al-Qur\'an' },
        ],
        explanation:
          'Ketiga fungsi Sunnah Rasul terhadap Al-Qur\'an adalah *Bayan ta\'kid* (penguat), *Bayan tafsir* (penjelas/perinci), dan *Bayan tasyri\'* (penetap hukum baru).',
      },
    },
    {
      type: 'ordering',
      note: 'Baca arahan urutan (misalnya dari terkuat ke terlemah atau awal ke akhir) sebelum menyusun posisi #1 sampai selesai.',
      question: {
        id: 'agama-ex-05',
        courseId: 'agama',
        topic: 'BAB IV: Hukum Islam',
        type: 'ordering',
        difficulty: 'mudah',
        instruction: 'Susunlah tingkatan kualitas hadits berdasarkan keandalan perawinya dari kualitas tertinggi hingga terendah.',
        prompt:
          'Urutkan tiga kategori kualitas hadits dalam materi BAB IV dimulai dari yang paling tinggi derajat kesahihannya.',
        items: [
          'Hadits Shahih (sanad bersambung, seluruh rowi jujur dan cerdas)',
          'Hadits Hasan (sanad bersambung, rowi jujur tetapi ada yang kurang cerdas)',
          'Hadits Dhoif (sanad terputus atau terdapat rowi yang pendusta)',
        ],
        explanation:
          'Kualitas hadits berturut-turut dari yang tertinggi ke terendah adalah Shahih (jujur dan cerdas), Hasan (jujur namun ada yang kurang cerdas), dan Dhoif (sanad terputus atau ada rowi pendusta).',
      },
    },
    agamaEssayExample,
  ],
};
