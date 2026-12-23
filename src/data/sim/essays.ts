import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const simEssayQuestions: EssayQuestion[] = [
  // =========================================================================
  // Bab 1: Sistem Informasi dalam Bisnis Global (2 soal)
  // =========================================================================
  {
    id: 'sim-e-01',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction: 'Jawablah secara terstruktur dalam satu hingga dua paragraf singkat berdasarkan konsep tiga dimensi sistem informasi.',
    prompt:
      'Sebuah perusahaan logistik meluncurkan aplikasi kurir seluler untuk mempercepat pelacakan paket. Jelaskan bagaimana dimensi organisasi, manajemen, dan teknologi bekerja bersama serta mengapa ketiganya bersifat saling bergantung (interdependence).',
    placeholder: 'Uraikan ketiga dimensi SI dan contoh keterkaitannya pada kasus logistik...',
    modelAnswer:
      'Pada kasus logistik tersebut, dimensi teknologi mencakup perangkat seluler kurir, aplikasi pelacakan, basis data, dan jaringan komunikasi real-time. Dimensi organisasi meliputi prosedur operasi standar (SOP) penyerahan paket, struktur tim kurir, pelatihan, serta budaya layanan tepat waktu. Dimensi manajemen mencakup keputusan pimpinan dalam menetapkan target layanan, mengalokasikan anggaran, serta mengevaluasi kinerja cabang. Ketiga dimensi ini saling bergantung (interdependence) karena perubahan teknologi tanpa penyesuaian SOP dan strategi manajemen tidak akan menghasilkan peningkatan kinerja; sebaliknya, keputusan bisnis baru juga menuntut dukungan sistem informasi yang selaras.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan dimensi teknologi dalam konteks kasus logistik',
        weight: 25,
        keywords: ['teknologi', 'aplikasi', 'perangkat', 'jaringan', 'basis data', 'seluler'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan dimensi organisasi (SOP, struktur, budaya, atau pelatihan)',
        weight: 25,
        keywords: ['organisasi', 'sop', 'prosedur', 'struktur', 'budaya', 'pelatihan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan dimensi manajemen (strategi, keputusan, alokasi sumber daya)',
        weight: 25,
        keywords: ['manajemen', 'strategi', 'keputusan', 'anggaran', 'evaluasi', 'pimpinan'],
      },
      {
        id: 'r4',
        label: 'Menegaskan saling ketergantungan (interdependence) antardimensi',
        weight: 25,
        keywords: ['interdependence', 'saling', 'bergantung', 'ketergantungan', 'selaras', 'penyesuaian'],
      },
    ],
    explanation:
      'Sistem informasi tidak semata-mata soal perangkat keras dan lunak. Dimensi teknologi, organisasi, dan manajemen membentuk satu kesatuan yang saling bergantung agar investasi aplikasi benar-benar menciptakan nilai bisnis.',
  },
  {
    id: 'sim-e-02',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction: 'Analisis kasus perbedaan hasil investasi TI berikut menggunakan konsep aset komplementer.',
    prompt:
      'Dua perusahaan manufaktur membeli sistem ERP yang sama dengan biaya investasi setara, tetapi hanya satu perusahaan yang mencatat lonjakan laba signifikan. Jelaskan penyebabnya dengan merujuk pada aset komplementer organisasional, manajerial, dan sosial.',
    placeholder: 'Jelaskan mengapa ERP sama memberi hasil berbeda melalui aset komplementer...',
    modelAnswer:
      'Investasi teknologi informasi inti seperti ERP jarang menghasilkan imbal hasil optimal bila berdiri sendiri. Perusahaan yang berhasil biasanya menanamkan aset komplementer organisasional, seperti desain ulang proses bisnis yang efisien, budaya kerja kolaboratif, dan desentralisasi wewenang. Selain itu, terdapat aset komplementer manajerial berupa dukungan kuat manajemen senior, insentif inovasi, serta program pelatihan pengguna. Keduanya juga didukung aset komplementer sosial di luar perusahaan seperti infrastruktur Internet publik, standar teknologi, dan regulasi pemerintah yang memadai. Tanpa investasi pendukung tersebut, perusahaan kedua gagal mengoptimalkan ERP yang dimilikinya.',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan bahwa teknologi inti saja tidak cukup tanpa aset komplementer',
        weight: 25,
        keywords: ['aset komplementer', 'complementary', 'pendukung', 'optimal', 'erp', 'imbal hasil'],
      },
      {
        id: 'r2',
        label: 'Memberi contoh aset komplementer organisasional',
        weight: 25,
        keywords: ['organisasional', 'proses bisnis', 'budaya', 'kolaboratif', 'desentralisasi', 'efisien'],
      },
      {
        id: 'r3',
        label: 'Memberi contoh aset komplementer manajerial',
        weight: 25,
        keywords: ['manajerial', 'pelatihan', 'insentif', 'manajemen senior', 'dukungan', 'pimpinan'],
      },
      {
        id: 'r4',
        label: 'Menyebutkan aset komplementer sosial eksternal',
        weight: 25,
        keywords: ['sosial', 'internet', 'regulasi', 'pemerintah', 'infrastruktur', 'standar'],
      },
    ],
    explanation:
      'Perbedaan hasil investasi TI yang identik dijelaskan oleh ketersediaan aset komplementer organisasional, manajerial, dan sosial yang memungkinkan organisasi memaksimalkan nilai teknologi.',
  },

  // =========================================================================
  // Bab 4: Isu Etika & Sosial Sistem Informasi (2 soal)
  // =========================================================================
  {
    id: 'sim-e-03',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction: 'Bandingkan keempat konsep pertanggungjawaban etika dan hukum berikut pada kasus kebocoran data.',
    prompt:
      'Sebuah aplikasi fintech mengalami kebocoran data pribadi nasabah. Jelaskan perbedaan penerapan konsep responsibility, accountability, liability, dan due process dalam menangani kasus tersebut.',
    placeholder: 'Bedakan keempat konsep tersebut secara ringkas pada kasus kebocoran data...',
    modelAnswer:
      'Dalam kasus kebocoran data fintech, responsibility adalah kesediaan individu (misalnya pengembang atau analis) menerima tanggung jawab moral atas keputusan pribadi yang dibuatnya. Accountability menetapkan mekanisme struktural agar jelas siapa pejabat atau manajer yang memikul tanggung jawab atas pengawasan sistem keamanan. Liability merupakan kewajiban hukum yang mengharuskan perusahaan membayar ganti rugi kepada nasabah yang terdampak. Sementara itu, due process menjamin bahwa proses hukum berjalan transparan dan adil, termasuk hak pihak yang dituduh untuk membela diri atau mengajukan banding kepada otoritas lebih tinggi.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan responsibility sebagai tanggung jawab moral pribadi',
        weight: 25,
        keywords: ['responsibility', 'moral', 'pribadi', 'individu', 'keputusan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan accountability sebagai kejelasan pihak penanggung jawab dalam sistem',
        weight: 25,
        keywords: ['accountability', 'akuntabilitas', 'struktur', 'manajer', 'pengawasan', 'siapa'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan liability sebagai kewajiban hukum ganti rugi',
        weight: 25,
        keywords: ['liability', 'hukum', 'ganti rugi', 'nasabah', 'kerugian', 'kewajiban'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan due process sebagai hak banding dan keadilan prosedur hukum',
        weight: 25,
        keywords: ['due process', 'banding', 'adil', 'transparan', 'pengadilan', 'hak'],
      },
    ],
    explanation:
      'Keempat konsep ini berjenjang dari tingkat moral pribadi (responsibility), struktur organisasi (accountability), kewajiban ganti rugi legal (liability), hingga jaminan keadilan proses hukum (due process).',
  },
  {
    id: 'sim-e-04',
    courseId: 'sim',
    topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction: 'Bandingkan kebijakan privasi daring dan jelaskan risiko pelacakan pengguna.',
    prompt:
      'Perusahaan e-commerce global menggunakan cookies dan web beacons untuk periklanan tertarget. Jelaskan perbedaan pendekatan perlindungan privasi Uni Eropa (opt-in) dan Amerika Serikat (opt-out), serta hubungkan dengan prinsip Fair Information Practices (FIP).',
    placeholder: 'Uraikan perbedaan opt-in vs opt-out, risiko pelacakan, dan prinsip FIP...',
    modelAnswer:
      'Cookies dan web beacons memungkinkan perusahaan memetakan kebiasaan jelajah pengguna untuk behavioral targeting, sehingga berisiko melanggar privasi bila dilakukan tanpa izin. Uni Eropa menerapkan perlindungan data ketat berbasis informed consent (opt-in), yakni perusahaan wajib meminta persetujuan eksplisit sebelum mengumpulkan data pribadi. Sebaliknya, Amerika Serikat lebih banyak memakai pendekatan sektoral dan pengaturan mandiri industri dengan mekanisme opt-out, sehingga pengguna sering harus menolak sendiri pelacakan. Kedua rezim ini dievaluasi memakai prinsip Fair Information Practices (FIP), yaitu notice/awareness, choice/consent, access/participation, security, dan enforcement agar konsumen terlindungi.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan fungsi dan risiko privasi dari cookies atau web beacons',
        weight: 25,
        keywords: ['cookies', 'web beacons', 'pelacakan', 'privasi', 'iklan', 'targeting'],
      },
      {
        id: 'r2',
        label: 'Membandingkan pendekatan opt-in Uni Eropa dengan opt-out AS',
        weight: 35,
        keywords: ['opt-in', 'opt-out', 'uni eropa', 'amerika', 'persetujuan', 'consent'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan minimal tiga prinsip Fair Information Practices (FIP)',
        weight: 40,
        keywords: ['fip', 'notice', 'choice', 'access', 'security', 'enforcement'],
      },
    ],
    explanation:
      'Uni Eropa menekankan opt-in sebelum pengumpulan data, sedangkan AS lebih mengandalkan pendekatan sektoral dan opt-out. Prinsip FIP menjadi rujukan utama untuk menjaga transparansi, pilihan, akses, keamanan, dan penegakan aturan privasi.',
  },

  // =========================================================================
  // Bab 5: Infrastruktur TI & Teknologi Baru (2 soal)
  // =========================================================================
  {
    id: 'sim-e-05',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction: 'Bandingkan model layanan cloud dan pentingnya kontrak SLA saat migrasi dari server internal.',
    prompt:
      'Sebuah perusahaan ritel berencana memindahkan aplikasi dari server on-premises ke layanan cloud. Jelaskan perbedaan pembagian tanggung jawab pada IaaS, PaaS, dan SaaS serta mengapa Service Level Agreement (SLA) wajib disusun sebelum migrasi.',
    placeholder: 'Bandingkan IaaS, PaaS, SaaS dan jelaskan peran kontrak SLA...',
    modelAnswer:
      'Pada model IaaS, vendor mengelola server fisik dan virtualisasi, sedangkan perusahaan pelanggan tetap mengatur sistem operasi hingga aplikasi. Pada PaaS, vendor menambahkan pengelolaan runtime dan middleware sehingga tim TI pelanggan fokus membangun aplikasi serta data. Pada SaaS, seluruh infrastruktur dan aplikasi dikelola vendor sehingga pelanggan cukup mengakses layanan melalui web. Sebelum bermigrasi, perusahaan wajib menyepakati Service Level Agreement (SLA) karena kontrak formal ini menetapkan jaminan uptime, waktu respons gangguan, tanggung jawab keamanan data, serta penalti apabila penyedia gagal memenuhi standar layanan.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan perbedaan IaaS, PaaS, dan SaaS dari sisi kendali pelanggan/vendor',
        weight: 45,
        keywords: ['iaas', 'paas', 'saas', 'vendor', 'pelanggan', 'aplikasi', 'server'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan pergeseran beban manajemen dari on-premises ke cloud',
        weight: 25,
        keywords: ['on-premises', 'cloud', 'manajemen', 'beban', 'tanggung jawab', 'middleware'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan fungsi Service Level Agreement (SLA) dan contoh isinya',
        weight: 30,
        keywords: ['sla', 'service level', 'uptime', 'keamanan', 'penalti', 'kontrak'],
      },
    ],
    explanation:
      'Semakin tinggi lapisan cloud (IaaS ke PaaS ke SaaS), semakin besar tanggung jawab operasional yang berpindah ke vendor. SLA memastikan kualitas layanan, keamanan, dan sanksi terukur secara hukum.',
  },
  {
    id: 'sim-e-06',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction: 'Analisis strategi pengendalian biaya pusat data menggunakan konsep TCO, virtualisasi, dan green computing.',
    prompt:
      'Manajer keuangan terkejut karena biaya infrastruktur TI perusahaan jauh melampaui harga beli server baru. Jelaskan fenomena tersebut menggunakan konsep Total Cost of Ownership (TCO) dan uraikan bagaimana virtualisasi serta green computing membantu menekan biaya tersebut.',
    placeholder: 'Uraikan komposisi TCO (~20% vs ~80%) dan solusi virtualisasi serta green computing...',
    modelAnswer:
      'Dalam model Total Cost of Ownership (TCO), harga pembelian awal perangkat keras dan perangkat lunak biasanya hanya menyumbang sekitar 20% dari total biaya. Sekitar 80% sisanya berasal dari biaya tidak langsung seperti instalasi, administrasi, pelatihan staf, dukungan pengguna, konsumsi listrik, pendinginan ruang server, pemeliharaan, dan kerugian akibat downtime. Untuk menekan TCO, perusahaan dapat menerapkan virtualisasi agar satu server fisik mampu menjalankan banyak server virtual sehingga utilisasi naik dan jumlah unit fisik berkurang. Langkah ini sejalan dengan praktik green computing yang memangkas konsumsi energi, kebutuhan pendinginan, serta ruang fisik pusat data.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan proporsi biaya akuisisi awal (~20%) vs biaya tidak langsung (~80%) pada TCO',
        weight: 35,
        keywords: ['tco', 'total cost', '20%', '80%', 'akuisisi', 'tidak langsung'],
      },
      {
        id: 'r2',
        label: 'Menyebutkan contoh komponen biaya operasional tersembunyi',
        weight: 25,
        keywords: ['pelatihan', 'dukungan', 'downtime', 'pemeliharaan', 'listrik', 'pendinginan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan manfaat virtualisasi dan green computing dalam menekan biaya',
        weight: 40,
        keywords: ['virtualisasi', 'utilisasi', 'green computing', 'energi', 'ruang', 'server virtual'],
      },
    ],
    explanation:
      'Menilai investasi TI hanya dari faktur pembelian menyesatkan karena porsi terbesar TCO adalah biaya operasional jangka panjang. Virtualisasi dan green computing menekan kedua sisi biaya perangkat dan energi.',
  },

  // =========================================================================
  // Bab 6: Basis Data & Kecerdasan Bisnis (BI) (2 soal)
  // =========================================================================
  {
    id: 'sim-e-07',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction: 'Bandingkan pengelolaan file tradisional dengan pendekatan basis data relasional (RDBMS).',
    prompt:
      'Divisi penjualan dan divisi pengiriman menyimpan daftar alamat pelanggan secara terpisah sehingga sering terjadi salah kirim paket. Jelaskan masalah lingkungan file tradisional yang terjadi dan bagaimana RDBMS (termasuk primary key, foreign key, dan normalisasi) menyelesaikannya.',
    placeholder: 'Identifikasi masalah file tradisional dan mekanisme solusi pada RDBMS...',
    modelAnswer:
      'Kasus tersebut menunjukkan redundansi data (duplikasi alamat di beberapa file terpisah) yang memicu inkonsistensi data ketika satu file diperbarui sementara file lainnya tidak. Lingkungan file tradisional juga menimbulkan program-data dependence, kurangnya fleksibilitas laporan, keamanan lemah, serta isolasi data antardivisi. RDBMS mengatasi masalah ini melalui penyimpanan terpusat dan pemisahan logical view dari physical view. Setiap tabel memakai primary key unik untuk mengenali baris dan foreign key untuk menghubungkan antartabel. Melalui normalisasi, struktur tabel dirapikan sehingga duplikasi minimal, pembaruan cukup dilakukan di satu tempat, dan integritas referensial tetap terjaga.',
    rubric: [
      {
        id: 'r1',
        label: 'Mengidentifikasi redundansi dan inkonsistensi data pada file tradisional',
        weight: 30,
        keywords: ['redundansi', 'inkonsistensi', 'duplikasi', 'file tradisional', 'terpisah'],
      },
      {
        id: 'r2',
        label: 'Menyebutkan masalah file tradisional lain atau pemisahan logical/physical view',
        weight: 25,
        keywords: ['program-data', 'fleksibilitas', 'keamanan', 'logical view', 'physical view', 'isolasi'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan peran primary key, foreign key, dan normalisasi di RDBMS',
        weight: 45,
        keywords: ['primary key', 'foreign key', 'normalisasi', 'relasional', 'rdbms', 'integritas'],
      },
    ],
    explanation:
      'RDBMS menggantikan silo file terpisah dengan struktur terrelasi dan ternormalisasi sehingga satu perubahan data pelanggan otomatis tercermin bagi seluruh divisi.',
  },
  {
    id: 'sim-e-08',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction: 'Uraikan peran komponen infrastruktur Business Intelligence untuk data terstruktur maupun tidak terstruktur.',
    prompt:
      'Sebuah bank ingin menganalisis tren transaksi historis cabang sekaligus membaca sentimen ribuan komentar nasabah di media sosial. Jelaskan perbedaan fungsi data warehouse (beserta proses ETL dan data mart) dengan ekosistem big data seperti Hadoop atau NoSQL, serta sebutkan alat analitik yang sesuai.',
    placeholder: 'Jelaskan peran data warehouse/ETL/data mart, Hadoop/NoSQL, dan alat analitik...',
    modelAnswer:
      'Untuk data transaksi terstruktur historis, bank menggunakan data warehouse yang menghimpun data dari berbagai sistem operasional melalui proses ETL (Extract, Transform, Load) termasuk pembersihan data (data cleansing). Divisi tertentu dapat memanfaatkan data mart sebagai subset terfokus agar kueri lebih cepat. Analisis data terstruktur ini didukung oleh OLAP untuk eksplorasi multidimensi dan data mining untuk menemukan pola tersembunyi. Sementara itu, ribuan komentar media sosial yang tidak terstruktur lebih tepat disimpan serta diolah menggunakan basis data NoSQL dan ekosistem Hadoop (HDFS, MapReduce) yang mendukung pemrosesan paralel berskala besar, dipadukan dengan text mining dan sentiment analysis.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan data warehouse, proses ETL (termasuk cleansing), dan data mart',
        weight: 35,
        keywords: ['data warehouse', 'etl', 'data mart', 'historis', 'cleansing', 'terstruktur'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan peran Hadoop/NoSQL untuk data tidak terstruktur berskala besar',
        weight: 35,
        keywords: ['hadoop', 'nosql', 'tidak terstruktur', 'hdfs', 'mapreduce', 'paralel'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan alat analitik yang tepat (OLAP, data mining, text/sentiment analysis)',
        weight: 30,
        keywords: ['olap', 'data mining', 'text mining', 'sentiment', 'analitik', 'multidimensi'],
      },
    ],
    explanation:
      'Strategi BI modern memadukan data warehouse dan OLAP untuk data transaksi terstruktur dengan Hadoop/NoSQL serta sentiment analysis untuk data tekstual dan media sosial.',
  },

  // =========================================================================
  // Bab 10: E-Commerce, Pasar & Barang Digital (2 soal)
  // =========================================================================
  {
    id: 'sim-e-09',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction: 'Analisis karakteristik pasar digital dan sifat ekonomi barang digital dalam satu uraian ringkas.',
    prompt:
      'Jelaskan bagaimana pasar digital mengubah biaya pencarian, asimetri informasi, dan penetapan harga (menu costs serta dynamic pricing). Setelah itu, jelaskan mengapa ekonomi barang digital seperti e-book atau aplikasi berbeda dari barang fisik.',
    placeholder: 'Uraikan efisiensi pasar digital dan sifat biaya barang digital...',
    modelAnswer:
      'Pasar digital menekan search costs karena konsumen mudah membandingkan produk dari berbagai penjual, sekaligus mengurangi information asymmetry sehingga transparansi harga meningkat. Di sisi penjual, menu costs (biaya mengubah label harga) menjadi sangat rendah sehingga memudahkan penerapan dynamic pricing berdasarkan permintaan dan pasokan secara real-time. Adapun barang digital seperti e-book, musik streaming, atau aplikasi memiliki biaya produksi unit pertama (first unit cost) yang tinggi, namun biaya marginal (marginal cost) untuk membuat satu salinan tambahan mendekati nol serta biaya distribusi melalui Internet sangat murah dibanding barang fisik.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan penurunan search costs dan information asymmetry di pasar digital',
        weight: 30,
        keywords: ['search costs', 'pencarian', 'asimetri', 'information asymmetry', 'transparansi'],
      },
      {
        id: 'r2',
        label: 'Menghubungkan menu costs rendah dengan dynamic pricing',
        weight: 30,
        keywords: ['menu costs', 'dynamic pricing', 'harga dinamis', 'real-time', 'label harga'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan first unit cost tinggi dan marginal cost mendekati nol pada barang digital',
        weight: 40,
        keywords: ['barang digital', 'unit pertama', 'marginal cost', 'mendekati nol', 'distribusi', 'salinan'],
      },
    ],
    explanation:
      'Efisiensi informasi memperketat persaingan harga di pasar digital, sedangkan barang digital menikmati skala ekonomi unik karena biaya replikasi dan distribusinya hampir nol.',
  },
  {
    id: 'sim-e-10',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction: 'Rancang alur pengembangan situs e-commerce dan bandingkan dua mekanisme B2B.',
    prompt:
      'Sebuah perusahaan manufaktur ingin membangun kanal digital ritel sekaligus portal pengadaan pemasok. Jelaskan tiga lapis perancangan situs e-commerce (business objectives, system functionality, information requirements) serta bedakan Private Industrial Network dari B2B Exchange.',
    placeholder: 'Uraikan tiga lapis desain situs e-commerce dan perbedaan dua platform B2B...',
    modelAnswer:
      'Perancangan situs e-commerce diawali business objectives, yaitu menetapkan tujuan bisnis yang ingin dicapai seperti menampilkan katalog dan memproses pesanan daring. Tahap kedua adalah system functionality, yakni memilih fitur sistem seperti keranjang belanja, pencarian produk, dan gateway pembayaran. Tahap ketiga adalah information requirements yang merinci kebutuhan data setiap fitur seperti kode SKU, harga, foto, stok, dan alamat kirim, lalu diikuti implementasi serta pemeliharaan konten berkelanjutan. Pada sisi B2B, Private Industrial Network adalah jaringan pribadi milik satu perusahaan besar untuk berkoordinasi dengan pemasok tetapnya sendiri, sedangkan Exchange (Net Marketplace vertikal) adalah pasar elektronik pihak ketiga yang mempertemukan banyak pembeli dan banyak pemasok dalam satu industri.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan business objectives, system functionality, dan information requirements secara runtut',
        weight: 45,
        keywords: ['business objectives', 'system functionality', 'information requirements', 'tujuan', 'fitur', 'data'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan ciri Private Industrial Network (satu perusahaan besar dengan pemasoknya)',
        weight: 25,
        keywords: ['private industrial', 'satu perusahaan', 'pemasok', 'tertutup', 'rantai pasok'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan ciri B2B Exchange (pihak ketiga, banyak pembeli dan banyak pemasok)',
        weight: 30,
        keywords: ['exchange', 'net marketplace', 'pihak ketiga', 'banyak pembeli', 'vertikal', 'industri'],
      },
    ],
    explanation:
      'Desain situs e-commerce bergerak dari sasaran bisnis menuju kebutuhan data. Pada transaksi B2B, kepemilikan dan jumlah partisipan membedakan Private Industrial Network dari Exchange terbuka seindustri.',
  },
];

