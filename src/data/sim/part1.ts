import type { Question } from '../../types/quiz';

export const simQuestionsPart1: Question[] = [
  // =========================================================================
  // Bab 1: Sistem Informasi dalam Bisnis Global (sim-001 .. sim-020)
  // 6 mcq, 4 true-false, 4 multi-select, 4 matching, 2 ordering
  // =========================================================================
  {
    id: 'sim-001',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan karakteristik perusahaan digital (digital firm).',
    prompt:
      'Sebuah perusahaan ritel multinasional memungkinkan tim desain di Jakarta, pabrik di Vietnam, dan kantor pemasaran di Eropa berkolaborasi menyelesaikan peluncuran produk sepanjang waktu tanpa bergantung pada jam kantor maupun lokasi gedung yang sama. Dua kemampuan perusahaan digital yang tercermin pada skenario tersebut adalah...',
    options: [
      'Outsourcing dan downsizing operasional',
      'Time shifting dan space shifting',
      'Data redundancy dan data independence',
      'Price discrimination dan disintermediation',
    ],
    correctIndex: 1,
    explanation:
      'Perusahaan digital memanfaatkan *time shifting* (bisnis berjalan berkelanjutan di luar batas jam kerja tradisional) dan *space shifting* (pekerjaan dilakukan di lokasi global yang berbeda seakan berada dalam satu tempat).',
  },
  {
    id: 'sim-002',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai hubungan antara sistem informasi dan strategi bisnis.',
    prompt:
      'Ketika perusahaan otomotif seperti Toyota mengintegrasikan jadwal produksi *just-in-time* dengan jaringan digital pemasok, perubahan pada perangkat lunak perencanaan tidak bisa dilakukan tanpa menyesuaikan prosedur kerja pabrik dan aturan kontrak pemasok. Kondisi ini menunjukkan konsep...',
    options: [
      'Saling ketergantungan (*interdependence*) antara organisasi dan teknologi informasi',
      'Pemisahan mutlak antara tampilan logis (*logical view*) dan tampilan fisik data',
      'Dominasi perangkat keras terhadap seluruh struktur budaya perusahaan',
      'Pengalihan seluruh aset komplementer ke pihak penyedia layanan luar',
    ],
    correctIndex: 0,
    explanation:
      'Terdapat saling ketergantungan (*interdependence*) yang erat antara strategi, aturan, serta proses bisnis organisasi dengan perangkat keras, perangkat lunak, basis data, dan telekomunikasi. Perubahan pada salah satu komponen menuntut penyesuaian komponen lainnya.',
  },
  {
    id: 'sim-003',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait enam tujuan strategis sistem informasi.',
    prompt:
      'Jaringan RetailLink milik Wal-Mart secara otomatis menghubungkan titik penjualan di kasir ke sistem pemasok begitu stok barang menipis, sehingga biaya penyimpanan turun dan rak toko tetap terisi. Tujuan strategis utama yang paling menonjol dari penerapan sistem tersebut adalah...',
    visual: {
      kind: 'quote',
      label: 'Kasus Ritel Global',
      text: 'Setiap kali konsumen memindai barang di kasir, data penjualan langsung mengalir ke pemasok agar pengiriman ulang dapat dilakukan tepat waktu sebelum rak kosong.',
      source: 'Adaptasi Kasus RetailLink Wal-Mart',
    },
    options: [
      'Bertahan hidup (*survival*) karena kewajiban regulasi pemerintah semata',
      'Menciptakan produk musik digital baru seperti layanan berlangganan daring',
      'Keunggulan operasional (*operational excellence*) dan kedekatan dengan pemasok',
      'Menggantikan seluruh keputusan manajer puncak dengan algoritma statis',
    ],
    correctIndex: 2,
    explanation:
      'RetailLink menjadi contoh klasik keunggulan operasional (*operational excellence*) karena meningkatkan efisiensi rantai pasok dan menekan biaya, sekaligus memperkuat kedekatan dengan pemasok (*supplier intimacy*) lewat berbagi informasi penjualan secara langsung.',
  },
  {
    id: 'sim-004',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat untuk membedakan data dan informasi.',
    prompt:
      'Manajer cabang supermarket menerima dua dokumen: (1) catatan mentah 12.000 baris pemindaian barcode kasir berisi kode SKU, jumlah, dan jam transaksi; (2) ringkasan mingguan yang menunjukkan bahwa penjualan kopi kemasan naik 35% setiap akhir pekan di wilayah selatan. Pernyataan yang tepat adalah...',
    options: [
      'Dokumen (1) dan (2) sama-sama merupakan informasi siap pakai untuk eksekutif',
      'Dokumen (1) adalah informasi strategis, sedangkan dokumen (2) adalah data mentah',
      'Dokumen (1) adalah data mentah, sedangkan dokumen (2) adalah informasi yang bermakna',
      'Dokumen (1) adalah feedback sistem, sedangkan dokumen (2) adalah input perangkat keras',
    ],
    correctIndex: 2,
    explanation:
      'Data adalah aliran fakta mentah yang belum diolah dan belum bermakna langsung bagi pengambilan keputusan (baris transaksi kasir). Informasi adalah data yang telah diorganisasi dan dibentuk menjadi format yang bermakna dan berguna bagi manusia (ringkasan tren penjualan kopi).',
  },
  {
    id: 'sim-005',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai tiga dimensi sistem informasi.',
    prompt:
      'Pada kasus layanan pengiriman paket UPS, pengemudi dibekali komputer genggam nirkabel (*DIAD*) yang mencatat tanda tangan digital dan rute pengiriman secara *real-time*. Dalam analisis tiga dimensi sistem informasi, kebijakan pelatihan kurir serta standar operasional pelayanan paket termasuk dalam dimensi...',
    options: [
      'Teknologi, karena melibatkan perangkat keras nirkabel',
      'Organisasi, karena berkaitan dengan prosedur operasi standar dan budaya kerja',
      'Infrastruktur jaringan, karena mencakup transmisi sinyal radio',
      'Eksternal, karena berada di luar batas kendali manajemen perusahaan',
    ],
    correctIndex: 1,
    explanation:
      'Tiga dimensi sistem informasi adalah organisasi, manajemen, dan teknologi. Prosedur operasi standar (*standard operating procedures*), struktur hierarki, proses bisnis, serta budaya kerja berada dalam dimensi organisasi.',
  },
  {
    id: 'sim-006',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai konsep aset komplementer (*complementary assets*).',
    prompt:
      'Dua produsen elektronik membeli paket perangkat lunak ERP yang persis sama dengan anggaran investasi TI yang setara. Setelah dua tahun, perusahaan A meraih peningkatan laba 28%, sedangkan perusahaan B justru mengalami penundaan pengiriman. Penjelasan yang paling tepat menurut perspektif aset komplementer adalah...',
    options: [
      'Perusahaan B seharusnya membeli lebih banyak monitor beresolusi tinggi agar perangkat lunak berjalan otomatis',
      'Aset komplementer hanya berupa infrastruktur jalan raya dan regulasi pemerintah sehingga tidak bisa dikelola perusahaan',
      'Investasi teknologi informasi selalu memberikan imbal hasil yang identik bagi setiap pembeli perangkat lunak berlisensi',
      'Perusahaan A mendanai lebih banyak aset komplementer seperti budaya kolaboratif, desain ulang proses bisnis, dan dukungan manajemen puncak',
    ],
    correctIndex: 3,
    explanation:
      'Teknologi informasi sendiri jarang menghasilkan imbal hasil tinggi tanpa *complementary assets* (aset pendukung) di bidang organisasional dan manajerial, seperti model bisnis yang tepat, proses bisnis yang efisien, budaya kerja kolaboratif, desentralisasi wewenang, dan program pelatihan.',
  },
  {
    id: 'sim-007',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Nilai perbandingan antara *computer literacy* dan *information systems literacy*.',
    statement:
      'Literasi sistem informasi (*information systems literacy*) identik dengan literasi komputer (*computer literacy*) karena keduanya hanya menekankan kemampuan teknis pemrograman dan pengoperasian perangkat keras.',
    correctAnswer: false,
    explanation:
      'Salah. *Computer literacy* berfokus pada pemahaman teknologi informasi secara teknis, sedangkan *information systems literacy* lebih luas karena mencakup pemahaman dimensi organisasi, manajemen, serta teknologi sekaligus dalam penerapan sistem informasi.',
  },
  {
    id: 'sim-008',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi contoh tujuan strategis *survival* (bertahan hidup) dalam investasi SI.',
    statement:
      'Ketika bank lain mewajibkan penyediaan layanan ATM dan aturan pemerintah mengharuskan pelaporan transaksi secara digital, investasi sistem informasi yang dilakukan bank untuk memenuhi tuntutan tersebut tergolong tujuan strategis *survival* (bertahan hidup).',
    correctAnswer: true,
    explanation:
      'Benar. Tujuan strategis *survival* terjadi ketika perusahaan berinvestasi pada sistem informasi karena keharusan industri (misalnya mengikuti standar ATM seperti kasus awal Citibank) atau kewajiban mematuhi regulasi pemerintah.',
  },
  {
    id: 'sim-009',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Tinjau peran *feedback* (umpan balik) dalam aktivitas dasar sistem informasi.',
    statement:
      'Pada sistem informasi terkomputerisasi modern, komponen *feedback* bersifat opsional dan dapat dihilangkan karena aktivitas *input* dan *processing* selalu bebas dari kesalahan data.',
    correctAnswer: false,
    explanation:
      'Salah. *Feedback* adalah keluaran (*output*) yang dikembalikan kepada pihak terkait di organisasi untuk membantu mengevaluasi atau mengoreksi tahap *input*. Tanpa umpan balik, kesalahan data maupun ketidaksesuaian proses tidak terdeteksi.',
  },
  {
    id: 'sim-010',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Analisis prinsip utama *perspektif sosioteknis* dalam perancangan sistem informasi.',
    statement:
      'Dalam perspektif sosioteknis, kinerja optimal organisasi dicapai dengan mengoptimalkan sistem teknis dan sistem sosial secara bersamaan, bukan sekadar memaksimalkan kecanggihan perangkat keras dan perangkat lunak.',
    correctAnswer: true,
    explanation:
      'Benar. Perspektif sosioteknis menekankan penyesuaian timbal balik antara teknologi dan organisasi agar keduanya saling menguatkan sehingga menghasilkan kinerja perusahaan yang optimal.',
  },
  {
    id: 'sim-011',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA pernyataan yang benar mengenai ciri perusahaan digital (*digital firm*).',
    prompt: 'Manakah karakteristik yang membedakan sebuah *digital firm* dari perusahaan konvensional?',
    options: [
      'Hampir seluruh hubungan bisnis penting dengan pelanggan, pemasok, dan karyawan dimediasi secara digital',
      'Seluruh keputusan manajemen wajib diambil secara luring menggunakan berkas kertas bertanda tangan basah',
      'Proses bisnis inti dijalankan melalui jaringan digital yang dapat menembus batas waktu (*time shifting*)',
      'Aset perusahaan utama seperti kekayaan intelektual dan data keuangan dikelola melalui sarana digital lintas lokasi (*space shifting*)',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Perusahaan digital memediasi hubungan bisnis krusial secara digital, mengelola aset korporasi utama secara elektronik, serta mampu melakukan *time shifting* dan *space shifting* sehingga beroperasi jauh lebih fleksibel daripada perusahaan tradisional.',
  },
  {
    id: 'sim-012',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang menggambarkan *Business Information Value Chain*.',
    prompt: 'Dalam perspektif bisnis atas sistem informasi, elemen manakah yang menjadi bagian dari *business information value chain*?',
    options: [
      'Data mentah dikumpulkan secara sistematis lalu ditransformasikan menjadi informasi bernilai',
      'Informasi disalurkan melalui proses bisnis dan keputusan manajerial untuk menciptakan nilai ekonomi',
      'Perangkat keras komputer dibeli semata-mata sebagai simbol prestise gedung tanpa mengubah proses kerja',
      'Penerapan sistem informasi diarahkan untuk meningkatkan profitabilitas dan posisi strategis perusahaan',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Pada *business information value chain*, data mentah dikumpulkan, diubah melalui berbagai tahapan nilai tambah (pengorganisasian, manajemen, teknologi), lalu digunakan dalam proses bisnis dan pengambilan keputusan untuk meningkatkan profitabilitas serta keunggulan strategis.',
  },
  {
    id: 'sim-013',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA yang termasuk aset komplementer organisasional dan manajerial.',
    prompt: 'Manakah yang merupakan contoh aset komplementer (*complementary assets*) organisasional maupun manajerial yang dibutuhkan agar investasi TI optimal?',
    options: [
      'Jaringan jalan tol nasional dan regulasi hak cipta internasional',
      'Budaya organisasi yang menghargai efisiensi dan efektivitas kerja',
      'Dukungan kuat manajemen senior terhadap investasi teknologi dan perubahan kerja',
      'Desentralisasi wewenang serta program pelatihan tim kolaboratif',
    ],
    correctIndices: [1, 2, 3],
    explanation:
      'Budaya kerja yang mendukung efisiensi, dukungan manajemen senior, desentralisasi wewenang, dan pelatihan tim adalah aset komplementer organisasional dan manajerial. Jalan tol dan regulasi pemerintah merupakan aset komplementer sosial (*social assets*), bukan internal organisasi/manajerial.',
  },
  {
    id: 'sim-014',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA disiplin ilmu yang menjadi bagian dari pendekatan perilaku (*behavioral approach*) terhadap sistem informasi.',
    prompt: 'Berbeda dari pendekatan teknis yang berfokus pada model matematis dan kapabilitas perangkat lunak, disiplin manakah yang termasuk dalam pendekatan perilaku?',
    options: [
      'Psikologi, misalnya bagaimana pengambil keputusan mempersepsikan dan memakai informasi formal',
      'Ilmu komputer, yang mengembangkan teori komputabilitas dan metode penyimpanan data',
      'Sosiologi, yang mengkaji dampak sistem informasi terhadap kelompok dan struktur organisasi',
      'Riset operasi, yang mengoptimalkan jadwal persediaan melalui pemodelan matematika',
    ],
    correctIndices: [0, 2],
    explanation:
      'Pendekatan perilaku mencakup sosiologi, psikologi, dan ekonomi yang menyoroti bagaimana sistem informasi memengaruhi perilaku individu, kelompok, serta desain organisasi. Ilmu komputer dan riset operasi termasuk dalam pendekatan teknis.',
  },
  {
    id: 'sim-015',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan tujuan strategis sistem informasi di kolom kiri dengan contoh kasus bisnis yang paling sesuai di kolom kanan.',
    prompt: 'Hubungkan keempat tujuan strategis berikut dengan ilustrasi penerapannya di dunia bisnis.',
    pairs: [
      { left: 'Operational Excellence', right: 'Wal-Mart menghubungkan penjualan kasir langsung ke pemasok via RetailLink agar efisiensi tinggi' },
      { left: 'New Products, Services & Business Models', right: 'Netflix dan layanan streaming mengubah cara distribusi hiburan ke model digital berlangganan' },
      { left: 'Customer & Supplier Intimacy', right: 'Hotel mencatat preferensi suhu kamar dan bantal tamu untuk personalisasi kunjungan berikutnya' },
      { left: 'Improved Decision Making', right: 'Verizon memakai dasbor digital berbasis web agar manajer melihat kinerja jaringan secara real-time' },
    ],
    explanation:
      'Wal-Mart (efisiensi operasional), Netflix (model bisnis baru), hotel penyimpan preferensi tamu (kedekatan pelanggan), dan Verizon dengan dasbor *real-time* (peningkatan pengambilan keputusan) masing-masing merepresentasikan tujuan strategis SI yang berbeda.',
  },
  {
    id: 'sim-016',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan aktivitas dasar sistem informasi di kolom kiri dengan contoh kejadian di toko buku daring.',
    prompt: 'Cocokkan komponen aktivitas SI berikut dengan contoh aktivitas operasional yang tepat.',
    pairs: [
      { left: 'Input', right: 'Menangkap data judul buku, jumlah pesanan, dan alamat pengiriman dari pelanggan' },
      { left: 'Processing', right: 'Menghitung total tagihan, pajak, dan memperbarui sisa stok di gudang' },
      { left: 'Output', right: 'Menampilkan faktur digital dan laporan tren buku terlaris mingguan bagi manajer' },
      { left: 'Feedback', right: 'Notifikasi kesalahan kode pos dari kurir agar tim admin memperbaiki data input pelanggan' },
    ],
    explanation:
      'Sistem informasi terdiri atas tiga aktivitas inti (*input*, *processing*, *output*) yang dilengkapi mekanisme *feedback* untuk mengevaluasi dan mengoreksi tahap masukan.',
  },
  {
    id: 'sim-017',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan elemen dalam dimensi SI dan perusahaan digital di kolom kiri dengan definisinya.',
    prompt: 'Hubungkan setiap istilah dengan deskripsi konseptual yang paling tepat.',
    pairs: [
      { left: 'Dimensi Organisasi', right: 'Hierarki wewenang, spesialisasi fungsional, prosedur kerja, dan budaya perusahaan' },
      { left: 'Dimensi Manajemen', right: 'Merumuskan strategi bisnis, mengalokasikan sumber daya, dan mengoordinasikan kerja tim' },
      { left: 'Dimensi Teknologi', right: 'Perangkat keras, perangkat lunak, manajemen data, serta jaringan telekomunikasi' },
      { left: 'Space Shifting', right: 'Menjalankan pekerjaan lintas kota atau negara secara terpadu seakan dalam satu kantor' },
    ],
    explanation:
      'Pemahaman SI yang utuh membutuhkan keterpaduan dimensi organisasi, manajemen, dan teknologi, sementara *space shifting* memungkinkan kolaborasi lintas batas geografis.',
  },
  {
    id: 'sim-018',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan kategori aset komplementer dan investasi TI di kolom kiri dengan contoh konkretnya.',
    prompt: 'Identifikasi kelompok aset pendukung (atau bukan aset komplementer) pada tabel pasangan berikut.',
    pairs: [
      { left: 'Aset Komplementer Organisasional', right: 'Proses bisnis efisien dan struktur wewenang yang terdesentralisasi' },
      { left: 'Aset Komplementer Manajerial', right: 'Insentif inovasi manajemen serta program pelatihan karyawan' },
      { left: 'Aset Komplementer Sosial', right: 'Infrastruktur Internet publik, regulasi hukum, dan standar teknologi nasional' },
      { left: 'Investasi Teknologi Inti (Bukan Aset Komplementer)', right: 'Pembelian unit server, lisensi basis data, dan kabel jaringan kantor' },
    ],
    explanation:
      'Aset komplementer terbagi menjadi tiga kategori: organisasional (proses bisnis, budaya), manajerial (dukungan eksekutif, insentif, pelatihan), dan sosial (infrastruktur Internet, sistem pendidikan, regulasi). Server dan lisensi adalah investasi teknologi inti itu sendiri.',
  },
  {
    id: 'sim-019',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susun urutan siklus aktivitas dasar sistem informasi mulai dari penangkapan data mentah hingga perbaikan masukan.',
    prompt: 'Urutkan tahapan siklus sistem informasi berikut dari posisi #1 hingga #4.',
    items: [
      'Input: mengumpulkan atau menangkap data mentah dari transaksi organisasi maupun lingkungan luar',
      'Processing: mengonversi, menghitung, dan mengorganisasi data mentah menjadi bentuk bermakna',
      'Output: menyalurkan informasi hasil olahan kepada manajer atau proses bisnis terkait',
      'Feedback: mengembalikan evaluasi hasil keluaran untuk mengoreksi atau menyempurnakan input berikutnya',
    ],
    explanation:
      'Siklus dasar sistem informasi berjalan berurutan: *input* -> *processing* -> *output*, lalu *feedback* menutup siklus untuk mengoreksi kualitas masukan.',
  },
  {
    id: 'sim-020',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun alur *Business Information Value Chain* mulai dari bahan baku data hingga dampak strategis perusahaan.',
    prompt: 'Urutkan tahapan penciptaan nilai melalui sistem informasi berikut dari langkah #1 sampai #4.',
    items: [
      'Pengumpulan dan penyimpanan data mentah dari aktivitas bisnis harian',
      'Transformasi data melalui integrasi teknologi, manajemen, dan struktur organisasi',
      'Pemanfaatan informasi dalam proses bisnis dan pengambilan keputusan manajerial',
      'Peningkatan nilai ekonomi perusahaan, profitabilitas, dan posisi strategis',
    ],
    explanation:
      'Dalam *business information value chain*, nilai dibangun bertahap dari data mentah, diolah oleh tiga dimensi SI, dimanfaatkan dalam keputusan dan proses bisnis, hingga bermuara pada peningkatan profitabilitas dan posisi strategis.',
  },

  // =========================================================================
  // Bab 4: Isu Etika & Sosial Sistem Informasi (sim-021 .. sim-040)
  // 6 mcq, 4 true-false, 4 multi-select, 4 matching, 2 ordering
  // =========================================================================
  {
    id: 'sim-021',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan metafora model "batu di kolam tenang".',
    prompt:
      'Analogi "batu yang dilemparkan ke kolam tenang" menjelaskan dampak kemunculan teknologi informasi baru terhadap kehidupan bermasyarakat. Makna utama dari gelombang riak yang menyebar dalam model tersebut adalah...',
    options: [
      'Inovasi TI memicu isu etika baru yang menciptakan situasi belum diatur hukum, sehingga memunculkan tekanan sosial dan politik sebelum regulasi terbentuk',
      'Teknologi informasi hanya memengaruhi departemen TI tanpa menyentuh hukum atau norma sosial',
      'Peraturan hukum selalu selesai disahkan terlebih dahulu sebelum sebuah teknologi informasi diciptakan',
      'Dampak etika teknologi akan langsung hilang begitu perangkat lunak diperbarui ke versi terbaru',
    ],
    correctIndex: 0,
    explanation:
      'Model "batu di kolam tenang" menggambarkan bagaimana teknologi informasi menciptakan riak perubahan pada isu sosial, politik, dan etika. Saat teknologi berkembang lebih cepat daripada aturan lama, masyarakat menghadapi dilema baru sebelum regulasi hukum mengejar.',
  },
  {
    id: 'sim-022',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat untuk membedakan konsep *responsibility*, *accountability*, *liability*, dan *due process*.',
    prompt:
      'Sebuah perusahaan *fintech* mengalami kebocoran data nasabah. Pengadilan menetapkan perusahaan wajib membayar ganti rugi finansial, tetapi direktur operasional diberi kesempatan mengajukan banding dan membuktikan bahwa prosedur keamanan yang ada telah diikuti sesuai undang-undang. Hak direktur untuk meninjau ulang keputusan melalui mekanisme hukum yang adil disebut...',
    options: [
      'Responsibility (tanggung jawab moral pribadi)',
      'Accountability (akuntabilitas struktural)',
      'Liability (kewajiban hukum ganti rugi)',
      'Due process (proses hukum yang adil)',
    ],
    correctIndex: 3,
    explanation:
      '*Due process* adalah proses yang menjamin hukum diketahui dan dipahami dengan jelas, serta memberi hak kepada pihak yang terdampak untuk mengajukan banding kepada otoritas lebih tinggi agar aturan diterapkan secara tepat dan adil.',
  },
  {
    id: 'sim-023',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai tren teknologi pemicu isu etika (*Profiling* & *NORA*).',
    prompt:
      'Sebuah jaringan perbankan dan hotel menggabungkan rekaman transaksi kartu kredit, nomor telepon darurat, catatan panggilan, dan daftar karyawan untuk mendeteksi kemungkinan kolusi penipuan yang sebelumnya tidak terlihat dari masing-masing basis data secara terpisah. Teknologi analisis data tersebut dikenal sebagai...',
    options: [
      'Digital rights management (DRM)',
      'Nonobvious Relationship Awareness (NORA)',
      'Virtual private networking (VPN)',
      'Dynamic pricing engine',
    ],
    correctIndex: 1,
    explanation:
      '*NORA* (*Nonobvious Relationship Awareness*) mengambil informasi dari berbagai sumber terpisah (seperti daftar karyawan, catatan telepon, dan data transaksi) lalu mengaitkannya untuk menemukan hubungan tersembunyi yang tidak tampak secara kasatmata.',
  },
  {
    id: 'sim-024',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat dalam penerapan enam prinsip etika.',
    prompt:
      'Sebuah tim pengembang aplikasi dihadapkan pada dua opsi enkripsi data pengguna. Opsi A menjanjikan biaya rendah tetapi berisiko sedang mengalami kebocoran besar, sedangkan opsi B berbiaya lebih tinggi tetapi memiliki potensi kerugian paling kecil jika terjadi kegagalan. Jika tim memilih opsi B karena mengutamakan tindakan dengan potensi kerusakan terendah, prinsip etika yang digunakan adalah...',
    options: [
      'Utilitarian Principle (Prinsip Utilitarian)',
      'No Free Lunch Rule (Prinsip Tidak Ada Makan Siang Gratis)',
      'Risk Aversion Principle (Prinsip Penghindaran Risiko)',
      'Golden Rule (Aturan Emas)',
    ],
    correctIndex: 2,
    explanation:
      '*Risk Aversion Principle* menganjurkan agar kita mengambil tindakan yang menghasilkan potensi kerugian paling kecil atau biaya terendah apabila suatu risiko besar terjadi.',
  },
  {
    id: 'sim-025',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbandingan regulasi privasi Uni Eropa dan Amerika Serikat.',
    prompt:
      'Perusahaan e-commerce asal Asia ingin membuka layanan di Eropa dan Amerika Serikat. Perbedaan fundamental aturan privasi konsumen di kedua wilayah tersebut adalah...',
    options: [
      'Uni Eropa menganut pendekatan *opt-out* longgar, sedangkan AS melarang seluruh pengumpulan data tanpa izin tertulis',
      'Baik Uni Eropa maupun AS melarang total penggunaan cookie pada situs belanja daring',
      'Amerika Serikat mewajibkan semua situs memiliki komisioner perlindungan data pemerintah pusat sebelum beroperasi',
      'Uni Eropa mewajibkan *informed consent* ketat (*opt-in*) sebelum data dikumpulkan, sedangkan AS lebih banyak mengandalkan pengaturan industri dan mekanisme *opt-out* sektoral',
    ],
    correctIndex: 3,
    explanation:
      'Regulasi perlindungan data di Uni Eropa jauh lebih ketat dengan prinsip *informed consent* (*opt-in*), sehingga organisasi tidak boleh mengumpulkan atau memproses data pribadi tanpa persetujuan eksplisit konsumen. Sebaliknya, pendekatan di AS bersifat sektoral dan banyak mengandalkan *self-regulation* serta model *opt-out*.',
  },
  {
    id: 'sim-026',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait tiga sumber utama kegagalan sistem.',
    prompt:
      'Sebuah rumah sakit mengalami kesalahan penjadwalan obat bukan karena server rusak atau kode aplikasi gagal berjalan, melainkan karena staf administrasi salah mengetik kode dosis pasien saat pendaftaran. Berdasarkan kajian kualitas sistem, penyebab gangguan sistem informasi yang paling umum terjadi di dunia nyata adalah...',
    options: [
      'Kerusakan fisik kabel serat optik lintas benua',
      'Bug tersembunyi pada sistem operasi perangkat lunak',
      'Kualitas data *input* yang buruk (*poor input data quality*)',
      'Keterbatasan kecepatan prosesor kartu grafis server',
    ],
    correctIndex: 2,
    explanation:
      'Tiga sumber utama kinerja sistem yang buruk adalah *software bugs/errors*, kegagalan perangkat keras/fasilitas, dan kualitas data *input* yang buruk. Dari ketiganya, data *input* yang buruk merupakan penyebab gangguan sistem bisnis yang paling sering terjadi.',
  },
  {
    id: 'sim-027',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi ruang lingkup *Digital Millennium Copyright Act* (*DMCA*).',
    statement:
      '*Digital Millennium Copyright Act* (*DMCA*) melarang dan memidanakan tindakan menghindari teknologi perlindungan hak cipta serta melarang pembuatan atau distribusi alat untuk membobol proteksi karya digital tersebut.',
    correctAnswer: true,
    explanation:
      'Benar. DMCA menyesuaikan perlindungan hak cipta di era Internet dengan menjadikan penghindaran kontrol akses berbasis teknologi (seperti pembobolan enkripsi media digital) sebagai pelanggaran hukum.',
  },
  {
    id: 'sim-028',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Periksa perbedaan antara hak paten (*patent*) dan hak cipta (*copyright*).',
    statement:
      'Hak paten (*patent*) secara otomatis melindungi ekspresi kode sumber perangkat lunak tanpa perlu pendaftaran selama 70 tahun setelah pemrogramnya wafat.',
    correctAnswer: false,
    explanation:
      'Salah. Deskripsi tersebut adalah karakteristik *copyright* (hak cipta). Sebaliknya, *patent* (paten) harus didaftarkan, melindungi ide/penemuan fungsional di balik suatu karya (bukan sekadar ekspresi), dan memberikan hak monopoli terbatas sekitar 20 tahun.',
  },
  {
    id: 'sim-029',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Tinjau sifat teknis *super cookies* dibandingkan *cookies* standar.',
    statement:
      '*Super cookies* (seperti *Flash cookies*) lebih sulit dideteksi dan dihapus dibandingkan *cookies* peramban standar karena dapat tersimpan di luar folder *cookie* reguler dan memulihkan kembali *cookies* yang telah dihapus pengguna.',
    correctAnswer: true,
    explanation:
      'Benar. *Super cookies* menggunakan kapasitas penyimpanan lebih besar serta diletakkan terpisah dari pengelolaan *cookies* peramban biasa, sehingga dapat mereplikasi ulang (*respawn*) *cookies* yang sudah dibersihkan pengguna.',
  },
  {
    id: 'sim-030',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Bandingkan definisi *computer crime* dan *computer abuse*.',
    statement:
      '*Computer abuse* merupakan pelanggaran hukum pidana berat yang otomatis dipenjara, sedangkan *computer crime* hanyalah perilaku tidak sopan seperti mengirim *spam* yang belum melanggar hukum.',
    correctAnswer: false,
    explanation:
      'Salah, kedua istilah tersebut terbalik. *Computer crime* adalah tindakan ilegal melalui komputer (seperti pembobolan rekening atau pencurian data), sedangkan *computer abuse* adalah tindakan tidak etis melalui komputer yang belum tentu melanggar hukum secara langsung (seperti *spamming* iklan).',
  },
  {
    id: 'sim-031',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA yang termasuk dalam lima dimensi moral era informasi.',
    prompt: 'Manakah di antara berikut ini yang merupakan dimensi moral utama yang dipicu oleh sistem informasi?',
    options: [
      'Hak dan kewajiban informasi (*Information rights and obligations*)',
      'Hak dan kewajiban kepemilikan (*Property rights and obligations*)',
      'Optimasi ukuran layar perangkat seluler (*Mobile screen resolution*)',
      'Kualitas sistem (*System quality*) dan kualitas hidup (*Quality of life*)',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Lima dimensi moral era informasi mencakup: hak dan kewajiban informasi, hak dan kewajiban kepemilikan, akuntabilitas dan kontrol (*accountability and control*), kualitas sistem, serta kualitas hidup.',
  },
  {
    id: 'sim-032',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA prinsip yang termasuk dalam *Fair Information Practices* (*FIP*).',
    prompt: 'Manakah prinsip perlindungan privasi konsumen yang dirumuskan dalam *Fair Information Practices* (*FIP*) FTC?',
    options: [
      'Pemberitahuan/Kesadaran (*Notice/Awareness*) sebelum informasi dikumpulkan',
      'Kewajiban menjual data pelanggan kepada pialang informasi tanpa pemberitahuan',
      'Pilihan/Persetujuan (*Choice/Consent*) atas bagaimana informasi pribadi digunakan',
      'Akses/Partisipasi (*Access/Participation*) dan Keamanan (*Security*) atas catatan data pribadi',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Lima prinsip FIP meliputi: *Notice/Awareness*, *Choice/Consent*, *Access/Participation*, *Security*, dan *Enforcement* (penegakan aturan). Menjual data diam-diam jelas bertentangan dengan prinsip FIP.',
  },
  {
    id: 'sim-033',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA teknologi yang sering digunakan untuk pelacakan pengguna daring dan *behavioral targeting*.',
    prompt: 'Teknologi manakah yang memungkinkan perusahaan memantau kebiasaan penjelajahan pengguna di Internet untuk menampilkan iklan tertarget?',
    options: [
      '*Cookies* yang menyimpan pengenal kunjungan pengguna di peramban',
      '*Web beacons* (grafik mungil tak terlihat di situs web atau email)',
      '*Spyware* yang merekam aktivitas serta mengirimnya kembali secara diam-diam',
      'Kabel jaringan *fiber optic* bawah laut',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      '*Cookies*, *web beacons* (*web bugs*), dan *spyware* adalah alat pelacak yang dapat memetakan perilaku pengguna web untuk *behavioral targeting*. Kabel serat optik semata-mata adalah media transmisi data fisik.',
  },
  {
    id: 'sim-034',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA risiko kesehatan fisik maupun psikologis akibat penggunaan komputer secara berlebihan.',
    prompt: 'Dalam dimensi kualitas hidup (*quality of life*), manakah gangguan kesehatan yang secara langsung terkait dengan paparan kerja komputer jangka panjang?',
    options: [
      'Kesenjangan digital (*Digital divide*) antara kelompok kaya dan miskin',
      '*Repetitive Stress Injury* (*RSI*), misalnya *carpal tunnel syndrome* pada pergelangan tangan',
      '*Computer Vision Syndrome* (*CVS*), berupa kelelahan mata akibat menatap layar terus-menerus',
      '*Technostress*, yaitu stres kerja karena kewalahan oleh tuntutan konektivitas konstan',
    ],
    correctIndices: [1, 2, 3],
    explanation:
      'RSI, CVS, dan *technostress* adalah gangguan kesehatan fisik maupun mental yang diakibatkan pemakaian komputer berlebihan. Kesenjangan digital (*digital divide*) merupakan isu sosial pemerataan akses, bukan gangguan kesehatan individu.',
  },
  {
    id: 'sim-035',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan konsep tanggung jawab etika dan hukum di kolom kiri dengan skenario penerapannya di kolom kanan.',
    prompt: 'Hubungkan keempat istilah kunci akuntabilitas sistem informasi berikut dengan deskripsi yang sesuai.',
    pairs: [
      { left: 'Responsibility', right: 'Karyawan menerima konsekuensi moral atas keputusan pribadi yang diambilnya' },
      { left: 'Accountability', right: 'Struktur organisasi menetapkan dengan jelas manajer mana yang memikul tanggung jawab atas suatu sistem' },
      { left: 'Liability', right: 'Aturan hukum mewajibkan perusahaan memberi ganti rugi atas kerugian yang ditimbulkan sistemnya' },
      { left: 'Due Process', right: 'Tersangka pelanggaran diberi hak banding melalui mekanisme hukum yang transparan dan adil' },
    ],
    explanation:
      '*Responsibility* bersifat pribadi/moral, *accountability* menentukan siapa yang harus mempertanggungjawabkan suatu tindakan dalam sistem sosial, *liability* mengatur kewajiban ganti rugi legal, dan *due process* menjamin penerapan hukum secara adil.',
  },
  {
    id: 'sim-036',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan prinsip etika di kolom kiri dengan logika uji keputusan yang sesuai di kolom kanan.',
    prompt: 'Cocokkan keempat prinsip etika klasik berikut dengan rumusan tindakan moralnya.',
    pairs: [
      { left: 'Golden Rule', right: 'Perlakukan orang lain sebagaimana Anda sendiri ingin diperlakukan' },
      { left: 'Universalizability', right: 'Jika suatu tindakan tidak pantas dilakukan oleh semua orang, tindakan itu tidak pantas bagi siapa pun' },
      { left: 'Slippery Slope', right: 'Hindari tindakan yang tidak dapat diulang secara berkesinambungan karena lama-lama menimbulkan dampak destruktif' },
      { left: 'No Free Lunch Rule', right: 'Anggap semua benda berwujud maupun tak berwujud dimiliki pihak lain kecuali dinyatakan bebas pakai' },
    ],
    explanation:
      'Keenam prinsip etika (termasuk *Utilitarian* dan *Risk Aversion*) menjadi kerangka analitis terstruktur untuk mengevaluasi dilema bisnis ketika peraturan hukum belum jelas.',
  },
  {
    id: 'sim-037',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan instrumen perlindungan kekayaan intelektual di kolom kiri dengan objek yang dilindunginya.',
    prompt: 'Hubungkan keempat bentuk perlindungan hukum kekayaan intelektual di era digital berikut.',
    pairs: [
      { left: 'Trade Secret (Rahasia Dagang)', right: 'Formula bisnis, resep, atau algoritma internal yang dijaga kerahasiaannya dan tidak dipublikasikan' },
      { left: 'Copyright (Hak Cipta)', right: 'Ekspresi asli suatu karya seperti kode program, artikel, dan lagu terhadap penyalinan tanpa izin' },
      { left: 'Patent (Paten)', right: 'Hak monopoli terbatas atas ide baru, proses teknis, atau penemuan fungsional yang didaftarkan' },
      { left: 'DMCA', right: 'Undang-undang yang melarang pembobolan sistem enkripsi atau kontrol akses karya digital berhak cipta' },
    ],
    explanation:
      '*Trade secret* melindungi informasi rahasia bernilai bisnis, *copyright* melindungi bentuk ekspresi karya, *patent* melindungi ide/invensi baru, dan *DMCA* memperluas penegakan terhadap pengelakan proteksi digital.',
  },
  {
    id: 'sim-038',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan istilah teknologi pelacakan dan isu kualitas hidup di kolom kiri dengan penjelasan yang benar.',
    prompt: 'Cocokkan setiap istilah dengan karakteristik utamanya.',
    pairs: [
      { left: 'Web Beacon', right: 'Objek grafik mungil yang disematkan pada email atau halaman web untuk mencatat perilaku akses pengguna' },
      { left: 'RSI (Repetitive Stress Injury)', right: 'Cedera otot, saraf, atau tendon akibat gerakan mengetik dan klik berulang dalam waktu lama' },
      { left: 'CVS (Computer Vision Syndrome)', right: 'Gangguan mata tegang dan kering akibat menatap layar monitor berkepanjangan' },
      { left: 'Technostress', right: 'Tekanan psikologis akibat dorongan konektivitas konstan dan ketidakmampuan memutus arus informasi' },
    ],
    explanation:
      '*Web beacon* adalah alat pelacak daring, sementara RSI, CVS, dan *technostress* merupakan risiko kesehatan kerja utama dalam topik dampak komputer terhadap kualitas hidup.',
  },
  {
    id: 'sim-039',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun lima langkah analisis etika dalam urutan yang tepat saat perusahaan menghadapi dilema data pribadi.',
    prompt: 'Urutkan langkah-langkah analisis etika berikut dari posisi #1 hingga #5.',
    items: [
      'Identifikasi dan jelaskan fakta-fakta kasus secara akurat',
      'Definisikan konflik atau dilema yang muncul serta identifikasi nilai-nilai luhur yang terlibat',
      'Identifikasi seluruh pemangku kepentingan (*stakeholders*) yang terdampak',
      'Identifikasi pilihan tindakan yang masuk akal (*options*) untuk diambil',
      'Identifikasi potensi konsekuensi dari setiap pilihan sebelum menetapkan keputusan',
    ],
    explanation:
      'Analisis etika yang sistematis selalu diawali fakta objektif, diikuti perumusan dilema nilai, pemetaan pemangku kepentingan, penyusunan alternatif tindakan, dan evaluasi konsekuensi potensial.',
  },
  {
    id: 'sim-040',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susun gelombang dampak teknologi informasi dalam model "batu di kolam tenang" dari pemicu awal hingga respons hukum.',
    prompt: 'Urutkan rangkaian riak dampak perubahan berikut dari #1 (pusat) ke #4 (lapisan terluar).',
    items: [
      'Munculnya inovasi teknologi informasi baru di tengah organisasi',
      'Timbulnya isu etika individu dan pergeseran norma perilaku yang belum diatur jelas',
      'Meningkatnya perubahan dinamika sosial serta tekanan politik di masyarakat',
      'Terbentuknya respons regulasi dan penegakan hukum baru oleh pemerintah',
    ],
    explanation:
      'Seperti riak air di kolam tenang, inovasi TI terlebih dahulu menantang etika individu dan norma lama, lalu memicu diskursus sosial-politik sebelum bermuara pada lahirnya regulasi hukum.',
  },

  // =========================================================================
  // Bab 5: Infrastruktur TI & Teknologi Baru - Bagian 1 (sim-041 .. sim-050)
  // Bagian 1 berisi: 3 mcq, 2 true-false, 2 multi-select, 2 matching, 1 ordering
  // =========================================================================
  {
    id: 'sim-041',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai lima era evolusi infrastruktur TI.',
    prompt:
      'Sebuah perusahaan membagi beban komputasi ke beberapa lapisan (*N-tier*): komputer desktop karyawan mengirim permintaan lewat jaringan lokal ke server web, lalu diteruskan ke server aplikasi dan server basis data terpisah. Arsitektur ini mencerminkan era evolusi infrastruktur TI yaitu...',
    options: [
      'Client/Server Computing (*N-tier*)',
      'General-Purpose Mainframe dan Minicomputer',
      'Personal Computer tunggal tanpa jaringan',
      'Cloud dan Mobile Computing murni',
    ],
    correctIndex: 0,
    explanation:
      'Era *Client/Server* membagi pemrosesan antara komputer klien dan server khusus (sering dalam arsitektur berlapis atau *multi-tier/N-tier* seperti *web server*, *application server*, dan *database server*) sehingga lebih skalabel dibanding komputer tunggal.',
  },
  {
    id: 'sim-042',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai pendorong ekonomi dan teknologi infrastruktur TI.',
    prompt:
      'Sebuah platform pesan instan menghadapi biaya tetap awal untuk membangun server, namun setiap kali satu juta pengguna baru bergabung, nilai manfaat jaringan bagi seluruh pengguna melonjak jauh lebih cepat dibanding biaya penambahan kapasitas per pengguna. Prinsip ekonomi teknologi ini disebut...',
    options: [
      'Total Cost of Ownership (TCO)',
      'Network economics (ekonomi jaringan)',
      'Data cleansing lifecycle',
      'Program-data dependence',
    ],
    correctIndex: 1,
    explanation:
      'Dalam *network economics*, nilai sebuah jaringan bertambah secara eksponensial seiring bertambahnya anggota yang terhubung, sementara biaya marginal penambahan satu anggota baru mendekati nol.',
  },
  {
    id: 'sim-043',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan studi kasus integrasi sistem warisan (*legacy system*).',
    prompt:
      'Pada kasus perusahaan penyewaan mobil Dollar Rent A Car, manajemen ingin menghubungkan sistem pemesanan lama berbasis mainframe dengan situs web mitra maskapai agar harga dan ketersediaan mobil tampil otomatis tanpa menulis ulang sistem inti. Pendekatan arsitektur yang paling sesuai adalah...',
    visual: {
      kind: 'quote',
      label: 'Tantangan Integrasi Mitra',
      text: 'Perusahaan harus terhubung dengan puluhan sistem mitra perjalanan yang berbeda platform secara cepat, hemat biaya, dan tidak mengganggu stabilitas sistem reservasi utama.',
      source: 'Adaptasi Kasus Dollar Rent A Car',
    },
    options: [
      'Mengganti seluruh jaringan perusahaan menjadi berkas spreadsheet lokal terpisah',
      'Menghapus seluruh sistem pemesanan lama sebelum mitra setuju memakai merek server yang sama',
      'Menerapkan penyimpanan file tradisional tanpa lapisan *middleware*',
      'Service-Oriented Architecture (*SOA*) memanfaatkan *Web Services* berbasis standar terbuka',
    ],
    correctIndex: 3,
    explanation:
      '*SOA* (*Service-Oriented Architecture*) memungkinkan sekumpulan layanan *Web Services* independen berkomunikasi lintas platform menggunakan standar terbuka seperti XML, sehingga sistem warisan dapat terhubung dengan aplikasi mitra secara fleksibel tanpa merombak inti sistem.',
  },
  {
    id: 'sim-044',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi komposisi biaya dalam model *Total Cost of Ownership* (*TCO*).',
    statement:
      'Dalam perhitungan *Total Cost of Ownership* (*TCO*) infrastruktur TI perusahaan, biaya pembelian awal perangkat keras dan perangkat lunak biasanya hanya mencakup sekitar 20%, sedangkan sekitar 80% sisanya berasal dari dukungan, operasional, pelatihan, dan *downtime*.',
    correctAnswer: true,
    explanation:
      'Benar. Pengeluaran akuisisi perangkat keras dan perangkat lunak umumnya hanya sekitar 20% dari TCO. Sebagian besar biaya (~80%) tersembunyi pada administrasi, dukungan pengguna, instalasi, pemeliharaan, energi, pelatihan, dan *downtime*.',
  },
  {
    id: 'sim-045',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Periksa pembagian tanggung jawab pada layanan *Software as a Service* (*SaaS*).',
    statement:
      'Pada model layanan *cloud* berupa *SaaS* (*Software as a Service*), perusahaan pelanggan wajib mengelola sendiri sistem operasi server, pembaruan patch keamanan infrastruktur fisik, dan lapisan *middleware*.',
    correctAnswer: false,
    explanation:
      'Salah. Pada model *SaaS*, vendor penyedia mengelola seluruh tumpukan teknologi mulai dari infrastruktur fisik, sistem operasi, *middleware*, hingga aplikasi. Pelanggan cukup mengakses aplikasi melalui peramban web dan mengelola data/penggunanya.',
  },
  {
    id: 'sim-046',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA yang termasuk tujuh komponen utama ekosistem infrastruktur TI perusahaan.',
    prompt: 'Manakah komponen yang merupakan bagian dari ekosistem infrastruktur TI modern?',
    options: [
      'Platform perangkat keras komputer seperti PC dan *blade server*',
      'Platform sistem operasi dan perangkat lunak perusahaan (*enterprise software* / *middleware*)',
      'Desain interior lobi kantor pusat untuk menerima tamu eksekutif',
      'Manajemen serta penyimpanan data (*DBMS* dan *SAN*) serta platform jaringan/telekomunikasi',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Tujuh komponen ekosistem infrastruktur TI mencakup: platform perangkat keras, sistem operasi, aplikasi perangkat lunak perusahaan, manajemen dan penyimpanan data, platform jaringan/telekomunikasi, platform Internet, serta layanan konsultasi dan integrasi sistem.',
  },
  {
    id: 'sim-047',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA pernyataan yang merupakan karakteristik esensial *cloud computing*.',
    prompt: 'Manakah ciri khas layanan *cloud computing* dibandingkan kepemilikan server tradisional *on-premises*?',
    options: [
      '*On-demand self-service*: kapasitas komputasi dapat ditambah otomatis saat trafik melonjak',
      'Perusahaan harus membeli seluruh server puncak dua tahun di muka meski jarang terpakai',
      '*Measured service*: biaya dihitung sesuai pemakaian aktual sumber daya (*pay-per-use*)',
      '*Rapid elasticity* dan *ubiquitous network access* melalui jaringan Internet',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      '*Cloud computing* menawarkan layanan mandiri sesuai permintaan (*on-demand*), akses jaringan luas, elastisitas cepat saat beban berubah, serta penagihan terukur (*measured service*), sehingga perusahaan tidak perlu membeli kapasitas puncak yang menganggur.',
  },
  {
    id: 'sim-048',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan teknologi tren perangkat keras dan komputasi di kolom kiri dengan fungsi utamanya di kolom kanan.',
    prompt: 'Hubungkan keempat konsep infrastruktur TI modern berikut dengan deskripsi yang sesuai.',
    pairs: [
      { left: 'Grid Computing', right: 'Menghubungkan banyak komputer terpisah secara geografis untuk bekerja sebagai satu superkomputer virtual' },
      { left: 'Virtualization', right: 'Menjalankan banyak sistem operasi atau server virtual terisolasi di atas satu mesin fisik untuk efisiensi' },
      { left: 'Autonomic Computing', right: 'Sistem yang mampu mengonfigurasi, melindungi, dan memperbaiki dirinya sendiri secara otomatis' },
      { left: 'Green Computing', right: 'Praktik desain, produksi, dan penggunaan perangkat TI yang hemat energi dan ramah lingkungan' },
    ],
    explanation:
      '*Grid computing* menyatukan daya banyak komputer, *virtualization* memaksimalkan utilisasi satu server fisik, *autonomic computing* mengotomatiskan pemulihan sistem, dan *green computing* menekan jejak energi pusat data.',
  },
  {
    id: 'sim-049',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan model layanan dan deployment *cloud* di kolom kiri dengan contoh atau karakteristiknya di kolom kanan.',
    prompt: 'Cocokkan keempat model *cloud* berikut dengan pembagian kontrol dan kegunaannya.',
    pairs: [
      { left: 'IaaS (Infrastructure as a Service)', right: 'Menyewa server virtual, penyimpanan, dan jaringan sementara pelanggan mengelola sistem operasi dan aplikasi' },
      { left: 'PaaS (Platform as a Service)', right: 'Menyewa lingkungan pengembangan dan *runtime* siap pakai untuk membangun aplikasi sendiri tanpa mengurus server' },
      { left: 'SaaS (Software as a Service)', right: 'Menggunakan perangkat lunak siap pakai via web seperti layanan email bisnis atau CRM berbasis langganan' },
      { left: 'Hybrid Cloud', right: 'Menggabungkan *private cloud* untuk data sensitif dengan *public cloud* saat beban trafik meningkat tajam' },
    ],
    explanation:
      'IaaS menyediakan infrastruktur dasar, PaaS menyediakan platform pengembangan aplikasi, SaaS menyediakan aplikasi siap pakai, dan *hybrid cloud* memadukan keamanan *private cloud* dengan fleksibilitas *public cloud*.',
  },
  {
    id: 'sim-050',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susun lima era evolusi infrastruktur TI secara kronologis dari yang paling awal hingga era terkini.',
    prompt: 'Urutkan era evolusi infrastruktur TI berikut dari posisi #1 (tertua) hingga #5 (terbaru).',
    items: [
      'Era General-Purpose Mainframe dan Minicomputer',
      'Era Personal Computer (komputasi desktop personal)',
      'Era Client/Server Computing (arsitektur jaringan N-tier)',
      'Era Enterprise Computing (standar jaringan TCP/IP & integrasi ERP)',
      'Era Cloud dan Mobile Computing (layanan elastis lintas perangkat)',
    ],
    explanation:
      'Evolusi infrastruktur TI bergerak dari komputasi terpusat *mainframe*, menuju *PC* personal, arsitektur *client/server*, integrasi *enterprise computing*, hingga layanan elastis *cloud* dan *mobile computing*.',
  },
];
