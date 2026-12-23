import type { Question } from '../../types/quiz';

export const pancasilaQuestionsPart1: Question[] = [
  // =========================================================================
  // BAB 1: Landasan & Tujuan Pendidikan Pancasila (pancasila-001 .. pancasila-014)
  // Distribution: 4 mcq, 3 true-false, 3 multi-select, 3 matching, 1 ordering
  // =========================================================================

  // --- MCQ (pancasila-001 .. pancasila-004) ---
  {
    id: 'pancasila-001',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai landasan historis Pendidikan Pancasila.',
    prompt:
      'Dalam kajian Pendidikan Pancasila, landasan historis disebut juga sebagai *kausa materialis* Pancasila. Apa makna utama dari pernyataan tersebut?',
    options: [
      'Pancasila dirumuskan secara khusus untuk menggantikan seluruh hukum adat Nusantara',
      'Nilai-nilai dasar Pancasila berasal dan digali dari perjalanan sejarah, tradisi, serta perjuangan bangsa Indonesia sendiri',
      'Pancasila baru mulai ada ketika disahkan menjadi mata kuliah wajib di perguruan tinggi',
      'Konsep ketatanegaraan Indonesia sepenuhnya diimpor dari ideologi negara-negara modern Barat',
    ],
    correctIndex: 1,
    explanation:
      'Landasan historis sebagai *kausa materialis* menegaskan bahwa bahan baku nilai Pancasila sudah hidup dalam sejarah, tradisi, kepercayaan, dan perjuangan bangsa Indonesia sendiri sebelum dirumuskan menjadi dasar negara.',
  },
  {
    id: 'pancasila-002',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan analisis kasus berikut.',
    prompt:
      'Sebuah perguruan tinggi swasta mengusulkan agar Pendidikan Pancasila dihapus dari kurikulum program studi Teknik Informatika dengan alasan mata kuliah tersebut tidak berkaitan langsung dengan pemrograman. Ditinjau dari landasan yuridis, mengapa usulan tersebut tidak tepat?',
    options: [
      'Karena Pendidikan Pancasila merupakan bagian dari mata kuliah pengembangan kepribadian yang wajib ditempuh lintas jenjang dan lintas program studi',
      'Karena mahasiswa teknik dilarang mengambil mata kuliah ilmu sosial secara sukarela',
      'Karena hanya program studi hukum dan kedokteran yang boleh menyusun kurikulum sendiri',
      'Karena nilai Pancasila hanya relevan diterapkan pada lingkungan industri perangkat lunak',
    ],
    correctIndex: 0,
    explanation:
      'Secara yuridis, Pendidikan Pancasila ditetapkan sebagai Mata Kuliah Pengembangan Kepribadian (MKPK) wajib di perguruan tinggi lintas jenjang dan jurusan guna membentuk kesadaran berbangsa dan bernegara bagi setiap lulusan.',
  },
  {
    id: 'pancasila-003',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai empat pilar tujuan nasional.',
    prompt:
      'Pemerintah memperluas program beasiswa, membangun sekolah di wilayah terpencil, dan meningkatkan literasi digital masyarakat. Kebijakan ini paling langsung mewujudkan pilar tujuan nasional pada Pembukaan UUD 1945 alinea IV berupa...',
    options: [
      'Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia',
      'Memajukan kesejahteraan umum melalui subsidi tunai semata',
      'Mencerdaskan kehidupan bangsa',
      'Ikut melaksanakan ketertiban dunia berdasarkan perdamaian abadi',
    ],
    correctIndex: 2,
    explanation:
      'Program beasiswa, pembangunan sekolah, dan peningkatan literasi secara langsung merealisasikan pilar ketiga tujuan nasional dalam Pembukaan UUD 1945 alinea IV, yaitu mencerdaskan kehidupan bangsa.',
  },
  {
    id: 'pancasila-004',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat membedakan dua landasan Pendidikan Pancasila.',
    prompt:
      'Pernyataan manakah yang paling akurat membedakan landasan historis dan landasan kultural Pendidikan Pancasila?',
    options: [
      'Landasan historis menekankan aturan wajib perundang-undangan, sedangkan kultural menekankan sistem pertahanan negara',
      'Landasan historis bersifat asing dan teoritis, sedangkan kultural merupakan hasil karya satu individu tertentu',
      'Landasan historis menelusuri asal-usul nilai melalui lintasan peristiwa dan perjuangan bangsa, sedangkan kultural menekankan nilai yang hidup sebagai refleksi filosofis kolektif dalam adat dan budaya masyarakat',
      'Landasan historis hanya berlaku bagi generasi tua, sedangkan kultural hanya berlaku bagi mahasiswa baru',
    ],
    correctIndex: 2,
    explanation:
      'Keduanya saling melengkapi: landasan historis menyoroti pembentukan nilai dalam dinamika sejarah bangsa (*kausa materialis*), sedangkan landasan kultural menegaskan bahwa nilai itu merupakan refleksi filosofis kolektif yang hidup di tengah kebudayaan masyarakat.',
  },

  // --- TRUE/FALSE (pancasila-005 .. pancasila-007) ---
  {
    id: 'pancasila-005',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat wajib mata kuliah Pancasila berikut.',
    statement:
      'Berdasarkan landasan yuridis, Pendidikan Pancasila sebagai MKPK hanya diwajibkan bagi mahasiswa fakultas hukum dan ilmu sosial politik, sedangkan fakultas eksakta bersifat pilihan.',
    correctAnswer: false,
    explanation:
      'Salah. Landasan yuridis mewajibkan Pendidikan Pancasila lintas jenjang dan lintas program studi di perguruan tinggi, termasuk rumpun sains, teknik, dan kesehatan.',
  },
  {
    id: 'pancasila-006',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai keterlibatan Indonesia dalam perdamaian dunia.',
    statement:
      'Pengiriman pasukan penjaga perdamaian PBB dan diplomasi kemanusiaan merupakan bentuk pelaksanaan pilar tujuan nasional ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial.',
    correctAnswer: true,
    explanation:
      'Benar. Salah satu dari empat pilar tujuan nasional dalam Pembukaan UUD 1945 alinea IV adalah berpartisipasi aktif menjaga ketertiban dunia yang merdeka, damai, dan adil.',
  },
  {
    id: 'pancasila-007',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sikap bertanggung jawab sesuai hati nurani.',
    statement:
      'Seorang akuntan yang menolak memalsukan laporan keuangan perusahaan meskipun ditekan atasannya menunjukkan penerapan sikap bertanggung jawab sesuai hati nurani sebagai salah satu tujuan Pendidikan Pancasila.',
    correctAnswer: true,
    explanation:
      'Benar. Keberanian mengambil keputusan profesional yang jujur meskipun menghadapi tekanan merupakan wujud nyata sikap bertanggung jawab sesuai hati nurani.',
  },

  // --- MULTI-SELECT (pancasila-008 .. pancasila-010) ---
  {
    id: 'pancasila-008',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA pernyataan yang termasuk dalam empat landasan Pendidikan Pancasila.',
    prompt:
      'Manakah di antara pilihan berikut yang merupakan landasan utama penyelenggaraan Pendidikan Pancasila di perguruan tinggi?',
    options: [
      'Landasan historis sebagai *kausa materialis* nilai bangsa',
      'Landasan yuridis sebagai dasar hukum wajibnya MKPK lintas jenjang',
      'Landasan kultural sebagai refleksi filosofis kolektif bangsa',
      'Landasan filosofis sebagai dasar ketatanegaraan dan kehidupan bermasyarakat',
      'Landasan komersial untuk menjamin keuntungan finansial kampus',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Empat landasan Pendidikan Pancasila adalah landasan historis, yuridis, kultural, dan filosofis. Landasan komersial bukan termasuk dasar penyelenggaraan Pendidikan Pancasila.',
  },
  {
    id: 'pancasila-009',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pilar yang tercantum dalam tujuan nasional pada Pembukaan UUD 1945 alinea IV.',
    prompt:
      'Manakah pernyataan yang merupakan bagian dari empat pilar tujuan nasional Indonesia dalam Pembukaan UUD 1945 alinea IV?',
    options: [
      'Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia',
      'Memajukan kesejahteraan umum',
      'Mencerdaskan kehidupan bangsa',
      'Memperluas wilayah kekuasaan negara melalui penguasaan sumber daya negara lain',
      'Ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'Pembukaan UUD 1945 alinea IV menetapkan empat tujuan nasional: melindungi bangsa dan tumpah darah, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, serta ikut melaksanakan ketertiban dunia. Ekspansi wilayah justru bertentangan dengan prinsip kemerdekaan dan perdamaian abadi.',
  },
  {
    id: 'pancasila-010',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA sikap atau kemampuan yang menjadi target Tujuan Pendidikan Pancasila.',
    prompt:
      'Selain beriman dan bertakwa kepada Tuhan YME, manakah sikap dan kemampuan yang diharapkan berkembang melalui Pendidikan Pancasila?',
    options: [
      'Bersikap bertanggung jawab sesuai dengan hati nurani',
      'Mampu mengenali masalah hidup dan kesejahteraan serta cara-cara pemecahannya',
      'Mampu mengenali perubahan dan perkembangan ilmu pengetahuan, teknologi, dan seni',
      'Mampu memaknai peristiwa sejarah dan nilai-nilai budaya bangsa untuk menggalang persatuan Indonesia',
      'Mampu mengabaikan perbedaan budaya demi keseragaman identitas tunggal',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Tujuan Pendidikan Pancasila mencakup iman-takwa serta empat kompetensi utama tersebut. Mengabaikan perbedaan budaya justru bertentangan dengan upaya menggalang persatuan Indonesia yang menghargai kemajemukan.',
  },

  // --- MATCHING (pancasila-011 .. pancasila-013) ---
  {
    id: 'pancasila-011',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap kebijakan publik di kolom kiri dengan pilar tujuan nasional yang paling sesuai di kolom kanan.',
    prompt: 'Cocokkan contoh kebijakan negara berikut dengan empat pilar tujuan nasional dalam Pembukaan UUD 1945 alinea IV.',
    pairs: [
      { left: 'Penguatan sistem pertahanan dan penanganan bencana nasional', right: 'Melindungi segenap bangsa dan seluruh tumpah darah Indonesia' },
      { left: 'Pembangunan infrastruktur ekonomi dan jaminan sosial kesehatan', right: 'Memajukan kesejahteraan umum' },
      { left: 'Pemerataan akses sekolah dan peningkatan kualitas riset kampus', right: 'Mencerdaskan kehidupan bangsa' },
      { left: 'Diplomasi perdamaian dan pengiriman misi kemanusiaan internasional', right: 'Ikut melaksanakan ketertiban dunia' },
    ],
    explanation:
      'Keempat kebijakan tersebut secara berurutan mencerminkan perlindungan rakyat dan wilayah, peningkatan kesejahteraan umum, pencerdasan kehidupan bangsa, serta partisipasi dalam ketertiban dunia.',
  },
  {
    id: 'pancasila-012',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap perilaku mahasiswa di kolom kiri dengan sikap/kemampuan tujuan Pendidikan Pancasila di kolom kanan.',
    prompt: 'Hubungkan contoh tindakan mahasiswa berikut dengan target spesifik Pendidikan Pancasila.',
    pairs: [
      { left: 'Mengembalikan dana kegiatan yang tersisa disertai bukti transaksi jujur', right: 'Bersikap bertanggung jawab sesuai hati nurani' },
      { left: 'Merancang sistem filtrasi air bersih bagi desa rawan kekeringan', right: 'Mengenali masalah hidup dan kesejahteraan serta solusinya' },
      { left: 'Mengevaluasi dampak etis algoritma media sosial terhadap polarisasi warga', right: 'Mengenali perubahan dan perkembangan iptek serta seni' },
      { left: 'Menyelenggarakan pentas seni kolaborasi lintas suku di kampus', right: 'Memaknai sejarah dan budaya untuk menggalang persatuan' },
    ],
    explanation:
      'Keempat perilaku tersebut mewakili keempat sikap/kemampuan utama tujuan Pendidikan Pancasila di samping landasan keimanan dan ketakwaan kepada Tuhan YME.',
  },
  {
    id: 'pancasila-013',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap risiko pengabaian landasan di kolom kiri dengan landasan yang sedang terganggu di kolom kanan.',
    prompt: 'Analisis dampak yang timbul apabila salah satu landasan Pendidikan Pancasila diabaikan.',
    pairs: [
      { left: 'Masyarakat lupa asal-usul nilai sendiri dan menganggap Pancasila sebagai produk asing', right: 'Landasan Historis' },
      { left: 'Kampus menghapus mata kuliah Pancasila tanpa dasar hukum yang sah', right: 'Landasan Yuridis' },
      { left: 'Muncul klaim bahwa Pancasila hanya milik satu kelompok atau gagasan individu tertentu', right: 'Landasan Kultural' },
      { left: 'Undang-undang dibuat pragmatis tanpa orientasi nilai kemanusiaan dan keadilan dasar', right: 'Landasan Filosofis' },
    ],
    explanation:
      'Pengabaian masing-masing landasan menimbulkan masalah spesifik: keterputusan sejarah (historis), ketiadaan kewajiban legal (yuridis), penyempitan milik kolektif (kultural), dan hilangnya fondasi nilai hukum/negara (filosofis).',
  },

  // --- ORDERING (pancasila-014) ---
  {
    id: 'pancasila-014',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah urutan hierarki tujuan berikut dari lingkup paling tinggi/luas hingga paling spesifik.',
    prompt: 'Urutkan hierarki perumusan tujuan pendidikan kebangsaan dimulai dari level tertinggi (#1).',
    items: [
      'Tujuan Nasional (Pembukaan UUD 1945 alinea IV)',
      'Tujuan Pendidikan Nasional',
      'Tujuan Pendidikan Pancasila di perguruan tinggi',
      'Capaian sikap dan tindakan nyata mahasiswa di masyarakat',
    ],
    explanation:
      'Arah pendidikan mengalir dari Tujuan Nasional sebagai cita-cita negara, diturunkan menjadi Tujuan Pendidikan Nasional, diperjelas dalam Tujuan Pendidikan Pancasila, dan diwujudkan melalui sikap nyata mahasiswa.',
  },

  // =========================================================================
  // BAB 2: Pancasila sebagai Sistem Etika & Politik (pancasila-015 .. pancasila-029)
  // Distribution: 5 mcq, 3 true-false, 3 multi-select, 3 matching, 1 ordering
  // =========================================================================

  // --- MCQ (pancasila-015 .. pancasila-019) ---
  {
    id: 'pancasila-015',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai transformasi nilai Pancasila.',
    prompt:
      'Mengapa sila-sila Pancasila tidak langsung berperan sebagai aturan teknis operasional seperti besaran tarif pajak atau batas kecepatan di jalan raya?',
    options: [
      'Karena Pancasila hanya berlaku dalam kegiatan seremonial kenegaraan dan bukan untuk kehidupan publik',
      'Karena Pancasila bersifat nilai dasar yang abstrak dan umum sehingga harus dijabarkan terlebih dahulu ke dalam norma moral dan norma hukum positif',
      'Karena undang-undang di Indonesia tidak boleh merujuk pada nilai kemanusiaan atau keadilan sosial',
      'Karena nilai Pancasila hanya mengatur hubungan pribadi manusia dengan dirinya sendiri',
    ],
    correctIndex: 1,
    explanation:
      'Sila-sila Pancasila merupakan nilai dasar yang bersifat umum dan fundamental. Agar dapat diterapkan pada kasus teknis sehari-hari, nilai tersebut ditransformasikan menjadi norma moral dan dikonkretkan menjadi norma hukum.',
  },
  {
    id: 'pancasila-016',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat membedakan moral dan etika.',
    prompt:
      'Pernyataan manakah yang paling tepat menjelaskan perbedaan kunci antara *moral* dan *etika*?',
    options: [
      'Moral berkaitan dengan keyakinan batin dan kesadaran internal tentang baik-buruk, sedangkan etika menekankan refleksi kritis dan wujud perilaku dalam interaksi dengan lingkungan',
      'Moral hanya berlaku bagi pejabat negara, sedangkan etika hanya berlaku bagi mahasiswa',
      'Moral berasal dari peraturan lalu lintas, sedangkan etika berasal dari tata cara makan di jamuan resmi',
      'Moral selalu tertulis dalam undang-undang, sedangkan etika tidak pernah menyentuh kehidupan sosial',
    ],
    correctIndex: 0,
    explanation:
      'Moral (*mos/morale*) berpusat pada penghayatan dan keyakinan batin internal seseorang, sedangkan etika (*ethos*) tampak pada refleksi kritis serta perilaku nyata dalam interaksi manusia dengan lingkungannya.',
  },
  {
    id: 'pancasila-017',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai klasifikasi etika.',
    prompt:
      'Kode etik kedokteran, etika jurnalistik, dan etika politik penyelenggara negara dalam klasifikasi etika termasuk ke dalam kelompok...',
    options: [
      'Etika Umum, karena berlaku tanpa memandang peran atau bidang kehidupan tertentu',
      'Etika Khusus Individual, karena hanya mengatur pola hidup pribadi terhadap diri sendiri',
      'Etika Khusus Sosial, karena menerapkan prinsip etis dalam interaksi dan peran manusia di masyarakat',
      'Etiket Formal, karena hanya mengatur cara menyapa dan berpakaian resmi',
    ],
    correctIndex: 2,
    explanation:
      'Etika Khusus terbagi menjadi Etika Individual (kewajiban terhadap diri sendiri) dan Etika Sosial (kewajiban sebagai anggota masyarakat, termasuk profesi, keluarga, politik, dan lingkungan).',
  },
  {
    id: 'pancasila-018',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai nilai pokok etika berbangsa.',
    prompt:
      'Seorang kepala dinas menolak menerima hadiah mahal dari perusahaan kontraktor peserta lelang karena sadar tindakan itu mencederai kepercayaan publik dan integritas bangsa. Nilai pokok etika berbangsa manakah yang paling menonjol dalam tindakan tersebut?',
    options: [
      'Fanatisme golongan',
      'Amanah dan rasa malu untuk melakukan perbuatan tercela',
      'Sentralisasi wewenang',
      'Formalitas etiket semata',
    ],
    correctIndex: 1,
    explanation:
      'Enam nilai pokok etika berbangsa mencakup jujur, amanah, keteladanan, toleransi, rasa malu, dan tanggung jawab menjaga kehormatan bangsa. Menolak suap mencerminkan sifat amanah sekaligus memiliki rasa malu berbuat curang.',
  },
  {
    id: 'pancasila-019',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai dua amanat penyelenggara negara.',
    prompt:
      'Ketika sebuah proyek infrastruktur roboh akibat kelalaian pengawasan pejabat yang berwenang, prinsip etika politik Pancasila menuntut pejabat tersebut untuk mengundurkan diri sebagai bentuk pertanggungjawaban moral. Mengapa hal ini relevan dengan amanat penyelenggara negara?',
    options: [
      'Karena jabatan publik adalah hak milik pribadi yang bisa diwariskan kepada kerabat',
      'Karena mengundurkan diri otomatis menghapus seluruh proses hukum pidana yang berlaku',
      'Karena dua amanat penyelenggara negara adalah memberikan pelayanan publik yang baik serta siap mundur jika melanggar etika atau gagal mengemban amanat',
      'Karena pengunduran diri hanya diwajibkan apabila pejabat tersebut tidak disukai media',
    ],
    correctIndex: 2,
    explanation:
      'Dua amanat pokok penyelenggara negara dalam etika politik Pancasila adalah memberikan pelayanan publik yang terbaik bagi masyarakat dan siap mundur dari jabatan apabila terbukti bersalah atau tidak mampu menjaga amanat.',
  },

  // --- TRUE/FALSE (pancasila-020 .. pancasila-022) ---
  {
    id: 'pancasila-020',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai hubungan etika dan etiket berikut.',
    statement:
      'Etiket bersifat relatif terhadap konteks pergaulan dan menyangkut cara lahiriah bersikap, sedangkan etika menyangkut persoalan substansial apakah suatu perbuatan benar atau salah secara moral.',
    correctAnswer: true,
    explanation:
      'Benar. Etiket mengatur bentuk kesopanan lahiriah dalam situasi sosial tertentu, sedangkan etika menguji baik-buruk dan boleh-tidaknya suatu tindakan secara moral.',
  },
  {
    id: 'pancasila-021',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai transformasi nilai Pancasila ke norma hukum.',
    statement:
      'Karena Pancasila merupakan dasar negara, setiap sila secara otomatis dapat diterapkan langsung oleh polisi sebagai pasal hukuman teknis tanpa memerlukan undang-undang turunan.',
    correctAnswer: false,
    explanation:
      'Salah. Sila Pancasila adalah nilai dasar yang masih umum sehingga harus ditransformasikan terlebih dahulu melalui norma moral dan dijabarkan menjadi norma hukum positif berupa undang-undang serta aturan pelaksana.',
  },
  {
    id: 'pancasila-022',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai dampak sentralisasi terhadap etika berbangsa.',
    statement:
      'Praktik sentralisasi kekuasaan yang berlebihan cenderung selalu menghilangkan fanatisme daerah dan memperkuat rasa keadilan di seluruh wilayah negara.',
    correctAnswer: false,
    explanation:
      'Salah. Dalam analisis faktor domestik kemunduran etika berbangsa, sentralisasi justru dapat memicu rasa ketidakpuasan lokal dan membangkitkan fanatisme daerah yang berlebihan.',
  },

  // --- MULTI-SELECT (pancasila-023 .. pancasila-025) ---
  {
    id: 'pancasila-023',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA nilai yang termasuk dalam enam nilai pokok etika berbangsa (substansi TAP MPR No. VI/MPR/2001).',
    prompt:
      'Manakah di antara nilai-nilai berikut yang menjadi nilai pokok etika kehidupan berbangsa di Indonesia?',
    options: [
      'Jujur dan amanah dalam mengemban kepercayaan',
      'Keteladanan dan toleransi terhadap sesama',
      'Rasa malu untuk berbuat tercela',
      'Tanggung jawab dalam menjaga kehormatan bangsa',
      'Mengutamakan kepentingan kelompok pribadi di atas keadilan umum',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Enam nilai pokok etika berbangsa meliputi: jujur, amanah, keteladanan, toleransi, rasa malu, dan tanggung jawab menjaga kehormatan bangsa. Sikap mementingkan kelompok pribadi bertentangan dengan nilai etika publik.',
  },
  {
    id: 'pancasila-024',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA target utama dari penerapan etika politik dan pemerintahan.',
    prompt:
      'Manakah di antara pernyataan berikut yang merupakan tiga target pokok etika politik dan pemerintahan?',
    options: [
      'Mewujudkan pemerintahan yang bersih, efisien, dan efektif',
      'Menumbuhkan suasana politik yang demokratis, terbuka, dan menghargai perbedaan',
      'Menjunjung tinggi hak asasi manusia serta kehidupan politik yang bermartabat dan taat hukum',
      'Menjamin satu partai politik memegang kekuasaan permanen tanpa evaluasi publik',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Tiga target etika politik dan pemerintahan berpusat pada pemerintahan yang bersih-efisien-efektif, iklim politik yang demokratis, serta penghormatan terhadap martabat kemanusiaan, HAM, dan kepastian hukum.',
  },
  {
    id: 'pancasila-025',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA faktor domestik yang memicu kemunduran etika berbangsa.',
    prompt:
      'Manakah di antara hal-hal berikut yang tergolong faktor domestik penyebab menurunnya etika berbangsa?',
    options: [
      'Pemahaman ajaran agama yang sempit dan eksklusif',
      'Sentralisasi kekuasaan yang memicu fanatisme daerah berlebihan',
      'Lemahnya pemahaman terhadap kebhinekaan bangsa',
      'Ketidakadilan ekonomi dan kurangnya keteladanan para pemimpin',
      'Tingginya partisipasi masyarakat dalam mengawasi anggaran publik secara transparan',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Lima faktor domestik kemunduran etika berbangsa adalah pemahaman agama sempit, sentralisasi yang memicu fanatisme daerah, lemahnya pemahaman kebhinekaan, ketidakadilan ekonomi, dan kurangnya keteladanan pemimpin.',
  },

  // --- MATCHING (pancasila-026 .. pancasila-028) ---
  {
    id: 'pancasila-026',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap istilah dasar etika di kolom kiri dengan asal kata atau definisi intinya di kolom kanan.',
    prompt: 'Hubungkan empat istilah kunci dalam kajian sistem etika berikut secara tepat.',
    pairs: [
      { left: 'Etika (*ethos*)', right: 'Refleksi kritis dan perilaku baik-buruk manusia dalam interaksi dengan lingkungan' },
      { left: 'Etiket (*etiquette*)', right: 'Tata krama dan sopan santun lahiriah yang berlaku dalam pergaulan sosial' },
      { left: 'Moral (*mos* / *morale*)', right: 'Keyakinan batin internal seseorang mengenai ajaran baik dan buruk' },
      { left: 'Nilai (*value* / *valere*)', right: 'Kualitas berguna dan berharga yang mendasari penentuan sikap dan norma' },
    ],
    explanation:
      'Etika (*ethos*) fokus pada perilaku interaktif dan refleksi kritis, etiket (*etiquette*) pada kesopanan lahiriah, moral (*mos*) pada kesadaran batin internal, dan nilai (*valere*) pada kualitas berharga penentu arah sikap.',
  },
  {
    id: 'pancasila-027',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap jenis norma di kolom kiri dengan contoh bentuk sanksinya di kolom kanan.',
    prompt: 'Cocokkan empat macam norma dengan karakteristik sanksi utamanya.',
    pairs: [
      { left: 'Norma Agama', right: 'Rasa berdosa dan pertanggungjawaban di hadapan Tuhan YME' },
      { left: 'Norma Kesusilaan', right: 'Rasa bersalah, menyesal, dan malu dalam hati nurani sendiri' },
      { left: 'Norma Kemasyarakatan', right: 'Teguran, cibiran, atau pengucilan dari lingkungan pergaulan' },
      { left: 'Norma Hukum', right: 'Denda, pencabutan hak, atau hukuman penjara oleh aparat negara' },
    ],
    explanation:
      'Masing-masing norma ditegakkan dengan jenis sanksi berbeda: spiritual (agama), internal batin (kesusilaan), tekanan sosial (kemasyarakatan), dan paksaan negara yang tegas (hukum).',
  },
  {
    id: 'pancasila-028',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap cabang klasifikasi etika di kolom kiri dengan fokus kajian atau contohnya di kolom kanan.',
    prompt: 'Hubungkan pembagian etika berikut dengan ruang lingkup penerapannya.',
    pairs: [
      { left: 'Etika Umum', right: 'Prinsip dasar dan syarat umum manusia bertindak secara etis' },
      { left: 'Etika Khusus', right: 'Penerapan prinsip etis pada bidang atau peran kehidupan tertentu' },
      { left: 'Etika Individual', right: 'Kewajiban moral manusia terhadap dirinya sendiri, seperti disiplin dan menjaga kesehatan' },
      { left: 'Etika Sosial', right: 'Kewajiban manusia sebagai anggota masyarakat, termasuk etika profesi dan politik' },
    ],
    explanation:
      'Etika terbagi atas Etika Umum (prinsip dasar) dan Etika Khusus (penerapan spesifik). Etika Khusus kemudian terbagi menjadi Etika Individual dan Etika Sosial.',
  },

  // --- ORDERING (pancasila-029) ---
  {
    id: 'pancasila-029',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah tahapan transformasi nilai Pancasila menjadi aturan yang mengikat secara operasional di masyarakat.',
    prompt: 'Urutkan proses operasionalisasi Pancasila dari tingkat paling abstrak (#1) hingga penerapan konkret (#4).',
    items: [
      'Nilai dasar Pancasila (bersifat umum, abstrak, dan fundamental)',
      'Norma moral / etika publik (pedoman baik-buruk sikap dan interaksi sosial)',
      'Norma hukum positif (undang-undang dan peraturan pelaksana teknis)',
      'Penegakan sanksi tegas dan evaluasi perilaku nyata di ruang publik',
    ],
    explanation:
      'Sila Pancasila tidak langsung menjadi aturan teknis, melainkan ditransformasikan dari nilai dasar menuju norma moral/etika, dikonkretkan menjadi norma hukum positif, lalu ditegakkan dalam praktik nyata.',
  },

  // =========================================================================
  // BAB 3: Pancasila sebagai Sistem Filsafat (pancasila-030 .. pancasila-043)
  // Distribution: 4 mcq, 3 true-false, 3 multi-select, 3 matching, 1 ordering
  // =========================================================================

  // --- MCQ (pancasila-030 .. pancasila-033) ---
  {
    id: 'pancasila-030',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat membedakan filsafat sebagai produk dan proses.',
    prompt:
      'Sekelompok mahasiswa berdiskusi secara kritis, mendalam, dan sistematis untuk menguji apakah suatu kebijakan subsidi benar-benar memenuhi asas keadilan sosial. Aktivitas berpikir tersebut mencerminkan filsafat sebagai...',
    options: [
      'Produk, karena menghasilkan aturan hukum tertulis',
      'Etiket, karena berlangsung dalam forum diskusi formal kampus',
      'Proses, karena berupa kegiatan berpikir kritis dan reflektif untuk mencari kebenaran hakiki',
      'Ideologi tertutup, karena melarang peserta mengajukan pertanyaan balik',
    ],
    correctIndex: 2,
    explanation:
      'Filsafat sebagai *proses* adalah aktivitas berfilsafat (berpikir kritis, radikal, sistematis, dan universal), sedangkan filsafat sebagai *produk* adalah hasil pemikiran berupa konsep, ajaran, atau sistem nilai seperti rumusan Pancasila.',
  },
  {
    id: 'pancasila-031',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai enam cabang filsafat.',
    prompt:
      'Cabang filsafat yang secara khusus mengkaji kaidah dan prinsip berpikir lurus agar penarikan kesimpulan terhindar dari sesat pikir disebut...',
    options: [
      'Estetika',
      'Metafisika',
      'Etika',
      'Logika',
    ],
    correctIndex: 3,
    explanation:
      'Logika membahas prinsip berpikir lurus dan penarikan kesimpulan yang sahih. Estetika mengkaji keindahan, metafisika mengkaji hakikat realitas, dan etika mengkaji baik-buruk moral.',
  },
  {
    id: 'pancasila-032',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai susunan organis Pancasila.',
    prompt:
      'Mengapa susunan Pancasila disebut bersifat *organis* atau kesatuan majemuk tunggal?',
    options: [
      'Karena kelima sila membentuk satu keutuhan yang tak terpisahkan dan tidak saling bertentangan satu sama lain',
      'Karena kelima sila dapat dipisahkan dan diterapkan sendiri-sendiri tanpa kehilangan makna dasarnya',
      'Karena hanya sila pertama dan kelima yang memiliki nilai filosofis kuat',
      'Karena Pancasila berasal dari ilmu biologi tentang struktur tumbuhan',
    ],
    correctIndex: 0,
    explanation:
      'Susunan organis (majemuk tunggal) berarti Pancasila terdiri atas lima sila yang merupakan satu kesatuan utuh: setiap sila tidak dapat berdiri sendiri secara terlepas dan tidak boleh dipertentangkan dengan sila lainnya.',
  },
  {
    id: 'pancasila-033',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai dasar epistemologis Pancasila.',
    prompt:
      'Mengapa pengembangan ilmu pengetahuan dan kebijakan dalam perspektif epistemologis Pancasila tidak boleh bersifat bebas nilai semata?',
    options: [
      'Karena Pancasila melarang penggunaan metode ilmiah dan observasi empiris',
      'Karena ilmu pengetahuan hanya dianggap benar apabila diputuskan oleh kelompok politik tertentu',
      'Karena epistemologi Pancasila mengaitkan sumber dan susunan pengetahuan dengan kerangka moralitas kodrat manusia serta moralitas religius',
      'Karena Pancasila hanya menerima intuisi pribadi tanpa verifikasi akal budi',
    ],
    correctIndex: 2,
    explanation:
      'Dasar epistemologis Pancasila memadukan pengetahuan tentang realitas sosial-budaya bangsa dengan tanggung jawab etis dalam kerangka moralitas kodrat manusia dan moralitas religius.',
  },

  // --- TRUE/FALSE (pancasila-034 .. pancasila-036) ---
  {
    id: 'pancasila-034',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai dua dimensi filsafat berikut.',
    statement:
      'Filsafat sebagai *produk* merujuk pada kumpulan gagasan, teori, atau sistem nilai hasil perenungan filosofis, sedangkan filsafat sebagai *proses* merujuk pada aktivitas berpikir kritis untuk terus mencari kebenaran.',
    correctAnswer: true,
    explanation:
      'Benar. Keduanya merupakan dua sisi yang tidak terpisahkan dari filsafat: sebagai *proses* (berpikir mendalam) dan sebagai *produk* (sistem pemikiran yang tersusun sistematis).',
  },
  {
    id: 'pancasila-035',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat kesatuan organis sila-sila Pancasila.',
    statement:
      'Berdasarkan susunan organis, suatu negara tetap dapat disebut mengamalkan Pancasila secara utuh apabila hanya menerapkan sila Keadilan Sosial sambil menghapus sila Ketuhanan Yang Maha Esa.',
    correctAnswer: false,
    explanation:
      'Salah. Susunan organis (majemuk tunggal) menegaskan kelima sila tidak dapat dipisah-pisahkan; menghilangkan satu sila menghilangkan makna keutuhan Pancasila sebagai sistem.',
  },
  {
    id: 'pancasila-036',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai kaidah hierarkis-piramidal Pancasila.',
    statement:
      'Dalam susunan hierarkis-piramidal, Sila Persatuan Indonesia (Sila ke-3) didasari dan dijiwai oleh Sila ke-1 dan ke-2, serta mendasari dan menjiwai Sila ke-4 dan ke-5.',
    correctAnswer: true,
    explanation:
      'Benar. Kaidah piramidal menempatkan setiap sila secara berjenjang: sila yang lebih awal mendasari/menjiwai sila berikutnya, dan sila berikutnya didasari/dijiwai sila sebelumnya.',
  },

  // --- MULTI-SELECT (pancasila-037 .. pancasila-039) ---
  {
    id: 'pancasila-037',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA cabang utama filsafat yang tercantum dalam kajian filsafat.',
    prompt:
      'Manakah di antara bidang berikut yang termasuk enam cabang utama filsafat?',
    options: [
      'Metafisika dan Epistemologi',
      'Metodologi dan Logika',
      'Etika dan Estetika',
      'Akuntansi Biaya dan Pemasaran Digital',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Enam cabang filsafat adalah Metafisika, Epistemologi, Metodologi, Logika, Etika, dan Estetika. Akuntansi biaya dan pemasaran digital adalah disiplin ilmu terapan bisnis, bukan cabang filsafat.',
  },
  {
    id: 'pancasila-038',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA ciri yang harus dipenuhi agar sesuatu dapat disebut sebagai suatu sistem.',
    prompt:
      'Berdasarkan lima ciri sistem dalam kajian filsafat Pancasila, manakah pernyataan yang benar?',
    options: [
      'Merupakan suatu kesatuan dari bagian-bagian',
      'Setiap bagian memiliki fungsi sendiri-sendiri',
      'Bagian-bagian saling berhubungan dan saling ketergantungan',
      'Seluruh bagian diarahkan untuk mencapai tujuan bersama dalam lingkungan yang kompleks',
      'Bagian-bagian bekerja acak tanpa tujuan bersama agar tidak saling memengaruhi',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Lima ciri sistem meliputi: kesatuan bagian-bagian, fungsi tiap bagian, saling hubungan dan ketergantungan, orientasi tujuan bersama, serta berlangsung dalam lingkungan yang kompleks.',
  },
  {
    id: 'pancasila-039',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA unsur yang termasuk ke dalam cakupan nilai kerohanian dalam aksiologi Pancasila.',
    prompt:
      'Manakah di antara hal-hal berikut yang tergolong bagian dari nilai kerohanian?',
    options: [
      'Nilai kebenaran yang bersumber dari akal/rasio manusia',
      'Nilai keindahan yang bersumber dari rasa dan apresiasi estetis',
      'Nilai kebaikan atau moral yang bersumber dari kehendak etis manusia',
      'Kemeja kerja tahan air yang berfungsi menunjang aktivitas kurir di lapangan',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Nilai kerohanian meliputi kebenaran (rasio), keindahan (rasa/estetis), kebaikan (moral/etis), serta religius (ketuhanan). Kemeja kerja tahan air tergolong nilai material/vital, bukan nilai kerohanian.',
  },

  // --- MATCHING (pancasila-040 .. pancasila-042) ---
  {
    id: 'pancasila-040',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap cabang filsafat di kolom kiri dengan objek kajian utamanya di kolom kanan.',
    prompt: 'Hubungkan empat cabang filsafat berikut dengan fokus kajian yang tepat.',
    pairs: [
      { left: 'Metafisika', right: 'Hakikat realitas dan keberadaan segala sesuatu di balik gejala fisik' },
      { left: 'Epistemologi', right: 'Hakikat, sumber, batasan, dan validitas pengetahuan manusia' },
      { left: 'Logika', right: 'Kaidah berpikir lurus dan penarikan kesimpulan yang sahih' },
      { left: 'Estetika', right: 'Hakikat keindahan, nilai seni, dan pengalaman apresiasi rasa' },
    ],
    explanation:
      'Metafisika membahas hakikat keberadaan, epistemologi membahas sumber/validitas pengetahuan, logika membahas kesahihan berpikir, dan estetika membahas keindahan serta seni.',
  },
  {
    id: 'pancasila-041',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap dasar kesatuan filsafati Pancasila di kolom kiri dengan pertanyaan utamanya di kolom kanan.',
    prompt: 'Hubungkan tiga dasar filsafati Pancasila dan konsep pendukungnya secara tepat.',
    pairs: [
      { left: 'Dasar Ontologis / Antropologis', right: 'Hakikat manusia sebagai pendukung pokok Pancasila yang bersifat *monopluralis*' },
      { left: 'Dasar Epistemologis', right: 'Sumber, objek, susunan pengetahuan, dan kerangka moralitas kodrat serta religius' },
      { left: 'Dasar Aksiologis', right: 'Kajian nilai material, nilai vital, dan nilai kerohanian dalam Pancasila' },
      { left: 'Susunan Organis', right: 'Kesatuan majemuk tunggal kelima sila yang tak terpisahkan dan tak bertentangan' },
    ],
    explanation:
      'Ontologis/antropologis menyoroti subjek manusia *monopluralis*, epistemologis menyoroti sumber dan susunan pengetahuan bermoral, aksiologis menyoroti sistem nilai, dan organis menegaskan keutuhan kelima sila.',
  },
  {
    id: 'pancasila-042',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap kategori nilai aksiologis di kolom kiri dengan contoh konkretnya di kolom kanan.',
    prompt: 'Cocokkan jenis nilai aksiologis Pancasila berikut dengan contoh yang tepat.',
    pairs: [
      { left: 'Nilai Material', right: 'Bahan pangan sehat, pakaian layak, dan air bersih bagi kebutuhan fisik' },
      { left: 'Nilai Vital', right: 'Alat kerja, komputer riset, dan sarana transportasi penunjang kegiatan' },
      { left: 'Nilai Kebenaran (Kerohanian)', right: 'Hasil penelitian ilmiah yang jujur, objektif, dan teruji rasional' },
      { left: 'Nilai Keindahan (Kerohanian)', right: 'Karya musik, arsitektur tradisional, dan seni pertunjukan yang harmonis' },
    ],
    explanation:
      'Nilai material memenuhi kebutuhan fisik, nilai vital menunjang aktivitas, sedangkan kebenaran (rasio) dan keindahan (estetis) merupakan bagian dari nilai kerohanian.',
  },

  // --- ORDERING (pancasila-043) ---
  {
    id: 'pancasila-043',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah urutan sila Pancasila dari dasar/basis terluas (#1) hingga puncak piramida (#5) sesuai susunan hierarkis-piramidal.',
    prompt: 'Urutkan kelima sila berikut berdasarkan kaidah saling mendasari dan menjiwai dari bawah (#1) ke puncak (#5).',
    items: [
      'Ketuhanan Yang Maha Esa',
      'Kemanusiaan yang Adil dan Beradab',
      'Persatuan Indonesia',
      'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
      'Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    ],
    explanation:
      'Urutan hierarkis-piramidal tidak dapat dibalik: Sila ke-1 menjadi basis terluas yang menjiwai sila-sila berikutnya, dan Sila ke-5 menjadi puncak yang didasari serta dijiwai keempat sila sebelumnya.',
  },
];
