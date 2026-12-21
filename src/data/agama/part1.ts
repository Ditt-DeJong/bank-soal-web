import type { Question } from '../../types/quiz';

export const agamaQuestionsPart1: Question[] = [
  // =========================================================================
  // BAB I: Mengenal Tuhan (agama-001 .. agama-025)
  // =========================================================================
  {
    id: 'agama-001',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan konsep ketuhanan pada BAB I.',
    prompt:
      'Dalam kajian ketuhanan Islam, kata Tuhan identik dengan istilah *ilaahun*. Manakah makna terdalam yang melekat pada konsep tersebut?',
    visual: {
      kind: 'quote',
      label: 'Makna Istilah Ilaahun',
      text: 'Yang dipuja dengan penuh kecintaan hati, tunduk kepada-Nya, merendahkan diri di hadapan-Nya, takut dan mengharapkan-Nya, tempat berpasrah dalam kesulitan, berdoa dan bertawakkal kepada-Nya, serta menimbulkan ketenangan ketika mengingat-Nya.',
      source: 'Materi BAB I: Mengenal Tuhan',
    },
    options: [
      'Zat yang sekadar menciptakan alam semesta lalu melepaskan kendali atas kehidupan manusia',
      'Sesuatu yang dipuja dengan kecintaan hati, tempat bertawakkal, meminta perlindungan, dan menenangkan jiwa saat diingat',
      'Kekuatan alam yang dapat diamati dan diukur secara langsung melalui panca indera manusia',
      'Simbol kekuasaan politik yang dirumuskan oleh peradaban manusia untuk menjaga ketertiban sosial',
    ],
    correctIndex: 1,
    explanation:
      'Istilah *ilaahun* (Tuhan) bukan sekadar merujuk pada pencipta pasif, melainkan Zat yang dipuja dengan penuh kecintaan hati, tempat berpasrah dan bertawakkal dalam kesulitan, tempat memohon perlindungan, serta yang menghadirkan ketenangan saat diingat.',
  },
  {
    id: 'agama-002',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai batas kemampuan akal dan panca indera dalam mengenal Tuhan.',
    prompt:
      'Akal sehat dan pengamatan terhadap alam semesta mampu mengantar manusia meyakini keberadaan Tuhan. Namun, mengapa manusia tetap memerlukan wahyu kitab suci dalam mengenal Tuhan?',
    options: [
      'Karena panca indera mampu melihat zat Tuhan secara langsung tanpa perlu bimbingan akal',
      'Karena akal dan panca indera terbatas sehingga tidak sanggup memastikan sifat Tuhan, perintah-Nya, dan larangan-Nya tanpa wahyu',
      'Karena dalil akal selalu bertentangan dengan ajaran kitab suci agama samawi',
      'Karena manusia cukup mengikuti perkembangan budaya dan simbol masyarakat untuk mengetahui aturan ibadah',
    ],
    correctIndex: 1,
    explanation:
      'Akal dan panca indera memiliki keterbatasan: akal dapat menyimpulkan adanya Tuhan (lewat dalil kejadian, gerak, dan keteraturan), tetapi pertanyaan "Siapakah Tuhan, apa perintah-Nya, dan apa larangan-Nya?" hanya dapat dijawab secara pasti melalui wahyu kitab suci.',
  },
  {
    id: 'agama-003',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai kriteria kitab suci yang otentik pada BAB I.',
    prompt:
      'Seorang mahasiswa ingin mengkaji secara rasional kitab suci manakah yang layak dijadikan pedoman mengenal perintah dan larangan Tuhan. Berdasarkan kriteria BAB I, kombinasi syarat manakah yang harus dipenuhi?',
    options: [
      'Ditulis oleh pemikir modern dan selalu berubah mengikuti opini mayoritas masyarakat',
      'Kitab suci agama samawi yang terakhir turun (telah diperbaharui) serta bahasanya masih asli dan belum diubah-ubah manusia',
      'Kitab suci yang hanya memuat mitologi kebendaan dan simbol kekuatan alam',
      'Kitab suci kuno yang teks aslinya sudah hilang dan hanya tersisa terjemahan bebasnya',
    ],
    correctIndex: 1,
    explanation:
      'Materi BAB I menetapkan dua kriteria memilih kitab suci otentik sebagai jawaban atas keterbatasan akal: (1) mengikuti kitab suci agama samawi yang terakhir turun dan sudah diperbaharui, serta (2) bahasanya masih asli dan belum diubah-ubah manusia.',
  },
  {
    id: 'agama-004',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai pembedaan konsep ketuhanan berbasis wahyu Islam dibanding pemikiran akal/kebendaan.',
    prompt:
      'Sebagian pemikiran kuno memandang alam semesta sebagai pancaran zat Tuhan atau menyamakan Tuhan dengan unsur materi seperti air dan udara. Bagaimanakah penegasan konsep ketuhanan berbasis wahyu dalam QS Al-Ikhlas dan QS Al-An\'am ayat 101-103 terhadap pandangan tersebut?',
    visual: {
      kind: 'quote',
      label: 'Rujukan Ketuhanan Islam',
      text: 'Penjelasan tentang Tuhan dalam Islam merujuk pada Asmaul Husna, QS Al-Ikhlas, QS Al-An\'am ayat 101-103, serta QS Al-Baqarah ayat 115 dan 186.',
      source: 'Materi BAB I: Penjelasan tentang Tuhan (Islam)',
    },
    options: [
      'Allah identik dengan unsur materi alam semesta sehingga dapat diamati secara fisik',
      'Allah adalah Pencipta yang Maha Esa, tidak beranak dan tidak diperanakkan, tidak serupa dengan makhluk, dan tidak terjangkau penglihatan manusia',
      'Alam semesta lahir tanpa kehendak pencipta dan bersifat kekal bersama Tuhan',
      'Tuhan hanya berupa simbol kekuatan sosial yang berubah mengikuti zaman ekonomi',
    ],
    correctIndex: 1,
    explanation:
      'Berbeda dari konsep kebendaan atau anggapan bahwa alam adalah pancaran zat Tuhan, wahyu Islam (QS Al-Ikhlas dan QS Al-An\'am: 101-103) menegaskan keesaan mutlak Allah sebagai Pencipta langit dan bumi tanpa bandingan serta tidak dapat dijangkau penglihatan fisik manusia.',
  },
  {
    id: 'agama-005',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perkembangan konsep manusia tentang Tuhan dalam peradaban.',
    prompt:
      'Pemikiran manusia tentang Tuhan sering bergeser seiring kemajuan peradaban. Pada tahap ketika perekonomian menjadi raja dunia, apakah yang kerap dijadikan tujuan hidup utama dan dipertuhankan oleh manusia?',
    options: [
      'Unsur kebendaan alam semesta',
      'Kekuatan simbol dan patung peradaban',
      'Ideologi politik hasil kemajuan IPTEK',
      'Uang sebagai tujuan utama kehidupan',
    ],
    correctIndex: 3,
    explanation:
      'Perkembangan konsep Tuhan yang bersumber dari pandangan manusia sendiri bergeser dari kebendaan -> akal -> simbol -> ideologi -> uang. Ketika perekonomian menjadi raja dunia, uang menjadi tujuan hidup dan dipertuhankan manusia.',
  },
  {
    id: 'agama-006',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai pembuktian wujud Tuhan secara rasional.',
    prompt:
      'Karena wujud Tuhan tidak dapat dijangkau secara inderawi, akal sehat dapat menggunakan tiga dalil untuk membuktikan keberadaan-Nya. Dalil yang bertolak dari pengamatan bahwa semua benda di alam semesta tidak diam melainkan senantiasa bergerak disebut...',
    options: [
      'Dalil kejadian',
      'Dalil gerak',
      'Dalil keteraturan',
      'Dalil emanasi',
    ],
    correctIndex: 1,
    explanation:
      'Tiga dalil akal pembuktian wujud Tuhan adalah dalil kejadian (benda sudah ada sebelum manusia lahir), dalil gerak (benda tidak diam tetapi bergerak), dan dalil keteraturan (semuanya berjalan serba teratur).',
  },
  {
    id: 'agama-007',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai keterbatasan manusia dalam BAB I.',
    prompt:
      'Untuk menyadarkan manusia akan adanya kekuasaan mutlak di balik kehidupannya, BAB I memaparkan keterbatasan manusia. Manakah keterbatasan yang bersifat pasti menimpa setiap manusia tanpa pengecualian?',
    options: [
      'Kegagalan dalam setiap usaha yang dilakukan',
      'Kemiskinan harta benda sepanjang hidupnya',
      'Kematian yang pasti dialami setiap manusia',
      'Penyakit fisik yang diderita sejak lahir',
    ],
    correctIndex: 2,
    explanation:
      'Dalam materi BAB I ditegaskan kontras keterbatasan manusia: manusia *kadang-kadang* gagal, *kadang-kadang* sakit, *kadang-kadang* miskin, tetapi manusia *pasti* mati. Hal ini memunculkan pertanyaan: siapa di balik ini semua?',
  },
  {
    id: 'agama-008',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan kandungan QS Al-Baqarah ayat 186.',
    prompt:
      'Perhatikan terjemahan QS Al-Baqarah ayat 186 berikut. Syarat apakah yang ditegaskan Allah agar hamba-hamba-Nya senantiasa berada dalam kebenaran ketika doa mereka dikabulkan?',
    visual: {
      kind: 'quote',
      label: 'QS Al-Baqarah: 186',
      text: 'Dan apabila hamba-hamba-Ku bertanya kepadamu tentang Aku, maka (jawablah), bahwasanya Aku adalah dekat. Aku mengabulkan permohonan orang yang berdoa apabila ia memohon kepada-Ku, maka hendaklah mereka itu memenuhi (segala perintah-Ku) dan hendaklah mereka beriman kepada-Ku, agar mereka selalu berada dalam kebenaran.',
      source: 'Al-Qur\'an Surah Al-Baqarah ayat 186',
    },
    options: [
      'Menghadap ke arah timur atau barat saja ketika berdoa',
      'Memenuhi segala perintah Allah dan beriman kepada-Nya',
      'Mempelajari filsafat Yunani sebelum memanjatkan permohonan',
      'Menjadikan ideologi manusia sebagai perantara doa',
    ],
    correctIndex: 1,
    explanation:
      'QS Al-Baqarah 186 menyatakan bahwa Allah itu dekat dan mengabulkan doa orang yang memohon, namun disertai perintah agar hamba-Nya memenuhi segala perintah-Nya dan beriman kepada-Nya supaya selalu berada dalam kebenaran.',
  },
  {
    id: 'agama-009',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah berdasarkan makna istilah *ilaahun* pada BAB I.',
    prompt: 'Cermatilah kutipan makna konsep Tuhan (*ilaahun*) berikut, lalu nilai pernyataan di bawahnya.',
    visual: {
      kind: 'quote',
      label: 'Makna Konsep Tuhan (Ilaahun)',
      text: 'Yang dipuja dengan penuh kecintaan hati, tunduk kepada-Nya, merendahkan diri di hadapan-Nya, takut dan mengharapkan-Nya, kepada-Nya tempat berpasrah ketika dalam kesulitan.',
      source: 'Materi BAB I: Mengenal Tuhan',
    },
    statement:
      'Dalam Islam, pengenalan yang benar terhadap Tuhan (*ilaahun*) melahirkan sikap tunduk, berpasrah diri saat kesulitan, serta ketenangan batin ketika mengingat-Nya.',
    correctAnswer: true,
    explanation:
      'Benar. Makna *ilaahun* menekankan aspek afektif dan spiritual secara utuh: kecintaan hati, ketundukan, rasa takut sekaligus harap, bertawakkal saat kesulitan, dan ketenangan saat berzikir mengingat-Nya.',
  },
  {
    id: 'agama-010',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai hubungan Tuhan sebagai *al-Haqq al-Awwal* dan alam semesta.',
    prompt: 'Evaluasilah pandangan tauhid mengenai hakikat alam semesta dan Tuhan sebagai Sebab Pertama (*al-Haqq al-Awwal*).',
    statement:
      'Konsep Tuhan sebagai pencipta (*al-Haqq al-Awwal*) berarti alam semesta bersifat kekal tanpa permulaan di zaman lampau sehingga tidak membutuhkan sebab pertama.',
    correctAnswer: false,
    explanation:
      'Salah. Konsep Tuhan sebagai pencipta (*al-Haqq al-Awwal*) justru menegaskan bahwa alam semesta bukan kekal di zaman lampau melainkan mempunyai permulaan dan bergantung pada Tuhan sebagai sebab pertamanya.',
  },
  {
    id: 'agama-011',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah terkait cara pembuktian wujud Tuhan.',
    prompt: 'Tinjaulah materi pembuktian wujud Tuhan pada BAB I.',
    statement:
      'Wujud Tuhan dapat dijangkau dan dibuktikan secara langsung melalui pengamatan panca indera manusia.',
    correctAnswer: false,
    explanation:
      'Salah. Dalam materi BAB I dijelaskan bahwa wujud Tuhan tidak dapat dijangkau secara inderawi, melainkan hanya dapat dibuktikan melalui akal sehat (seperti melalui dalil kejadian, gerak, dan keteraturan).',
  },
  {
    id: 'agama-012',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai dalil akal pembuktian wujud Tuhan.',
    prompt: 'Periksalah kesesuaian pernyataan ini dengan tiga dalil akal pembuktian wujud Tuhan pada BAB I.',
    statement:
      'Fakta bahwa sejak manusia lahir sudah tersedia benda-benda di sekitarnya yang tidak diketahui kapan awal adanya merupakan inti dari dalil kejadian.',
    correctAnswer: true,
    explanation:
      'Benar. Dalil kejadian bertolak dari kesadaran bahwa saat manusia lahir, benda-benda di sekitarnya sudah ada dan manusia tidak mengetahui sejak kapan benda itu ada sehingga pasti ada yang mewujudkannya.',
  },
  {
    id: 'agama-013',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah berdasarkan QS Al-Baqarah ayat 115.',
    prompt: 'Bacalah kutipan QS Al-Baqarah ayat 115 di bawah ini dan nilai pernyataan berikut.',
    visual: {
      kind: 'quote',
      label: 'QS Al-Baqarah: 115',
      text: 'Dan kepunyaan Allah-lah timur dan barat, maka ke mana pun kamu menghadap di situlah wajah Allah. Sesungguhnya Allah Maha Luas (rahmat-Nya) lagi Maha Mengetahui.',
      source: 'Al-Qur\'an Surah Al-Baqarah ayat 115',
    },
    statement:
      'QS Al-Baqarah ayat 115 menegaskan bahwa kekuasaan dan kepemilikan Allah meliputi seluruh penjuru (timur dan barat) serta rahmat dan ilmu-Nya Maha Luas.',
    correctAnswer: true,
    explanation:
      'Benar. Ayat tersebut menegaskan bahwa timur dan barat adalah kepunyaan Allah, menandakan kemahaluasan kekuasaan, rahmat, dan pengetahuan Allah.',
  },
  {
    id: 'agama-014',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang benar mengenai makna istilah Tuhan (*ilaahun*) dalam kajian ketuhanan Islam.',
    prompt:
      'Manakah di antara sikap dan perasaan berikut yang melekat pada konsep *ilaahun* pada BAB I?',
    options: [
      'Dipuja dengan penuh kecintaan hati dan rasa tunduk kepada-Nya',
      'Tempat berpasrah dan bertawakkal ketika menghadapi kesulitan demi kemaslahatan diri',
      'Menimbulkan kegelisahan batin apabila nama-Nya sering diingat',
      'Tempat meminta perlindungan sekaligus sumber ketenangan ketika mengingat-Nya',
      'Objek materi yang dapat diciptakan ulang melalui simbol kebudayaan',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Dalam kajian ketuhanan Islam, *ilaahun* (Tuhan) adalah Zat yang dicintai sepenuh hati, ditaati dengan merendahkan diri, menjadi tempat berpasrah dan bertawakkal dalam kesulitan, tempat meminta perlindungan, serta mendatangkan ketenangan saat diingat.',
  },
  {
    id: 'agama-015',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA dalil akal pembuktian wujud Tuhan pada materi BAB I.',
    prompt:
      'Berdasarkan materi BAB I, manakah tiga dalil akal yang digunakan untuk membuktikan wujud Tuhan secara rasional?',
    options: [
      'Dalil kejadian (benda-benda sudah ada sejak manusia lahir)',
      'Dalil gerak (semua benda tidak diam melainkan bergerak)',
      'Dalil emanasi (alam memancar dari Yang Maha Satu)',
      'Dalil keteraturan (keberadaan benda-benda berjalan serba teratur)',
      'Dalil evolusi (makhluk berkembang dari sel tunggal)',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Tiga dalil akal pembuktian wujud Tuhan dalam BAB I adalah: (1) dalil kejadian, (2) dalil gerak, dan (3) dalil keteraturan. Adapun emanasi adalah gagasan pancaran alam semesta dan evolusi biologis merupakan teori perkembangan makhluk hidup.',
  },
  {
    id: 'agama-016',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA bentuk keterbatasan manusia yang tercantum pada materi BAB I.',
    prompt:
      'Manakah fakta-fakta keterbatasan manusia yang disoroti dalam BAB I untuk mendorong kesadaran akan adanya Tuhan?',
    options: [
      'Manusia kadang-kadang mengalami kegagalan',
      'Manusia kadang-kadang jatuh sakit',
      'Manusia kadang-kadang berada dalam kemiskinan',
      'Manusia pasti mengalami kematian',
      'Manusia dapat hidup abadi apabila menguasai teknologi',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Materi BAB I menyebutkan empat realitas keterbatasan manusia: kadang-kadang gagal, kadang-kadang sakit, kadang-kadang miskin, dan pasti mati.',
  },
  {
    id: 'agama-017',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA kriteria memilih kitab suci untuk mengenal hakikat Tuhan menurut BAB I.',
    prompt:
      'Pertanyaan "Siapakah Tuhan, apa perintah-Nya, dan apa larangan-Nya?" hanya dapat dijawab melalui kitab suci. Kriteria apakah yang diajukan dalam BAB I untuk memilih kitab suci?',
    options: [
      'Mengikuti kitab suci agama samawi yang terakhir turun dan sudah diperbaharui',
      'Mengikuti kitab suci agama samawi yang bahasanya masih asli dan belum diubah-ubah manusia',
      'Mengikuti kitab suci yang disusun oleh para filsuf Yunani kuno',
      'Mengikuti kitab suci yang membatasi Tuhan hanya pada simbol benda',
    ],
    correctIndices: [0, 1],
    explanation:
      'Materi BAB I menyebutkan dua cara memilih kitab suci: (1) ikuti kitab suci agama samawi terakhir turun yang sudah diperbaharui, dan (2) ikuti kitab suci agama samawi yang bahasanya asli serta belum diubah-ubah manusia.',
  },
  {
    id: 'agama-018',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA rujukan ayat dan konsep yang tercantum dalam subbab "Penjelasan tentang Tuhan (Islam)" pada BAB I.',
    prompt:
      'Manakah sumber dan konsep yang digunakan pada akhir BAB I untuk menjelaskan hakikat Tuhan menurut Islam?',
    options: [
      'Sifat-sifat Tuhan dalam Asmaul Husna',
      'QS Al-Ikhlas dan QS Al-An\'am ayat 101–103',
      'QS Al-Baqarah ayat 115 dan ayat 186',
      'QS Al-Alaq ayat 1–5 tentang turunnya wahyu pertama',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pada bagian Penjelasan tentang Tuhan (Islam) di BAB I disebutkan: Sifat-sifat Tuhan (Asmaul Husna), Surat Al-Ikhlas, Surat Al-An\'am 101–103, serta Surat Al-Baqarah 115 dan 186. QS Al-Alaq 1–5 dibahas pada BAB IV.',
  },
  {
    id: 'agama-019',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan empat bentuk keterbatasan manusia di kolom kiri dengan implikasi kesadarannya terhadap kekuasaan Tuhan di kolom kanan.',
    prompt: 'Cocokkan empat realitas keterbatasan manusia berikut dengan makna yang mendorong kesadaran bertuhan pada BAB I.',
    pairs: [
      { left: 'Kegagalan dalam usaha (tidak selalu terjadi)', right: 'Membuktikan manusia tidak berkuasa penuh atas hasil ikhtiarnya' },
      { left: 'Sakit fisik maupun batin (bersifat sementara)', right: 'Menunjukkan keterbatasan daya tahan diri meski ilmu kesehatan berkembang' },
      { left: 'Kemiskinan harta benda (dialami sewaktu-waktu)', right: 'Menyadarkan manusia bahwa rezeki tidak mutlak berada dalam kendali pribadi' },
      { left: 'Kematian (pasti menimpa setiap manusia)', right: 'Keterbatasan mutlak yang memicu pertanyaan tentang kekuasaan di balik kehidupan' },
    ],
    explanation:
      'Empat keterbatasan manusia (kadang-kadang gagal, kadang-kadang sakit, kadang-kadang miskin, dan pasti mati) menuntun kesadaran bahwa ada kekuasaan mutlak di balik kehidupan manusia.',
  },
  {
    id: 'agama-020',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap pendekatan atau konsep pengenalan Tuhan di kolom kiri dengan ciri utamanya di kolom kanan.',
    prompt: 'Hubungkan konsep ketuhanan berbasis akal/kebendaan dan wahyu di kolom kiri dengan penjelasannya pada BAB I.',
    pairs: [
      { left: 'Konsep Tuhan berbasis kebendaan', right: 'Menganggap unsur fisik alam semesta sebagai asal-usul segala sesuatu' },
      { left: 'Konsep Tuhan berbasis simbolisasi', right: 'Menjadikan lambang atau patung sebagai representasi kekuatan tertinggi' },
      { left: 'Konsep Sebab Pertama (al-Haqq al-Awwal)', right: 'Menegaskan alam tidak kekal, memiliki permulaan, dan diciptakan Tuhan' },
      { left: 'Keterbatasan akal dan panca indera', right: 'Mampu membuktikan wujud Tuhan, tetapi tidak sanggup merinci perintah dan larangan-Nya' },
      { left: 'Wahyu dan kitab suci samawi yang asli', right: 'Sumber otoritatif untuk mengetahui sifat Tuhan, perintah, serta larangan-Nya' },
    ],
    explanation:
      'Pemahaman yang hanya bertumpu pada benda atau simbol menghasilkan konsep Tuhan yang terbatas. Akal sehat dapat membuktikan wujud Tuhan sebagai Sebab Pertama, tetapi rincian perintah dan larangan Tuhan tetap harus merujuk kepada wahyu kitab suci yang otentik.',
  },
  {
    id: 'agama-021',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kondisi peradaban manusia di kolom kiri dengan konsep Tuhan yang terbentuk di kolom kanan.',
    prompt: 'Cocokkan situasi perkembangan manusia di kolom kiri dengan sesuatu yang cenderung dipertuhankannya di kolom kanan.',
    pairs: [
      { left: 'Memahami Tuhan sebagai asal-usul fisik segala yang ada', right: 'Konsep Tuhan bersifat kebendaan' },
      { left: 'Manusia mampu menaklukkan alam sesuai kehendaknya', right: 'Mempertuhankan akal' },
      { left: 'Mengenal lambang kekuatan dan kekuasaan pada peradaban lebih tinggi', right: 'Tuhan sebagai simbolisasi' },
      { left: 'Kemajuan IPTEK hingga rela mengorbankan nyawa demi gagasan tertentu', right: 'Tuhan dipahami sebagai ideologi' },
      { left: 'Perekonomian menjadi raja dunia dan tujuan hidup utama', right: 'Mempertuhankan uang' },
    ],
    explanation:
      'Lima pergeseran pemikiran manusia tentang Tuhan berlangsung dari kebendaan, menuju pemujaan akal, simbolisasi kekuasaan, pengabdian kepada ideologi akibat kemajuan IPTEK, hingga mempertuhankan uang saat ekonomi menjadi raja dunia.',
  },
  {
    id: 'agama-022',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan dalil akal dan realitas kemanusiaan dengan penjelasannya pada BAB I.',
    prompt: 'Hubungkan konsep pembuktian wujud Tuhan dan keterbatasan manusia di kolom kiri dengan maknanya di kolom kanan.',
    pairs: [
      { left: 'Dalil kejadian', right: 'Benda-benda di sekitar sudah ada sebelum manusia lahir tanpa diketahui kapan awalnya' },
      { left: 'Dalil gerak', right: 'Semua benda di alam semesta tidak diam melainkan senantiasa bergerak' },
      { left: 'Dalil keteraturan', right: 'Keberadaan dan pergerakan benda-benda di alam berjalan serba tertib' },
      { left: 'Realitas pasti mati', right: 'Keterbatasan mutlak manusia yang menyadarkan adanya kekuasaan di balik hidupnya' },
    ],
    explanation:
      'Ketiga dalil akal (kejadian, gerak, keteraturan) dan kesadaran atas keterbatasan mutlak (pasti mati) menuntun akal sehat menyimpulkan keberadaan Tuhan di balik seluruh fenomena tersebut.',
  },
  {
    id: 'agama-023',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan dalil dan konsep dalam Islam di kolom kiri dengan kandungan maknanya di kolom kanan.',
    prompt: 'Cocokkan rujukan pengenalan Tuhan dalam Islam dengan penjelasan utamanya pada BAB I.',
    pairs: [
      { left: 'QS Al-Baqarah: 115', right: 'Timur dan barat milik Allah; rahmat dan ilmu Allah Maha Luas' },
      { left: 'QS Al-Baqarah: 186', right: 'Allah dekat, mengabulkan doa, dan menyeru hamba memenuhi perintah-Nya' },
      { left: 'Asmaul Husna', right: 'Nama-nama dan sifat-sifat mulia yang menjelaskan kesempurnaan Allah' },
      { left: 'Kitab Suci Agama Samawi', right: 'Sumber petunjuk yang bahasanya masih asli dan menjadi pedoman mengenal perintah Tuhan' },
    ],
    explanation:
      'Islam memperkenalkan Tuhan melalui Asmaul Husna dan ayat-ayat Al-Qur\'an, termasuk QS Al-Baqarah 115 (keluasan kekuasaan dan rahmat Allah) dan 186 (kedekatan Allah terhadap doa hamba-Nya), serta berpedoman pada kitab suci samawi terakhir yang terjaga keaslian bahasanya.',
  },
  {
    id: 'agama-024',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah urutan tahapan perkembangan pemikiran manusia tentang Tuhan dari tahap paling awal hingga paling akhir.',
    prompt:
      'Urutkan lima pergeseran konsep Tuhan secara kronologis dari tahap awal hingga era dominasi ekonomi.',
    items: [
      'Konsep Tuhan bersifat kebendaan sebagai asal-usul segala yang ada',
      'Mempertuhankan akal karena mampu menaklukkan alam sesuai kehendak',
      'Tuhan dipahami sebagai simbolisasi kekuatan dan kekuasaan',
      'Tuhan dipahami sebagai ideologi seiring kemajuan IPTEK',
      'Mempertuhankan uang ketika perekonomian menjadi raja dunia',
    ],
    explanation:
      'Perkembangan pemikiran manusia tentang Tuhan berturut-turut melalui fase: (1) kebendaan, (2) akal, (3) simbol, (4) ideologi, dan (5) uang.',
  },
  {
    id: 'agama-025',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah ketiga dalil akal pembuktian wujud Tuhan sesuai urutan logisnya dari keberadaan awal hingga tata tertib alam.',
    prompt:
      'Urutkan tiga dalil akal dimulai dari adanya benda sejak lahir, dinamika perubahannya, hingga keserasian sistem alam.',
    items: [
      'Dalil kejadian: benda-benda sudah ada sejak manusia lahir tanpa diketahui kapan mulainya',
      'Dalil gerak: seluruh benda di alam tidak diam, melainkan terus bergerak',
      'Dalil keteraturan: seluruh keberadaan dan gerak benda tersebut berlangsung serba teratur',
    ],
    explanation:
      'Dalam materi BAB I, tiga dalil akal pembuktian wujud Tuhan disusun secara berurutan: (1) Dalil kejadian, (2) Dalil gerak, dan (3) Dalil keteraturan.',
  },

  // =========================================================================
  // BAB II: Peranan IMTAQ (agama-026 .. agama-050)
  // =========================================================================
  {
    id: 'agama-026',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai pengertian etimologis Taqwa.',
    prompt:
      'Secara etimologi (bahasa), kata *taqwa* berasal dari akar kata *waqo – yaqi – wiqoyah*. Manakah arti kebahasaan yang tepat dari akar kata tersebut?',
    options: [
      'Kepercayaan dan keyakinan hati yang kokoh',
      'Takut, memelihara, menjaga, dan melindungi',
      'Mengikrarkan kesaksian secara lisan di hadapan publik',
      'Menyerahkan harta yang dicintai kepada fakir miskin',
    ],
    correctIndex: 1,
    explanation:
      'Secara etimologi, kata *taqwa* berasal dari *waqo – yaqi – wiqoyah* yang berarti takut, memelihara, menjaga, dan melindungi. Adapun kepercayaan dan keyakinan merupakan arti etimologis dari kata *iman* (*aamana – yu\'minu – iimaanan*).',
  },
  {
    id: 'agama-027',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai pengertian terminologis Iman.',
    prompt:
      'Perhatikan kaidah definisi iman secara terminologi berikut. Apa makna kata *a\'malun bil arkaani* dalam definisi tersebut?',
    visual: {
      kind: 'quote',
      label: 'Definisi Iman (Terminologi)',
      text: 'Al-imanu aqdun bil qolbi wa iqrorun bil lisaani wa a\'malun bil arkaani.',
      source: 'Materi BAB II: Pengertian Iman dan Taqwa',
    },
    options: [
      'Meyakini kebenaran ajaran agama di dalam hati semata',
      'Mengucapkan pengakuan keimanan dengan lisan secara berulang',
      'Mengamalkan keimanan melalui perbuatan nyata dengan anggota badan',
      'Menjaga diri dari perdebatan ilmu pengetahuan modern',
    ],
    correctIndex: 2,
    explanation:
      '*Aqdun bil qolbi* berarti meyakini dengan hati, *iqrorun bil lisaani* berarti mengikrarkan dengan lisan, dan *a\'malun bil arkaani* berarti mengamalkan dengan anggota badan.',
  },
  {
    id: 'agama-028',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai ciri-ciri mukmin dalam QS Al-Anfal ayat 2.',
    prompt:
      'Berdasarkan materi BAB II, tanda apakah yang tampak pada diri seorang mukmin ketika disebut nama Allah dan dibacakan ayat-ayat-Nya menurut QS Al-Anfal ayat 2?',
    options: [
      'Menghindari interaksi dengan masyarakat modern dan menyendiri',
      'Bergetar hatinya bila disebut nama Allah, bertambah imannya bila dibacakan ayat Allah, dan bertawakkal kepada-Nya',
      'Selalu makan makanan bergizi tanpa melupakan infak di jalan Allah',
      'Tidak memberi gelar buruk dan tidak mencari-cari kesalahan orang lain',
    ],
    correctIndex: 1,
    explanation:
      'QS Al-Anfal ayat 2 menyebutkan tiga ciri mukmin: (1) bergetar hatinya bila disebut nama Allah, (2) bertambah imannya bila dibacakan ayat Allah, dan (3) bertawakkal kepada Allah.',
  },
  {
    id: 'agama-029',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai ciri mukmin dalam QS As-Sajdah ayat 15–17.',
    prompt:
      'Dalam QS As-Sajdah ayat 15–17 disebutkan salah satu ciri orang beriman adalah "lambungnya jauh dari tempat tidur". Apa makna ungkapan tersebut dalam materi BAB II?',
    visual: {
      kind: 'quote',
      label: 'Ciri Mukmin (QS As-Sajdah: 15–17)',
      text: '1. Bersujud ketika diperingatkan dengan ayat Allah; 2. Tidak menyombongkan diri; 3. Lambungnya jauh dari tempat tidur.',
      source: 'Materi BAB II: Ciri-Ciri Mukmin',
    },
    options: [
      'Bekerja keras siang dan malam demi mengejar kekayaan materi',
      'Rajin bangun untuk menunaikan sholat malam',
      'Menghindari tidur siang agar tidak menjadi pemalas',
      'Berpuasa terus-menerus tanpa berbuka di malam hari',
    ],
    correctIndex: 1,
    explanation:
      'Ungkapan "lambungnya jauh dari tempat tidur" pada QS As-Sajdah 15–17 dalam materi BAB II dijelaskan sebagai kebiasaan rajin melaksanakan sholat malam.',
  },
  {
    id: 'agama-030',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai ciri mukmin menurut QS Al-Baqarah ayat 172.',
    prompt:
      'Dalam QS Al-Baqarah ayat 172, seorang mukmin diarahkan untuk memperhatikan aspek konsumsi dan sikap batinnya terhadap karunia Tuhan, yaitu...',
    options: [
      'Makan makanan yang baik-baik (halal dan bergizi) serta mensyukuri nikmat Allah',
      'Menahan diri dari makanan duniawi agar jiwa terpisah dari tubuh',
      'Menghindari pergaulan sosial dan menjauhi aktivitas ekonomi modern',
      'Mengumpulkan harta sebanyak-banyaknya tanpa memperhatikan kehalalannya',
    ],
    correctIndex: 0,
    explanation:
      'QS Al-Baqarah ayat 172 mengajarkan dua hal pokok: makan makanan yang baik-baik (halal dan bergizi) serta mensyukuri nikmat Allah (iman, Islam, kesehatan, dan kebahagiaan).',
  },
  {
    id: 'agama-031',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait etika sosial mukmin dalam QS Al-Hujurat ayat 11–12.',
    prompt:
      'Seorang mahasiswa sering menyebarkan julukan buruk kepada temannya dan gemar membicarakan aib orang lain di grup pesan. Perilaku tersebut bertentangan langsung dengan tanda-tanda iman yang tercantum pada...',
    options: [
      'QS Al-Baqarah ayat 165 dan 172',
      'QS Al-Hujurat (49) ayat 11 dan 12',
      'QS Al-Anfal ayat 2 dan QS As-Sajdah ayat 15',
      'QS Al-Maidah ayat 90–91',
    ],
    correctIndex: 1,
    explanation:
      'QS 49:11 melarang mencela dan memberi gelar buruk kepada orang lain, sedangkan QS 49:12 melarang mencari-cari kesalahan orang lain dan mengghibah. QS 5:90–91 mengatur larangan khamr dan judi.',
  },
  {
    id: 'agama-032',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai problem dan tantangan masyarakat modern.',
    prompt:
      'Di antara lima problem masyarakat modern dalam BAB II, dampak apakah yang muncul apabila terjadi kesenjangan yang terjal antara kelompok orang kaya dan orang miskin?',
    options: [
      'Memancing timbulnya kerawanan sosial di masyarakat',
      'Meningkatkan semangat persaudaraan dan gotong royong',
      'Menumbuhkan kesadaran untuk bersikap tawadhu\'',
      'Mempercepat pengamalan zakat secara merata',
    ],
    correctIndex: 0,
    explanation:
      'Materi BAB II secara eksplisit menyatakan bahwa kesenjangan yang terjal antara orang kaya dan miskin memancing timbulnya kerawanan sosial.',
  },
  {
    id: 'agama-033',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai peranan IMTAQ dalam masyarakat modern.',
    prompt:
      'Di era globalisasi ketika arus informasi dan budaya asing masuk tanpa batas, bagaimanakah peran utama IMTAQ agar masyarakat modern tidak kehilangan jati diri moralnya?',
    options: [
      'Menolak seluruh penggunaan mesin dan teknologi industri modern',
      'Menjadi filter untuk menyaring berbagai budaya yang berpengaruh negatif',
      'Menghilangkan seluruh aktivitas perdagangan dan persaingan kerja',
      'Mengganti ikatan persaudaraan sosial dengan sikap individualistis',
    ],
    correctIndex: 1,
    explanation:
      'Salah satu dari empat peranan IMTAQ dalam menjawab tantangan masyarakat modern adalah bertindak sebagai filter untuk menyaring berbagai budaya yang berpengaruh negatif.',
  },
  {
    id: 'agama-034',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah berdasarkan definisi terminologis Iman.',
    prompt: 'Tinjau kembali unsur-unsur pembentuk keimanan dalam materi BAB II.',
    statement:
      'Dalam pengertian terminologis Islam, seseorang sudah dinilai sempurna imannya apabila ia meyakini kebenaran dalam hati saja tanpa perlu diikrarkan lisan dan diamalkan anggota badan.',
    correctAnswer: false,
    explanation:
      'Salah. Definisi iman adalah *aqdun bil qolbi wa iqrorun bil lisaani wa a\'malun bil arkaani*, yakni menyatukan keyakinan hati, ikrar lisan, dan pengamalan anggota badan.',
  },
  {
    id: 'agama-035',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai hubungan antara Iman dan Taqwa.',
    prompt: 'Evaluasilah hubungan konseptual antara iman dan taqwa menurut BAB II.',
    statement:
      'Perbedaan antara iman dan taqwa sangat tipis karena taqwa merupakan wujud nyata dari keimanan dalam bentuk mengerjakan semua perintah Allah dan menjauhi semua larangan-Nya.',
    correctAnswer: true,
    explanation:
      'Benar. Materi BAB II menegaskan bahwa taqwa berarti menjalankan semua perintah Allah dan menjauhi semua larangan-Nya, dan perbedaan antara iman serta taqwa sangat tipis.',
  },
  {
    id: 'agama-036',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai ciri mukmin pada QS Al-Baqarah 165.',
    prompt: 'Periksalah kesesuaian pernyataan berikut dengan materi ciri-ciri mukmin.',
    statement:
      'Menurut QS Al-Baqarah ayat 165, ciri mendasar seorang mukmin adalah sangat mencintai Allah melebihi kecintaan kepada yang lain.',
    correctAnswer: true,
    explanation:
      'Benar. Materi BAB II merujuk QS Al-Baqarah 165 sebagai dalil bahwa ciri utama orang beriman adalah sangat mencintai Allah.',
  },
  {
    id: 'agama-037',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai tanda keimanan pada QS Al-Maidah 90–91.',
    prompt: 'Tinjaulah daftar tanda-tanda iman lainnya dalam BAB II.',
    statement:
      'Menjauhi khamr (minuman memabukkan) dan perjudian merupakan salah satu tanda keimanan yang dijelaskan berdasarkan QS Al-Maidah (5) ayat 90–91.',
    correctAnswer: true,
    explanation:
      'Benar. Pada bagian tanda-tanda iman lainnya di BAB II ditegaskan kewajiban menjauhi khamr dan judi merujuk pada QS 5:90–91.',
  },
  {
    id: 'agama-038',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah mengenai problem masyarakat modern.',
    prompt: 'Cermatilah analisis tantangan masyarakat modern pada materi BAB II.',
    statement:
      'Kebiasaan penggunaan mesin dalam menyelesaikan berbagai pekerjaan pada masyarakat modern tidak berpengaruh apa pun terhadap pola pikir maupun mentalitas manusia.',
    correctAnswer: false,
    explanation:
      'Salah. Materi BAB II secara tegas menyatakan bahwa kebiasaan penggunaan mesin dalam menyelesaikan pekerjaan mengakibatkan manusia bermental mesin.',
  },
  {
    id: 'agama-039',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA unsur yang membentuk pengertian Iman secara terminologi.',
    prompt:
      'Manakah komponen-komponen yang terkandung dalam rumusan *Al-imanu aqdun bil qolbi wa iqrorun bil lisaani wa a\'malun bil arkaani*?',
    options: [
      'Meyakini kebenaran dengan hati (*aqdun bil qolbi*)',
      'Mengikrarkan keyakinan dengan lisan (*iqrorun bil lisaani*)',
      'Mengamalkan dengan anggota badan (*a\'malun bil arkaani*)',
      'Mengumpulkan kekayaan materi sebagai bukti berkah',
      'Mengabaikan hubungan sosial demi fokus beribadah sendiri',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Iman secara istilah memiliki tiga dimensi tak terpisahkan: pembenaran dalam hati (*qolbi*), pengucapan dengan lisan (*lisaani*), dan pembuktian amal melalui anggota badan (*arkaani*).',
  },
  {
    id: 'agama-040',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA ciri mukmin yang tercantum dalam QS Al-Baqarah ayat 177 pada BAB II.',
    prompt:
      'Manakah di antara perilaku berikut yang merupakan ciri-ciri mukmin menurut QS Al-Baqarah ayat 177?',
    options: [
      'Memberikan harta yang dicintainya kepada yang membutuhkan',
      'Mengeluarkan zakat',
      'Menepati janji apabila berjanji',
      'Bersabar dalam kesulitan dan penderitaan',
      'Menyombongkan diri ketika dibacakan ayat-ayat Allah',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Dalam materi BAB II, ciri mukmin menurut QS Al-Baqarah 177 mencakup empat poin: memberikan harta yang dicintainya, mengeluarkan zakat, menepati janji, dan bersabar.',
  },
  {
    id: 'agama-041',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA ciri mukmin menurut QS Al-Mu\'minun ayat 2–11 yang tercantum dalam BAB II.',
    prompt:
      'Manakah perilaku orang beriman yang disebutkan dalam daftar ciri mukmin berdasarkan QS Al-Mu\'minun ayat 2–11?',
    options: [
      'Melaksanakan sholat dengan khusyu\'',
      'Menjauhkan diri dari hal-hal yang tidak berguna',
      'Memelihara kemaluan dan memelihara amanah',
      'Memelihara waktu dan pelaksanaan sholat',
      'Menggemari perdebatan kosong dan melalaikan janji',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Lima ciri mukmin dalam QS Al-Mu\'minun 2–11 pada materi BAB II adalah: (1) sholat khusyu\', (2) menjauhkan diri dari hal-hal tak berguna, (3) memelihara kemaluan, (4) memelihara amanah, dan (5) memelihara sholat.',
  },
  {
    id: 'agama-042',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA problem dan tantangan masyarakat modern menurut materi BAB II.',
    prompt:
      'Manakah masalah-masalah nyata masyarakat modern yang diidentifikasi dalam BAB II untuk dijawab oleh IMTAQ?',
    options: [
      'Manusia bermental mesin akibat kebiasaan penggunaan mesin',
      'Penyalahgunaan hasil teknologi akibat lemahnya kesiapan mental',
      'Gaya hidup materialistis dan kesenjangan kaya-miskin yang memicu kerawanan sosial',
      'Sikap egois yang tinggi sehingga menghilangkan budaya gotong royong',
      'Tingginya kesadaran filsafat Yunani di kalangan pekerja pabrik',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Kelima problem masyarakat modern di BAB II ialah: bermental mesin, penyalahgunaan teknologi karena lemah mental, gaya hidup materialistis, kesenjangan kaya-miskin yang memicu kerawanan sosial, serta sikap egois yang menggerus gotong royong.',
  },
  {
    id: 'agama-043',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA peranan IMTAQ dalam menjawab tantangan kehidupan masyarakat modern.',
    prompt:
      'Berdasarkan BAB II, fungsi strategis apa saja yang dijalankan oleh Iman dan Taqwa (IMTAQ) di tengah kehidupan modern?',
    options: [
      'Menumbuhkan semangat persaudaraan dan kebersamaan agar saling membantu (QS 49:10)',
      'Menjadi filter untuk menyaring berbagai budaya yang berpengaruh negatif',
      'Memberikan ketabahan dan kesabaran dalam menghadapi persaingan hidup',
      'Memberikan kedamaian dan kesejukan batin bagi manusia modern',
      'Menjamin seseorang bebas dari segala kewajiban sosial dan hukum negara',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Empat peranan IMTAQ dalam BAB II: (1) menumbuhkan persaudaraan dan saling membantu (QS 49:10), (2) filter budaya negatif, (3) memberi ketabahan dan kesabaran menghadapi persaingan, dan (4) memberi kedamaian dan kesejukan batin.',
  },
  {
    id: 'agama-044',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap istilah Arab tentang Iman dan Taqwa di kolom kiri dengan artinya di kolom kanan.',
    prompt: 'Cocokkan istilah etimologis dan terminologis Iman dan Taqwa berikut dengan makna yang tepat.',
    pairs: [
      { left: 'Aamana – yu\'minu – iimaanan', right: 'Kepercayaan dan keyakinan (etimologi Iman)' },
      { left: 'Waqo – yaqi – wiqoyah', right: 'Takut, memelihara, menjaga, melindungi (etimologi Taqwa)' },
      { left: 'Aqdun bil qolbi', right: 'Meyakini kebenaran iman di dalam hati' },
      { left: 'Iqrorun bil lisaani', right: 'Mengikrarkan keimanan melalui lisan' },
      { left: 'A\'malun bil arkaani', right: 'Mengamalkan iman dengan perbuatan anggota badan' },
    ],
    explanation:
      'Penguasaan istilah bahasa dan istilah syar\'i membantu memahami bahwa iman mencakup hati, lisan, dan perbuatan, sedangkan taqwa bermakna menjaga diri dengan taat pada perintah Allah.',
  },
  {
    id: 'agama-045',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan rujukan ayat Al-Qur\'an di kolom kiri dengan ciri mukmin utamanya di kolom kanan.',
    prompt: 'Hubungkan surah dan ayat Al-Qur\'an berikut dengan karakter orang beriman menurut materi BAB II.',
    pairs: [
      { left: 'QS Al-Baqarah: 165', right: 'Sangat mencintai Allah' },
      { left: 'QS Al-Baqarah: 177', right: 'Berinfak harta yang dicintai, zakat, menepati janji, dan bersabar' },
      { left: 'QS Al-Baqarah: 172', right: 'Makan makanan halal-bergizi dan mensyukuri nikmat Allah' },
      { left: 'QS Al-Anfal: 2', right: 'Bergetar hati saat nama Allah disebut, bertambah iman, dan bertawakkal' },
      { left: 'QS As-Sajdah: 15–17', right: 'Bersujud, tidak sombong, dan rajin menunaikan sholat malam' },
    ],
    explanation:
      'Setiap ayat menyoroti dimensi iman yang saling melengkapi: cinta kepada Allah (2:165), kesalehan sosial dan kesabaran (2:177), konsumsi halal dan syukur (2:172), getaran iman dan tawakkal (8:2), serta ketawadhuan dan qiyamul lail (32:15–17).',
  },
  {
    id: 'agama-046',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan ayat Al-Qur\'an di kolom kiri dengan tuntunan etika dan ibadah mukmin di kolom kanan.',
    prompt: 'Cocokkan ayat-ayat berikut dengan tanda keimanan yang dijelaskan pada BAB II.',
    pairs: [
      { left: 'QS Al-Mu\'minun: 2–11', right: 'Sholat khusyu\', menjauhi hal tak berguna, menjaga kemaluan dan amanah' },
      { left: 'QS Al-Hujurat (49): 11', right: 'Tidak mencela dan tidak memberi gelar yang buruk kepada orang lain' },
      { left: 'QS Al-Hujurat (49): 12', right: 'Tidak mencari-cari kesalahan orang lain dan tidak mengghibah' },
      { left: 'QS Al-Maidah (5): 90–91', right: 'Menjauhi khamr (minuman memabukkan) dan perjudian' },
    ],
    explanation:
      'Tanda-tanda iman tampak nyata dalam kedisiplinan ibadah (Al-Mu\'minun 2–11), kehormatan pergaulan lisan (Al-Hujurat 11–12), dan penjagaan akal serta harta dari khamr dan judi (Al-Maidah 90–91).',
  },
  {
    id: 'agama-047',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan faktor pemicu dalam masyarakat modern di kolom kiri dengan problem sosial yang ditimbulkannya di kolom kanan.',
    prompt: 'Hubungkan penyebab masalah modern berikut dengan dampak negatif yang tercantum dalam BAB II.',
    pairs: [
      { left: 'Kebiasaan penggunaan mesin terus-menerus', right: 'Manusia bermental mesin' },
      { left: 'Lemahnya kesiapan mental menghadapi kemajuan IPTEK', right: 'Penyalahgunaan hasil teknologi' },
      { left: 'Kesenjangan yang terjal antara si kaya dan si miskin', right: 'Timbulnya kerawanan sosial' },
      { left: 'Sikap egois yang tinggi dalam masyarakat', right: 'Hilangnya budaya gotong royong' },
    ],
    explanation:
      'Keempat hubungan sebab-akibat tersebut menggambarkan krisis spiritual dan sosial masyarakat modern ketika kemajuan material tidak diimbangi oleh IMTAQ.',
  },
  {
    id: 'agama-048',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan aspek peranan IMTAQ di kolom kiri dengan fungsi konkretnya dalam kehidupan modern di kolom kanan.',
    prompt: 'Cocokkan empat peran strategis IMTAQ berikut dengan solusi yang dihadirkannya.',
    pairs: [
      { left: 'Persaudaraan dan kebersamaan (QS 49:10)', right: 'Menumbuhkan keinginan saling membantu dan mengatasi sikap egois' },
      { left: 'Fungsi filter nilai dan budaya', right: 'Menyaring berbagai budaya modern yang berpengaruh negatif' },
      { left: 'Ketabahan dan kesabaran batin', right: 'Menguatkan mental dalam menghadapi ketatnya persaingan hidup' },
      { left: 'Kedamaian dan kesejukan batin', right: 'Menenangkan jiwa di tengah tekanan gaya hidup materialistis' },
    ],
    explanation:
      'Keempat peranan IMTAQ menjawab langsung krisis masyarakat modern: mengembalikan gotong royong, membentengi budaya, menguatkan ketahanan mental, dan menghadirkan ketenteraman batin.',
  },
  {
    id: 'agama-049',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah ketiga unsur definisi Iman secara berurutan dari dimensi batin terdalam menuju ekspresi lisan dan tindakan fisik.',
    prompt:
      'Urutkan tiga komponen definisi terminologis iman sesuai susunan redaksi *aqdun bil qolbi wa iqrorun bil lisaani wa a\'malun bil arkaani*.',
    items: [
      'Aqdun bil qolbi: meyakini kebenaran di dalam hati',
      'Iqrorun bil lisaani: mengikrarkan keyakinan dengan lisan',
      'A\'malun bil arkaani: mengamalkannya melalui anggota badan',
    ],
    explanation:
      'Proses keimanan berawal dari keyakinan batin di dalam hati (*qolbi*), dinyatakan secara lisan (*lisaani*), lalu diwujudkan dalam amal nyata anggota badan (*arkaani*).',
  },
  {
    id: 'agama-050',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah lima ciri mukmin dalam QS Al-Mu\'minun ayat 2–11 sesuai urutan poin yang disajikan pada materi BAB II.',
    prompt:
      'Urutkan lima ciri mukmin berdasarkan QS Al-Mu\'minun ayat 2–11 dimulai dari kualitas sholat hingga penjagaan sholat.',
    items: [
      'Sholat dengan khusyu\'',
      'Menjauhkan diri dari hal-hal yang tidak berguna',
      'Memelihara kemaluan',
      'Memelihara amanah (dan janji)',
      'Memelihara sholat secara istiqamah',
    ],
    explanation:
      'Dalam QS Al-Mu\'minun 2–11 (sesuai urutan pada materi BAB II), ciri mukmin dimulai dari khusyu\' dalam sholat, menjauhi kesia-siaan, menjaga kemaluan, menjaga amanah, dan ditutup dengan memelihara sholat.',
  },
];
