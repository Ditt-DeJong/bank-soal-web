import type { Question } from '../../types/quiz';

export const dtiQuestionsPart1: Question[] = [
  // =========================================================================
  // TOPIK 1: Konsep Dasar TI, Komunikasi & SI (dti-001 s.d. dti-016, 16 soal)
  // Distribusi: 5 mcq, 2 fill-blank, 4 matching, 3 true-false, 2 multi-select
  // =========================================================================
  {
    id: 'dti-001',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Sebuah ritel mencatat daftar transaksi harian berupa deretan angka mentah seperti "2026-10-12, 09:15, SKU-441, 3". Setelah diolah menjadi laporan bahwa penjualan produk tersebut naik 35% pada jam pagi selama satu bulan terakhir, bentuk tersebut berubah menjadi apa?',
    options: ['Data', 'Arsitektur sistem', 'Sinyal mentah', 'Informasi'],
    correctIndex: 3,
    explanation:
      'Data adalah fakta mentah yang belum memiliki makna kontekstual, sedangkan Informasi adalah data yang telah diolah, diorganisasi, dan diberi konteks sehingga bermakna bagi penerima.',
  },
  {
    id: 'dti-002',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Dalam menghadapi lima tekanan bisnis modern, perusahaan merombak ulang secara radikal proses persetujuan kredit dari tujuh tahap manual menjadi satu alur digital otomatis guna memangkas waktu layanan secara drastis. Pendekatan ini mencerminkan tekanan bisnis mana?',
    options: [
      'Peningkatan terus-menerus (continuous improvement)',
      'Fokus konsumen (customer focus)',
      'Business Process Reengineering (BPR)',
      'Penguatan kolaborasi pekerja',
    ],
    correctIndex: 2,
    explanation:
      'Business Process Reengineering (BPR) adalah perancangan ulang proses bisnis secara fundamental dan radikal untuk mencapai peningkatan kinerja yang drastis, berbeda dengan continuous improvement yang bersifat bertahap.',
  },
  {
    id: 'dti-003',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Sebuah rumah sakit tetap mempertahankan interaksi tatap muka yang hangat antara dokter dan pasien meskipun seluruh rekam medis serta antrean sudah terintegrasi aplikasi seluler. Prinsip penerapan TI ini dikenal sebagai:',
    options: [
      'High-Tech-High-Touch',
      'Computer-Based Information System',
      'Continuous Reengineering',
      'Parallel Processing',
    ],
    correctIndex: 0,
    explanation:
      'Prinsip High-Tech-High-Touch menekankan bahwa semakin canggih teknologi yang digunakan (high-tech), semakin penting pula sentuhan manusiawi, empati, dan interaksi personal (high-touch).',
  },
  {
    id: 'dti-004',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Seorang manajer menerima laporan laba rugi kuartal lalu yang seluruh angkanya benar dan lengkap, namun baru sampai ke mejanya dua bulan setelah rapat penentuan anggaran selesai. Karakteristik informasi baik manakah yang dilanggar?',
    options: ['Akurat', 'Komprehensif', 'Tepat waktu', 'Terstruktur'],
    correctIndex: 2,
    explanation:
      'Laporan yang benar dan lengkap tetap kehilangan nilai keputusan jika datang terlambat. Karakteristik yang dilanggar adalah tepat waktu (timeliness).',
  },
  {
    id: 'dti-005',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Dalam model komunikasi, gangguan teknis berupa suara statis di saluran telepon yang menyebabkan penerima salah menangkap isi pesan disebut:',
    options: ['Encoding', 'Decoding', 'Feedback', 'Noise'],
    correctIndex: 3,
    explanation:
      'Noise adalah segala bentuk gangguan atau distorsi pada saluran komunikasi maupun lingkungan yang menghambat penyampaian atau penerimaan pesan secara utuh.',
  },
  {
    id: 'dti-006',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah setiap kotak dengan istilah yang tepat.',
    prompt:
      'Dalam Computer-Based Information System (CBIS), lima komponen utama sistem informasi adalah Hardware, Software, Database, Network, dan komponen manusia yang disebut ________. Sementara itu, proses mengubah pesan dari pengirim menjadi simbol atau sinyal yang siap dikirim disebut ________.',
    blanks: [
      {
        label: 'Komponen manusia dalam SI',
        placeholder: 'Mis. People',
        acceptedAnswers: ['People', 'people', 'Brainware', 'brainware', 'Pengguna', 'pengguna'],
        mode: 'text',
      },
      {
        label: 'Proses mengubah pesan menjadi simbol/sinyal',
        placeholder: 'Mis. Encoding',
        acceptedAnswers: ['Encoding', 'encoding', 'Enkoding', 'enkoding'],
        mode: 'text',
      },
    ],
    explanation:
      'Lima komponen SI adalah Hardware, Software, Database, Network, dan People (sering juga disebut brainware). Proses mengodekan pesan menjadi simbol atau sinyal sebelum melewati channel disebut Encoding.',
  },
  {
    id: 'dti-007',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah setiap kotak dengan satu istilah fungsi TI (bahasa Inggris).',
    prompt:
      'Dalam enam fungsi utama Teknologi Informasi, aktivitas mengumpulkan fakta dan input dari berbagai sumber disebut ________, sedangkan aktivitas mengambil kembali informasi yang tersimpan saat dibutuhkan untuk digunakan kembali disebut ________.',
    blanks: [
      {
        label: 'Fungsi pengumpulan input/fakta',
        placeholder: 'Mis. Capture',
        acceptedAnswers: ['Capture', 'capture'],
        mode: 'text',
      },
      {
        label: 'Fungsi pengambilan kembali data/informasi',
        placeholder: 'Mis. Retrieval',
        acceptedAnswers: ['Retrieval', 'retrieval'],
        mode: 'text',
      },
    ],
    explanation:
      'Enam fungsi TI meliputi Capture (menangkap), Processing (mengolah), Generating (menghasilkan), Storage (menyimpan), Retrieval (mengambil kembali), dan Transmission (mengirimkan).',
  },
  {
    id: 'dti-008',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap fungsi TI di kiri dengan contoh aktivitas di kanan.',
    prompt: 'Jodohkan empat fungsi utama Teknologi Informasi berikut dengan contoh penerapannya:',
    pairs: [
      { left: 'Processing', right: 'Menghitung rata-rata nilai dan menyortir data transaksi' },
      { left: 'Generating', right: 'Menyusun tabel, grafik, dan laporan keuangan siap baca' },
      { left: 'Storage', right: 'Menyimpan arsip basis data pelanggan di media simpan' },
      { left: 'Transmission', right: 'Mengirimkan laporan digital antarkantor melalui jaringan' },
    ],
    explanation:
      'Processing mengolah data, Generating menghasilkan bentuk informasi baru (laporan/grafik), Storage menyimpan untuk keperluan nanti, dan Transmission mengirimkan informasi melalui saluran komunikasi.',
  },
  {
    id: 'dti-009',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap keuntungan TI di kiri dengan maknanya di kanan.',
    prompt: 'Jodohkan empat keuntungan utama penerapan Teknologi Informasi berikut:',
    pairs: [
      { left: 'Speed', right: 'Menyelesaikan komputasi volume besar dalam hitungan detik' },
      { left: 'Consistency', right: 'Memberikan keluaran seragam untuk tugas yang berulang-ulang' },
      { left: 'Precision', right: 'Menangani perhitungan sampai tingkat ketelitian desimal sangat kecil' },
      { left: 'Reliability', right: 'Bekerja stabil dan dapat diandalkan dalam jangka waktu panjang' },
    ],
    explanation:
      'Empat keuntungan pokok TI adalah Speed (kecepatan), Consistency (konsistensi), Precision (ketepatan/presisi), dan Reliability (keandalan).',
  },
  {
    id: 'dti-010',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap elemen komunikasi di kiri dengan perannya di kanan.',
    prompt: 'Jodohkan elemen-elemen dalam model komunikasi berikut:',
    pairs: [
      { left: 'Sender', right: 'Sumber atau pihak yang memulai pengiriman pesan' },
      { left: 'Channel', right: 'Media perantara tempat sinyal pesan mengalir' },
      { left: 'Decoding', right: 'Proses menerjemahkan simbol kembali menjadi pesan bermakna' },
      { left: 'Feedback', right: 'Tanggapan penerima untuk memastikan pesan dipahami' },
    ],
    explanation:
      'Alur komunikasi bergerak dari Sender menuju Encoding, melewati Channel (rawan Noise), diterjemahkan lewat Decoding oleh penerima, lalu dikonfirmasi melalui Feedback.',
  },
  {
    id: 'dti-011',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap karakteristik informasi baik di kiri dengan deskripsinya di kanan.',
    prompt: 'Jodohkan karakteristik informasi berkualitas berikut:',
    pairs: [
      { left: 'Relevansi', right: 'Sesuai dengan kebutuhan keputusan yang sedang diambil' },
      { left: 'Akurat', right: 'Bebas dari kesalahan pencatatan dan bias data' },
      { left: 'Terstruktur', right: 'Disusun rapi dalam format yang mudah dipindai' },
      { left: 'Komprehensif', right: 'Mencakup seluruh aspek penting tanpa potongan krusial' },
    ],
    explanation:
      'Informasi yang baik harus memiliki Makna, Relevansi, Akurat, Terstruktur, Komprehensif, dan Tepat Waktu agar mendukung pengambilan keputusan yang efektif.',
  },
  {
    id: 'dti-012',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi hubungan antara pengetahuan (knowledge) dan informasi.',
    statement:
      'Pengetahuan (knowledge) berada pada level lebih rendah dibandingkan data karena pengetahuan hanya berupa kumpulan simbol angka mentah yang belum diproses.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Urutan dari level terendah ke tertinggi adalah Data (fakta mentah), Informasi (data yang diolah dan bermakna), lalu Pengetahuan (informasi yang dipadukan dengan pemahaman, pengalaman, dan penalaran untuk mengambil keputusan).',
  },
  {
    id: 'dti-013',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi peran Arsitektur Informasi dalam suatu organisasi.',
    statement:
      'Arsitektur Informasi berfungsi sebagai cetak biru tingkat tinggi yang memetakan kebutuhan informasi organisasi beserta bagaimana komponen teknologi dan sistem informasi saling terhubung untuk memenuhinya.',
    correctAnswer: true,
    explanation:
      'Benar. Arsitektur Informasi menyelaraskan kebutuhan bisnis dan aliran informasi organisasi dengan infrastruktur TI, basis data, jaringan, dan aplikasi yang menopangnya.',
  },
  {
    id: 'dti-014',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai peran Feedback dalam komunikasi.',
    statement:
      'Umpan balik (feedback) dalam proses komunikasi tidak hanya penting untuk mengonfirmasi penerimaan pesan, tetapi juga memungkinkan pengirim menilai apakah pesan telah dipahami sesuai maksud awal.',
    correctAnswer: true,
    explanation:
      'Benar. Feedback menutup siklus komunikasi sehingga pengirim dapat mendeteksi kesalahpahaman akibat noise atau perbedaan tafsir dan segera memperbaikinya.',
  },
  {
    id: 'dti-015',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk dalam lima tekanan bisnis yang mendorong organisasi menerapkan sistem informasi?',
    options: [
      'Pengembangan sistem strategis untuk keunggulan bersaing',
      'Penghapusan seluruh saluran layanan pelanggan berbasis manusia',
      'Fokus konsumen untuk meningkatkan kepuasan layanan',
      'Peningkatan terus-menerus (continuous improvement)',
      'Penguatan kolaborasi dan pemberdayaan pekerja',
    ],
    correctIndices: [0, 2, 3, 4],
    explanation:
      'Lima tekanan bisnis meliputi Sistem Strategis, Fokus Konsumen, Peningkatan Terus-menerus, BPR, dan Menguatkan Pekerja/Kolaborasi. Menghapus seluruh interaksi manusia bertentangan dengan prinsip High-Tech-High-Touch.',
  },
  {
    id: 'dti-016',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Komponen manakah yang secara langsung termasuk dalam lima komponen utama sistem informasi (CBIS)?',
    options: ['Hardware', 'Database', 'Network', 'Software', 'Brosur promosi cetak'],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Lima komponen utama SI adalah Hardware, Software, Database, Network, dan People. Brosur promosi cetak bukan merupakan komponen inti CBIS.',
  },

  // =========================================================================
  // TOPIK 2: Arsitektur Komputer, Hardware & Storage (dti-017 s.d. dti-033, 17 soal)
  // Distribusi: 5 mcq, 3 fill-blank, 4 matching, 2 true-false, 3 multi-select
  // =========================================================================
  {
    id: 'dti-017',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Di dalam CPU, unit manakah yang bertugas mengoordinasikan aktivitas komponen komputer, membaca instruksi dari memori, dan mengarahkan aliran data, bukan melakukan operasi penjumlahan atau perbandingan logika?',
    options: [
      'Arithmetic Logic Unit (ALU)',
      'Accumulator',
      'Control Unit (CU)',
      'Secondary Storage',
    ],
    correctIndex: 2,
    explanation:
      'Control Unit (CU) berperan sebagai pengatur lalu lintas instruksi dan sinyal kendali, sedangkan ALU bertanggung jawab mengeksekusi operasi aritmatika dan logika.',
  },
  {
    id: 'dti-018',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Dalam empat tahap siklus mesin (machine cycle), setelah instruksi selesai diambil dari memori utama (Fetch), tahap berikutnya yang langsung dikerjakan oleh CPU adalah:',
    options: ['Store', 'Execute', 'Decode', 'Paging'],
    correctIndex: 2,
    explanation:
      'Urutan siklus mesin adalah Fetch (mengambil instruksi), Decode (menerjemahkan kode instruksi), Execute (menjalankan operasi pada ALU/unit terkait), lalu Store (menyimpan hasil).',
  },
  {
    id: 'dti-019',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Arsitektur pemrosesan paralel yang menjalankan satu instruksi yang sama secara serentak pada banyak elemen data berbeda (umumnya efektif untuk pengolahan citra dan matriks) disebut:',
    options: ['SISD', 'Serial processing', 'MIMD', 'SIMD'],
    correctIndex: 3,
    explanation:
      'SIMD (Single Instruction, Multiple Data) menerapkan satu instruksi yang sama terhadap banyak data sekaligus, berbeda dengan MIMD yang menjalankan beberapa instruksi berbeda pada data berbeda.',
  },
  {
    id: 'dti-020',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Pita magnetik (magnetic tape) yang umumnya dipakai untuk pencadangan arsip berskala besar menggunakan metode akses data yang mana?',
    options: ['Random access', 'Direct parallel access', 'Serial access', 'Cache associative access'],
    correctIndex: 2,
    explanation:
      'Magnetic tape menggunakan akses berurutan (serial/sequential access), sehingga untuk membaca data di tengah pita diperlukan pembacaan melewati rekaman sebelumnya terlebih dahulu.',
  },
  {
    id: 'dti-021',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Mengapa desain prosesor RISC (Reduced Instruction Set Computer) mampu mengeksekusi instruksi lebih cepat dibanding desain instruksi kompleks tradisional?',
    options: [
      'Menggunakan himpunan instruksi sederhana berukuran seragam yang mudah di-pipeline dan memanfaatkan register/cache secara optimal',
      'Menghilangkan seluruh register internal CPU agar menghemat listrik',
      'Menggantikan RAM utama dengan optical CD-ROM berkecepatan tinggi',
      'Menjalankan hanya satu siklus clock tanpa tahap Decode',
    ],
    correctIndex: 0,
    explanation:
      'RISC menyederhanakan instruksi agar eksekusi tiap instruksi cepat, seragam, dan optimal untuk teknik pipelining serta pemanfaatan register dan cache.',
  },
  {
    id: 'dti-022',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah kotak jawaban dengan angka yang tepat.',
    prompt:
      'Sebuah modul memori generasi lama berjenis SIMM (Single In-line Memory Module) umumnya memiliki berapa pin, sedangkan modul DIMM (Dual In-line Memory Module) yang umum pada PC memiliki berapa pin?',
    blanks: [
      {
        label: 'Jumlah pin SIMM',
        placeholder: 'Mis. 72',
        suffix: 'pin',
        acceptedAnswers: ['72'],
        mode: 'number',
      },
      {
        label: 'Jumlah pin DIMM',
        placeholder: 'Mis. 168',
        suffix: 'pin',
        acceptedAnswers: ['168'],
        mode: 'number',
      },
    ],
    explanation:
      'Dalam arsitektur memori klasik yang dibahas pada perkuliahan, SIMM menggunakan konektor 72-pin sedangkan DIMM menggunakan konektor 168-pin dengan jalur data terpisah di kedua sisi.',
  },
  {
    id: 'dti-023',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung jumlah siklus clock yang dihasilkan prosesor.',
    prompt:
      'Diketahui $1\\text{ MHz} = 1.000.000$ siklus per detik. Jika sebuah prosesor bekerja pada frekuensi system clock $250\\text{ MHz}$, berapa juta siklus clock yang dihasilkan selama $4$ detik?',
    blanks: [
      {
        label: 'Total siklus clock (dalam juta)',
        placeholder: 'Angka saja',
        suffix: 'juta siklus',
        acceptedAnswers: ['1000', '1.000'],
        mode: 'number',
      },
    ],
    explanation:
      'Total siklus $= 250\\text{ juta siklus/detik} \\times 4\\text{ detik} = 1.000\\text{ juta siklus}$ (setara dengan $1\\times 10^9$ siklus clock).',
  },
  {
    id: 'dti-024',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah setiap kotak dengan istilah singkat bahasa Inggris.',
    prompt:
      'Jenis RAM yang memanfaatkan kapasitor dan memerlukan penyegaran (refresh) berkala disebut ________, sedangkan jenis RAM yang lebih cepat karena menyimpan bit menggunakan flip-flop dan sering digunakan sebagai memori Cache disebut ________.',
    blanks: [
      {
        label: 'RAM yang perlu refresh berkala',
        placeholder: 'Mis. DRAM',
        acceptedAnswers: ['DRAM', 'dram'],
        mode: 'text',
      },
      {
        label: 'RAM cepat untuk Cache',
        placeholder: 'Mis. SRAM',
        acceptedAnswers: ['SRAM', 'sram'],
        mode: 'text',
      },
    ],
    explanation:
      'DRAM (Dynamic RAM) menyimpan muatan listrik pada kapasitor sehingga harus di-refresh secara periodik. SRAM (Static RAM) mempertahankan data selama daya aktif tanpa refresh sehingga lebih cepat dan cocok sebagai Cache.',
  },
  {
    id: 'dti-025',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap jenis register CPU di kiri dengan fungsinya di kanan.',
    prompt: 'Jodohkan empat jenis register internal prosesor berikut:',
    pairs: [
      { left: 'Storage Register', right: 'Menampung sementara data yang baru diambil atau akan dikirim ke memori' },
      { left: 'Address Register', right: 'Menyimpan alamat lokasi memori tempat instruksi atau data berada' },
      { left: 'Accumulator', right: 'Menyimpan hasil sementara dari operasi aritmatika dan logika ALU' },
      { left: 'General Purpose Register', right: 'Register serbaguna untuk berbagai operasi pemrosesan program' },
    ],
    explanation:
      'Setiap register punya tugas spesifik: Storage Register menahan data lalu lintas memori, Address Register mencatat alamat, Accumulator menampung hasil ALU, dan General Purpose dipakai secara fleksibel oleh program.',
  },
  {
    id: 'dti-026',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap jenis ROM di kiri dengan sifat pemrogramannya di kanan.',
    prompt: 'Jodohkan varian memori baca-saja (ROM) berikut dengan karakteristiknya:',
    pairs: [
      { left: 'ROM biasa', right: 'Isi ditanam permanen sejak pabrik dan tidak dapat diubah pengguna' },
      { left: 'PROM', right: 'Dapat diprogram sekali saja oleh pengguna menggunakan perangkat khusus' },
      { left: 'EPROM', right: 'Dapat dihapus menggunakan paparan sinar ultraviolet lalu diprogram ulang' },
      { left: 'EEPROM', right: 'Dapat dihapus dan ditulis ulang secara elektrik tanpa dicabut dari sistem' },
    ],
    explanation:
      'PROM (Programmable ROM) sekali tulis; EPROM (Erasable PROM) dihapus dengan sinar UV; EEPROM (Electrically Erasable PROM) dihapus dan ditulis ulang dengan sinyal listrik.',
  },
  {
    id: 'dti-027',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap faktor kinerja prosesor di kiri dengan penjelasannya di kanan.',
    prompt: 'Jodohkan faktor penentu kecepatan prosesor dan memori berikut:',
    pairs: [
      { left: 'System Clock', right: 'Mengatur denyut waktu operasi CPU dalam satuan MHz atau GHz' },
      { left: 'Bus Width', right: 'Menentukan berapa banyak bit yang dapat mengalir serentak pada jalur data/I/O' },
      { left: 'Word Size', right: 'Jumlah bit maksimum yang dapat diproses CPU dalam satu siklus operasi' },
      { left: 'Cache Memory', right: 'Memori sangat cepat dekat CPU untuk menyimpan instruksi yang sering dipakai' },
    ],
    explanation:
      'Kinerja prosesor dipengaruhi oleh kecepatan clock (System Clock), lebar jalur transfer (Bus Width), ukuran kata proses (Word Size), serta ketersediaan Cache yang memangkas waktu tunggu ke RAM.',
  },
  {
    id: 'dti-028',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap jenis memori khusus/sekunder di kiri dengan kegunaannya di kanan.',
    prompt: 'Jodohkan media memori dan penyimpanan berikut:',
    pairs: [
      { left: 'VRAM', right: 'Memori khusus pada kartu grafis untuk menampung citra tampilan layar' },
      { left: 'Flash Memory', right: 'Memori non-volatile berbasis semikonduktor yang dapat ditulis ulang cepat' },
      { left: 'CD-ROM', right: 'Media optik berkapasitas ratusan MB yang hanya dapat dibaca' },
      { left: 'Magnetic Disk', right: 'Media simpan berputar bermagnet dengan akses acak (random access)' },
    ],
    explanation:
      'VRAM (Video RAM) melayani pemrosesan gambar ke layar, Flash Memory bersifat non-volatile seperti pada USB drive/SSD, CD-ROM bersifat optik read-only, dan Magnetic Disk (HDD) mendukung random access.',
  },
  {
    id: 'dti-029',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi sifat volatility antara RAM dan ROM.',
    statement:
      'RAM bersifat volatile sehingga seluruh isinya hilang saat aliran listrik dimatikan, sedangkan ROM dan Flash Memory bersifat non-volatile sehingga tetap menyimpan data tanpa daya listrik.',
    correctAnswer: true,
    explanation:
      'Benar. Volatility menggambarkan apakah memori memerlukan daya listrik terus-menerus untuk mempertahankan data. RAM bersifat volatile, sementara ROM, Flash, magnetic disk, dan optical disk bersifat non-volatile.',
  },
  {
    id: 'dti-030',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi konsep pipelining pada prosesor.',
    statement:
      'Pada teknik pipelining, CPU harus menunggu seluruh empat tahap siklus mesin (Fetch sampai Store) selesai untuk satu instruksi terlebih dahulu sebelum mulai melakukan Fetch instruksi berikutnya.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Itulah cara kerja pemrosesan serial biasa. Pada pipelining, tahap Fetch instruksi ke-2 dilakukan berbarengan ketika instruksi ke-1 berada pada tahap Decode, sehingga throughput meningkat.',
  },
  {
    id: 'dti-031',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk lima komponen utama sistem komputer secara konseptual?',
    options: [
      'Input device',
      'Central Processing Unit (CPU)',
      'Primary storage / memori utama',
      'Output device',
      'Secondary storage',
    ],
    correctIndices: [0, 1, 2, 3, 4],
    explanation:
      'Kelima komponen pokok sistem komputer adalah Input, CPU (CU & ALU), Primary Storage (RAM/ROM), Secondary Storage (penyimpanan sekunder), dan Output.',
  },
  {
    id: 'dti-032',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk karakteristik evaluasi media penyimpanan (storage)?',
    options: [
      'Kecepatan akses (speed)',
      'Sifat kemudahan hilang data (volatility)',
      'Ketebalan bingkai monitor',
      'Metode akses (serial, random, atau parallel)',
      'Portabilitas (portability) dan kapasitas (capacity)',
    ],
    correctIndices: [0, 1, 3, 4],
    explanation:
      'Lima karakteristik media penyimpanan adalah Speed, Volatility, Access Method, Portability, dan Capacity. Bingkai monitor bukan karakteristik storage.',
  },
  {
    id: 'dti-033',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang merupakan contoh varian RAM yang berkembang pada arsitektur PC?',
    options: ['DRAM', 'EPROM', 'SRAM', 'EDORAM', 'SDRAM'],
    correctIndices: [0, 2, 3, 4],
    explanation:
      'DRAM, SRAM, EDORAM, dan SDRAM adalah varian RAM (memori akses acak yang volatile). EPROM merupakan varian ROM (non-volatile) yang dihapus dengan sinar UV.',
  },

  // =========================================================================
  // TOPIK 3: Sistem Bilangan, Pengkodean & Kapasitas (dti-034 s.d. dti-050, 17 soal)
  // Distribusi: 4 mcq, 8 fill-blank, 2 matching, 2 true-false, 1 multi-select
  // =========================================================================
  {
    id: 'dti-034',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Untuk mengonversi bilangan biner langsung ke bilangan heksadesimal (basis 16), setiap digit heksadesimal dibentuk dari pengelompokan berapa bit biner dari kanan?',
    options: ['2 bit', '3 bit', '4 bit', '8 bit'],
    correctIndex: 2,
    explanation:
      'Karena $16 = 2^4$, maka setiap 1 digit heksadesimal tepat mewakili 4 bit biner. Untuk oktal ($8 = 2^3$) digunakan pengelompokan 3 bit.',
  },
  {
    id: 'dti-035',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt: 'Kode warna heksadesimal web `#00FF00` merepresentasikan warna murni apa?',
    options: ['Merah penuh', 'Hijau penuh', 'Biru penuh', 'Putih'],
    correctIndex: 1,
    explanation:
      'Format warna hex web adalah `#RRGGBB`. Pada `#00FF00`, nilai merah = `00`, hijau = `FF` (255, maksimum), dan biru = `00`, sehingga menghasilkan hijau penuh.',
  },
  {
    id: 'dti-036',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt: 'Berapakah hasil penjumlahan biner $1011_2 + 0110_2$?',
    options: ['$10001_2$', '$1111_2$', '$10010_2$', '$10101_2$'],
    correctIndex: 0,
    explanation:
      'Cek dalam desimal: $1011_2 = 8+2+1 = 11$ dan $0110_2 = 4+2 = 6$. Jumlahnya $11 + 6 = 17_{10}$. Konversi kembali ke biner: $16 + 1 = 10001_2$.',
  },
  {
    id: 'dti-037',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt: 'Hasil konversi bilangan desimal $173_{10}$ ke dalam basis heksadesimal adalah:',
    options: ['$\\text{AD}_{16}$', '$\\text{DA}_{16}$', '$\\text{B3}_{16}$', '$\\text{A9}_{16}$'],
    correctIndex: 0,
    explanation:
      'Bagi $173$ dengan $16$: $173 = 10 \\times 16 + 13$. Dalam heksadesimal, $10 = \\text{A}$ dan $13 = \\text{D}$, sehingga hasilnya $\\text{AD}_{16}$.',
  },
  {
    id: 'dti-038',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Konversikan setiap bilangan biner berikut ke desimal (basis 10).',
    prompt: 'Hitunglah nilai desimal dari bilangan biner berikut: (a) $1001_2$ dan (b) $10011_2$.',
    blanks: [
      {
        label: 'Nilai desimal dari 1001_2',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['9', '9_10'],
        mode: 'number',
      },
      {
        label: 'Nilai desimal dari 10011_2',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['19', '19_10'],
        mode: 'number',
      },
    ],
    explanation:
      '(a) $1001_2 = 1(2^3) + 0(2^2) + 0(2^1) + 1(2^0) = 8 + 1 = 9$. (b) $10011_2 = 1(2^4) + 0 + 0 + 1(2^1) + 1(2^0) = 16 + 2 + 1 = 19$.',
  },
  {
    id: 'dti-039',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Konversikan setiap bilangan biner berikut ke desimal.',
    prompt: 'Hitunglah nilai desimal dari (a) $101_2$ dan (b) $1101_2$.',
    blanks: [
      {
        label: 'Nilai desimal dari 101_2',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['5', '5_10'],
        mode: 'number',
      },
      {
        label: 'Nilai desimal dari 1101_2',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['13', '13_10'],
        mode: 'number',
      },
    ],
    explanation:
      '(a) $101_2 = 4 + 0 + 1 = 5$. (b) $1101_2 = 8 + 4 + 0 + 1 = 13$.',
  },
  {
    id: 'dti-040',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Konversikan setiap bilangan oktal (basis 8) berikut ke desimal.',
    prompt: 'Hitunglah nilai desimal dari (a) $1024_8$ dan (b) $1022_8$.',
    blanks: [
      {
        label: 'Nilai desimal dari 1024_8',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['532', '532_10'],
        mode: 'number',
      },
      {
        label: 'Nilai desimal dari 1022_8',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['530', '530_10'],
        mode: 'number',
      },
    ],
    explanation:
      '(a) $1024_8 = 1(8^3) + 0(8^2) + 2(8^1) + 4(8^0) = 512 + 0 + 16 + 4 = 532$. (b) $1022_8 = 512 + 0 + 16 + 2 = 530$.',
  },
  {
    id: 'dti-041',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Konversikan setiap bilangan oktal berikut ke desimal.',
    prompt: 'Hitunglah nilai desimal dari (a) $45_8$ dan (b) $207_8$.',
    blanks: [
      {
        label: 'Nilai desimal dari 45_8',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['37', '37_10'],
        mode: 'number',
      },
      {
        label: 'Nilai desimal dari 207_8',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['135', '135_10'],
        mode: 'number',
      },
    ],
    explanation:
      '(a) $45_8 = 4(8) + 5 = 32 + 5 = 37$. (b) $207_8 = 2(64) + 0(8) + 7 = 128 + 7 = 135$.',
  },
  {
    id: 'dti-042',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Konversikan bilangan heksadesimal (basis 16) berikut ke desimal.',
    prompt: 'Hitunglah nilai desimal dari (a) $68_{16}$ dan (b) $\\text{F3D4}_{16}$.',
    blanks: [
      {
        label: 'Nilai desimal dari 68_16',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['104', '104_10'],
        mode: 'number',
      },
      {
        label: 'Nilai desimal dari F3D4_16',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['62420', '62.420', '62420_10'],
        mode: 'number',
      },
    ],
    explanation:
      '(a) $68_{16} = 6(16) + 8 = 96 + 8 = 104$. (b) $\\text{F3D4}_{16} = 15(4096) + 3(256) + 13(16) + 4 = 61.440 + 768 + 208 + 4 = 62.420$.',
  },
  {
    id: 'dti-043',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Konversikan bilangan berikut sesuai basis yang diminta.',
    prompt: 'Tentukan: (a) nilai desimal dari $\\text{A45}_{16}$, dan (b) bentuk biner dari $42_{10}$.',
    blanks: [
      {
        label: 'Desimal dari A45_16',
        placeholder: 'Angka desimal',
        acceptedAnswers: ['2629', '2.629', '2629_10'],
        mode: 'number',
      },
      {
        label: 'Biner dari 42_10',
        placeholder: 'Mis. 101010',
        acceptedAnswers: ['101010', '101010_2'],
        mode: 'text',
      },
    ],
    explanation:
      '(a) $\\text{A45}_{16} = 10(256) + 4(16) + 5 = 2560 + 64 + 5 = 2629$. (b) $42 = 32 + 8 + 2 = 101010_2$.',
  },
  {
    id: 'dti-044',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lakukan konversi biner dengan pengelompokan bit.',
    prompt:
      'Gunakan pengelompokan 3 bit untuk mengubah $101110_2$ ke oktal (basis 8), dan pengelompokan 4 bit untuk mengubah $11011010_2$ ke heksadesimal (basis 16).',
    blanks: [
      {
        label: 'Oktal dari 101110_2',
        placeholder: 'Dua digit oktal',
        acceptedAnswers: ['56', '56_8'],
        mode: 'text',
      },
      {
        label: 'Heksadesimal dari 11011010_2',
        placeholder: 'Dua digit hex',
        acceptedAnswers: ['DA', 'da', 'DA_16', 'da_16'],
        mode: 'text',
      },
    ],
    explanation:
      'Untuk oktal: $(101)_2(110)_2 = 56_8$. Untuk heksadesimal: $(1101)_2(1010)_2 = 13\\text{ dan }10 = \\text{DA}_{16}$.',
  },
  {
    id: 'dti-045',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah jumlah bit standar untuk sistem pengkodean karakter berikut.',
    prompt:
      'Standar pengkodean karakter ASCII standar menggunakan ________ bit per karakter, EBCDIC menggunakan ________ bit, dan Unicode (format 16-bit dasar) menggunakan ________ bit.',
    blanks: [
      {
        label: 'Bit ASCII standar',
        placeholder: 'Angka',
        suffix: 'bit',
        acceptedAnswers: ['7'],
        mode: 'number',
      },
      {
        label: 'Bit EBCDIC',
        placeholder: 'Angka',
        suffix: 'bit',
        acceptedAnswers: ['8'],
        mode: 'number',
      },
      {
        label: 'Bit Unicode dasar',
        placeholder: 'Angka',
        suffix: 'bit',
        acceptedAnswers: ['16'],
        mode: 'number',
      },
    ],
    explanation:
      'ASCII standar memakai 7 bit ($2^7 = 128$ karakter), EBCDIC memakai 8 bit ($2^8 = 256$ karakter), dan Unicode dasar (16 bit) mampu mewakili $2^{16} = 65.536$ karakter dari berbagai aksara dunia.',
  },
  {
    id: 'dti-046',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap awalan satuan kapasitas SI di kiri dengan pangkat 10-nya di kanan.',
    prompt: 'Jodohkan tangga kapasitas berbasis SI (basis 10) berikut:',
    pairs: [
      { left: 'Kilobyte (kB)', right: '$10^3$ byte' },
      { left: 'Megabyte (MB)', right: '$10^6$ byte' },
      { left: 'Gigabyte (GB)', right: '$10^9$ byte' },
      { left: 'Terabyte (TB)', right: '$10^{12}$ byte' },
    ],
    explanation:
      'Tangga SI menaikkan eksponen sebesar 3 di tiap jenjang: $\\text{kB} = 10^3$, $\\text{MB} = 10^6$, $\\text{GB} = 10^9$, $\\text{TB} = 10^{12}$.',
  },
  {
    id: 'dti-047',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap awalan satuan kapasitas SI besar di kiri dengan pangkat 10-nya di kanan.',
    prompt: 'Jodohkan jenjang satuan kapasitas data raksasa (SI) berikut:',
    pairs: [
      { left: 'Petabyte (PB)', right: '$10^{15}$ byte' },
      { left: 'Exabyte (EB)', right: '$10^{18}$ byte' },
      { left: 'Zettabyte (ZB)', right: '$10^{21}$ byte' },
      { left: 'Yottabyte (YB)', right: '$10^{24}$ byte' },
    ],
    explanation:
      'Lanjutan tangga SI setelah TB ($10^{12}$) adalah PB ($10^{15}$), EB ($10^{18}$), ZB ($10^{21}$), dan YB ($10^{24}$).',
  },
  {
    id: 'dti-048',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi validitas digit dalam sistem bilangan oktal.',
    statement:
      'Bilangan `289_8` merupakan penulisan bilangan oktal (basis 8) yang valid karena angka 8 dan 9 termasuk dalam digit oktal.',
    correctAnswer: false,
    explanation:
      'Salah. Sistem bilangan oktal (basis 8) hanya menggunakan 8 simbol digit, yaitu `0` sampai `7`. Digit `8` dan `9` tidak valid pada basis 8.',
  },
  {
    id: 'dti-049',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi hasil pengurangan biner $1101_2 - 0110_2$.',
    statement: 'Hasil pengurangan bilangan biner $1101_2 - 0110_2$ sama dengan $0111_2$ (atau $7_{10}$).',
    correctAnswer: true,
    explanation:
      'Benar. $1101_2 = 13_{10}$ dan $0110_2 = 6_{10}$. Selisihnya adalah $13 - 6 = 7_{10}$, yang dalam biner 4-bit ditulis $0111_2$.',
  },
  {
    id: 'dti-050',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah representasi yang setara dengan nilai desimal $255_{10}$?',
    options: [
      '$11111111_2$',
      '$377_8$',
      '$\\text{FF}_{16}$',
      'Komponen maksimum satu kanal warna RGB 8-bit pada web',
      '$100000000_2$',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      '$255_{10} = 2^8 - 1 = 11111111_2 = 377_8 = \\text{FF}_{16}$. Satu kanal warna RGB 8-bit berkisar dari 0 (`00`) sampai 255 (`FF`). Sedangkan $100000000_2$ bernilai $256_{10}$.',
  },
];
