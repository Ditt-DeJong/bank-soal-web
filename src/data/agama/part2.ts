import type { Question } from '../../types/quiz';

export const agamaQuestionsPart2: Question[] = [
  // =========================================================================
  // BAB III: Hakikat Manusia (agama-051 .. agama-075)
  // =========================================================================
  {
    id: 'agama-051',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai kesatuan jasmani dan rohani manusia dalam Islam.',
    prompt:
      'Pandangan sebagian filsafat kuno memisahkan tubuh dan jiwa hingga merendahkan kebutuhan jasmani demi kemurnian rohani semata. Bagaimanakah pandangan Islam berdasarkan QS As-Sajdah ayat 9 menyikapi relasi kedua unsur tersebut?',
    options: [
      'Islam meniadakan unsur rohani dan menilai manusia sebagai makhluk biologis semata',
      'Islam memandang tubuh dari tanah (jasmani) dan roh ciptaan Tuhan (rohani) sebagai satu kesatuan utuh yang keduanya wajib dipelihara secara seimbang',
      'Islam memerintahkan manusia mengabaikan kebutuhan fisik tubuh demi fokus pada semedi batin',
      'Islam mengajarkan bahwa jiwa dapat berkembang sempurna tanpa perlu memelihara akal dan hati',
    ],
    correctIndex: 1,
    explanation:
      'Berdasarkan QS As-Sajdah ayat 9, manusia tersusun atas kesatuan utuh unsur materi (tubuh dari tanah) dan immateri (roh ciptaan Tuhan) serta dikaruniai pendengaran, penglihatan, dan hati. Oleh karena itu, Islam menyeimbangkan pemenuhan kebutuhan jasmani dan pembinaan rohani.',
  },
  {
    id: 'agama-052',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan tahapan penciptaan manusia dalam QS Al-Mu\'minun ayat 12-14.',
    prompt:
      'Dalam tujuh tahapan proses penciptaan manusia menurut QS Al-Mu\'minun ayat 12-14, fase manakah yang terbentuk tepat setelah *segumpal darah (alaqah)* dan tepat sebelum *tulang belulang*?',
    options: [
      'Saripati dari tanah',
      'Segumpal daging (*mudghah*)',
      'Air mani (*nutfah*) dalam rahim yang kokoh',
      'Makhluk yang berbentuk lain (manusia sempurna)',
    ],
    correctIndex: 1,
    explanation:
      'Urutan tujuh tahapan penciptaan manusia dalam QS Al-Mu\'minun ayat 12-14 adalah: (1) saripati tanah, (2) air mani (*nutfah*), (3) segumpal darah (*alaqah*), (4) segumpal daging (*mudghah*), (5) tulang belulang, (6) tulang dibungkus daging, dan (7) makhluk berbentuk lain.',
  },
  {
    id: 'agama-053',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan kandungan QS As-Sajdah ayat 9.',
    prompt:
      'Perhatikan kutipan QS As-Sajdah ayat 9 berikut. Dalam pandangan Islam, dua unsur utama apakah yang menyusun hakikat diri manusia?',
    visual: {
      kind: 'quote',
      label: 'QS As-Sajdah: 9',
      text: 'Kemudian Dia menyempurnakan dan meniupkan ke dalamnya roh (ciptaan)-Nya dan Dia menjadikan bagi kamu pendengaran, penglihatan dan hati; (tetapi) kamu sedikit sekali bersyukur.',
      source: 'Al-Qur\'an Surah As-Sajdah ayat 9',
    },
    options: [
      'Unsur cairan *sanguis* dan cairan *plekma*',
      'Unsur materi berupa tubuh dari tanah dan unsur immateri berupa roh ciptaan Tuhan',
      'Unsur akal rasional dan unsur ideologi masyarakat',
      'Unsur evolusi biologis dan unsur budaya sosial semata',
    ],
    correctIndex: 1,
    explanation:
      'Berdasarkan QS As-Sajdah ayat 9 dalam materi BAB III, manusia tersusun dari dua unsur: unsur materi berupa tubuh yang diciptakan dari tanah, dan unsur immateri berupa roh yang ditiupkan oleh Tuhan.',
  },
  {
    id: 'agama-054',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai prinsip hakikat ibadah berdasarkan QS Adz-Dzariyat ayat 56.',
    prompt:
      'Allah menciptakan manusia dengan tujuan untuk beribadah (QS Adz-Dzariyat: 56). Hakikat ibadah dalam Islam bertumpu pada dua prinsip pokok, yaitu...',
    visual: {
      kind: 'quote',
      label: 'Dua Prinsip Hakikat Ibadah',
      text: '1. Tertanamnya makna menundukkan dan merendahkan diri kepada Allah dalam jiwanya.\n2. Berorientasi kepada Allah dalam segala aktivitas kehidupannya.',
      source: 'Materi BAB III: Tujuan Penciptaan Manusia',
    },
    options: [
      'Menjauhi seluruh pekerjaan duniawi dan hidup menyendiri di tempat ibadah',
      'Menundukkan diri kepada Allah di dalam jiwa serta berorientasi kepada Allah dalam seluruh aktivitas hidup',
      'Mengandalkan akal manusia sepenuhnya tanpa memerlukan wahyu kitab suci',
      'Membatasi ibadah hanya pada ritual sholat dan puasa tanpa menyentuh bidang muamalah',
    ],
    correctIndex: 1,
    explanation:
      'Dua prinsip hakikat ibadah berdasarkan QS Adz-Dzariyat: 56 adalah tertanamnya sikap tunduk dan merendahkan diri kepada Allah dalam jiwa (keikhlasan niat) serta menjadikan Allah sebagai orientasi segala aktivitas kehidupan sesuai tuntunan syariat.',
  },
  {
    id: 'agama-055',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai konsep Tauhid dan Syirik pada BAB III.',
    prompt:
      'Seorang pekerja meyakini Allah menciptakan alam semesta, namun ketika menghadapi kesulitan usaha ia memohon perlindungan dan menggantungkan nasibnya kepada benda keramat selain Allah. Dalam materi BAB III, perbuatan tersebut termasuk...',
    options: [
      'Tauhid Rububiyah yang sempurna',
      'Implementasi peran khalifah dalam industri',
      'Syirik, dan pelakunya disebut musyrik',
      'Bentuk penerapan *huququl ibad* yang dibenarkan',
    ],
    correctIndex: 2,
    explanation:
      'Penghambaan kepada selain Allah, memohon perlindungan, atau menggantungkan nasib kepada selain Allah serta menyamakan sesuatu dengan Allah disebut *syirik*, dan pelakunya disebut *musyrik*. Tauhid Uluhiyah menuntut manusia hanya menyembah, mengabdi, dan memohon pertolongan kepada Allah.',
  },
  {
    id: 'agama-056',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbedaan konsep HAM dalam Islam dan Barat/PBB.',
    prompt:
      'Bagaimanakah perbedaan mendasar antara konsep Hak Asasi Manusia (HAM) dalam perspektif Islam dibandingkan dengan Deklarasi Universal PBB / perspektif Barat menurut BAB III?',
    options: [
      'HAM Islam bersifat teosentris (bersumber dan bertujuan untuk Allah), sedangkan HAM PBB/Barat bersifat antroposentris (terfokus hanya kepada manusia tanpa menyebut hubungan dengan Tuhan)',
      'HAM Islam bersifat antroposentris yang bebas dari nilai agama, sedangkan HAM PBB bersifat teosentris',
      'HAM Islam hanya mengakui hak hidup bagi muslim saja, sedangkan HAM PBB berlaku universal',
      'HAM Islam meniadakan perbedaan antara *huququllah* dan *huququl ibad*',
    ],
    correctIndex: 0,
    explanation:
      'HAM dalam Islam bersifat teosentris: bersumber dari Allah, bertujuan untuk Allah, dan menjadi konsekuensi pelaksanaan kewajiban kepada Allah. Sebaliknya, Deklarasi Universal PBB/Barat bersifat antroposentris yang hanya berpusat pada manusia dan melepaskan kebebasan dari ketentuan Tuhan, agama, dan moral.',
  },
  {
    id: 'agama-057',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai rincian enam HAM dalam Islam.',
    prompt:
      'Dalam enam hak asasi manusia dalam Islam pada BAB III, QS Adz-Dzariyat ayat 19 menjadi landasan bagi hak...',
    options: [
      'Hak memperoleh keadilan di hadapan hukum bagi seluruh umat manusia',
      'Hak memperoleh kebutuhan hidup atas bagian harta seorang muslim bagi yang meminta pertolongan dan kesusahan',
      'Penghormatan dan perlindungan terhadap kesucian wanita',
      'Kesamaan derajat manusia atau prinsip egaliter',
    ],
    correctIndex: 1,
    explanation:
      'QS Adz-Dzariyat (51) ayat 19 menjelaskan bahwa siapa pun yang meminta pertolongan dan menderita kesusahan mempunyai hak atas bagian harta benda seorang muslim (hak memperoleh kebutuhan hidup).',
  },
  {
    id: 'agama-058',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai perbedaan Tauhid Rububiyah dan Tauhid Uluhiyah.',
    prompt: 'Evaluasilah hubungan antara pengakuan terhadap Allah sebagai pencipta dan pemurnian penyembahan kepada-Nya.',
    statement:
      'Seseorang yang meyakini Allah sebagai satu-satunya pencipta dan pengatur alam semesta (Tauhid Rububiyah), tetapi masih memohon perlindungan gaib kepada selain Allah, telah memenuhi tuntutan Tauhid Uluhiyah.',
    correctAnswer: false,
    explanation:
      'Salah. Meyakini Allah sebagai pencipta dan pengatur alam adalah Tauhid Rububiyah, namun hal itu belum cukup jika tidak disertai Tauhid Uluhiyah, yaitu hanya menyembah, mengabdi, dan memohon perlindungan kepada Allah semata.',
  },
  {
    id: 'agama-059',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai kesimpulan pandangan filsafat tentang manusia.',
    prompt: 'Tinjaulah rangkuman bagian 1.1 (Pandangan Ilmuwan dan Filsuf) pada BAB III.',
    statement:
      'Berbagai pembicaraan tentang hakikat manusia dalam pandangan filsafat pada akhirnya berhasil mencapai satu kesimpulan tunggal yang seragam dan disepakati semua filsuf.',
    correctAnswer: false,
    explanation:
      'Salah. Materi BAB III menegaskan bahwa pembicaraan tentang manusia dalam pandangan filsafat tidak menemukan kejelasan dan kesimpulan yang sama.',
  },
  {
    id: 'agama-060',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai keterkaitan peran Khalifah, Hamba, dan Tauhid.',
    prompt: 'Periksalah hubungan antara prinsip tauhid dan aktivitas kerja manusia dalam BAB III.',
    statement:
      'Apabila kerja dan karya manusia dalam peran khalifah dilandasi prinsip tauhid dan diniatkan sebagai pengabdian kepada Allah (bukan sekadar menuruti nafsu), maka kerja tersebut bernilai ibadah.',
    correctAnswer: true,
    explanation:
      'Benar. Materi BAB III menjelaskan bahwa prinsip tauhid harus mendasari peran khalifah sehingga kerja dan karya yang diniatkan sebagai pengabdian kepada Allah bernilai ibadah.',
  },
  {
    id: 'agama-061',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai istilah *huququllah* dan *huququl ibad*.',
    prompt: 'Cermatilah pembedaan jenis hak dalam syariat Islam pada materi HAM BAB III.',
    statement:
      'Dalam syariat Islam, istilah *huququllah* merujuk pada hak-hak manusia terhadap sesama makhluk, sedangkan *huququl ibad* merujuk pada hak Allah.',
    correctAnswer: false,
    explanation:
      'Salah (terbalik). Syariat membedakan *huququllah* sebagai hak Allah (kewajiban yang harus dilaksanakan manusia), dan *huququl ibad* sebagai hak-hak manusia.',
  },
  {
    id: 'agama-062',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai prinsip keadilan dalam HAM Islam.',
    prompt: 'Nilai pernyataan berikut berdasarkan rujukan QS Al-Maidah ayat 8 pada BAB III.',
    statement:
      'Hak memperoleh keadilan dalam Islam menurut QS Al-Maidah ayat 8 tidak hanya dibatasi untuk sesama umat Islam atau warga negara sendiri, melainkan berlaku bagi segenap umat manusia.',
    correctAnswer: true,
    explanation:
      'Benar. Materi BAB III menegaskan bahwa sikap adil berdasarkan QS Al-Maidah ayat 8 tidak dibatasi hanya untuk warga negaranya atau umat Islam saja, tetapi kepada segenap umat manusia.',
  },
  {
    id: 'agama-063',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA unsur dan anugerah yang disebutkan dalam QS As-Sajdah ayat 9 mengenai penciptaan manusia.',
    prompt:
      'Berdasarkan pembahasan unsur materi dan immateri serta QS As-Sajdah ayat 9 pada BAB III, apa saja yang Allah karuniakan kepada manusia?',
    options: [
      'Tubuh sebagai unsur materi yang berasal dari tanah',
      'Roh sebagai unsur immateri yang ditiupkan Tuhan',
      'Pendengaran sebagai sarana menerima petunjuk',
      'Penglihatan dan hati untuk merenungi kebesaran Allah',
      'Kekebalan fisik dari penyakit dan kematian selamanya',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'QS As-Sajdah ayat 9 dan penjelasannya di BAB III menyebut manusia tersusun atas tubuh dari tanah (materi), roh yang ditiupkan Tuhan (immateri), serta dikaruniai pendengaran, penglihatan, dan hati.',
  },
  {
    id: 'agama-064',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA bidang usaha pengelolaan alam dalam peran manusia sebagai Khalifah beserta rujukan ayatnya.',
    prompt:
      'Sebagai khalifah (QS 2:30), manusia dituntut menggali, mengolah, dan melestarikan kekayaan alam. Bidang usaha apa saja yang dicontohkan dalam materi BAB III?',
    options: [
      'Usaha pertanian (QS \'Abasa, 80:24–32)',
      'Usaha perindustrian besi (QS Al-Hadid, 57:25)',
      'Industri tekstil (QS Al-A\'raf, 7:26)',
      'Industri gedung dan bangunan (QS An-Naml, 27:44)',
      'Eksploitasi alam tanpa batas demi keserakahan pribadi',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Materi BAB III mencontohkan empat usaha khalifah untuk kesejahteraan umat manusia: pertanian (QS \'Abasa 24–32), industri besi (QS Al-Hadid 25), industri tekstil (QS Al-A\'raf 26), serta industri gedung dan bangunan (QS An-Naml 44).',
  },
  {
    id: 'agama-065',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA perbuatan yang termasuk kategori Syirik berdasarkan definisi pada BAB III.',
    prompt:
      'Manakah tindakan-tindakan berikut yang dikategorikan sebagai *syirik* dalam materi peran hamba Allah?',
    options: [
      'Penghambaan diri kepada sesama makhluk',
      'Memohon perlindungan kepada selain Allah',
      'Menggantungkan nasib kepada selain Allah',
      'Perbuatan yang mengandung unsur penyamaan atau penyerupaan Allah',
      'Bekerja mencari nafkah yang diniatkan sebagai ibadah kepada Allah',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Syirik mencakup penghambaan kepada sesama makhluk, memohon perlindungan kepada selain Allah, menggantungkan nasib kepada selain Allah, dan segala perbuatan yang menyamakan atau menyerupakan Allah.',
  },
  {
    id: 'agama-066',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA ciri Hak Asasi Manusia (HAM) dalam perspektif Islam menurut BAB III.',
    prompt:
      'Manakah pernyataan yang secara akurat mencerminkan hakikat HAM dalam pandangan syariat Islam?',
    options: [
      'Bersifat teosentris, yakni bersumber dari Allah dan bertujuan untuk Allah',
      'Membedakan antara hak Allah (*huququllah*) dan hak manusia (*huququl ibad*)',
      'Menempatkan HAM sebagai konsekuensi dari pelaksanaan kewajiban kepada Allah',
      'Merupakan ekspresi kebebasan mutlak yang terlepas dari ketentuan Tuhan, agama, dan moral',
      'Hak asasi merupakan anugerah Tuhan yang melekat sejak lahir dan kelak kembali kepada-Nya',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'HAM dalam Islam bersifat teosentris, anugerah Tuhan sejak lahir, membedakan *huququllah* dan *huququl ibad*, serta menjadi konsekuensi pelaksanaan kewajiban kepada Allah. Kebebasan yang terlepas dari Tuhan, agama, dan moral adalah ciri HAM versi Barat.',
  },
  {
    id: 'agama-067',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA yang termasuk ke dalam enam Hak Asasi Manusia dalam Islam menurut BAB III.',
    prompt:
      'Berdasarkan materi BAB III, hak-hak asasi apa sajakah yang wajib diterima, diakui, dan dilaksanakan seorang muslim?',
    options: [
      'Hak hidup dan hak memperoleh keselamatan dalam hidup (QS Al-Maidah: 32)',
      'Penghormatan terhadap kesucian wanita (QS An-Nur: 31)',
      'Hak memperoleh kebutuhan hidup (QS Adz-Dzariyat: 19)',
      'Hak memperoleh keadilan (QS Al-Maidah: 8) dan kesamaan derajat / egaliter (QS Al-Hujurat: 13)',
      'Hak kebebasan melanggar batasan agama demi kepentingan individu',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Enam HAM dalam Islam menurut BAB III ialah: (1) hak hidup, (2) hak keselamatan hidup, (3) penghormatan terhadap kesucian wanita, (4) hak memperoleh kebutuhan hidup, (5) hak memperoleh keadilan, dan (6) kesamaan derajat manusia (egaliter).',
  },
  {
    id: 'agama-068',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan contoh kegiatan pengelolaan alam di kolom kiri dengan bidang usaha peran khalifah dan rujukan ayatnya di kolom kanan.',
    prompt: 'Cocokkan empat penerapan nyata peran khalifah (QS Al-Baqarah: 30) berikut dengan bidang usaha dan landasan ayatnya pada BAB III.',
    pairs: [
      { left: 'Pengolahan lahan subur dan ketersediaan pangan umat', right: 'Usaha pertanian (QS \'Abasa: 24-32)' },
      { left: 'Pengolahan logam untuk perkakas, mesin, dan infrastruktur', right: 'Industri besi (QS Al-Hadid: 25)' },
      { left: 'Produksi pakaian yang menutup aurat dan bermartabat', right: 'Industri tekstil (QS Al-A\'raf: 26)' },
      { left: 'Pembangunan permukiman, fasilitas umum, dan ruang kerja', right: 'Industri gedung dan bangunan (QS An-Naml: 44)' },
    ],
    explanation:
      'Sebagai khalifah di bumi (QS Al-Baqarah: 30), manusia dianjurkan menggali dan mengolah kekayaan alam secara produktif dan lestari melalui empat bidang utama: pertanian, industri besi, industri tekstil, serta gedung dan bangunan.',
  },
  {
    id: 'agama-069',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan aspek perbandingan HAM di kolom kiri dengan penjelasannya dalam perspektif Teosentris (Islam) maupun Antroposentris (Barat/PBB) di kolom kanan.',
    prompt: 'Hubungkan ciri-ciri Hak Asasi Manusia berikut dengan landasan konsepnya pada BAB III.',
    pairs: [
      { left: 'Sumber hak asasi pada konsep Teosentris', right: 'Dianugerahkan oleh Allah SWT sejak manusia lahir dan kelak kembali kepada-Nya' },
      { left: 'Hubungan hak dan kewajiban dalam Islam', right: 'HAM merupakan konsekuensi pelaksanaan kewajiban manusia kepada Allah' },
      { left: 'Pembagian hak dalam syariat Islam', right: 'Membedakan hak Allah (*huququllah*) dan hak sesama manusia (*huququl ibad*)' },
      { left: 'Orientasi utama konsep Antroposentris', right: 'Berpusat mutlak pada manusia tanpa mengaitkan dengan ketentuan Tuhan' },
      { left: 'Batas kebebasan individu dalam HAM Islam', right: 'Dibatasi nilai agama, moral, serta penghormatan terhadap hak orang lain' },
    ],
    explanation:
      'Perbandingan ini menegaskan perbedaan mendasar antara HAM Islam yang bersifat teosentris (bersumber dari Allah, terikat kewajiban serta moral) dan konsep Barat/PBB yang bersifat antroposentris (berpusat semata pada kehendak manusia).',
  },
  {
    id: 'agama-070',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan ayat Al-Qur\'an di kolom kiri dengan peran manusia atau bidang usahanya di kolom kanan.',
    prompt: 'Cocokkan ayat-ayat Al-Qur\'an berikut dengan peran khalifah dan hamba dalam BAB III.',
    pairs: [
      { left: 'QS Al-Baqarah (2): 30', right: 'Peran manusia sebagai khalifah di muka bumi' },
      { left: 'QS Al-Fatihah: 5', right: 'Peran manusia sebagai hamba yang menyembah dan memohon pertolongan Allah' },
      { left: 'QS \'Abasa (80): 24–32', right: 'Usaha pertanian dalam mengolah kekayaan alam' },
      { left: 'QS Al-Hadid (57): 25', right: 'Usaha perindustrian besi' },
      { left: 'QS Al-A\'raf (7): 26', right: 'Usaha industri tekstil (pakaian)' },
    ],
    explanation:
      'Islam memadukan peran hamba (Al-Fatihah: 5) dan peran khalifah (Al-Baqarah: 30) yang meliputi pertanian (\'Abasa 24–32), industri besi (Al-Hadid 25), tekstil (Al-A\'raf 26), dan bangunan (An-Naml 44).',
  },
  {
    id: 'agama-071',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan konsep ketauhidan dan HAM Islam di kolom kiri dengan definisi tepatnya di kolom kanan.',
    prompt: 'Hubungkan istilah-istilah teologis dan HAM berikut dengan maknanya dalam BAB III.',
    pairs: [
      { left: 'Tauhid Rububiyah', right: 'Meyakini Allah satu-satunya Dzat yang mencipta, memelihara, dan mengatur alam semesta' },
      { left: 'Tauhid Uluhiyah', right: 'Meyakini Allah satu-satunya Tuhan yang wajib disembah, tempat mengabdi, dan dimintai pertolongan' },
      { left: 'Syirik', right: 'Penghambaan atau penyamaan sesuatu dengan selain Allah' },
      { left: 'Huququllah', right: 'Hak Allah yang merupakan kewajiban untuk dilaksanakan oleh manusia' },
      { left: 'Huququl Ibad', right: 'Hak-hak asasi manusia yang harus dihormati dan tidak boleh dilanggar' },
    ],
    explanation:
      'Tauhid Rububiyah berfokus pada ketuhanan Allah sebagai pencipta-pengatur, Tauhid Uluhiyah pada penyembahan tunggal kepada Allah, syirik pada penyekutuan-Nya, sedangkan syariat membagi hak menjadi *huququllah* dan *huququl ibad*.',
  },
  {
    id: 'agama-072',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan jenis Hak Asasi Manusia dalam Islam di kolom kiri dengan dalil Al-Qur\'annya di kolom kanan.',
    prompt: 'Cocokkan lima hak asasi manusia dalam Islam berikut dengan ayat Al-Qur\'an yang melandasinya pada BAB III.',
    pairs: [
      { left: 'Hak hidup & hak keselamatan dalam hidup', right: 'QS Al-Maidah: 32' },
      { left: 'Penghormatan terhadap kesucian wanita', right: 'QS An-Nur: 31' },
      { left: 'Hak memperoleh kebutuhan hidup', right: 'QS Adz-Dzariyat (51): 19' },
      { left: 'Hak memperoleh keadilan bagi seluruh umat manusia', right: 'QS Al-Maidah: 8' },
      { left: 'Kesamaan derajat manusia (egaliter)', right: 'QS Al-Hujurat (49): 13' },
    ],
    explanation:
      'Keenam HAM Islam memiliki pijakan ayat yang jelas: hak hidup dan keselamatan hidup (Al-Maidah 32), kesucian wanita (An-Nur 31), kebutuhan hidup (Adz-Dzariyat 19), keadilan (Al-Maidah 8), dan kesamaan derajat/egaliter (Al-Hujurat 13).',
  },
  {
    id: 'agama-073',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah tahapan proses penciptaan manusia sesuai urutan ayat dalam QS Al-Mu\'minun ayat 12–14 dari asal paling awal hingga bentuk sempurna.',
    prompt:
      'Cermati kutipan QS Al-Mu\'minun ayat 12–14 berikut, lalu urutkan tujuh fase penciptaan manusia secara berurutan.',
    visual: {
      kind: 'quote',
      label: 'QS Al-Mu\'minun: 12–14',
      text: 'Dan sesungguhnya Kami telah menciptakan manusia dari suatu saripati (berasal) dari tanah. Kemudian Kami jadikan saripati itu air mani (yang disimpan) dalam tempat yang kokoh (rahim). Kemudian air mani itu Kami jadikan segumpal darah, lalu segumpal darah itu Kami jadikan segumpal daging, dan segumpal daging itu Kami jadikan tulang belulang, lalu tulang belulang itu Kami bungkus dengan daging. Kemudian Kami jadikan dia makhluk yang (berbentuk) lain.',
      source: 'Al-Qur\'an Surah Al-Mu\'minun ayat 12–14',
    },
    items: [
      'Saripati yang berasal dari tanah',
      'Air mani (nutfah) yang disimpan dalam rahim yang kokoh',
      'Segumpal darah (alaqah)',
      'Segumpal daging (mudghah)',
      'Tulang belulang',
      'Tulang belulang dibungkus dengan daging',
      'Makhluk yang berbentuk lain (manusia sempurna)',
    ],
    explanation:
      'QS Al-Mu\'minun ayat 12–14 merinci tujuh tahap kronologis penciptaan manusia: saripati dari tanah -> air mani -> segumpal darah -> segumpal daging -> tulang belulang -> dibungkus daging -> makhluk berbentuk lain.',
  },
  {
    id: 'agama-074',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah urutan tahapan tanggung jawab kekhalifahan manusia dalam mengelola sumber daya alam secara bertanggung jawab dari landasan awal hingga kemanfaatan akhir.',
    prompt:
      'Urutkan empat langkah penerapan peran khalifah (QS Al-Baqarah: 30) dari kesadaran amanah hingga terjaganya keadilan dan kelestarian alam.',
    items: [
      'Menyadari amanah pengelolaan bumi sebagai tugas mulia dari Allah (QS Al-Baqarah: 30)',
      'Menggali potensi sumber daya alam secara terukur sesuai kebutuhan nyata',
      'Mengolah sumber daya melalui bidang produktif seperti pertanian, besi, tekstil, dan bangunan',
      'Mendistribusikan manfaatnya secara adil untuk kesejahteraan umat sambil melestarikan alam',
    ],
    explanation:
      'Pelaksanaan peran khalifah yang benar dimulai dari kesadaran amanah ilahi, penggalian potensi secara terukur, pengolahan melalui bidang usaha produktif, serta distribusi yang adil disertai upaya pelestarian lingkungan.',
  },
  {
    id: 'agama-075',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah alur logis konsep eksistensi manusia dalam Islam dari tujuan penciptaan hingga terwujudnya kerja sebagai ibadah.',
    prompt:
      'Urutkan kerangka pemikiran Islam tentang tujuan hidup, peran hamba-khalifah, dan nilai kerja manusia pada BAB III.',
    items: [
      'Tujuan penciptaan manusia oleh Allah adalah untuk beribadah (QS Adz-Dzariyat: 56)',
      'Peran sebagai hamba menanamkan prinsip tauhid Rububiyah dan Uluhiyah',
      'Prinsip tauhid mendasari peran khalifah dalam mengolah alam demi kesejahteraan umat',
      'Kerja dan karya yang diniatkan sebagai pengabdian kepada Allah bernilai ibadah',
    ],
    explanation:
      'Dalam BAB III, tujuan beribadah menuntut peran hamba yang berlandaskan tauhid; prinsip tauhid itulah yang menjadi fondasi peran khalifah sehingga seluruh kerja dan karya manusia bernilai ibadah.',
  },

  // =========================================================================
  // BAB IV: Hukum Islam (agama-076 .. agama-100)
  // =========================================================================
  {
    id: 'agama-076',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbedaan Syariat dan Fiqih.',
    prompt:
      'Dalam kajian Hukum Islam, dikenal dua istilah utama yaitu *Syariat* dan *Fiqih*. Manakah pernyataan yang membedakan keduanya secara tepat?',
    options: [
      'Syariat bersifat fleksibel dan sementara, sedangkan Fiqih bersifat konstan sepanjang zaman',
      'Syariat ditetapkan langsung dan tegas oleh Allah serta konstan, sedangkan Fiqih merupakan hasil ijtihad mujtahid yang bersifat fleksibel dan elastis',
      'Syariat hanya mengatur bidang muamalah, sedangkan Fiqih hanya mengatur bidang ubudiyah',
      'Syariat dapat berubah antar daerah, sedangkan Fiqih tidak mengenal perubahan di mana pun',
    ],
    correctIndex: 1,
    explanation:
      'Syariat adalah hukum Islam yang ditetapkan langsung dan tegas oleh Allah, menjadi landasan fiqih, dan bersifat konstan sepanjang zaman. Fiqih adalah hasil pemahaman/ijtihad orang yang memenuhi syarat, bersifat fleksibel, elastis, dan tidak berlaku abadi.',
  },
  {
    id: 'agama-077',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai landasan sumber hukum Islam.',
    prompt:
      'Perhatikan kutipan ayat berikut. Ayat manakah yang menjadi rujukan utama penetapan tiga sumber hukum Islam (Al-Qur\'an, Sunnah Rasul, dan Ijtihad/Ulil Amri)?',
    visual: {
      kind: 'quote',
      label: 'Dalil Sumber Hukum Islam',
      text: 'Hai orang-orang yang beriman, taatilah Allah dan taatilah Rasul(-Nya), dan ulil amri di antara kamu. Kemudian jika kamu berlainan pendapat tentang sesuatu, maka kembalikanlah ia kepada Allah (Al-Qur\'an) dan Rasul (sunnahnya)...',
      source: 'Al-Qur\'an (Materi BAB IV)',
    },
    options: [
      'QS Al-Baqarah ayat 183',
      'QS An-Nisa ayat 59',
      'QS Al-Maidah ayat 3',
      'QS Al-\'Alaq ayat 1–5',
    ],
    correctIndex: 1,
    explanation:
      'Ketentuan tiga sumber hukum Islam (Al-Qur\'an, Sunnah Rasul, dan Ijtihad) mengacu pada QS An-Nisa ayat 59 yang memerintahkan taat kepada Allah, Rasul-Nya, dan *ulil amri* serta mengembalikan perselisihan kepada Al-Qur\'an dan Sunnah.',
  },
  {
    id: 'agama-078',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai sejarah turunnya Al-Qur\'an.',
    prompt:
      'Al-Qur\'an pertama kali diturunkan pada 6 Agustus 610 M (17 Ramadhan) melalui QS Al-\'Alaq ayat 1–5. Surah dan ayat manakah yang tercatat sebagai wahyu terakhir yang diturunkan menurut materi BAB IV?',
    visual: {
      kind: 'quote',
      label: 'Penggalan Wahyu Terakhir',
      text: 'Pada hari ini telah Kusempurnakan untuk kamu agamamu, dan telah Ku-cukupkan kepadamu nikmat-Ku, dan telah Ku-ridhai Islam itu jadi agama bagimu.',
      source: 'Materi BAB IV: Sumber Hukum Islam (Al-Qur\'an)',
    },
    options: [
      'QS An-Nisa ayat 59',
      'QS Al-Baqarah ayat 183',
      'QS Al-Maidah ayat 3',
      'QS Al-Maidah ayat 6',
    ],
    correctIndex: 2,
    explanation:
      'Dalam materi BAB IV disebutkan bahwa ayat yang pertama turun adalah QS Al-\'Alaq ayat 1–5 (6 Agustus 610 M / 17 Ramadhan), sedangkan ayat yang terakhir turun adalah QS Al-Maidah ayat 3.',
  },
  {
    id: 'agama-079',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai karakteristik ayat Makiyah dan Madaniyah.',
    prompt:
      'Sebuah ayat Al-Qur\'an memiliki redaksi yang panjang, bernada penjelasan, membahas hukum kemasyarakatan, dan diawali seruan *"yaa ayyuhalladziina aamanuu"*. Berdasarkan ciri tersebut, ayat ini termasuk kategori...',
    options: [
      'Ayat Makiyah yang diturunkan pada periode Mekah',
      'Ayat Madaniyah yang diturunkan pada periode Madinah',
      'Hadits Mutawatir Lafdzi',
      'Masalah furuiyah di luar cakupan Al-Qur\'an',
    ],
    correctIndex: 1,
    explanation:
      'Ayat Madaniyah (periode Madinah) berciri: ayatnya panjang dan bernada penjelasan, membahas kemasyarakatan, serta diawali *"yaa ayyuhalladziina aamanuu"*. Sebaliknya, ayat Makiyah pendek, bernada keras, membahas keimanan, dan biasanya diawali *"yaa ayyuhannaas"*.',
  },
  {
    id: 'agama-080',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai kualitas hadits berdasarkan sifat perawinya.',
    prompt:
      'Suatu hadits memiliki silsilah perawi (*sanad*) yang bersambung dan seluruh perawinya bersifat jujur, namun terdapat salah satu perawi yang tingkat kecerdasannya kurang kuat dibandingkan perawi hadits shahih. Dalam klasifikasi kualitas hadits, hadits ini digolongkan sebagai...',
    options: [
      'Hadits Shahih',
      'Hadits Hasan',
      'Hadits Dhoif',
      'Hadits Ghorib',
    ],
    correctIndex: 1,
    explanation:
      'Hadits Shahih memiliki sanad bersambung dengan perawi jujur dan cerdas. Hadits Hasan memiliki sanad bersambung dan perawi jujur, tetapi ada salah satu perawi yang kurang cerdas. Adapun Hadits Dhoif sanadnya terputus atau terdapat perawi pendusta.',
  },
  {
    id: 'agama-081',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai fungsi Sunnah/Hadits terhadap Al-Qur\'an.',
    prompt:
      'Ketika Al-Qur\'an tidak menjelaskan secara eksplisit suatu ketentuan hukum tertentu, lalu Sunnah Rasul tampil menetapkan hukum baru tersebut, maka fungsi hadits terhadap Al-Qur\'an dalam konteks ini disebut...',
    options: [
      'Bayan ta\'kid',
      'Bayan tafsir',
      'Bayan tasyri\'',
      'Bayan qoth\'i',
    ],
    correctIndex: 2,
    explanation:
      'Tiga fungsi hadits terhadap Al-Qur\'an adalah: *Bayan ta\'kid* (menguatkan/menegaskan hukum dalam Al-Qur\'an), *Bayan tafsir* (memerinci ayat Al-Qur\'an yang masih umum), dan *Bayan tasyri\'* (menetapkan hukum baru yang tidak dijelaskan dalam Al-Qur\'an).',
  },
  {
    id: 'agama-082',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai objek ijtihad terhadap ayat/hadits *dhonni*.',
    prompt:
      'Dalam BAB IV dicontohkan perbedaan pendapat fiqih mengenai sentuhan kulit antara pria dan wanita non-mahram: Imam Syafi\'i berpendapat membatalkan wudhu, sedangkan Imam Hanafi berpendapat tidak membatalkan wudhu. Perbedaan ini terjadi karena objek ijtihadnya berupa...',
    options: [
      'Ayat Al-Qur\'an yang bersifat *qoth\'i* dan tidak membutuhkan penafsiran',
      'Ayat Al-Qur\'an atau hadits yang bersifat *dhonni* (pengertiannya masih umum)',
      'Pembatalan hukum ibadah sholat lima waktu oleh mujtahid',
      'Perbedaan jumlah perawi hadits mutawatir dan ahad',
    ],
    correctIndex: 1,
    explanation:
      'Objek ijtihad pertama adalah ayat Al-Qur\'an atau hadits yang bersifat *dhonni* (pengertiannya masih umum), sehingga bentuk ijtihadnya ialah menyusun pendapat fiqih seperti perbedaan mazhab Syafi\'i dan Hanafi mengenai batalnya wudhu akibat sentuhan kulit.',
  },
  {
    id: 'agama-083',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai sifat keberlakuan Fiqih.',
    prompt: 'Evaluasilah perbandingan sifat antara Syariat dan Fiqih dalam materi BAB IV.',
    statement:
      'Karena berasal dari pemahaman mujtahid terhadap pokok-pokok ajaran Islam, fiqih bersifat konstan, abadi, serta tidak mungkin berbeda dari satu tempat ke tempat lain atau dari satu masa ke masa lain.',
    correctAnswer: false,
    explanation:
      'Salah. Sifat konstan dan tetap sepanjang zaman adalah karakter *Syariat*. Sebaliknya, karena *Fiqih* merupakan pemahaman manusia (mujtahid), ia bersifat fleksibel, elastis, tidak berlaku abadi, dapat berubah dari masa ke masa, dan dapat berbeda antar tempat.',
  },
  {
    id: 'agama-084',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai ruang lingkup bidang Muamalah.',
    prompt: 'Tinjaulah pembagian dua bidang pembahasan hukum Islam pada BAB IV.',
    statement:
      'Bidang muamalah dalam hukum Islam membahas tata cara hubungan sosial antar kehidupan manusia, termasuk pernikahan, perdagangan, kesehatan, pendidikan, dan politik.',
    correctAnswer: true,
    explanation:
      'Benar. Hukum Islam membahas dua bidang: Ibadah/Ubudiyah (hubungan dengan Allah: sholat, zakat, puasa, haji) dan Muamalah (hubungan sosial antar manusia: pernikahan, perdagangan, kesehatan, pendidikan, politik, dan sebagainya).',
  },
  {
    id: 'agama-085',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai klasifikasi ayat Qoth\'i dan Dhonni.',
    prompt: 'Periksalah contoh ayat Qoth\'i dan ayat Dhonni sebagaimana tercantum pada BAB IV.',
    statement:
      'QS Al-Maidah ayat 6 merupakan contoh ayat *Qoth\'i* yang maknanya sudah sangat jelas tanpa penafsiran, sedangkan QS Al-Baqarah ayat 183 merupakan contoh ayat *Dhonni*.',
    correctAnswer: false,
    explanation:
      'Salah (terbalik). Dalam materi BAB IV, contoh ayat *Qoth\'i* (makna jelas tanpa penafsiran) adalah QS Al-Baqarah ayat 183, sedangkan contoh ayat *Dhonni* (pengertiannya masih umum) adalah QS Al-Maidah ayat 6.',
  },
  {
    id: 'agama-086',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai pembagian Hadits Mutawatir.',
    prompt: 'Bandingkan definisi *Mutawatir Lafdzi* dan *Mutawatir Maknawi* dalam materi BAB IV.',
    statement:
      'Hadits *Mutawatir Maknawi* adalah hadits mutawatir yang susunan redaksinya persis sama kata demi kata dengan ucapan ketika disampaikan oleh Nabi Muhammad SAW.',
    correctAnswer: false,
    explanation:
      'Salah. Susunan redaksi yang sama persis dengan ucapan Nabi adalah *Mutawatir Lafdzi*. Sedangkan *Mutawatir Maknawi* memiliki redaksi yang berbeda dari Nabi, tetapi maknanya tetap sama seperti yang dimaksudkan Nabi.',
  },
  {
    id: 'agama-087',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai pelaku ijtihad.',
    prompt: 'Periksalah istilah pelaku ijtihad dalam subbab Ijtihad pada BAB IV.',
    statement:
      'Orang yang memenuhi syarat keilmuan dan akhlak untuk melaksanakan ijtihad disebut sebagai *mujtahid* atau *imam madzhab*.',
    correctAnswer: true,
    explanation:
      'Benar. Materi BAB IV secara langsung menyebut pelaku ijtihad dinamakan "mujtahid atau imam madzhab".',
  },
  {
    id: 'agama-088',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA pernyataan yang benar mengenai karakteristik Syariat dalam Hukum Islam.',
    prompt:
      'Manakah sifat-sifat berikut yang secara khusus melekat pada *Syariat* (bukan Fiqih) menurut materi BAB IV?',
    options: [
      'Ditetapkan secara langsung dan tegas oleh Allah SWT',
      'Bersifat konstan, tetap berlaku sepanjang zaman, dan tidak mengenal perubahan',
      'Berfungsi sebagai landasan bagi penyusunan fiqih',
      'Dapat berubah dari satu tempat ke tempat lain bergantung selera masyarakat',
      'Membahas bidang ubudiyah sekaligus muamalah',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'Syariat ditetapkan langsung oleh Allah, konstan sepanjang zaman, menjadi landasan fiqih, serta baik syariat maupun fiqih sama-sama membahas bidang ibadah/ubudiyah dan muamalah. Sifat berubah-ubah antar tempat merupakan ciri fiqih.',
  },
  {
    id: 'agama-089',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA ciri-ciri ayat Makiyah menurut materi BAB IV.',
    prompt:
      'Berdasarkan pembagian dua periode turunnya Al-Qur\'an, manakah ciri khas yang dimiliki oleh ayat-ayat Makiyah?',
    options: [
      'Ayatnya pendek-pendek dan bernada keras',
      'Lebih banyak menjelaskan persoalan keimanan (janji dan ancaman Allah, surga, neraka, siksa kubur)',
      'Biasanya diawali dengan sapaan "yaa ayyuhannaas"',
      'Ayatnya panjang-panjang, bernada penjelasan, dan diawali "yaa ayyuhalladziina aamanuu"',
      'Diturunkan pada periode dakwah di Mekah',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'Ayat Makiyah diturunkan pada periode Mekah dengan ciri: pendek dan bernada keras, banyak menjelaskan keimanan (janji, ancaman, surga, neraka, siksa kubur), dan lazim diawali *"yaa ayyuhannaas"*. Adapun ayat panjang dengan sapaan *"yaa ayyuhalladziina aamanuu"* ialah ciri ayat Madaniyah.',
  },
  {
    id: 'agama-090',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA kategori Hadits Ahad berdasarkan jumlah perawi pada setiap tingkatan sanadnya.',
    prompt:
      'Berdasarkan kuantitas rowi, Hadits Ahad (jumlah rowinya tidak sebanyak Mutawatir) dibagi menjadi tiga kategori. Manakah ketiganya?',
    options: [
      'Hadits Masyhur (diriwayatkan 3 orang pada setiap tingkatan rowi)',
      'Hadits Azis (diriwayatkan 2 orang pada setiap tingkatan rowi)',
      'Hadits Ghorib (diriwayatkan 1 orang pada setiap tingkatan rowi)',
      'Hadits Mutawatir Lafdzi (susunan redaksi sama dengan Nabi)',
      'Hadits Dhoif (silsilah rowinya terputus)',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pembagian Hadits Ahad menurut jumlah rowi dalam materi BAB IV adalah Masyhur (3 orang per tingkatan), Azis (2 orang per tingkatan), dan Ghorib (1 orang per tingkatan).',
  },
  {
    id: 'agama-091',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA fungsi Hadits terhadap Al-Qur\'an sebagaimana dijelaskan pada BAB IV.',
    prompt:
      'Sebagai sumber hukum Islam kedua setelah Al-Qur\'an, fungsi apa sajakah yang diemban oleh Sunnah Rasul/Hadits?',
    options: [
      'Bayan ta\'kid: menguatkan dan menegaskan hukum-hukum yang terdapat dalam Al-Qur\'an',
      'Bayan tafsir: menjelaskan dan memerinci ayat-ayat Al-Qur\'an yang masih bersifat umum',
      'Bayan tasyri\': menetapkan hukum baru yang tidak dijelaskan dalam Al-Qur\'an',
      'Membatalkan seluruh pokok hukum syariat yang ditetapkan langsung oleh Allah',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Tiga fungsi hadits terhadap Al-Qur\'an dalam BAB IV adalah *Bayan ta\'kid* (penguat), *Bayan tafsir* (perinci/penjelas), dan *Bayan tasyri\'* (penetap hukum baru).',
  },
  {
    id: 'agama-092',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA syarat yang harus dipenuhi untuk melaksanakan ijtihad menurut BAB IV.',
    prompt:
      'Manakah syarat-syarat kompetensi keilmuan dan kepribadian yang wajib dimiliki seorang mujtahid sebelum melakukan ijtihad?',
    options: [
      'Menguasai dalil Al-Qur\'an dan hadits yang berkaitan dengan masalah hukum serta menguasai bahasa Arab beserta tata bahasanya',
      'Menguasai ilmu ushul fiqih (metode menarik hukum dari dalilnya)',
      'Mengetahui situasi dan kondisi daerah dilaksanakannya ijtihad serta mengetahui hasil ijtihad ulama lain sebagai referensi',
      'Memiliki keteguhan iman dan berakhlakul karimah',
      'Bebas menentukan hukum baru tanpa perlu merujuk Al-Qur\'an maupun hadits',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Keenam syarat ijtihad dalam BAB IV meliputi: (1) menguasai dalil Al-Qur\'an & hadits hukum, (2) menguasai bahasa Arab & tata bahasanya, (3) menguasai ilmu ushul fiqih, (4) memahami kondisi daerah, (5) mengetahui hasil ijtihad ulama lain, dan (6) teguh iman serta berakhlakul karimah.',
  },
  {
    id: 'agama-093',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan konsep-konsep dasar Hukum Islam di kolom kiri dengan definisi atau contohnya di kolom kanan.',
    prompt: 'Cocokkan istilah-istilah pokok dalam BAB IV berikut dengan penjelasan yang tepat.',
    pairs: [
      { left: 'Syariat', right: 'Hukum langsung dari Allah yang bersifat konstan dan menjadi landasan fiqih' },
      { left: 'Fiqih', right: 'Hasil ijtihad/pemahaman ulama yang bersifat fleksibel dan tidak berlaku abadi' },
      { left: 'Bidang Ibadah (Ubudiyah)', right: 'Tata cara hubungan dengan Allah, seperti sholat, zakat, puasa, dan haji' },
      { left: 'Bidang Muamalah', right: 'Hubungan sosial antar manusia, seperti pernikahan, perdagangan, dan politik' },
      { left: 'Ayat Qoth\'i (contoh: QS Al-Baqarah: 183)', right: 'Ayat yang menunjukkan makna jelas tanpa memerlukan penafsiran ganda' },
    ],
    explanation:
      'Memahami perbedaan Syariat vs Fiqih, Ibadah vs Muamalah, serta Qoth\'i vs Dhonni menjadi fondasi dalam mempelajari Hukum Islam pada BAB IV.',
  },
  {
    id: 'agama-094',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan istilah dalam kajian Sunnah dan Struktur Hadits di kolom kiri dengan pengertiannya di kolom kanan.',
    prompt: 'Hubungkan istilah bahasa dan komponen struktur hadits berikut dengan definisinya.',
    pairs: [
      { left: 'Sunnah (secara bahasa)', right: 'Tradisi' },
      { left: 'Hadits (secara bahasa)', right: 'Berita' },
      { left: 'Matan', right: 'Teks hadits atau isi berita dari Nabi' },
      { left: 'Rowi', right: 'Orang yang menuturkan atau meriwayatkan hadits' },
      { left: 'Sanad', right: 'Silsilah atau rangkaian berantai para rowi' },
    ],
    explanation:
      'Sunnah secara bahasa berarti tradisi (secara istilah: perkataan, perbuatan, dan persetujuan Nabi), Hadits berarti berita, sedangkan struktur hadits terdiri atas *sanad* (silsilah rowi), *rowi* (penutur), dan *matan* (isi teks hadits).',
  },
  {
    id: 'agama-095',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan klasifikasi hadits berdasarkan kuantitas rowi di kolom kiri dengan kriterianya di kolom kanan.',
    prompt: 'Cocokkan jenis hadits menurut jumlah perawinya dengan batasan masing-masing.',
    pairs: [
      { left: 'Mutawatir Lafdzi', right: 'Diriwayatkan banyak orang dengan susunan redaksi yang sama persis seperti ucapan Nabi' },
      { left: 'Mutawatir Maknawi', right: 'Diriwayatkan banyak orang dengan redaksi berbeda tetapi makna tetap sama' },
      { left: 'Hadits Masyhur', right: 'Hadits Ahad yang diriwayatkan oleh 3 orang pada setiap tingkatan rowi' },
      { left: 'Hadits Azis', right: 'Hadits Ahad yang diriwayatkan oleh 2 orang pada setiap tingkatan rowi' },
      { left: 'Hadits Ghorib', right: 'Hadits Ahad yang diriwayatkan oleh 1 orang pada setiap tingkatan rowi' },
    ],
    explanation:
      'Berdasarkan kuantitas rowi, hadits terbagi menjadi Mutawatir (lafdzy dan maknawi) dan Ahad (Masyhur: 3 rowi, Azis: 2 rowi, Ghorib: 1 rowi pada tiap tingkatan).',
  },
  {
    id: 'agama-096',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan klasifikasi kualitas dan fungsi hadits di kolom kiri dengan penjelasannya di kolom kanan.',
    prompt: 'Hubungkan kategori kualitas rowi dan fungsi hadits berikut dengan kriteria tepatnya.',
    pairs: [
      { left: 'Hadits Shahih', right: 'Sanad bersambung, setiap rowi jujur dan cerdas' },
      { left: 'Hadits Hasan', right: 'Sanad bersambung, setiap rowi jujur tetapi ada yang kurang cerdas' },
      { left: 'Hadits Dhoif', right: 'Sanad terputus atau terdapat salah satu rowi yang pendusta' },
      { left: 'Bayan Ta\'kid', right: 'Fungsi hadits menguatkan dan menegaskan hukum yang sudah ada di Al-Qur\'an' },
      { left: 'Bayan Tafsir', right: 'Fungsi hadits memerinci ayat Al-Qur\'an yang masih bersifat umum' },
    ],
    explanation:
      'Kualitas hadits ditentukan oleh kesinambungan sanad, kejujuran, dan kecerdasan rowi (Shahih, Hasan, Dhoif), sementara fungsinya terhadap Al-Qur\'an mencakup *Bayan Ta\'kid*, *Bayan Tafsir*, dan *Bayan Tasyri\'*.',
  },
  {
    id: 'agama-097',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan konsep dan istilah dalam subbab Ijtihad di kolom kiri dengan penjelasan atau contohnya di kolom kanan.',
    prompt: 'Cocokkan istilah terkait Ijtihad pada BAB IV dengan makna dan contoh kasusnya.',
    pairs: [
      { left: 'Pengertian etimologi Ijtihad', right: 'Mencurahkan segala kemampuan akal' },
      { left: 'Ilmu Ushul Fiqih', right: 'Ilmu yang mempelajari metode menarik hukum dari dalilnya' },
      { left: 'Objek ayat/hadits Dhonni', right: 'Menyusun pendapat fiqih, misalnya hukum batal wudhu akibat sentuhan kulit non-mahram' },
      { left: 'Masalah Furuiyah', right: 'Masalah yang tidak dijelaskan di Al-Qur\'an/hadits, seperti hukum penggantian alat kelamin' },
      { left: 'Tiga metode Ijtihad', right: 'Metode Ijma\', metode Qiyas, dan metode Maslahah Mursalah' },
    ],
    explanation:
      'Ijtihad dilakukan oleh mujtahid yang menguasai *ushul fiqih* terhadap dalil *dhonni* maupun *masalah furuiyah* dengan menggunakan metode *Ijma\'*, *Qiyas*, dan *Maslahah Mursalah*.',
  },
  {
    id: 'agama-098',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah ketiga sumber Hukum Islam sesuai urutan prioritas rujukannya dalam QS An-Nisa ayat 59.',
    prompt:
      'Urutkan tiga sumber hukum Islam dari sumber primer tertinggi hingga sumber penalaran akal sesuai QS An-Nisa ayat 59.',
    items: [
      'Al-Qur\'an (ketaatan kepada Allah dan firman-Nya)',
      'Sunnah Rasul / Hadits (ketaatan kepada Rasul-Nya)',
      'Ijtihad / Rasio (ketaatan kepada ulil amri melalui penggalian hukum)',
    ],
    explanation:
      'Sesuai QS An-Nisa ayat 59 pada materi BAB IV, urutan hierarki sumber hukum Islam adalah: (1) Al-Qur\'an, (2) Sunnah Rasul, dan (3) Ijtihad.',
  },
  {
    id: 'agama-099',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah rantai *sanad* (silsilah perawi) hadits tentang kemanisan iman secara berurutan dari sumber pertama (Nabi) hingga perawi penyusun kitab (Bukhori).',
    prompt:
      'Perhatikan matan hadits HR. Bukhori berikut, lalu susun silsilah *sanad*-nya secara kronologis dari Nabi Muhammad SAW sampai kepada Imam Bukhori sesuai materi BAB IV.',
    visual: {
      kind: 'quote',
      label: 'Matan Hadits (HR. Bukhori)',
      text: 'Ada 3 hal barang siapa yang memenuhi 3 hal tersebut maka dia akan mendapatkan kemanisan iman: mencintai Allah dan rasul-Nya melebihi segala-galanya, mencintai sesama karena mengharap ridho Allah, benci kembali kepada kekufuran sebagaimana bencinya kalau dilempar ke neraka.',
      source: 'Materi BAB IV: Contoh Struktur Hadits (HR. Bukhori)',
    },
    items: [
      'Nabi Muhammad SAW',
      'Anas',
      'Abi Qilabah',
      'Ayyub',
      'Abdul Wahab Ats-Tsaqofi',
      'Muhammad bin Al-Mustanna',
      'Imam Bukhori',
    ],
    explanation:
      'Silsilah *sanad* hadits tersebut dalam materi BAB IV mengalir dari sumber awal hingga pencatat hadits: Nabi -> Anas -> Abi Qilabah -> Ayyub -> Abdul Wahab Ats-Tsaqofi -> Muhammad bin Al-Mustanna -> Bukhori.',
  },
  {
    id: 'agama-100',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah klasifikasi hadits berdasarkan kuantitas rowi dari jumlah perawi yang paling banyak hingga yang paling sedikit pada setiap tingkatan sanad.',
    prompt:
      'Urutkan empat kategori kuantitas perawi hadits berikut mulai dari jumlah perawi terbanyak hingga yang paling sedikit.',
    items: [
      'Hadits Mutawatir (diriwayatkan oleh sangat banyak orang di setiap tingkatan)',
      'Hadits Masyhur (diriwayatkan oleh 3 orang di setiap tingkatan)',
      'Hadits Azis (diriwayatkan oleh 2 orang di setiap tingkatan)',
      'Hadits Ghorib (diriwayatkan oleh 1 orang di setiap tingkatan)',
    ],
    explanation:
      'Berdasarkan kuantitas rowi pada tiap tingkatan sanad dari terbanyak ke tersedikit: Mutawatir (banyak orang) -> Masyhur (3 orang) -> Azis (2 orang) -> Ghorib (1 orang).',
  },
];
