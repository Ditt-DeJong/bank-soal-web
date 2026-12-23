import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const dtiEssayQuestions: EssayQuestion[] = [
  {
    id: 'dti-e-01',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Uraikan jawaban secara terstruktur dalam beberapa paragraf singkat atau poin bernomor yang jelas.',
    prompt:
      'Sebuah jaringan minimarket mencatat ribuan baris transaksi harian berupa tanggal, kode barang, dan jumlah unit terjual. Laporan rekap stok baru dikirim ke manajer tiga minggu setelah akhir bulan dan masih memuat duplikasi kode barang. Analisislah kasus tersebut dengan membedakan **data**, **informasi**, dan **pengetahuan (knowledge)**, mengidentifikasi **karakteristik informasi berkualitas** yang dilanggar, serta menjelaskan **fungsi utama TI** yang perlu diperbaiki.',
    modelAnswer:
      'Deretan transaksi mentah seperti tanggal, kode barang, dan jumlah unit merupakan **data** karena belum memiliki konteks keputusan. Ketika transaksi tersebut dikelompokkan dan diringkas menjadi tren penjualan bulanan, bentuknya berubah menjadi **informasi**. Jika manajer memadukan laporan tren tersebut dengan pengalaman operasional dan pemahaman musim belanja untuk memutuskan jumlah pemesanan ulang barang, hal itu menjadi **pengetahuan (knowledge)**.\n\nPada kasus ini, terdapat dua karakteristik informasi berkualitas yang dilanggar. Pertama, **tepat waktu (timeliness)** dilanggar karena laporan terlambat tiga minggu sehingga kehilangan nilai untuk keputusan pengadaan segera. Kedua, **akurat** dilanggar karena adanya duplikasi kode barang yang menimbulkan bias perhitungan stok. Selain itu, **relevansi** ikut terganggu bila data terlambat tersebut tidak lagi mencerminkan kondisi rak terkini.\n\nUntuk memperbaikinya, organisasi harus menata ulang enam fungsi utama TI: **Capture** (validasi otomatis saat pemindaian barcode untuk mencegah duplikasi), **Processing** (agregasi waktu nyata dan pembersihan data), **Generating** (pembuatan laporan atau dasbor ringkas yang terstruktur), **Storage** (penyimpanan terpusat di basis data), **Retrieval** (akses cepat oleh manajer kapan saja), dan **Transmission** (distribusi otomatis melalui jaringan internal tanpa jeda tiga minggu).',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan data, informasi, dan pengetahuan (knowledge) secara tepat',
        weight: 35,
        keywords: ['data', 'informasi', 'pengetahuan', 'knowledge', 'fakta mentah', 'konteks', 'keputusan'],
      },
      {
        id: 'r2',
        label: 'Mengidentifikasi karakteristik informasi yang dilanggar (tepat waktu, akurat, relevan)',
        weight: 35,
        keywords: ['tepat waktu', 'timeliness', 'akurat', 'duplikasi', 'relevansi', 'terstruktur', 'komprehensif'],
      },
      {
        id: 'r3',
        label: 'Mengusulkan perbaikan melalui fungsi utama TI',
        weight: 30,
        keywords: ['capture', 'processing', 'generating', 'storage', 'retrieval', 'transmission', 'validasi'],
      },
    ],
    explanation:
      'Nilai sebuah sistem informasi bergantung pada kemampuannya mengolah data mentah menjadi informasi yang akurat, relevan, terstruktur, komprehensif, dan tepat waktu untuk mendukung pembentukan pengetahuan dan keputusan manajerial.',
  },
  {
    id: 'dti-e-02',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Jelaskan hubungan antarkonsep secara runtut dengan mengaitkan langsung ke skenario yang diberikan.',
    prompt:
      'Sebuah rumah sakit menerapkan aplikasi antrean pasien digital, tetapi beberapa pasien lanjut usia tetap salah masuk poli karena notifikasi layar membingungkan dan koneksi Wi-Fi ruang tunggu kerap terputus. Analisislah masalah ini menggunakan **model komunikasi** (minimal lima elemen), prinsip **High-Tech-High-Touch**, serta peran komponen **People** dalam lima komponen CBIS.',
    modelAnswer:
      'Dalam **model komunikasi**, sistem antrean bertindak sebagai **Sender** yang menyusun pesan jadwal ruang poli lalu melakukan **Encoding** menjadi teks atau simbol nomor pada layar dan notifikasi aplikasi. Pesan dikirim melalui **Channel** berupa jaringan Wi-Fi dan layar ruang tunggu. Terputusnya Wi-Fi dan tampilan istilah yang membingungkan berperan sebagai **Noise** (gangguan teknis maupun semantik) yang menghambat **Decoding** oleh pasien lanjut usia. Karena tidak ada mekanisme konfirmasi yang ramah, **Feedback** dari pasien tidak segera tertangkap oleh petugas sehingga kesalahan ruangan terjadi.\n\nSesuai prinsip **High-Tech-High-Touch**, semakin canggih teknologi informasi yang digunakan (high-tech), semakin penting pula sentuhan manusiawi, empati, dan interaksi personal (high-touch). Rumah sakit tidak cukup hanya mengandalkan aplikasi seluler, tetapi juga perlu menyediakan petugas pemandu di ruang tunggu serta papan petunjuk fisik yang kontras dan jelas.\n\nPada kerangka lima komponen **Computer-Based Information System (CBIS)** yaitu Hardware, Software, Database, Network, dan **People**, keberhasilan sistem sangat ditentukan oleh People (pengguna, dokter, perawat, dan staf layanan). Perbaikan mencakup pelatihan petugas untuk memantau kendala pasien, perancangan antarmuka yang ramah lansia, serta penguatan stabilitas komponen Network agar gangguan komunikasi berkurang drastis.',
    rubric: [
      {
        id: 'r1',
        label: 'Memetakan elemen model komunikasi pada skenario rumah sakit',
        weight: 40,
        keywords: ['sender', 'encoding', 'channel', 'noise', 'decoding', 'feedback', 'gangguan'],
      },
      {
        id: 'r2',
        label: 'Menerapkan prinsip High-Tech-High-Touch secara kontekstual',
        weight: 30,
        keywords: ['high-tech-high-touch', 'high-tech', 'high-touch', 'empati', 'manusiawi', 'tatap muka'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan peran komponen People dan kaitannya dengan komponen CBIS lain',
        weight: 30,
        keywords: ['cbis', 'people', 'brainware', 'hardware', 'software', 'database', 'network'],
      },
    ],
    explanation:
      'Implementasi TI di layanan publik membutuhkan alur komunikasi yang bebas noise dan dilengkapi feedback, ditopang keseimbangan antara teknologi canggih (high-tech) dan pendampingan manusia (high-touch).',
  },
  {
    id: 'dti-e-03',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Uraikan tahapan kerja CPU, peran unit internal, serta perbedaan eksekusi serial dan pipelining.',
    prompt:
      'Jelaskan bagaimana sebuah prosesor menjalankan instruksi program melalui empat tahap **siklus mesin (machine cycle)** dengan menyebutkan peran **Control Unit (CU)**, **ALU**, dan **register** yang relevan. Setelah itu, jelaskan mengapa teknik **pipelining** mampu meningkatkan throughput dibanding pemrosesan serial biasa serta sebutkan dua faktor perangkat keras lain yang memengaruhi kecepatan CPU.',
    modelAnswer:
      'Siklus mesin terdiri dari empat tahap berurutan. Pertama, **Fetch**, yaitu **Control Unit (CU)** mengambil instruksi dari memori utama menggunakan alamat yang disimpan pada **Address Register** lalu menampungnya sementara pada **Storage Register**. Kedua, **Decode**, yaitu CU menerjemahkan kode instruksi menjadi sinyal kendali yang dipahami sirkuit CPU. Ketiga, **Execute**, yaitu operasi aritmatika atau logika dijalankan oleh **Arithmetic Logic Unit (ALU)**, dengan hasil sementara ditampung pada **Accumulator**. Keempat, **Store**, yaitu hasil komputasi dituliskan kembali dari register ke memori utama atau disimpan di **General Purpose Register** untuk dipakai instruksi berikutnya.\n\nPada pemrosesan **serial** biasa, CPU harus menyelesaikan seluruh siklus Fetch sampai Store untuk instruksi pertama sebelum memulai Fetch instruksi kedua sehingga sebagian sirkuit menganggur. Pada teknik **pipelining**, tahap-tahap tersebut ditumpangtindihkan: ketika instruksi pertama masuk tahap Decode, CPU langsung melakukan Fetch terhadap instruksi kedua. Dengan demikian, jumlah instruksi yang selesai per satuan waktu (throughput) meningkat signifikan.\n\nFaktor kinerja lain yang turut memengaruhi kecepatan CPU antara lain **System Clock** (frekuensi denyut operasi dalam MHz atau GHz), **Bus Width** (banyaknya bit yang mengalir serentak pada jalur data), **Word Size** (jumlah bit maksimum yang diproses dalam satu operasi), serta ukuran **Cache Memory** di dekat CPU yang memangkas waktu tunggu akses ke RAM.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan urutan empat tahap siklus mesin (Fetch, Decode, Execute, Store)',
        weight: 30,
        keywords: ['fetch', 'decode', 'execute', 'store', 'siklus mesin', 'machine cycle'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan peran CU, ALU, dan register CPU',
        weight: 25,
        keywords: ['control unit', 'alu', 'address register', 'storage register', 'accumulator', 'register'],
      },
      {
        id: 'r3',
        label: 'Membedakan eksekusi serial dan pipelining serta dampaknya pada throughput',
        weight: 25,
        keywords: ['pipelining', 'serial', 'throughput', 'tumpang tindih', 'berbarengan', 'instruksi'],
      },
      {
        id: 'r4',
        label: 'Menyebutkan faktor kinerja CPU pendukung',
        weight: 20,
        keywords: ['system clock', 'bus width', 'word size', 'cache', 'mhz', 'ghz'],
      },
    ],
    explanation:
      'Kinerja prosesor tidak hanya ditentukan oleh frekuensi clock, melainkan juga oleh efisiensi siklus mesin melalui pipelining, lebar jalur data (bus width), word size, dan keberadaan cache memory.',
  },
  {
    id: 'dti-e-04',
    courseId: 'dti',
    topic: 'Arsitektur Komputer, Hardware & Storage',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Bandingkan karakteristik tiap media memori/penyimpanan lalu rumuskan rekomendasi arsitektur berlapis.',
    prompt:
      'Sebuah bank harus merancang sistem penyimpanan yang mampu menangani ribuan transaksi aktif per detik sekaligus menyimpan arsip riwayat transaksi selama sepuluh tahun. Bandingkan **SRAM**, **DRAM**, **Flash Memory (SSD)**, **Magnetic Disk (HDD)**, dan **Magnetic Tape** berdasarkan karakteristik media penyimpanan (**speed**, **volatility**, **access method**, **portability**, dan **capacity**), lalu susun rekomendasi penempatan masing-masing media pada sistem bank tersebut.',
    modelAnswer:
      'Pada memori utama yang bersifat **volatile** (data hilang saat daya listrik mati), **SRAM** menyimpan bit menggunakan rangkaian flip-flop tanpa perlu penyegaran ulang (refresh) sehingga berkecepatan sangat tinggi, namun berkapasitas kecil dan berbiaya mahal; media ini ideal dipakai sebagai **Cache Memory** di dekat CPU. Sebaliknya, **DRAM** menyimpan muatan pada kapasitor sehingga memerlukan refresh berkala; kecepatannya di bawah SRAM tetapi berkapasitas lebih besar dan lebih ekonomis sehingga dipakai sebagai **RAM utama** untuk menampung transaksi dan aplikasi yang sedang aktif.\n\nPada penyimpanan sekunder yang bersifat **non-volatile** (data tetap tersimpan tanpa listrik), **Flash Memory (SSD)** berbasis semikonduktor menawarkan akses acak (**random access**) sangat cepat, tahan guncangan, dan cukup portabel sehingga cocok bagi basis data transaksi aktif yang menuntut latensi rendah. **Magnetic Disk (HDD)** memakai piringan magnetik berputar dengan metode random access, menawarkan kapasitas besar dengan biaya per gigabyte lebih rendah sehingga tepat untuk data operasional harian dan salinan cadangan dekat.\n\nSementara itu, **Magnetic Tape** menggunakan metode **serial (sequential) access** sehingga pencarian acak jauh lebih lambat, tetapi berkapasitas sangat besar, tahan lama, portabel untuk dipindahkan ke lokasi offsite, dan paling hemat untuk penyimpanan jangka panjang. Oleh karena itu, arsitektur terbaik bagi bank adalah hierarki berlapis: SRAM untuk cache CPU, DRAM untuk proses aktif, SSD untuk basis data transaksi kritis, HDD untuk penyimpanan operasional menengah, dan Magnetic Tape untuk arsip sepuluh tahun serta cadangan offsite.',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan SRAM dan DRAM (mekanisme penyimpanan, refresh, volatile, fungsi)',
        weight: 35,
        keywords: ['sram', 'dram', 'volatile', 'flip-flop', 'kapasitor', 'refresh', 'cache'],
      },
      {
        id: 'r2',
        label: 'Membandingkan SSD/Flash, Magnetic Disk, dan Magnetic Tape berdasarkan sifat & metode akses',
        weight: 35,
        keywords: ['non-volatile', 'flash', 'magnetic disk', 'magnetic tape', 'random access', 'serial', 'sequential'],
      },
      {
        id: 'r3',
        label: 'Merumuskan rekomendasi penempatan media memakai karakteristik storage',
        weight: 30,
        keywords: ['speed', 'capacity', 'portability', 'arsip', 'offsite', 'hierarki', 'transaksi'],
      },
    ],
    explanation:
      'Tidak ada satu media penyimpanan yang unggul di semua aspek sekaligus. Sistem modern mengombinasikan kecepatan SRAM/DRAM, latensi rendah SSD, kapasitas ekonomis HDD, dan ketahanan biaya rendah pita magnetik untuk arsip jangka panjang.',
  },
  {
    id: 'dti-e-05',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Tuliskan seluruh langkah perhitungan konversi basis bilangan secara jelas, lalu jawab pertanyaan konsepnya.',
    prompt:
      'Konversikan bilangan desimal $219_{10}$ ke dalam **biner (basis 2)** dengan metode pembagian berulang. Setelah itu, gunakan metode pengelompokan bit untuk mengubah hasil biner tersebut menjadi **oktal (basis 8)** dan **heksadesimal (basis 16)**. Jelaskan pula mengapa oktal dan heksadesimal lebih sering dipakai daripada biner saat teknisi membaca alamat memori atau kode warna.',
    modelAnswer:
      'Langkah 1 (Desimal ke Biner dengan pembagian berulang dengan $2$):\n- $219 \\div 2 = 109$ sisa $1$\n- $109 \\div 2 = 54$ sisa $1$\n- $54 \\div 2 = 27$ sisa $0$\n- $27 \\div 2 = 13$ sisa $1$\n- $13 \\div 2 = 6$ sisa $1$\n- $6 \\div 2 = 3$ sisa $0$\n- $3 \\div 2 = 1$ sisa $1$\n- $1 \\div 2 = 0$ sisa $1$\n\nMembaca sisa dari bawah ke atas diperoleh $219_{10} = 11011011_2$ (cek: $128 + 64 + 16 + 8 + 2 + 1 = 219$).\n\nLangkah 2 (Biner ke Oktal, kelompokkan $3$ bit dari kanan):\nTambahkan satu nol di kiri sehingga menjadi $011\\ 011\\ 011_2$. Masing-masing kelompok $011_2 = 3$, sehingga $219_{10} = 333_8$ (cek: $3 \\times 64 + 3 \\times 8 + 3 = 192 + 24 + 3 = 219$).\n\nLangkah 3 (Biner ke Heksadesimal, kelompokkan $4$ bit dari kanan):\nDiperoleh $1101\\ 1011_2$. Nilai $1101_2 = 13_{10} = \\text{D}$ dan $1011_2 = 11_{10} = \\text{B}$, sehingga $219_{10} = \\text{DB}_{16}$ (cek: $13 \\times 16 + 11 = 208 + 11 = 219$).\n\nAlasan penggunaan oktal dan heksadesimal adalah karena $8 = 2^3$ dan $16 = 2^4$, sehingga keduanya memadatkan deretan bit biner panjang menjadi representasi jauh lebih ringkas, mudah dibaca manusia, dan mengurangi risiko salah salin saat memeriksa alamat memori, byte data, atau kode warna `#RRGGBB`.',
    rubric: [
      {
        id: 'r1',
        label: 'Konversi desimal ke biner tepat beserta langkah pembagian berulang',
        weight: 30,
        keywords: ['11011011', 'pembagian', 'sisa', 'basis 2', 'biner', '128'],
      },
      {
        id: 'r2',
        label: 'Pengelompokan 3 bit menghasilkan bilangan oktal 333_8 yang tepat',
        weight: 25,
        keywords: ['333', '3 bit', '011', 'oktal', 'basis 8'],
      },
      {
        id: 'r3',
        label: 'Pengelompokan 4 bit menghasilkan bilangan heksadesimal DB_16 yang tepat',
        weight: 25,
        keywords: ['db', '4 bit', '1101', '1011', 'heksadesimal', 'basis 16'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan keunggulan kepraktisan oktal/heksadesimal dibanding biner',
        weight: 20,
        keywords: ['ringkas', 'mudah dibaca', 'alamat memori', 'kode warna', 'pangkat', 'kesalahan'],
      },
    ],
    explanation:
      'Setiap 1 digit oktal mewakili tepat 3 bit biner ($8=2^3$) dan setiap 1 digit heksadesimal mewakili tepat 4 bit biner ($16=2^4$), sehingga konversi antarbasis tersebut dapat dilakukan langsung tanpa kembali ke desimal.',
  },
  {
    id: 'dti-e-06',
    courseId: 'dti',
    topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 25,
    instruction:
      'Bandingkan ketiga standar pengkodean karakter lalu tunjukkan perhitungan kapasitas file dalam satuan SI.',
    prompt:
      'Bandingkan standar pengkodean karakter **ASCII**, **EBCDIC**, dan **Unicode (16-bit dasar)** dari segi jumlah bit serta jumlah maksimum karakter unik yang dapat diwakili. Selanjutnya, hitunglah estimasi ukuran sebuah dokumen berisi $500.000$ karakter dalam satuan **kB** dan **MB** (tangga SI berbasis $10^3$) jika disimpan memakai $1$ byte per karakter dibandingkan dengan Unicode $16$-bit ($2$ byte per karakter).',
    modelAnswer:
      'Perbandingan tiga standar pengkodean karakter:\n1. **ASCII standar** menggunakan **7 bit** per karakter sehingga mampu mewakili $2^7 = 128$ karakter (cukup untuk huruf Latin dasar, angka, tanda baca, dan kode kendali).\n2. **EBCDIC** menggunakan **8 bit** (1 byte) per karakter sehingga mampu mewakili $2^8 = 256$ karakter dan banyak dipakai pada sistem mainframe IBM klasik.\n3. **Unicode dasar (16-bit)** menggunakan **16 bit** (2 byte) per karakter sehingga mampu mewakili $2^{16} = 65.536$ karakter, mencakup berbagai aksara dunia seperti Arab, Hanzi, Jepang, simbol matematika, dan aksara daerah.\n\nPerhitungan ukuran dokumen berisi $500.000$ karakter dengan tangga kapasitas SI ($1\\text{ kB} = 10^3\\text{ byte}$ dan $1\\text{ MB} = 10^6\\text{ byte}$):\n- Pada format **1 byte/karakter**: $500.000 \\times 1 = 500.000\\text{ byte} = 500\\text{ kB} = 0{,}5\\text{ MB}$.\n- Pada format **Unicode 16-bit (2 byte/karakter)**: $500.000 \\times 2 = 1.000.000\\text{ byte} = 1.000\\text{ kB} = 1\\text{ MB}$.\n\nMeskipun ukuran file Unicode 16-bit dua kali lebih besar daripada pengkodean 1 byte, standar ini tetap dibutuhkan oleh aplikasi modern karena memungkinkan pertukaran teks multibahasa secara seragam tanpa konflik kode karakter.',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan jumlah bit dan kombinasi karakter ASCII, EBCDIC, dan Unicode',
        weight: 35,
        keywords: ['ascii', '7 bit', '128', 'ebcdic', '8 bit', '256', 'unicode', '65536'],
      },
      {
        id: 'r2',
        label: 'Menghitung ukuran file dengan benar dalam byte, kB, dan MB (basis SI)',
        weight: 35,
        keywords: ['500', '1000', '0,5', '0.5', '1 mb', 'kb', 'byte', 'si'],
      },
      {
        id: 'r3',
        label: 'Menyimpulkan trade-off kapasitas dan pentingnya dukungan multibahasa',
        weight: 30,
        keywords: ['multibahasa', 'aksara', 'dua kali', 'kapasitas', 'seragam', 'internasional'],
      },
    ],
    explanation:
      'Penambahan lebar bit pengkodean menggandakan jumlah karakter unik secara eksponensial ($2^n$). Dalam basis SI, $1\\text{ kB} = 10^3$ byte dan $1\\text{ MB} = 10^6$ byte.',
  },
  {
    id: 'dti-e-07',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Uraikan layanan inti sistem operasi, fungsi program pendukung sistem, serta perbedaan konsep Open System dan Open Source.',
    prompt:
      'Sebuah perusahaan rintisan ingin membangun server internal yang stabil dan mudah terintegrasi dengan berbagai perangkat lintas vendor tanpa terkunci pada satu penyedia tertutup. Jelaskan minimal **tiga layanan inti Sistem Operasi (System Control Program)** yang menjaga kestabilan server tersebut, sebutkan peran **System Support Program** yang wajib dipasang, dan bedakan konsep **Open System** dengan **Open Source** dalam keputusan pengadaan perangkat lunak perusahaan.',
    modelAnswer:
      'Sistem Operasi sebagai **System Control Program** menyediakan layanan inti yang menjaga kestabilan server. Pertama, **Manajemen Proses (Process Management)** menjadwalkan dan mengalokasikan waktu CPU secara adil agar banyak layanan dapat berjalan serentak (multitasking). Kedua, **Virtual Memory** meminjam sebagian ruang penyimpanan sekunder sebagai perluasan logis RAM fisik sehingga aplikasi tetap berjalan meski beban memori meningkat. Ketiga, **Manajemen File dan Keamanan** mengatur struktur direktori serta hak akses baca/tulis pengguna. Keempat, **Fault Tolerance** mempertahankan layanan tetap berjalan saat terjadi kegagalan komponen, sementara **GUI** memudahkan administrator baru melakukan konfigurasi visual.\n\nSelain OS, administrator perlu mengandalkan tiga **System Support Program**: **Utility Program** (untuk kompresi, backup, dan pemeliharaan disk rutin), **Performance Monitor** (melacak pemakaian CPU, RAM, dan antrean I/O guna mendeteksi bottleneck), serta **Security Monitor** (memantau aktivitas login, hak akses, dan percobaan gangguan).\n\nDalam pengadaan perangkat lunak, **Open System** menekankan penerapan standar terbuka (misalnya protokol jaringan TCP/IP atau antarmuka standar) agar perangkat keras dan perangkat lunak dari vendor berbeda dapat saling terhubung (**interoperabilitas**). Sebaliknya, **Open Source** merujuk pada keterbukaan kode sumber program yang boleh dipelajari, diaudit, dimodifikasi, dan didistribusikan kembali sesuai lisensinya. Memilih kombinasi keduanya membantu perusahaan menghindari ketergantungan vendor (vendor lock-in).',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan minimal tiga layanan inti Sistem Operasi',
        weight: 40,
        keywords: ['manajemen proses', 'virtual memory', 'manajemen file', 'fault tolerance', 'gui', 'ram', 'cpu'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan peran Utility, Performance Monitor, dan Security Monitor',
        weight: 30,
        keywords: ['utility', 'performance monitor', 'security monitor', 'system support', 'backup', 'bottleneck'],
      },
      {
        id: 'r3',
        label: 'Membedakan Open System dan Open Source secara tepat',
        weight: 30,
        keywords: ['open system', 'open source', 'interoperabilitas', 'standar terbuka', 'kode sumber', 'lisensi'],
      },
    ],
    explanation:
      'Keandalan server bertumpu pada layanan inti OS dan pemantauan System Support Program, sedangkan keluwesan jangka panjang organisasi didukung oleh standar Open System serta keterbukaan kode Open Source.',
  },
  {
    id: 'dti-e-08',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Susun analisis insiden dan rancangan pemulihan dengan menyertakan kerangka keamanan yang diminta.',
    prompt:
      'Sebuah perusahaan logistik mengalami serangan ransomware setelah seorang staf mengklik tautan phishing dan masuk ke server internal tanpa autentikasi ganda. Layanan pelacakan berhenti beroperasi dan muncul ancaman kebocoran data pelanggan. Analisislah insiden tersebut menggunakan **CIA Triad** dan hubungan **Threat-Vulnerability-Risk**, lalu rancang langkah perbaikan berdasarkan **Defense in Depth**, **Zero Trust**, **Backup 3-2-1**, dan alur respons insiden **SOC**.',
    modelAnswer:
      'Berdasarkan **CIA Triad**, serangan ransomware ini melanggar ketiga pilar sekaligus: **Availability** lumpuh karena sistem pelacakan tidak dapat diakses, **Confidentiality** terancam akibat potensi pencurian data pribadi pelanggan (yang juga memicu risiko sanksi hukum **UU PDP**), dan **Integrity** terganggu karena file serta basis data dienkripsi paksa tanpa izin. Dalam model risiko, **Threat** (pelaku ransomware dan phishing) berhasil mengeksploitasi **Vulnerability** (ketiadaan MFA dan rendahnya kewaspadaan pengguna) pada aset bernilai tinggi sehingga menghasilkan **Risk** kebocoran serta penghentian operasi.\n\nPerbaikan jangka panjang harus menerapkan **Defense in Depth** lima lapis dari luar ke dalam: **Fisik** (akses ruang server terkunci), **Jaringan** (firewall dan isolasi layanan publik pada zona **DMZ**), **Host** (hardening, penutupan port tidak perlu, dan patching berkala), **Aplikasi** (validasi input dan proteksi TLS 1.3), hingga **Data** (enkripsi **AES-256** untuk data tersimpan serta hash **SHA-256** untuk memverifikasi keutuhan file).\n\nModel perimeter klasik harus diganti dengan **Zero Trust** berprinsip *"never trust, always verify"*: wajibkan **MFA**, terapkan **RBAC** dan **least privilege**, serta verifikasi setiap akses internal untuk menekan pergerakan lateral penyerang. Untuk ketahanan bencana, jalankan **Backup 3-2-1** (minimal **3** salinan data, pada **2** jenis media berbeda, dengan **1** salinan tersimpan **offsite**).\n\nTerakhir, tim **SOC** menjalankan empat tahap respons insiden: (1) **Deteksi** anomali log melalui **SIEM**, (2) **Isolasi (Containment)** memutus host terinfeksi dari jaringan, (3) **Pemulihan (Recovery)** dari backup bersih yang telah diverifikasi, dan (4) **Evaluasi (Post-Incident)** untuk memperbaiki akar masalah dan melatih staf.',
    rubric: [
      {
        id: 'r1',
        label: 'Menganalisis dampak CIA Triad dan hubungan Threat-Vulnerability-Risk',
        weight: 25,
        keywords: ['confidentiality', 'integrity', 'availability', 'threat', 'vulnerability', 'risk', 'uu pdp'],
      },
      {
        id: 'r2',
        label: 'Menyusun kontrol Defense in Depth lima lapis',
        weight: 25,
        keywords: ['defense in depth', 'fisik', 'jaringan', 'host', 'aplikasi', 'data', 'dmz', 'aes-256'],
      },
      {
        id: 'r3',
        label: 'Menerapkan prinsip Zero Trust dan kontrol akses IAM',
        weight: 25,
        keywords: ['zero trust', 'never trust', 'always verify', 'mfa', 'rbac', 'least privilege', 'lateral'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan strategi Backup 3-2-1 dan siklus respons insiden SOC',
        weight: 25,
        keywords: ['3-2-1', 'offsite', 'soc', 'siem', 'isolasi', 'containment', 'pemulihan', 'evaluasi'],
      },
    ],
    explanation:
      'Insiden ransomware tidak cukup ditangani dengan satu perangkat antivirus. Organisasi memerlukan pertahanan berlapis (Defense in Depth), verifikasi ketat (Zero Trust), pencadangan 3-2-1, serta siklus respons SOC yang disiplin.',
  },
  {
    id: 'dti-e-09',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Jelaskan konsep Big Data, prinsip efisiensi pemrosesan, dan urutan alat dalam pipeline analitik.',
    prompt:
      'Sebuah platform e-commerce nasional menampung jutaan klik pengguna per detik, ulasan teks, foto produk, serta riwayat transaksi dari ratusan juta akun. Analisislah tantangan data tersebut menggunakan kerangka **7V Big Data**, jelaskan keuntungan paradigma pemrosesan **In-Situ** dibandingkan pemrosesan terpusat tradisional, serta uraikan urutan empat komponen **pipeline Big Data** (Apache NiFi, Spark, Hive, dan Zeppelin) beserta peran masing-masing.',
    modelAnswer:
      'Karakteristik data e-commerce tersebut tercermin penuh dalam kerangka **7V Big Data**: **Volume** (skala sangat besar hingga petabyte), **Velocity** (aliran jutaan klik per detik yang menuntut pengolahan cepat), **Variety** (ragam format terstruktur seperti transaksi, semi-terstruktur seperti log JSON, dan tidak terstruktur seperti ulasan teks serta foto), **Veracity** (kualitas, akurasi, dan kebersihan data dari bot atau input ganda), **Value** (nilai bisnis berupa rekomendasi produk dan efisiensi stok), **Variability** (perubahan pola musiman seperti puncak hari belanja), dan **Visualization** (penyajian hasil analitik dalam grafik yang mudah dipahami manajemen).\n\nUntuk memproses volume sebesar itu secara efisien, arsitektur Big Data menerapkan paradigma **In-Situ** (*bring computation to data*). Alih-alih memindahkan petabyte data mentah melalui jaringan menuju satu komputer pusat yang mahal dan lambat, logika komputasi dikirim langsung ke setiap node penyimpanan tempat data lokal berada agar diproses secara paralel.\n\nUrutan **pipeline Big Data** berjalan sebagai berikut: (1) **Apache NiFi** menangani proses ingest dan pengaturan aliran data dari berbagai sumber secara real-time maupun batch, (2) **Apache Spark** menjalankan pemrosesan, transformasi, dan analitik terdistribusi berkecepatan tinggi di memori, (3) **Apache Hive** mengelola penyimpanan terstruktur serta kueri ala SQL pada data warehouse di atas sistem file terdistribusi, dan (4) **Apache Zeppelin** menyediakan notebook kolaboratif serta visualisasi interaktif untuk menyampaikan insight kepada pengambil keputusan.',
    rubric: [
      {
        id: 'r1',
        label: 'Mengaitkan minimal lima hingga tujuh dimensi 7V Big Data ke skenario',
        weight: 40,
        keywords: ['volume', 'velocity', 'variety', 'veracity', 'value', 'variability', 'visualization'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan prinsip dan manfaat efisiensi paradigma In-Situ',
        weight: 30,
        keywords: ['in-situ', 'bring computation to data', 'komputasi', 'jaringan', 'paralel', 'memindahkan'],
      },
      {
        id: 'r3',
        label: 'Menguraikan urutan dan fungsi pipeline NiFi, Spark, Hive, Zeppelin',
        weight: 30,
        keywords: ['nifi', 'spark', 'hive', 'zeppelin', 'ingest', 'visualisasi', 'pipeline'],
      },
    ],
    explanation:
      'Keberhasilan platform Big Data bergantung pada pengelolaan tujuh dimensi data (7V), pemrosesan paralel In-Situ agar tidak tercekik lebar pita jaringan, serta orkestrasi pipeline dari ingest sampai visualisasi.',
  },
  {
    id: 'dti-e-10',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Tunjukkan rumus, langkah perhitungan, interpretasi bisnis, serta perbandingan paradigma pembelajarannya.',
    prompt:
      'Dari $400$ struk transaksi sebuah toko alat tulis, diketahui $160$ transaksi memuat Buku Tulis ($A$), $120$ transaksi memuat Pulpen ($B$), dan $80$ transaksi memuat keduanya sekaligus ($A \\cap B$). Hitunglah nilai **Support($A \\to B$)**, **Confidence($A \\to B$)**, dan **Lift Ratio($A \\to B$)**. Interpretasikan apakah aturan asosiasi tersebut layak dijadikan dasar strategi *bundling* produk, lalu jelaskan perbedaan paradigma antara **Asosiasi** dan **Klasifikasi** dalam Data Mining.',
    modelAnswer:
      'Diketahui total transaksi $N = 400$, $n(A) = 160$, $n(B) = 120$, dan $n(A \\cap B) = 80$.\n\n1. **Support($A \\to B$)**:\n$$\\text{Support}(A \\to B) = \\frac{n(A \\cap B)}{N} = \\frac{80}{400} = 0{,}20 = 20\\%$$\nNilai $\\text{Support}(B) = \\frac{120}{400} = 0{,}30 = 30\\%$, dan $\\text{Support}(A) = \\frac{160}{400} = 0{,}40 = 40\\%$.\n\n2. **Confidence($A \\to B$)**:\n$$\\text{Confidence}(A \\to B) = \\frac{n(A \\cap B)}{n(A)} = \\frac{80}{160} = 0{,}50 = 50\\%$$\nArtinya, dari seluruh pelanggan yang membeli Buku Tulis, sebanyak $50\\%$ juga membeli Pulpen.\n\n3. **Lift Ratio($A \\to B$)**:\n$$\\text{Lift}(A \\to B) = \\frac{\\text{Confidence}(A \\to B)}{\\text{Support}(B)} = \\frac{0{,}50}{0{,}30} = \\frac{5}{3} \\approx 1{,}67$$\n\n**Interpretasi bisnis**: Karena nilai $\\text{Lift} \\approx 1{,}67 > 1$, terdapat **asosiasi positif** antara pembelian Buku Tulis dan Pulpen (kemungkinan pembelian Pulpen naik $1{,}67$ kali lipat saat pelanggan membeli Buku Tulis dibanding rata-rata transaksi). Dengan cakupan $20\\%$ dari seluruh struk dan keyakinan $50\\%$, aturan ini layak dijadikan dasar strategi *bundling* atau penempatan rak berdekatan.\n\n**Perbedaan Asosiasi dan Klasifikasi**: Analisis **Asosiasi** (seperti aturan keranjang belanja) tidak memakai atribut target atau label kelas tetap sehingga umumnya tergolong pencarian pola **unsupervised**. Sebaliknya, **Klasifikasi** tergolong **supervised learning** karena model dilatih dari data historis yang sudah memiliki **label kelas** diskrit (misalnya memprediksi transaksi normal vs spam) dan dievaluasi dengan metrik seperti Confusion Matrix, Akurasi, atau ROC-AUC.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung Support(A->B) = 20% dan Support(B) = 30%',
        weight: 25,
        keywords: ['support', '20%', '0,20', '0.20', '30%', '80/400', '120/400'],
      },
      {
        id: 'r2',
        label: 'Menghitung Confidence(A->B) = 50%',
        weight: 25,
        keywords: ['confidence', '50%', '0,50', '0.50', '80/160'],
      },
      {
        id: 'r3',
        label: 'Menghitung Lift Ratio sekitar 1,67 dan menginterpretasikan asosiasi positif',
        weight: 25,
        keywords: ['lift', '1,67', '1.67', '5/3', 'positif', 'bundling'],
      },
      {
        id: 'r4',
        label: 'Membedakan Asosiasi (tanpa label) dan Klasifikasi (supervised learning)',
        weight: 25,
        keywords: ['supervised', 'unsupervised', 'label', 'kelas', 'klasifikasi', 'confusion matrix'],
      },
    ],
    explanation:
      'Metrik Lift Ratio mencegah kesalahan menilai aturan yang kebetulan populer semata. Lift > 1 menegaskan korelasi positif yang bermakna untuk keputusan promosi dan penempatan produk.',
  },
];

