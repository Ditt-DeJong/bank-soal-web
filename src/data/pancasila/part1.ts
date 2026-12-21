import type { Question } from '../../types/quiz';

export const pancasilaQuestionsPart1: Question[] = [
  // =========================================================================
  // BAB 1: Landasan & Tujuan Pendidikan Pancasila (pancasila-001 .. pancasila-033)
  // Distribution: 10 mcq, 7 true-false, 6 multi-select, 7 matching, 3 ordering
  // =========================================================================

  // --- MCQ (pancasila-001 .. pancasila-010) ---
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
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat terkait landasan kultural.',
    prompt:
      'Mengapa landasan kultural menegaskan bahwa Pancasila bukan merupakan hasil karya filsafat perseorangan?',
    options: [
      'Perumusan Pancasila dilakukan tanpa melibatkan diskusi dan pemikiran mendalam',
      'Setiap warga negara bebas menulis rumusan Pancasila sendiri sesuai kepentingan daerahnya',
      'Nilai-nilai Pancasila merupakan refleksi filosofis kolektif yang tumbuh dari pandangan hidup dan budaya bersama bangsa Indonesia',
      'Kebudayaan Nusantara seluruhnya seragam tanpa adanya keragaman adat dan bahasa',
    ],
    correctIndex: 2,
    explanation:
      'Berbeda dengan ideologi ciptaan individu tertentu, Pancasila berdasarkan landasan kultural adalah kristalisasi refleksi filosofis kolektif yang berakar pada nilai luhur, adat, dan budaya bangsa Indonesia.',
  },
  {
    id: 'pancasila-004',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai landasan filosofis.',
    prompt:
      'Ketika parlemen dan pemerintah merancang undang-undang tentang perlindungan data pribadi maupun pemerataan akses pendidikan, sila-sila Pancasila dijadikan tolok ukur tertinggi agar aturan tidak menyimpang dari hakikat kemanusiaan dan keadilan. Fungsi ini mencerminkan landasan...',
    options: [
      'Historis, karena hanya mengutip catatan kerajaan masa lalu',
      'Kultural, karena membatasi aturan pada upacara adat tertentu',
      'Teknis, karena Pancasila menetapkan sanksi denda dan masa hukuman secara rinci',
      'Filosofis, karena Pancasila menjadi dasar seluruh sistem ketatanegaraan dan kehidupan bermasyarakat',
    ],
    correctIndex: 3,
    explanation:
      'Landasan filosofis menempatkan Pancasila sebagai fondasi nilai dan dasar pemikiran bagi seluruh sistem ketatanegaraan, perundang-undangan, serta kehidupan bermasyarakat, berbangsa, dan bernegara.',
  },
  {
    id: 'pancasila-005',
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
    id: 'pancasila-006',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan penalaran hierarkis tujuan pendidikan.',
    prompt:
      'Mengapa Tujuan Pendidikan Pancasila harus ditempatkan secara selaras di bawah Tujuan Pendidikan Nasional dan Tujuan Nasional?',
    options: [
      'Agar setiap lulusan memiliki kompetensi akademik yang sekaligus terarah pada cita-cita negara melindungi, menyejahterakan, mencerdaskan, dan mendamaikan dunia',
      'Agar Pendidikan Pancasila cukup mengajarkan hafalan pasal undang-undang tanpa pengembangan sikap',
      'Agar kurikulum pendidikan tinggi terbebas dari nilai ketuhanan dan kebudayaan bangsa',
      'Agar negara dapat menyeragamkan seluruh profesi lulusan menjadi pegawai pemerintahan',
    ],
    correctIndex: 0,
    explanation:
      'Secara hierarkis, Tujuan Nasional menurunkan Tujuan Pendidikan Nasional, yang kemudian diterjemahkan ke Tujuan Pendidikan Pancasila agar lulusan tidak hanya cerdas secara teknis, tetapi juga berkontribusi pada cita-cita luhur bangsa.',
  },
  {
    id: 'pancasila-007',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan studi kasus kampus berikut.',
    prompt:
      'Seorang mahasiswa farmasi mengembangkan inovasi pengolahan limbah obat ramah lingkungan setelah mengamati pencemaran sungai di sekitar permukiman warga. Sikap tersebut paling tepat mencerminkan tujuan Pendidikan Pancasila dalam hal...',
    options: [
      'Menghafal naskah sejarah tanpa menerapkannya pada realitas sosial',
      'Mampu mengenali masalah hidup dan kesejahteraan serta cara-cara pemecahannya',
      'Menolak seluruh perubahan ilmu pengetahuan dan teknologi modern',
      'Mengutamakan keuntungan komersial di atas keselamatan lingkungan',
    ],
    correctIndex: 1,
    explanation:
      'Salah satu tujuan Pendidikan Pancasila adalah membekali peserta didik kemampuan mengenali masalah kehidupan dan kesejahteraan masyarakat sekaligus merumuskan solusi yang tepat dan bertanggung jawab.',
  },
  {
    id: 'pancasila-008',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait empat sikap/kemampuan tujuan Pendidikan Pancasila.',
    prompt:
      'Pesatnya perkembangan kecerdasan buatan (AI) menimbulkan tantangan etis berupa plagiarisme dan penyebaran disinformasi di lingkungan akademik. Kemampuan apa dalam tujuan Pendidikan Pancasila yang paling relevan untuk menyikapi fenomena tersebut?',
    options: [
      'Menutup akses internet di seluruh kampus agar mahasiswa kembali ke sistem manual',
      'Mengabaikan dampak sosial teknologi karena perkembangan iptek sepenuhnya netral',
      'Memisahkan kajian teknologi dari hati nurani dan tanggung jawab moral',
      'Mampu mengenali perubahan dan perkembangan ilmu pengetahuan, teknologi, dan seni secara kritis serta bijak',
    ],
    correctIndex: 3,
    explanation:
      'Tujuan Pendidikan Pancasila mendorong lulusan agar mampu mengenali perubahan dan perkembangan iptek serta seni secara kritis sehingga pemanfaatannya tetap berlandaskan nilai kemanusiaan dan tanggung jawab moral.',
  },
  {
    id: 'pancasila-009',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai tujuan memaknai sejarah dan budaya.',
    prompt:
      'Dalam tujuan Pendidikan Pancasila, mahasiswa diharapkan mampu memaknai peristiwa sejarah dan nilai-nilai budaya bangsa. Apa orientasi akhir dari kemampuan tersebut?',
    options: [
      'Menggalang persatuan Indonesia di tengah keberagaman',
      'Menumbuhkan rasa superioritas satu suku terhadap suku lainnya',
      'Membekukan kebudayaan lokal agar tidak pernah berinteraksi dengan dunia luar',
      'Menggantikan identitas nasional dengan identitas kelompok daerah tertentu',
    ],
    correctIndex: 0,
    explanation:
      'Pemaknaan peristiwa sejarah dan nilai budaya bangsa diarahkan untuk memperkuat kesadaran kolektif dan menggalang persatuan Indonesia, bukan untuk memicu fanatisme kedaerahan atau eksklusivisme.',
  },
  {
    id: 'pancasila-010',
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

  // --- TRUE/FALSE (pancasila-011 .. pancasila-017) ---
  {
    id: 'pancasila-011',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai kedudukan *kausa materialis* Pancasila berikut.',
    statement:
      'Landasan historis disebut *kausa materialis* karena materi atau bahan nilai Pancasila bersumber dari pengalaman sejarah, tradisi, dan perjuangan bangsa Indonesia sendiri.',
    correctAnswer: true,
    explanation:
      'Benar. *Kausa materialis* menunjuk pada asal bahan pembentuk Pancasila, yaitu nilai-nilai yang telah berkembang dalam lintasan sejarah dan kehidupan bangsa Indonesia.',
  },
  {
    id: 'pancasila-012',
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
    id: 'pancasila-013',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat kolektif landasan kultural berikut.',
    statement:
      'Sesuai landasan kultural, Pancasila lahir sebagai gagasan orisinal seorang pemikir tunggal yang kemudian dipaksakan kepada seluruh masyarakat Nusantara.',
    correctAnswer: false,
    explanation:
      'Salah. Landasan kultural menegaskan bahwa Pancasila bukan karya perseorangan, melainkan refleksi filosofis kolektif yang berakar dari pandangan hidup, adat, dan budaya bangsa Indonesia.',
  },
  {
    id: 'pancasila-014',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai peran landasan filosofis dalam negara berikut.',
    statement:
      'Landasan filosofis menempatkan Pancasila sebagai dasar pemikiran bagi seluruh penyelenggaraan ketatanegaraan maupun tata kehidupan bermasyarakat di Indonesia.',
    correctAnswer: true,
    explanation:
      'Benar. Secara filosofis, Pancasila menjadi acuan dasar bagi sistem hukum, politik, ekonomi, serta interaksi sosial dalam kehidupan berbangsa dan bernegara.',
  },
  {
    id: 'pancasila-015',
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
    id: 'pancasila-016',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai ruang lingkup Tujuan Pendidikan Pancasila berikut.',
    statement:
      'Tujuan Pendidikan Pancasila cukup menghasilkan lulusan yang terampil menyelesaikan masalah ekonomi secara pragmatis tanpa harus beriman, bertakwa, atau bersikap sesuai hati nurani.',
    correctAnswer: false,
    explanation:
      'Salah. Tujuan Pendidikan Pancasila secara tegas memadukan fondasi iman dan takwa kepada Tuhan YME dengan sikap bertanggung jawab sesuai hati nurani serta kecakapan memecahkan masalah, menyikapi iptek, dan memaknai sejarah/budaya.',
  },
  {
    id: 'pancasila-017',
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

  // --- MULTI-SELECT (pancasila-018 .. pancasila-023) ---
  {
    id: 'pancasila-018',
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
    id: 'pancasila-019',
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
    id: 'pancasila-020',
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
  {
    id: 'pancasila-021',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA contoh penerapan nyata landasan kultural Pendidikan Pancasila di lingkungan kampus.',
    prompt:
      'Kegiatan kampus manakah yang secara tepat mencerminkan pengamalan landasan kultural Pancasila?',
    options: [
      'Menyelenggarakan dialog lintas budaya untuk menggali kearifan lokal Nusantara sebagai sumber etika bersama',
      'Mewajibkan seluruh organisasi mahasiswa meniru sistem budaya asing dan melarang tradisi lokal',
      'Mengangkat praktik gotong royong dan musyawarah dari adat daerah sebagai metode kerja bakti dan pengambilan keputusan organisasi',
      'Mengakui bahwa nilai persatuan dan kemanusiaan tumbuh dari pengalaman hidup kolektif masyarakat Indonesia',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Landasan kultural menekankan penggalian kearifan lokal, gotong royong, musyawarah, serta pemahaman atas refleksi kolektif bangsa. Melarang tradisi lokal demi budaya asing bertentangan dengan landasan kultural.',
  },
  {
    id: 'pancasila-022',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA alasan mengapa Pendidikan Pancasila penting dikuasai mahasiswa di era perubahan iptek.',
    prompt:
      'Berdasarkan tujuan Pendidikan Pancasila terkait perkembangan iptek dan seni, mengapa integrasi nilai Pancasila dengan keahlian profesional sangat diperlukan?',
    options: [
      'Agar inovasi teknologi tetap mengutamakan keselamatan, martabat, dan kesejahteraan manusia',
      'Agar mahasiswa dapat menilai secara kritis dampak sosial dan etis dari perubahan iptek serta seni',
      'Agar perkembangan seni dan budaya modern tetap selaras dengan persatuan bangsa',
      'Agar perkembangan teknologi dapat berjalan bebas tanpa kendali moral dan tanggung jawab sosial',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Kemampuan mengenali perkembangan iptek dan seni dalam Pendidikan Pancasila bertujuan menjaga agar kemajuan tersebut tetap bermakna bagi kesejahteraan manusia, kritis terhadap dampak etisnya, dan memperkuat persatuan bangsa.',
  },
  {
    id: 'pancasila-023',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA pernyataan yang tepat mengenai hubungan antara empat landasan Pendidikan Pancasila.',
    prompt:
      'Bagaimana keempat landasan (historis, yuridis, kultural, filosofis) saling berkaitan dalam menopang Pendidikan Pancasila?',
    options: [
      'Keempat landasan bersifat terpisah sehingga cukup memilih satu landasan dan mengabaikan yang lain',
      'Landasan historis dan kultural menjelaskan akar asal-usul serta sifat kolektif nilai Pancasila',
      'Landasan filosofis memberikan rasionalitas mendalam bagi Pancasila sebagai dasar negara dan kehidupan bermasyarakat',
      'Landasan yuridis memastikan Pendidikan Pancasila memiliki kekuatan hukum untuk diajarkan secara wajib lintas jenjang',
    ],
    correctIndices: [1, 2, 3],
    explanation:
      'Keempat landasan saling melengkapi secara utuh: historis dan kultural menjelaskan sumber serta sifat kolektifnya, filosofis memberi fondasi rasional-ketatanegaraan, dan yuridis memberi payung hukum pelaksanaan pendidikan wajib.',
  },

  // --- MATCHING (pancasila-024 .. pancasila-030) ---
  {
    id: 'pancasila-024',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap landasan Pendidikan Pancasila di kolom kiri dengan karakteristik intinya di kolom kanan.',
    prompt: 'Hubungkan empat landasan Pendidikan Pancasila berikut dengan penjelasan yang paling tepat.',
    pairs: [
      { left: 'Landasan Historis', right: 'Menempatkan sejarah dan perjuangan bangsa sebagai *kausa materialis* nilai Pancasila' },
      { left: 'Landasan Yuridis', right: 'Dasar hukum yang mewajibkan MKPK Pancasila dilaksanakan lintas jenjang pendidikan' },
      { left: 'Landasan Kultural', right: 'Refleksi filosofis kolektif yang berakar dari budaya dan adat bangsa, bukan karya individu' },
      { left: 'Landasan Filosofis', right: 'Pijakan dasar bagi seluruh penyelenggaraan ketatanegaraan dan kehidupan bermasyarakat' },
    ],
    explanation:
      'Historis berkaitan dengan asal-usul sejarah (*kausa materialis*), yuridis dengan kewajiban hukum MKPK lintas jenjang, kultural dengan refleksi kolektif budaya bangsa, dan filosofis dengan dasar ketatanegaraan serta masyarakat.',
  },
  {
    id: 'pancasila-025',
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
    id: 'pancasila-026',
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
    id: 'pancasila-027',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap tingkat tujuan di kolom kiri dengan cakupannya di kolom kanan.',
    prompt: 'Cocokkan jenjang hierarki tujuan berikut dengan fungsi utamanya.',
    pairs: [
      { left: 'Tujuan Nasional', right: 'Cita-cita tertinggi negara dalam Pembukaan UUD 1945 alinea IV' },
      { left: 'Tujuan Pendidikan Nasional', right: 'Pengembangan potensi peserta didik menjadi warga negara beriman, cakap, dan bertanggung jawab' },
      { left: 'Tujuan Pendidikan Pancasila', right: 'Membentuk insan berimtaq yang peka masalah sosial, kritis terhadap iptek, dan cinta persatuan' },
      { left: 'Praktik Pembelajaran Kampus', right: 'Diskusi kasus, pengabdian masyarakat, dan refleksi nilai kebangsaan secara nyata' },
    ],
    explanation:
      'Tujuan yang lebih tinggi menjadi arah normatif bagi tujuan di bawahnya, mulai dari Tujuan Nasional hingga implementasi konkret di ruang kuliah dan pengabdian masyarakat.',
  },
  {
    id: 'pancasila-028',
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
  {
    id: 'pancasila-029',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap istilah atau frasa kunci di kolom kiri dengan penjelasannya di kolom kanan.',
    prompt: 'Hubungkan konsep-konsep dasar Bab 1 berikut secara tepat.',
    pairs: [
      { left: 'Kausa materialis', right: 'Asal bahan pembentuk Pancasila yang digali dari kehidupan bangsa sendiri' },
      { left: 'MKPK', right: 'Kelompok mata kuliah pembentuk kepribadian dan kesadaran kebangsaan mahasiswa' },
      { left: 'Refleksi filosofis kolektif', right: 'Hasil perenungan bersama masyarakat yang mengendap dalam budaya dan adat' },
      { left: 'Beriman dan bertakwa', right: 'Fondasi spiritual utama yang mendasari keempat sikap lulusan Pendidikan Pancasila' },
    ],
    explanation:
      'Istilah *kausa materialis* merujuk pada asal bahan historis, MKPK pada kategori hukum mata kuliah, refleksi filosofis kolektif pada aspek kultural, dan imtaq pada fondasi tujuan Pendidikan Pancasila.',
  },
  {
    id: 'pancasila-030',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap bentuk tantangan zaman di kolom kiri dengan respons tujuan Pendidikan Pancasila yang tepat di kolom kanan.',
    prompt: 'Hubungkan tantangan kontemporer berikut dengan respons berbasis tujuan Pendidikan Pancasila.',
    pairs: [
      { left: 'Penyebaran ujaran kebencian berbasis suku dan golongan', right: 'Memaknai sejarah dan budaya untuk menggalang persatuan' },
      { left: 'Tawaran suap dan manipulasi data dalam proyek kerja', right: 'Bersikap bertanggung jawab sesuai hati nurani' },
      { left: 'Ketimpangan akses layanan dasar di daerah pinggiran', right: 'Mengenali masalah kesejahteraan serta merumuskan solusinya' },
      { left: 'Disinformasi akibat penyalahgunaan teknologi rekayasa digital', right: 'Mengenali perkembangan iptek dan seni secara kritis dan etis' },
    ],
    explanation:
      'Keempat kemampuan dalam Tujuan Pendidikan Pancasila dirancang langsung untuk menjawab tantangan persatuan, integritas moral, kesejahteraan sosial, dan literasi etis iptek.',
  },

  // --- ORDERING (pancasila-031 .. pancasila-033) ---
  {
    id: 'pancasila-031',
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
  {
    id: 'pancasila-032',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah keempat pilar Tujuan Nasional sesuai urutan penulisannya dalam Pembukaan UUD 1945 alinea IV.',
    prompt: 'Urutkan pilar tujuan negara berikut dari yang pertama (#1) hingga keempat (#4) sesuai teks Pembukaan UUD 1945 alinea IV.',
    items: [
      'Melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia',
      'Memajukan kesejahteraan umum',
      'Mencerdaskan kehidupan bangsa',
      'Ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial',
    ],
    explanation:
      'Pembukaan UUD 1945 alinea IV secara berurutan merumuskan: melindungi bangsa dan tumpah darah, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia.',
  },
  {
    id: 'pancasila-033',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah alur pembentukan dan pelembagaan nilai Pancasila hingga menjadi pembelajaran kampus.',
    prompt: 'Urutkan tahapan logis dari asal-usul nilai hingga kewajiban pengajaran di perguruan tinggi (#1 ke #4).',
    items: [
      'Nilai hidup dalam sejarah, adat, dan budaya kolektif bangsa (historis-kultural)',
      'Nilai dirumuskan secara rasional sebagai dasar ketatanegaraan dan masyarakat (filosofis)',
      'Penetapan kewajiban hukum pembelajaran MKPK lintas jenjang (yuridis)',
      'Lulusan berimtaq yang bertanggung jawab, solutif, kritis terhadap iptek, dan menjaga persatuan (tujuan)',
    ],
    explanation:
      'Nilai terlebih dahulu tumbuh secara historis-kultural, diabstraksikan secara filosofis sebagai dasar negara, dilembagakan secara yuridis dalam pendidikan wajib, lalu diarahkan pada pencapaian tujuan Pendidikan Pancasila.',
  },

  // =========================================================================
  // BAB 2 (Part A): Pancasila sebagai Sistem Etika & Politik (pancasila-034 .. pancasila-050)
  // In part1: 10 mcq, 7 true-false
  // =========================================================================

  // --- MCQ (pancasila-034 .. pancasila-043) ---
  {
    id: 'pancasila-034',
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
    id: 'pancasila-035',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat membedakan etika dan etiket.',
    prompt:
      'Seorang pejabat publik berbicara sangat halus, berpakaian rapi, dan selalu tersenyum di depan kamera, tetapi diam-diam memanipulasi anggaran bantuan bencana untuk kepentingan pribadi. Ditinjau dari perbedaan etika dan etiket, bagaimana perilaku tersebut dinilai?',
    options: [
      'Memenuhi etika secara penuh tetapi melanggar etiket pergaulan',
      'Melanggar etiket berpakaian sekaligus tidak memiliki kaitan dengan etika',
      'Memenuhi etiket lahiriah tetapi melanggar substansi etika moral',
      'Dibenarkan secara etis karena tetap menjaga sopan santun di depan publik',
    ],
    correctIndex: 2,
    explanation:
      'Etiket (*etiquette*) menyangkut tata krama dan kesopanan lahiriah saat berinteraksi, sedangkan etika (*ethos*) menyangkut substansi baik-buruk perbuatan secara utuh. Seseorang bisa tampak sopan secara etiket namun tetap tidak beretika.',
  },
  {
    id: 'pancasila-036',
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
    id: 'pancasila-037',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat terkait pengertian nilai.',
    prompt:
      'Secara etimologis, istilah nilai (*value*) berasal dari kata Latin *valere* yang bermakna berguna, mampu, atau berdaya. Dalam sistem etika, apa fungsi utama sebuah nilai?',
    options: [
      'Menjadi sanksi penjara langsung bagi pelanggar lalu lintas',
      'Menggantikan seluruh aturan sopan santun dalam pergaulan sehari-hari',
      'Membatasi kebebasan berpikir kritis di ruang akademik',
      'Menjadi ukuran kualitas yang berharga dan dijunjung tinggi sebagai landasan penentuan sikap serta norma',
    ],
    correctIndex: 3,
    explanation:
      'Nilai adalah sesuatu yang dianggap baik, berharga, dan berguna sehingga menjadi dasar orientasi dalam bersikap, bertindak, serta membentuk norma yang lebih operasional.',
  },
  {
    id: 'pancasila-038',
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
    id: 'pancasila-039',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai jenis norma dan sanksinya.',
    prompt:
      'Seorang warga menyebarkan fitnah yang merugikan nama baik tetangganya dan dijatuhi putusan pengadilan berupa denda serta hukuman penjara. Jenis norma apa yang memiliki karakteristik sanksi tegas, nyata, dan memaksa seperti kasus tersebut?',
    options: [
      'Norma Agama',
      'Norma Kesusilaan',
      'Norma Kemasyarakatan',
      'Norma Hukum',
    ],
    correctIndex: 3,
    explanation:
      'Norma hukum bersumber dari lembaga negara yang berwenang dan memiliki sanksi tegas, nyata, serta bersifat memaksa (seperti denda atau penjara) untuk menjamin ketertiban dan keadilan.',
  },
  {
    id: 'pancasila-040',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai definisi etika politik Pancasila.',
    prompt:
      'Apa fokus kajian utama dari etika politik Pancasila dalam kehidupan bernegara?',
    options: [
      'Dimensi moral dan nilai-nilai Pancasila dalam penyelenggaraan kekuasaan, kebijakan publik, serta perilaku aktor politik demi martabat manusia dan kesejahteraan bersama',
      'Strategi memenangkan pemilu dengan memanfaatkan isu identitas tanpa batas moral',
      'Upaya memusatkan seluruh kekuasaan politik pada satu kelompok agar bebas dari kritik rakyat',
      'Pengaturan tata cara protokoler seremonial di gedung parlemen',
    ],
    correctIndex: 0,
    explanation:
      'Etika politik Pancasila menilai legitimasi dan kualitas tindakan politik serta kebijakan publik berdasarkan norma moral yang bersumber dari nilai-nilai Pancasila, bukan sekadar efektivitas meraih kekuasaan.',
  },
  {
    id: 'pancasila-041',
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
    id: 'pancasila-042',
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
  {
    id: 'pancasila-043',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai faktor domestik kemunduran etika berbangsa.',
    prompt:
      'Di sebuah wilayah, muncul ketegangan antarwarga karena kesenjangan ekonomi yang tajam sekaligus pemahaman keagamaan yang sempit dan eksklusif, sementara tokoh setempat gagal memberi contoh toleransi. Faktor domestik kemunduran etika berbangsa apa saja yang tampak pada kasus tersebut?',
    options: [
      'Hanya faktor cuaca ekstrem dan rendahnya jumlah penduduk',
      'Terlalu kuatnya pemahaman kebhinekaan dan keterbukaan informasi',
      'Desentralisasi penuh dan tingginya tingkat pendidikan politik warga',
      'Ketidakadilan ekonomi, pemahaman agama yang sempit, dan kurangnya keteladanan pemimpin',
    ],
    correctIndex: 3,
    explanation:
      'Kasus tersebut memuat tiga dari lima faktor domestik kemunduran etika berbangsa: ketidakadilan ekonomi, pemahaman agama yang sempit, dan kurangnya keteladanan pemimpin (dua faktor lainnya adalah sentralisasi yang memicu fanatisme daerah dan lemahnya pemahaman kebhinekaan).',
  },

  // --- TRUE/FALSE (pancasila-044 .. pancasila-050) ---
  {
    id: 'pancasila-044',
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
    id: 'pancasila-045',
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
    id: 'pancasila-046',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai asal istilah etika dan moral berikut.',
    statement:
      'Secara etimologis, istilah etika berasal dari kata Yunani *ethos*, sedangkan istilah moral berakar dari kata Latin *mos* atau *morale*.',
    correctAnswer: true,
    explanation:
      'Benar. Etika berasal dari *ethos* (Yunani), etiket dari *etiquette* (Prancis), moral dari *mos*/*morale* (Latin), dan nilai dari *value*/*valere* (Latin).',
  },
  {
    id: 'pancasila-047',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sanksi norma kesusilaan berikut.',
    statement:
      'Sanksi utama pelanggaran norma kesusilaan berupa rasa penyesalan batin dan gejolak hati nurani pelakunya, meskipun tidak ada orang lain yang menyaksikan perbuatan tersebut.',
    correctAnswer: true,
    explanation:
      'Benar. Norma kesusilaan bersumber dari hati nurani manusia sehingga sanksinya bersifat internal, yaitu perasaan bersalah, menyesal, dan malu dalam batin.',
  },
  {
    id: 'pancasila-048',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat persaingan dalam pemerintahan demokratis.',
    statement:
      'Dalam iklim politik demokratis yang beretika, kompetisi meraih dukungan rakyat harus dilakukan secara jujur dan menghargai perbedaan pendapat tanpa memusuhi kelompok oposisi.',
    correctAnswer: true,
    explanation:
      'Benar. Salah satu target etika politik dan pemerintahan adalah menciptakan suasana politik demokratis yang terbuka, jujur dalam persaingan, bertanggung jawab, dan menghargai perbedaan.',
  },
  {
    id: 'pancasila-049',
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
  {
    id: 'pancasila-050',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai hubungan Etika Umum dan Etika Khusus.',
    statement:
      'Etika Individual merupakan cabang dari Etika Umum yang sama sekali tidak berkaitan dengan prinsip-prinsip moral dasar manusia.',
    correctAnswer: false,
    explanation:
      'Salah. Etika Individual bersama Etika Sosial merupakan cabang dari Etika Khusus, yaitu penerapan langsung prinsip-prinsip moral dasar yang dipelajari dalam Etika Umum ke ranah diri sendiri dan kehidupan bermasyarakat.',
  },
];
