import type { Question } from '../../types/quiz';

export const simQuestionsPart2: Question[] = [
  // =========================================================================
  // Bab 5: Infrastruktur TI & Teknologi Baru - Bagian 2 (sim-051 .. sim-060)
  // Bagian 2 berisi: 3 mcq, 2 true-false, 2 multi-select, 2 matching, 1 ordering
  // =========================================================================
  {
    id: 'sim-051',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat untuk membedakan peran *XML* dan *HTML5*.',
    prompt:
      'Sebuah portal perjalanan udara harus bertukar struktur data jadwal penerbangan dan tarif dengan puluhan aplikasi mitra secara akurat lintas sistem operasi, sekaligus menampilkan peta dan video promosi di peramban ponsel pengguna tanpa *plug-in* tambahan. Kombinasi teknologi yang paling tepat adalah...',
    options: [
      'HTML5 untuk pertukaran struktur data antarserver, dan XML khusus untuk animasi grafis layar',
      'XML untuk mendeskripsikan struktur serta makna data pertukaran, dan HTML5 untuk menyematkan tampilan serta multimedia lintas perangkat',
      'Keduanya tidak dapat berjalan di Internet sehingga harus diganti oleh penyimpanan pita magnetik',
      'Java applet untuk menggantikan seluruh basis data relasional maskapai',
    ],
    correctIndex: 1,
    explanation:
      '*XML* (*Extensible Markup Language*) berfokus menjelaskan struktur dan makna data agar dapat dipertukarkan antaraplikasi berbeda platform (*Web Services*), sedangkan *HTML5* memfasilitasi penyajian halaman web, audio, video, dan elemen grafis langsung di peramban tanpa *plug-in*.',
  },
  {
    id: 'sim-052',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai kontrak layanan infrastruktur (*SLA*).',
    prompt:
      'Sebelum memindahkan aplikasi kasir ke penyedia *cloud* eksternal, manajer TI merumuskan kontrak formal yang mencantumkan jaminan waktu aktif (*uptime*) 99,9%, batas waktu respons penanganan gangguan, tanggung jawab keamanan data, serta penalti jika standar gagal dipenuhi. Dokumen tersebut adalah...',
    options: [
      'Entity-Relationship Diagram (*ERD*)',
      'Data Cleansing Protocol (*DCP*)',
      'Service Level Agreement (*SLA*)',
      'Nonobvious Relationship Awareness (*NORA*)',
    ],
    correctIndex: 2,
    explanation:
      '*Service Level Agreement* (*SLA*) adalah kontrak formal antara pelanggan dan penyedia layanan yang menetapkan tingkat kinerja layanan, ketersediaan, tanggung jawab teknis, keamanan, serta sanksi apabila target layanan tidak tercapai.',
  },
  {
    id: 'sim-053',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan model enam faktor *Competitive Forces* investasi infrastruktur TI.',
    prompt:
      'Dalam persaingan industri komputer pribadi antara model bisnis langsung (*direct-to-customer*) ala Dell dan model distribusi ritel seperti HP, manajemen memutuskan menaikkan anggaran investasi infrastruktur TI bukan hanya karena harga chip turun, melainkan karena pesaing meluncurkan layanan pelacakan pesanan *real-time* yang kini diharapkan oleh pelanggan. Dalam model *Competitive Forces*, pendorong keputusan tersebut termasuk...',
    options: [
      'Penghapusan seluruh standar Internet terbuka di tingkat global',
      'Ketergantungan mutlak pada perangkat lunak *open-source* gratis tanpa biaya integrasi',
      'Kebijakan pengurangan memori utama demi menekan konsumsi listrik kantor',
      'Strategi perusahaan pesaing (*competitor firm IT investments*) dan permintaan pasar atas layanan pelanggan',
    ],
    correctIndex: 3,
    explanation:
      'Enam faktor *Competitive Forces* investasi infrastruktur TI meliputi: permintaan pasar akan layanan perusahaan, strategi bisnis perusahaan, strategi/infrastruktur TI perusahaan, asesmen teknologi informasi, layanan TI pesaing, serta investasi infrastruktur TI perusahaan pesaing.',
  },
  {
    id: 'sim-054',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Nilai definisi dan fungsi *mashups* dalam layanan web modern.',
    statement:
      '*Mashups* adalah aplikasi daring yang menggabungkan kemampuan dari dua atau lebih layanan web berbeda (misalnya data peta digital dengan daftar harga properti) untuk menciptakan layanan bernilai tambah baru.',
    correctAnswer: true,
    explanation:
      'Benar. *Mashups* memanfaatkan *web services* dan API terbuka untuk memadukan data atau fungsi dari beberapa sumber secara cepat menjadi aplikasi gabungan baru.',
  },
  {
    id: 'sim-055',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Periksa perbedaan antara *private cloud* dan *public cloud*.',
    statement:
      '*Private cloud* adalah infrastruktur komputasi yang dimiliki dan dioperasikan oleh penyedia pihak ketiga untuk disewakan secara terbuka kepada masyarakat umum tanpa isolasi khusus bagi satu organisasi.',
    correctAnswer: false,
    explanation:
      'Salah. Deskripsi tersebut menjelaskan *public cloud*. *Private cloud* merupakan infrastruktur milik dan dioperasikan khusus bagi satu organisasi tertentu (dikelola sendiri maupun vendor) untuk menjaga kontrol dan keamanan data lebih ketat.',
  },
  {
    id: 'sim-056',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pendorong teknologi yang menurunkan biaya serta mempercepat pertumbuhan infrastruktur TI.',
    prompt: 'Tren teknologi dan ekonomi manakah yang secara nyata mendorong transformasi infrastruktur TI modern?',
    options: [
      'Lonjakan daya pemrosesan chip mikroprosesor secara berkelanjutan dengan harga per unit komputasi yang menurun',
      'Penurunan tajam biaya penyimpanan data digital massal sehingga kapasitas besar kian terjangkau',
      'Turunnya biaya komunikasi dan meluasnya pemanfaatan standar jaringan Internet global',
      'Kenaikan eksponensial harga per gigabyte penyimpanan magnetik setiap tahunnya',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pendorong utama evolusi infrastruktur TI mencakup lonjakan daya komputasi chip, penurunan biaya penyimpanan massal, *network economics*, turunnya biaya komunikasi, serta kesepakatan standar teknologi global.',
  },
  {
    id: 'sim-057',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA komponen biaya operasional tersembunyi dalam *TCO* (di luar harga faktur perangkat keras/lunak awal).',
    prompt: 'Manakah item yang menyumbang porsi besar (~80%) biaya tidak langsung dalam analisis *Total Cost of Ownership* (*TCO*)?',
    options: [
      'Biaya pelatihan staf dan dukungan teknis pengguna akhir (*user support*)',
      'Harga beli awal unit server rak pada faktur pembelian vendor',
      'Kerugian produktivitas akibat waktu henti sistem (*downtime*) dan gangguan jaringan',
      'Biaya instalasi, integrasi perangkat lunak, administrasi, serta pemeliharaan berkelanjutan',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Selain akuisisi awal (~20%), TCO menyoroti biaya instalasi, pelatihan, dukungan teknis, pemeliharaan, infrastruktur energi/ruang server, serta biaya *downtime* yang secara kolektif membentuk mayoritas biaya (~80%).',
  },
  {
    id: 'sim-058',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan komponen ekosistem infrastruktur TI di kolom kiri dengan peran atau contoh konkretnya di kolom kanan.',
    prompt: 'Cocokkan keempat komponen infrastruktur TI berikut dengan fungsinya.',
    pairs: [
      { left: 'DBMS & Storage Area Network (SAN)', right: 'Mengorganisasi basis data relasional serta mengelola penyimpanan data berskala besar secara terpusat' },
      { left: 'Internet Platform', right: 'Menyediakan perangkat lunak, server web, dan layanan *hosting* agar bisnis dapat hadir secara daring' },
      { left: 'Networking / Telecommunications', right: 'Menghubungkan perangkat, server, dan kantor cabang melalui jaringan LAN, WAN, dan nirkabel' },
      { left: 'Consulting & Integration Services', right: 'Membantu perusahaan merancang ulang proses dan menyatukan sistem lama (*legacy*) dengan aplikasi baru' },
    ],
    explanation:
      'Seluruh komponen ekosistem bekerja sinergis: penyimpanan (*DBMS/SAN*), jaringan telekomunikasi, platform Internet, hingga jasa konsultan dan integrasi sistem untuk memastikan investasi TI berjalan selaras.',
  },
  {
    id: 'sim-059',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan standar dan teknologi perangkat lunak di kolom kiri dengan keunggulan utamanya di kolom kanan.',
    prompt: 'Hubungkan keempat teknologi populer dalam infrastruktur TI modern berikut.',
    pairs: [
      { left: 'Linux / Open-Source Software', right: 'Kode sumber terbuka yang dapat dimodifikasi komunitas dan menekan ketergantungan biaya lisensi' },
      { left: 'Java', right: 'Bahasa pemrograman independen platform sehingga aplikasi dapat dijalankan di berbagai sistem operasi' },
      { left: 'XML', right: 'Format standar penandaan untuk mendeskripsikan struktur data agar mudah dipertukarkan antaraplikasi' },
      { left: 'SOA', right: 'Pendekatan arsitektur yang menyusun aplikasi dari layanan-layanan modular yang dapat dipakai ulang' },
    ],
    explanation:
      'Linux dan perangkat lunak *open-source* menekan biaya dan meningkatkan fleksibilitas, Java memberi portabilitas lintas sistem, XML menyatukan format data, dan SOA memodularisasi layanan aplikasi.',
  },
  {
    id: 'sim-060',
    courseId: 'sim',
    topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun model komputasi berikut mulai dari beban manajemen TI **paling besar dipegang oleh perusahaan pelanggan** hingga **paling besar dipegang oleh penyedia cloud**.',
    prompt: 'Urutkan tingkat pendelegasian manajemen infrastruktur dari posisi #1 (kontrol pelanggan tertinggi) hingga #4 (dikelola hampir seluruhnya oleh vendor).',
    items: [
      'On-Premises (pelanggan mengelola fasilitas fisik, server, OS, middleware, hingga aplikasi)',
      'IaaS (vendor mengelola server fisik dan virtualisasi; pelanggan mengelola OS hingga aplikasi)',
      'PaaS (vendor mengelola hingga runtime dan middleware; pelanggan fokus membangun aplikasi dan data)',
      'SaaS (vendor mengelola seluruh infrastruktur dan aplikasi; pelanggan cukup memakai layanan via web)',
    ],
    explanation:
      'Semakin tinggi tingkat layanan *cloud* (dari *on-premises* -> *IaaS* -> *PaaS* -> *SaaS*), semakin kecil beban teknis operasional yang ditanggung pelanggan dan semakin besar porsi yang dikelola penyedia *cloud*.',
  },

  // =========================================================================
  // Bab 6: Basis Data & Kecerdasan Bisnis (BI) (sim-061 .. sim-080)
  // 6 mcq, 4 true-false, 4 multi-select, 4 matching, 2 ordering
  // =========================================================================
  {
    id: 'sim-061',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai enam masalah lingkungan file tradisional.',
    prompt:
      'Bagian penjualan menyimpan file pelanggan terpisah dari bagian pengiriman. Ketika pelanggan pindah alamat, hanya bagian penjualan yang memperbarui file sehingga paket tetap terkirim ke alamat lama. Dua masalah file tradisional yang terjadi secara berurutan pada kasus ini adalah...',
    options: [
      'Redundansi data yang memicu inkonsistensi data (*data inconsistency*)',
      'Normalisasi berlebih yang menghapus *foreign key*',
      'Skalabilitas *Hadoop* yang terlalu cepat',
      'Enkripsi *cloud* yang merusak *logical view*',
    ],
    correctIndex: 0,
    explanation:
      'Duplikasi data yang sama di beberapa file terpisah disebut *data redundancy*. Ketika salah satu salinan berubah sementara yang lain tidak ikut diperbarui, terjadilah *data inconsistency* (nilai atribut berbeda untuk entitas yang sama).',
  },
  {
    id: 'sim-062',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai pemisahan *logical view* dan *physical view*.',
    prompt:
      'Di sebuah perusahaan asuransi, staf layanan pelanggan hanya melihat formulir nama pemegang polis dan status klaim, sedangkan manajer SDM hanya melihat data gaji dan tunjangan, meskipun keduanya berasal dari satu basis data yang tersimpan dalam blok-blok biner di disk server. Kemampuan DBMS ini menggambarkan...',
    options: [
      'Ketergantungan ketat antara program dan data (*program-data dependence*)',
      'Pemisahan tampilan logis (*logical view*) dari tampilan fisik (*physical view*)',
      'Penggantian basis data relasional menjadi file teks datar (*flat file*)',
      'Penghapusan aturan integritas referensial demi kecepatan cetak',
    ],
    correctIndex: 1,
    explanation:
      'DBMS memisahkan *logical view* (cara pengguna akhir atau aplikasi memandang data sesuai kebutuhannya) dari *physical view* (bagaimana dan di mana data secara aktual disusun serta disimpan di media penyimpanan).',
  },
  {
    id: 'sim-063',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan tabel relasional dan tiga operasi dasar RDBMS.',
    prompt:
      'Perhatikan skema tabel relasional berikut. Manajer pengadaan ingin menampilkan **hanya kolom** `Nama_Part` dan `Nama_Supplier` untuk suku cadang yang **memiliki** `Harga > 50000`. Urutan operasi dasar RDBMS yang diperlukan adalah...',
    visual: {
      kind: 'table',
      title: 'Dua Tabel Relasional Pengadaan',
      headers: ['Tabel PART', 'Tabel SUPPLIER'],
      rows: [
        ['ID_Part (PK), Nama_Part, Harga, ID_Supplier (FK)', 'ID_Supplier (PK), Nama_Supplier, Kota'],
      ],
    },
    options: [
      'NORMALIZE untuk menyatukan semua kolom ke satu tabel Excel, lalu DELETE kolom `ID_Part`',
      'PROJECT untuk menghapus baris `Harga <= 50000`, lalu CREATE untuk menduplikasi nama pemasok',
      'SELECT untuk menyaring baris `Harga > 50000`, JOIN untuk menggabungkan kedua tabel lewat `ID_Supplier`, dan PROJECT untuk memilih dua kolom hasil',
      'JOIN saja sudah cukup tanpa perlu menyaring baris maupun memilih kolom tertentu',
    ],
    correctIndex: 2,
    explanation:
      'Tiga operasi dasar RDBMS adalah: *SELECT* (memilih baris/tuple yang memenuhi kriteria tertentu), *JOIN* (menggabungkan tabel relasional berdasarkan kunci bersama), dan *PROJECT* (memilih kolom/atribut tertentu untuk membentuk tampilan baru).',
  },
  {
    id: 'sim-064',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat terkait normalisasi dan integritas referensial.',
    prompt:
      'Dalam rancangan ERD toko daring, satu nomor pesanan dapat memuat banyak jenis produk, dan satu jenis produk dapat muncul di banyak pesanan (*many-to-many*). Untuk menormalisasi struktur tabel dan menjaga *referential integrity*, solusi perancangan yang tepat adalah...',
    options: [
      'Menyimpan seluruh daftar produk sebagai satu teks panjang yang dipisah koma di kolom tabel `PESANAN`',
      'Membuat tabel penghubung (*junction table* seperti `LINE_ITEM`) yang berisi `ID_Pesanan` dan `ID_Produk` sebagai *foreign key*',
      'Mendefinisikan duplikasi kolom `Produk_1` hingga `Produk_100` di dalam tabel `PESANAN`',
      'Menghapus *primary key* dari tabel `PRODUK` agar lebih cepat saat data ditambahkan',
    ],
    correctIndex: 1,
    explanation:
      'Normalisasi menghilangkan pengulangan data kompleks dan relasi *many-to-many* dengan memecahnya menggunakan tabel penghubung (*junction/associative table* seperti `LINE_ITEM`) yang merujuk *primary key* masing-masing tabel melalui *foreign key*.',
  },
  {
    id: 'sim-065',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbandingan *Data Warehouse*, *Data Mart*, dan *Hadoop*.',
    prompt:
      'Sebuah bank besar seperti Banco de Credito menghimpun data historis tabungan, kartu kredit, dan cabang dari puluhan sistem operasional untuk analisis lintas departemen, namun tim pemasaran juga membutuhkan salinan subset khusus mengenai perilaku kampanye kartu kredit agar kueri lebih cepat. Wadah subset terfokus bagi satu unit bisnis tersebut adalah...',
    options: [
      'Flat File Log',
      'Primary Key',
      'Network Switch',
      'Data Mart',
    ],
    correctIndex: 3,
    explanation:
      '*Data warehouse* menyimpan data historis perusahaan secara terpadu melalui proses *ETL*. Sementara itu, *data mart* adalah bagian (*subset*) dari *data warehouse* yang dirangkum atau difokuskan khusus untuk kebutuhan satu departemen atau fungsi bisnis tertentu.',
  },
  {
    id: 'sim-066',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait audit kualitas data dan pembersihan data.',
    prompt:
      'Kajian pengelolaan informasi menunjukkan bahwa lebih dari 25% data kritis dalam basis data perusahaan besar bisa tidak akurat atau tidak lengkap akibat salah ketik, duplikasi, maupun format yang tidak seragam. Langkah sistematis untuk mendeteksi sekaligus memperbaiki masalah tersebut sebelum masuk ke *data warehouse* adalah...',
    options: [
      'Data quality audit diikuti dengan *data cleansing* (*data scrubbing*)',
      'Menghapus seluruh *backup* mingguan agar kapasitas server kembali lega',
      'Mengubah semua kolom angka menjadi teks bebas tanpa aturan validasi',
      'Menonaktifkan *referential integrity* pada seluruh tabel transaksi',
    ],
    correctIndex: 0,
    explanation:
      '*Data quality audit* adalah survei terstruktur terhadap akurasi dan kelengkapan data, sedangkan *data cleansing* (*data scrubbing*) merupakan proses memperbaiki serta menghapus data yang salah, tidak lengkap, duplikat, atau salah format.',
  },
  {
    id: 'sim-067',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Nilai fungsi *primary key* dalam tabel basis data relasional.',
    statement:
      '*Primary key* adalah atribut (atau kombinasi atribut) yang secara unik mengidentifikasi setiap baris (*tuple*) dalam sebuah tabel relasional sehingga tidak boleh mengandung nilai duplikat.',
    correctAnswer: true,
    explanation:
      'Benar. *Primary key* menjamin keunikan setiap *record*/*tuple* di dalam tabel dan menjadi acuan ketika tabel tersebut dihubungkan dengan *foreign key* pada tabel lain.',
  },
  {
    id: 'sim-068',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi tujuan penggunaan kerangka kerja *Hadoop* pada analisis data modern.',
    statement:
      '*Hadoop* terutama dirancang untuk memproses transaksi perbankan kecil secara *real-time* satu per satu menggantikan sistem *OLTP* tradisional di kasir bank.',
    correctAnswer: false,
    explanation:
      'Salah. *Hadoop* adalah kerangka kerja *open-source* yang dirancang untuk memproses volume data raksasa (terstruktur, semi-terstruktur, hingga tak terstruktur) secara terdistribusi dan paralel (*batch processing*) di klaster komputer komoditas.',
  },
  {
    id: 'sim-069',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Tinjau keunggulan basis data *NoSQL* dibandingkan model relasional kaku.',
    statement:
      'Basis data *NoSQL* (*non-relational*) sangat cocok untuk mengelola data berskala sangat besar yang tidak terstruktur atau semi-terstruktur, seperti unggahan media sosial, komentar teks, dan aliran data sensor.',
    correctAnswer: true,
    explanation:
      'Benar. *NoSQL* menggunakan model data yang lebih fleksibel daripada tabel baris-kolom kaku sehingga ideal untuk menangani ledakan data web, teks media sosial, graf relasi, dan konten multimedia.',
  },
  {
    id: 'sim-070',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Periksa cara kerja *in-memory computing* dalam infrastruktur *Business Intelligence*.',
    statement:
      '*In-memory computing* mempercepat analitik bisnis dengan cara memindahkan pemrosesan data dari RAM utama ke pita magnetik cadangan agar pembacaan kueri menjadi lebih cepat dan tahan lama.',
    correctAnswer: false,
    explanation:
      'Salah. Justru sebaliknya: *in-memory computing* mengandalkan memori utama (RAM) komputer untuk menyimpan dan memproses data secara langsung sehingga menghilangkan hambatan lambatnya baca/tulis pada hard disk atau media penyimpanan sekunder.',
  },
  {
    id: 'sim-071',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA masalah klasik yang muncul pada lingkungan file tradisional tanpa DBMS.',
    prompt: 'Manakah keterbatasan pengelolaan data dalam lingkungan file tradisional?',
    options: [
      'Ketergantungan program dan data (*program-data dependence*)',
      'Kurangnya fleksibilitas (*lack of flexibility*) untuk membuat laporan mendadak lintas file',
      'Eliminasi redundansi data secara otomatis lintas departemen',
      'Keamanan yang lemah (*poor security*) dan isolasi data (*lack of data sharing*)',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Enam masalah file tradisional meliputi redundansi dan inkonsistensi, ketergantungan program-data, kurangnya fleksibilitas, keamanan buruk, serta kurangnya berbagi dan ketersediaan data.',
  },
  {
    id: 'sim-072',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA komponen utama yang membentuk ekosistem *Hadoop*.',
    prompt: 'Manakah teknologi yang termasuk komponen inti arsitektur *Hadoop*?',
    options: [
      '*HDFS* (*Hadoop Distributed File System*) untuk penyimpanan data terdistribusi',
      '*MapReduce* untuk pemrosesan paralel potongan tugas data di banyak node server',
      '*HBase* sebagai basis data non-relasional (*NoSQL*) di atas ekosistem Hadoop',
      'Kabel koaksial *mainframe* khusus untuk mencetak laporan kertas berlipat',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Ekosistem inti *Hadoop* tersusun atas *HDFS* (penyimpanan terdistribusi), *MapReduce* (pemrosesan paralel), dan *HBase* (basis data non-relasional untuk akses cepat data berskala besar).',
  },
  {
    id: 'sim-073',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA kategori yang termasuk dalam *Web Mining*.',
    prompt: 'Untuk memahami perilaku pengunjung dan efektivitas situs web, tiga cabang utama *Web Mining* meliputi...',
    options: [
      '*Web content mining* (mengekstrak informasi dari teks, gambar, dan konten halaman web)',
      '*Web hardware cooling mining* (menganalisis suhu kipas rak server lokal)',
      '*Web structure mining* (menganalisis tautan masuk dan keluar antarhalaman web)',
      '*Web usage mining* (menganalisis log klik dan pola navigasi pengguna di situs web)',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      '*Web mining* terbagi menjadi tiga fokus: *content mining* (isi halaman), *structure mining* (jaringan tautan/link), dan *usage mining* (pola kunjungan serta interaksi pengguna).',
  },
  {
    id: 'sim-074',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA peran utama *Data Warehouse* dan *BI Analytic Platforms* bagi manajemen.',
    prompt: 'Mengapa perusahaan besar memisahkan *data warehouse* / *analytic platforms* dari basis data operasional harian (*OLTP*)?',
    options: [
      'Menyatukan data historis dan data terkini dari berbagai sistem sumber melalui proses *ETL*',
      'Memungkinkan kueri analitik kompleks berkecepatan tinggi tanpa memperlambat sistem transaksi kasir',
      'Menghapus kewajiban memeriksa akurasi data sumber sebelum dipakai dalam laporan keuangan',
      'Menyediakan lingkungan siap pakai bagi alat analitik multidimensi (*OLAP*) dan *data mining*',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      '*Data warehouse* dan *analytic platforms* mengonsolidasikan data historis untuk analisis mendalam tanpa membebani sistem operasional harian. Namun pemeriksaan akurasi dan *data cleansing* tetap wajib dilakukan agar hasil analitik tepercaya.',
  },
  {
    id: 'sim-075',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan istilah basis data relasional (RDBMS) di kolom kiri dengan definisinya di kolom kanan.',
    prompt: 'Cocokkan keempat istilah dasar tabel relasional berikut.',
    pairs: [
      { left: 'Tuple', right: 'Satu baris data lengkap (*record*) yang mewakili satu kejadian entitas pada tabel' },
      { left: 'Attribute', right: 'Satu kolom (*field*) yang menjelaskan karakteristik atau properti dari suatu entitas' },
      { left: 'Primary Key', right: 'Kolom pengenal unik bagi setiap baris di dalam suatu tabel relasional' },
      { left: 'Foreign Key', right: 'Kolom di suatu tabel yang merujuk pada *primary key* di tabel lain untuk membentuk relasi' },
    ],
    explanation:
      'Dalam terminologi RDBMS, baris disebut *tuple*, kolom disebut *attribute*, pengenal unik tabel disebut *primary key*, dan kolom penghubung antartabel disebut *foreign key*.',
  },
  {
    id: 'sim-076',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan komponen infrastruktur *Business Intelligence* di kolom kiri dengan karakteristik utamanya.',
    prompt: 'Hubungkan keempat teknologi BI berikut dengan perannya dalam pengolahan informasi perusahaan.',
    pairs: [
      { left: 'Data Warehouse', right: 'Repositori terpusat yang menyatukan data historis lintas departemen lewat proses *ETL*' },
      { left: 'Data Mart', right: 'Subset kecil dan terfokus dari *data warehouse* bagi satu unit bisnis spesifik seperti pemasaran' },
      { left: 'In-Memory Computing', right: 'Teknik mempercepat analisis data dengan menyimpannya langsung di RAM utama alih-alih disk' },
      { left: 'Analytic Platforms', right: 'Perangkat keras dan lunak berkecepatan tinggi teroptimasi khusus untuk kueri analitik data besar' },
    ],
    explanation:
      'Keempat komponen tersebut (ditambah ekosistem *Hadoop* untuk big data tak terstruktur) membentuk fondasi infrastruktur *Business Intelligence* kontemporer.',
  },
  {
    id: 'sim-077',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan alat analitik BI di kolom kiri dengan skenario bisnis yang paling tepat di kolom kanan.',
    prompt: 'Cocokkan keempat metode analitik berikut dengan contoh penerapannya.',
    pairs: [
      { left: 'OLAP (Multidimensional Analysis)', right: 'Menganalisis penjualan produk berdasarkan dimensi waktu, wilayah, dan kategori secara cepat (*slice & dice*)' },
      { left: 'Data Mining', right: 'Menemukan pola tersembunyi seperti pelanggan yang cenderung berhenti berlangganan atau kombinasi barang belanjaan' },
      { left: 'Text Mining & Sentiment Analysis', right: 'Mengekstrak opini positif/negatif pelanggan dari ribuan ulasan produk dan percakapan media sosial' },
      { left: 'Web Usage Mining', right: 'Menelusuri jejak klik pengunjung situs e-commerce untuk mengetahui halaman tempat mereka membatalkan pesanan' },
    ],
    explanation:
      '*OLAP* unggul untuk eksplorasi dimensi laporan terstruktur, *data mining* mencari pola prediktif tersembunyi, *text/sentiment mining* mengolah opini tekstual, dan *web usage mining* memetakan perilaku navigasi web.',
  },
  {
    id: 'sim-078',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan lapisan arsitektur *Web-Database* di kolom kiri dengan perannya saat pelanggan memesan buku daring.',
    prompt: 'Hubungkan keempat lapisan berikut sesuai alur permintaan data dari layar pengguna hingga basis data.',
    pairs: [
      { left: 'Web Browser (Client)', right: 'Antarmuka tempat pengguna mengetik judul buku dan melihat hasil pencarian di layar' },
      { left: 'Web Server', right: 'Menerima permintaan HTTP dari peramban serta mengelola pengiriman halaman web kepada pengguna' },
      { left: 'Application Server', right: 'Menjalankan logika bisnis dan menerjemahkan permintaan pengguna menjadi kueri SQL ke basis data' },
      { left: 'Database Server', right: 'Menyimpan tabel katalog buku, menjalankan kueri SQL, dan mengembalikan data yang diminta' },
    ],
    explanation:
      'Dalam arsitektur *Web-Database*, *web browser* berinteraksi dengan *web server*, lalu *application server* memproses logika bisnis dan kueri ke *database server* sebelum hasilnya dikirim balik dalam format halaman web.',
  },
  {
    id: 'sim-079',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susun hierarki data komputer dari satuan penyimpanan **terkecil hingga terbesar**.',
    prompt: 'Urutkan enam tingkatan hierarki data berikut dari posisi #1 (paling kecil) hingga #6 (paling besar).',
    items: [
      'Bit (unit data terkecil berupa 0 atau 1)',
      'Byte (kumpulan bit yang mewakili satu karakter seperti huruf atau angka)',
      'Field (kumpulan karakter menjadi satu atribut seperti Nama atau Harga)',
      'Record (kumpulan *field* terkait seperti satu data lengkap transaksi pelanggan)',
      'File / Table (kumpulan *record* bertipe sama seperti daftar seluruh pelanggan)',
      'Database (kumpulan file atau tabel yang saling berhubungan dan dikelola terpadu)',
    ],
    explanation:
      'Hierarki data klasik selalu bertingkat: *Bit* -> *Byte* -> *Field* -> *Record* -> *File* -> *Database*.',
  },
  {
    id: 'sim-080',
    courseId: 'sim',
    topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun alur pemrosesan *ETL* hingga analisis bisnis dalam arsitektur *Data Warehouse*.',
    prompt: 'Urutkan tahapan berikut dari posisi #1 (sumber data awal) hingga #4 (pemanfaatan analitik).',
    items: [
      'Extract: mengambil data relevan dari berbagai sistem operasional dan sumber eksternal',
      'Transform: membersihkan kesalahan, menyeragamkan format, serta menggabungkan aturan data (*cleansing*)',
      'Load: memuat data bersih dan terintegrasi ke dalam *data warehouse* atau *data mart*',
      'Analyze: menyajikan laporan dan menemukan pola lewat alat seperti *OLAP* atau *data mining*',
    ],
    explanation:
      'Pipeline *ETL* (*Extract, Transform, Load*) memastikan data operasional mentah yang beragam sudah dibersihkan dan diseragamkan sebelum dimuat ke *data warehouse* dan diolah oleh alat analitik BI.',
  },

  // =========================================================================
  // Bab 10: E-Commerce, Pasar & Barang Digital (sim-081 .. sim-100)
  // 6 mcq, 4 true-false, 4 multi-select, 4 matching, 2 ordering
  // =========================================================================
  {
    id: 'sim-081',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai delapan fitur unik teknologi e-commerce.',
    prompt:
      'Melalui situs web interaktif, toko pakaian daring tidak hanya menampilkan foto produk tetapi juga video 360 derajat, obrolan langsung dua arah dengan penata gaya, serta panduan ukuran yang menyesuaikan bentuk tubuh pembeli. Kombinasi fitur unik e-commerce yang paling menonjol di sini adalah...',
    options: [
      'Richness dan interactivity',
      'Global reach dan menu cost',
      'Ubiquity dan asymmetric information',
      'Disintermediation dan marginal cost',
    ],
    correctIndex: 0,
    explanation:
      '*Richness* berkaitan dengan kompleksitas dan kekayaan isi pesan (teks, audio, video beresolusi tinggi), sedangkan *interactivity* memungkinkan komunikasi dua arah antara penjual dan pembeli secara langsung.',
  },
  {
    id: 'sim-082',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai dampak pasar digital terhadap mekanisme harga.',
    prompt:
      'Sebuah maskapai penerbangan menyesuaikan tarif tiket secara otomatis beberapa kali sehari berdasarkan sisa kursi, hari keberangkatan, dan lonjakan permintaan pencarian rute tertentu. Praktik penetapan harga pasar digital ini disebut...',
    options: [
      'Menu cost elimination',
      'Dynamic pricing (penetapan harga dinamis)',
      'Disintermediation saluran distribusi',
      'Fixed-rate subscription model',
    ],
    correctIndex: 1,
    explanation:
      '*Dynamic pricing* berarti harga barang atau jasa berubah secara real-time berdasarkan karakteristik permintaan pelanggan dan situasi pasokan penjual. Hal ini dipermudah oleh rendahnya *menu costs* (biaya mengubah harga) di pasar digital.',
  },
  {
    id: 'sim-083',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai ekonomi barang digital (*digital goods*).',
    prompt:
      'Sebuah studio perangkat lunak menghabiskan dana USD 5 juta untuk memproduksi satu aplikasi edukasi. Namun ketika aplikasi tersebut diunduh oleh pembeli ke-100.000, biaya untuk membuat satu salinan tambahan hampir nol rupiah. Karakteristik ekonomi barang digital yang tergambar adalah...',
    options: [
      'Biaya marginal selalu naik drastis setiap kali jumlah pembeli bertambah',
      'Barang digital memiliki biaya pengiriman fisik yang jauh lebih mahal daripada barang cetak',
      'Biaya produksi unit pertama sangat tinggi, tetapi biaya marginal (*marginal cost*) salinan tambahan mendekati nol',
      'Barang digital tidak dapat diunduh ulang setelah dibeli oleh konsumen pertama',
    ],
    correctIndex: 2,
    explanation:
      'Barang digital (musik, video, *e-book*, perangkat lunak) membutuhkan investasi produksi unit pertama yang besar, tetapi biaya replikasi/unit tambahan (*marginal cost*) mendekati nol dan biaya distribusi via Internet sangat rendah.',
  },
  {
    id: 'sim-084',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat untuk membedakan strategi *pure-play* dan *clicks-and-mortar*.',
    prompt:
      'Perusahaan seperti Walmart memanfaatkan ratusan gedung toko fisiknya sekaligus membuka portal belanja daring tempat pelanggan dapat memesan online lalu mengambil barang langsung di toko terdekat, berbeda dari pendekatan awal Amazon yang murni daring tanpa toko fisik. Strategi Walmart tersebut dikenal sebagai...',
    options: [
      'Pure-play e-commerce',
      'Peer-to-peer (C2C) barter',
      'Clicks-and-mortar (hibrida fisik dan daring)',
      'Electronic Data Interchange (EDI) tertutup',
    ],
    correctIndex: 2,
    explanation:
      'Perusahaan *clicks-and-mortar* mengintegrasikan kehadiran toko fisik (*bricks-and-mortar*) dengan kanal penjualan daring (*clicks*). Sebaliknya, *pure-play* (seperti model awal Amazon) beroperasi sepenuhnya melalui kanal Internet tanpa toko fisik.',
  },
  {
    id: 'sim-085',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai variasi model bisnis dan model pendapatan e-commerce.',
    prompt:
      'Perbandingan tiga raksasa digital menunjukkan perbedaan cara utama memperoleh pendapatan: platform lelang eBay memungut persentase dari setiap transaksi sukses, Netflix menarik iuran bulanan untuk akses konten hiburan, sedangkan Groupon menghubungkan pembeli lokal dengan merchant lewat kupon diskon bersama. Pernyataan yang tepat mengenai model pendapatan utama ketiganya adalah...',
    options: [
      'Ketiganya semata-mata mengandalkan penjualan langsung barang fisik (*sales revenue model*)',
      'Netflix memakai *affiliate fee*, sedangkan eBay hanya memperoleh uang dari iklan spanduk gratis',
      'Groupon adalah jaringan *Private Industrial Network* B2B tertutup khusus manufaktur otomotif',
      'eBay memakai *transaction fee*, Netflix memakai *subscription*, dan Groupon memperoleh komisi dari kesepakatan transaksi lokal',
    ],
    correctIndex: 3,
    explanation:
      'eBay menghasilkan pendapatan utama lewat *transaction fee* (komisi tiap transaksi), Netflix lewat *subscription revenue model* (langganan berkala), dan Groupon mengoordinasikan pembelian grup dengan komisi per kupon yang terjual.',
  },
  {
    id: 'sim-086',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat untuk membedakan mekanisme perdagangan B2B.',
    prompt:
      'Bandingkan dua platform B2B berikut: (1) **VW Group Supply** dimiliki dan dioperasikan oleh grup otomotif Volkswagen khusus untuk berkoordinasi dengan para pemasoknya sendiri; (2) **Exostar** adalah pasar elektronik industri kedirgantaraan dan pertahanan independen yang mempertemukan banyak pembeli besar dan banyak pemasok. Klasifikasi yang paling tepat adalah...',
    visual: {
      kind: 'table',
      title: 'Perbandingan Kasus B2B',
      headers: ['Platform', 'Struktur Kepemilikan', 'Pihak Terlibat'],
      rows: [
        ['VW Group Supply', 'Satu perusahaan pembeli utama', 'Perusahaan induk dan jaringan pemasok tetap'],
        ['Exostar', 'Pihak ketiga / konsorsium industri', 'Banyak pembeli dan banyak pemasok seindustri'],
      ],
    },
    options: [
      'VW Group Supply adalah *Private Industrial Network*, sedangkan Exostar adalah *Exchange* (Net Marketplace vertikal)',
      'VW Group Supply adalah *C2C auction*, sedangkan Exostar adalah *social commerce* ritel',
      'Keduanya merupakan portal *content provider* untuk pelanggan rumah tangga',
      'VW Group Supply adalah *Horizontal Net Marketplace*, sedangkan Exostar adalah *EDI* poin-ke-poin',
    ],
    correctIndex: 0,
    explanation:
      '*Private Industrial Network* (seperti VW Group Supply) merupakan jaringan pribadi milik satu perusahaan besar untuk kolaborasi rantai pasoknya sendiri. *Exchange* (seperti Exostar) adalah pasar B2B pihak ketiga tempat banyak pembeli dan penjual dalam satu industri vertikal bertransaksi.',
  },
  {
    id: 'sim-087',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Nilai dampak *information density* pada pasar e-commerce.',
    statement:
      'Fitur *information density* dalam teknologi e-commerce menurunkan biaya penyimpanan, pemrosesan, dan komunikasi informasi secara drastis sekaligus meningkatkan akurasi serta ketepatan waktu informasi yang tersedia bagi pembeli maupun penjual.',
    correctAnswer: true,
    explanation:
      'Benar. *Information density* membuat total jumlah dan kualitas informasi di pasar meningkat tajam, meningkatkan transparansi harga (*price transparency*), dan menekan biaya akses informasi.',
  },
  {
    id: 'sim-088',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Periksa proporsi anggaran pengembangan dan pengelolaan situs e-commerce.',
    statement:
      'Dalam anggaran operasional situs e-commerce rata-rata, sekitar 90% dana dihabiskan untuk desain tampilan awal saja, sedangkan pemeliharaan sistem dan pembaruan konten hanya membutuhkan kurang dari 10%.',
    correctAnswer: false,
    explanation:
      'Salah. Pengalaman industri menunjukkan bahwa sekitar 50% dari total anggaran situs e-commerce dialokasikan khusus untuk pemeliharaan sistem (*system maintenance*) dan pembuatan/pembaruan konten secara berkelanjutan.',
  },
  {
    id: 'sim-089',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi konsep pemasaran *long tail* dalam e-commerce.',
    statement:
      'Konsep *long tail marketing* menjelaskan bagaimana toko daring mampu menghasilkan pendapatan signifikan dengan menjual beragam produk *niche* bervolume penjualan rendah berkat biaya distribusi dan etalase digital yang jauh lebih murah daripada toko fisik.',
    correctAnswer: true,
    explanation:
      'Benar. Tanpa keterbatasan ruang rak fisik, platform daring dapat melayani segmen kecil (*niche*) dalam jumlah sangat banyak yang secara akumulatif membentuk pangsa penjualan besar (*long tail*).',
  },
  {
    id: 'sim-090',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Tinjau perbedaan antara *Exchanges* B2B dan *Private Industrial Networks*.',
    statement:
      '*Exchanges* B2B merupakan jaringan tertutup yang hanya dikendalikan oleh satu perusahaan manufaktur besar untuk mengoordinasikan pemasok tetapnya tanpa mengizinkan pesaing masuk.',
    correctAnswer: false,
    explanation:
      'Salah. Pernyataan tersebut mendefinisikan *Private Industrial Network* (extranet milik satu perusahaan). *Exchanges* adalah pasar elektronik pihak ketiga yang mempertemukan banyak pembeli dan banyak pemasok di suatu industri.',
  },
  {
    id: 'sim-091',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA yang termasuk delapan fitur unik teknologi e-commerce.',
    prompt: 'Manakah fitur unik teknologi e-commerce yang memperluas cakupan pasar serta menyederhanakan integrasi global?',
    options: [
      '*Ubiquity* (tersedia di mana saja dan kapan saja melampaui batas toko fisik)',
      '*Global reach* (melampaui batas budaya, wilayah, dan negara dengan biaya rendah)',
      'Kewajiban memakai format kabel jaringan lokal tertutup per kecamatan',
      '*Universal standards* (satu standar teknologi Internet yang diadopsi di seluruh dunia)',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Delapan fitur unik e-commerce meliputi: *ubiquity*, *global reach*, *universal standards*, *richness*, *interactivity*, *information density*, *personalization/customization*, dan *social technology*.',
  },
  {
    id: 'sim-092',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA dampak efisiensi ekonomi yang biasanya terjadi pada pasar digital.',
    prompt: 'Dibandingkan pasar fisik tradisional, bagaimana pasar digital memengaruhi biaya transaksi dan informasi?',
    options: [
      '*Information asymmetry* berkurang karena konsumen mudah membandingkan harga dan spesifikasi',
      '*Transaction costs* melonjak lima kali lipat akibat otomatisasi jaringan',
      '*Search costs* turun karena konsumen lebih cepat menemukan produk serta harga terbaik',
      '*Menu costs* (biaya penjual mengubah label harga) menjadi jauh lebih rendah',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Pasar digital mengurangi *information asymmetry*, menekan *search costs*, menurunkan *transaction costs*, serta memperkecil *menu costs* sehingga mempermudah *dynamic pricing* dan *price transparency*.',
  },
  {
    id: 'sim-093',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pendorong utama berkembangnya *social commerce*.',
    prompt: 'Mekanisme fitur sosial manakah yang mendorong pelanggan menemukan dan membeli produk melalui *social commerce*?',
    options: [
      '*Newsfeed* dan *timeline* yang menyebarkan ulasan serta rekomendasi teman secara langsung',
      '*Social sign-on* yang memudahkan login situs belanja memakai akun jejaring sosial',
      '*Collaborative shopping* dan tombol berbagi produk (*social search / recommendation*)',
      'Pengiriman brosur katalog cetak satu arah via pos tahunan tanpa tautan digital',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      '*Social commerce* didorong oleh *newsfeed*, *timeline*, *social sign-on*, *collaborative shopping*, *network notification*, dan pencarian sosial (*social search*) yang memanfaatkan rekomendasi jaringan pertemanan.',
  },
  {
    id: 'sim-094',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA sifat ekonomi barang digital (*digital goods*) dibanding barang fisik.',
    prompt: 'Manakah karakteristik utama barang digital seperti musik *streaming*, film, atau *e-book*?',
    options: [
      'Biaya produksi unit pertama (*first unit cost*) umumnya sangat tinggi',
      'Kapasitas produk fisik habis dan tidak bisa disalin ulang tanpa pabrik baru',
      'Biaya produksi unit tambahan (*marginal cost*) mendekati nol',
      'Biaya pengiriman melalui Internet sangat rendah dan harga dapat disesuaikan secara fleksibel',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Barang digital tidak mudah rusak atau habis saat diduplikasi; investasi terbesar ada pada unit pertama, sedangkan *marginal cost* dan biaya distribusi digital mendekati nol.',
  },
  {
    id: 'sim-095',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan model pendapatan (*revenue model*) e-commerce di kolom kiri dengan cara kerjanya di kolom kanan.',
    prompt: 'Cocokkan keempat model pendapatan e-commerce berikut dengan sumber pemasukan utamanya.',
    pairs: [
      { left: 'Advertising Revenue Model', right: 'Menyediakan ruang konten gratis lalu menarik biaya dari pengiklan atas tayangan audiens' },
      { left: 'Subscription Revenue Model', right: 'Menarik iuran rutin bulanan atau tahunan untuk akses konten atau layanan berkelanjutan' },
      { left: 'Transaction Fee Revenue Model', right: 'Memungut komisi atau persentase biaya atas setiap transaksi yang difasilitasi platform' },
      { left: 'Affiliate Revenue Model', right: 'Memberikan komisi rujukan ketika tautan dari suatu situs berhasil mengarahkan pembeli' },
    ],
    explanation:
      'Enam model pendapatan utama e-commerce adalah *advertising*, *sales*, *subscription*, *free/freemium*, *transaction fee*, dan *affiliate*.',
  },
  {
    id: 'sim-096',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan model bisnis e-commerce di kolom kiri dengan contoh platform dan perannya di kolom kanan.',
    prompt: 'Hubungkan keempat model bisnis B2C/C2C berikut dengan ilustrasi yang paling tepat.',
    pairs: [
      { left: 'E-tailer', right: 'Menjual produk fisik langsung kepada konsumen secara daring layaknya toko ritel virtual (mis. Amazon)' },
      { left: 'Content Provider', right: 'Menghasilkan pendapatan dengan mendistribusikan konten digital seperti berita, musik, dan video (mis. Netflix)' },
      { left: 'Market Creator', right: 'Membangun lingkungan digital tempat pembeli dan penjual saling bertemu serta bertransaksi (mis. eBay)' },
      { left: 'Service Provider', right: 'Menawarkan layanan daring seperti penyimpanan *cloud*, manajemen foto, atau pemrosesan pembayaran' },
    ],
    explanation:
      'Model bisnis e-commerce berbeda menurut cara menciptakan nilai: *e-tailer* menjual barang, *content provider* menjual konten, *market creator* menyediakan platform pertemuan, dan *service provider* menjual jasa digital.',
  },
  {
    id: 'sim-097',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan mekanisme perdagangan B2B di kolom kiri dengan karakteristik utamanya di kolom kanan.',
    prompt: 'Cocokkan keempat konsep perdagangan antarperusahaan (B2B) berikut.',
    pairs: [
      { left: 'EDI (Electronic Data Interchange)', right: 'Pertukaran otomatis dokumen transaksi standar seperti faktur dan pesanan langsung antarkomputer mitra' },
      { left: 'Private Industrial Network', right: 'Jaringan tertutup milik satu perusahaan pembeli besar untuk kolaborasi rantai pasok bersama pemasoknya' },
      { left: 'Vertical Net Marketplace', right: 'Pasar daring yang memfasilitasi transaksi bahan baku langsung untuk satu industri spesifik (mis. otomotif)' },
      { left: 'Horizontal Net Marketplace', right: 'Pasar daring yang menjual kebutuhan tidak langsung (MRO/alat kantor) lintas berbagai jenis industri' },
    ],
    explanation:
      '*EDI* mengotomatiskan dokumen antarperusahaan, *Private Industrial Network* dimiliki satu pemain besar, *Vertical Net Marketplace* berfokus pada satu industri, dan *Horizontal Net Marketplace* melayani barang tidak langsung lintas industri.',
  },
  {
    id: 'sim-098',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan layanan berbasis lokasi (*m-commerce*) dan konsep pemasaran digital di kolom kiri dengan contohnya di kolom kanan.',
    prompt: 'Hubungkan keempat istilah berikut dengan skenario penggunaan di perangkat seluler.',
    pairs: [
      { left: 'Geosocial Services', right: 'Aplikasi memberitahu pengguna lokasi teman terdekat yang sedang berkumpul di sekitar kawasan tertentu' },
      { left: 'Geoadvertising', right: 'Toko kopi mengirim kupon diskon otomatis ke ponsel saat pengguna berjalan dalam radius 500 meter' },
      { left: 'Geoinformation Services', right: 'Aplikasi menampilkan daftar harga rumah yang dijual atau jam operasional apotek terdekat dari lokasi pengguna' },
      { left: 'Crowdsourcing / Wisdom of Crowds', right: 'Memanfaatkan gagasan, ulasan, dan penilaian banyak pengguna sekaligus untuk memecahkan masalah atau memilih produk' },
    ],
    explanation:
      'Tiga layanan berbasis lokasi *m-commerce* terdiri atas *geosocial* (lokasi teman), *geoadvertising* (iklan sesuai radius lokasi), dan *geoinformation* (informasi layanan terdekat). Sementara *crowdsourcing* memanfaatkan kontribusi kolektif khalayak.',
  },
  {
    id: 'sim-099',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun alur tiga lapis perancangan situs e-commerce dari sasaran bisnis strategis hingga detail teknis dan pemeliharaan.',
    prompt: 'Urutkan tahapan desain situs e-commerce berikut dari posisi #1 hingga #4.',
    items: [
      'Business Objectives: menetapkan daftar kapabilitas bisnis yang ingin dicapai situs (mis. menampilkan katalog atau menerima pesanan)',
      'System Functionality: menerjemahkan tujuan bisnis ke fitur sistem spesifik (mis. keranjang belanja, mesin pencari, sistem pembayaran)',
      'Information Requirements: merinci elemen data yang dibutuhkan tiap fungsi (mis. SKU, gambar produk, stok, alamat pengiriman)',
      'Implementasi, pengujian teknis, serta pemeliharaan dan pembaruan konten berkelanjutan',
    ],
    explanation:
      'Pengembangan situs e-commerce selalu mengalir dari sasaran bisnis (*business objectives*) -> fungsi sistem (*system functionality*) -> kebutuhan informasi (*information requirements*), sebelum masuk ke implementasi dan pemeliharaan (~50% anggaran).',
  },
  {
    id: 'sim-100',
    courseId: 'sim',
    topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susun urutan saluran distribusi produk tradisional dari hulu (pabrik) ke hilir (pembeli akhir) untuk memahami lapisan perantara yang dapat dipangkas oleh *disintermediation*.',
    prompt: 'Urutkan rantai distribusi tradisional berikut dari posisi #1 (paling awal) hingga #4 (paling akhir).',
    items: [
      'Produsen / Pabrik (penghasil barang asli)',
      'Distributor / Grosir (perantara penyalur volume besar)',
      'Pengecer / Retailer (toko fisik penjual satuan)',
      'Konsumen Akhir (pembeli dan pengguna produk)',
    ],
    explanation:
      'Dalam rantai tradisional, barang melewati produsen -> distributor -> pengecer -> konsumen akhir. Fenomena *disintermediation* pada e-commerce memangkas lapisan perantara (distributor dan/atau pengecer) sehingga produsen dapat menjual langsung kepada konsumen dengan harga lebih kompetitif.',
  },
];