export const simEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Susun jawaban esai SIM secara runtut dengan menyebutkan istilah kunci materi lalu mengaitkannya langsung dengan contoh kasus bisnis.',
  question: {
    id: 'sim-ex-06',
    courseId: 'sim',
    topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 25,
    instruction: 'Jelaskan perbedaan data dan informasi serta gambarkan siklus aktivitas dasar sistem informasi.',
    prompt:
      'Dalam operasional sebuah supermarket modern, jelaskan perbedaan antara data dan informasi serta berikan contoh nyata aktivitas input, processing, output, dan feedback.',
    placeholder: 'Tuliskan perbedaan data vs informasi serta contoh keempat aktivitas dasar SI...',
    modelAnswer:
      'Data adalah fakta mentah yang belum diolah, misalnya ribuan baris pemindaian barcode barang, jumlah pembelian, dan jam transaksi di kasir. Informasi adalah data yang telah diorganisasi sehingga bermakna bagi pengambilan keputusan, misalnya laporan mingguan bahwa penjualan susu kemasan naik 30% di akhir pekan. Pada siklus sistem informasi supermarket, input berupa pemindaian barcode saat pelanggan membayar; processing berupa penghitungan total harga, diskon, dan pengurangan stok gudang; output berupa struk belanja serta laporan tren penjualan manajer; sedangkan feedback berupa koreksi staf apabila terdeteksi kesalahan kode harga atau ketidaksesuaian stok.',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan data mentah dan informasi yang bermakna beserta contoh',
        weight: 35,
        keywords: ['data', 'mentah', 'informasi', 'bermakna', 'keputusan', 'barcode'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan contoh input dan processing di supermarket',
        weight: 35,
        keywords: ['input', 'processing', 'pemindaian', 'menghitung', 'stok', 'kasir'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan contoh output dan feedback untuk evaluasi masukan',
        weight: 30,
        keywords: ['output', 'feedback', 'laporan', 'struk', 'koreksi', 'evaluasi'],
      },
    ],
    explanation:
      'Jawaban yang kuat mendefinisikan istilah inti (data vs informasi) secara tegas lalu menutup dengan ilustrasi lengkap siklus input, processing, output, dan feedback.',
  },
};