export const dtiEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Contoh Esai Uraian: Membedakan BPR dengan continuous improvement serta mengaitkan empat keuntungan utama TI.',
  question: {
    id: 'dti-ex-06',
    courseId: 'dti',
    topic: 'Konsep Dasar TI, Komunikasi & SI',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 25,
    instruction:
      'Jawablah dengan membandingkan kedua pendekatan perubahan proses lalu uraikan empat keuntungan penerapan TI.',
    prompt:
      'Jelaskan perbedaan antara **Business Process Reengineering (BPR)** dan **continuous improvement** dalam penerapan sistem informasi modern, serta beri contoh bagaimana empat keuntungan utama TI (**Speed, Consistency, Precision, Reliability**) terwujud pada layanan perbankan digital.',
    modelAnswer:
      '**Business Process Reengineering (BPR)** adalah perancangan ulang proses bisnis secara fundamental dan radikal untuk mencapai lonjakan kinerja yang drastis, misalnya memangkas alur persetujuan kredit dari tujuh tahap manual berbasis kertas menjadi satu alur digital otomatis. Sebaliknya, **continuous improvement** adalah penyempurnaan proses yang dilakukan secara bertahap dan berkelanjutan dari waktu ke waktu, misalnya memperbaiki tampilan formulir aplikasi agar waktu isi nasabah berkurang beberapa detik.\n\nPada layanan perbankan digital, empat keuntungan utama TI terwujud sebagai berikut: **Speed** terlihat dari transfer antarbank dan validasi transaksi yang selesai dalam hitungan detik. **Consistency** tampak dari penerapan aturan biaya admin dan bunga yang seragam pada jutaan rekening tanpa kelelahan manusia. **Precision** tercermin dari perhitungan bunga, kurs, dan saldo hingga ketelitian desimal sangat kecil. **Reliability** terwujud melalui sistem yang beroperasi stabil selama 24 jam sehari dengan mekanisme pencadangan data yang andal.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan BPR sebagai perancangan ulang radikal',
        weight: 35,
        keywords: ['bpr', 'radikal', 'fundamental', 'perancangan ulang', 'drastis'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan continuous improvement sebagai perbaikan bertahap',
        weight: 30,
        keywords: ['continuous improvement', 'bertahap', 'berkelanjutan', 'penyempurnaan'],
      },
      {
        id: 'r3',
        label: 'Menguraikan contoh empat keuntungan TI (Speed, Consistency, Precision, Reliability)',
        weight: 35,
        keywords: ['speed', 'consistency', 'precision', 'reliability', 'transfer', 'desimal'],
      },
    ],
    explanation:
      'BPR berorientasi pada lompatan radikal atas desain proses, sedangkan continuous improvement berfokus pada penyempurnaan bertahap. Keduanya memanfaatkan kecepatan, konsistensi, presisi, dan keandalan TI.',
  },
};
