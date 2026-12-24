import type { Question } from '../../types/quiz';

export const manajemenQuestionsPart1: Question[] = [
  // =========================================================================
  // Kepemimpinan dalam Organisasi (manajemen-001 .. manajemen-034)
  // Distribution: 10 mcq, 7 true-false, 7 multi-select, 7 matching, 3 ordering
  // =========================================================================

  // --- MCQ (manajemen-001 .. manajemen-010) ---
  // correctIndex balance: 0(2), 1(3), 2(3), 3(2) -> [0, 1, 2, 3, 1, 2, 0, 3, 1, 2]
  {
    id: 'manajemen-001',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan konsep dasar kepemimpinan.',
    prompt:
      'Di sebuah divisi operasional perusahaan logistik, Raka tidak memegang jabatan kepala seksi. Namun, saat jadwal pengiriman melonjak tajam, rekan-rekannya secara sukarela mengikuti arahan Raka untuk menyusun ulang alur bongkar muat sehingga target keterlambatan turun drastis. Kasus ini paling tepat membuktikan bahwa kepemimpinan pada hakikatnya adalah...',
    options: [
      'Proses memengaruhi, mengarahkan, dan menggerakkan anggota melalui kerja sama untuk mencapai tujuan bersama, bukan sekadar jabatan formal',
      'Kewenangan administratif yang hanya sah dimiliki seseorang setelah menerima surat keputusan promosi struktural',
      'Kemampuan mengendalikan seluruh anggaran operasional dan menjatuhkan sanksi disiplin kepada bawahan langsung',
      'Tindakan menggantikan seluruh pekerjaan teknis rekan tim agar manajer tidak perlu turun ke lapangan',
    ],
    correctIndex: 0,
    explanation:
      'Kepemimpinan bertumpu pada tiga pilar utama, yaitu proses memengaruhi, tujuan bersama, dan kerja sama. Kepemimpinan bukan sekadar jabatan formal: seseorang tanpa posisi struktural tetap dapat menjalankan peran pemimpin ketika mampu mengarahkan dan menggerakkan orang lain mencapai sasaran bersama.',
  },
  {
    id: 'manajemen-002',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan perbandingan fungsi manajemen dan kepemimpinan.',
    prompt:
      'Sebuah rumah sakit daerah baru saja menerapkan sistem rekam medis digital. Kepala instalasi sangat teliti menyusun jadwal pelatihan, alokasi perangkat, dan prosedur operasional standar, tetapi para perawat tetap enggan beralih karena belum memahami manfaat jangka panjang perubahan tersebut. Berdasarkan pembedaan manajemen dan kepemimpinan, aspek apa yang masih perlu diperkuat?',
    visual: {
      kind: 'table',
      title: 'Kondisi Penerapan Sistem Rekam Medis Digital',
      headers: ['Aspek', 'Kondisi di Lapangan'],
      rows: [
        ['Prosedur & jadwal', 'Sudah tersusun rinci dan terukur'],
        ['Sumber daya & target', 'Anggaran perangkat dan batas waktu sudah ditetapkan'],
        ['Komitmen tim', 'Rendah; banyak perawat masih kembali ke formulir kertas'],
        ['Pemahaman visi', 'Belum terhubung dengan tujuan peningkatan mutu layanan pasien'],
      ],
    },
    options: [
      'Menambah jumlah sanksi administratif tanpa mengajak staf berdiskusi mengenai sistem baru',
      'Memperkuat unsur kepemimpinan berupa pemberian arah dan visi, membangun komitmen, serta memotivasi tim menghadapi perubahan',
      'Menghapus seluruh prosedur operasional standar agar perawat bekerja tanpa target waktu',
      'Mengalihkan tugas penyusunan jadwal dan pengawasan anggaran sepenuhnya kepada vendor perangkat lunak',
    ],
    correctIndex: 1,
    explanation:
      'Manajemen dan kepemimpinan bersifat saling melengkapi. Pada kasus tersebut, fungsi manajemen (perencanaan, pengaturan sumber daya, prosedur, dan pengendalian) sudah kuat, sehingga yang perlu diperkuat adalah fungsi kepemimpinan untuk memberi arah/visi, membangun komitmen, dan menggerakkan tim menerima perubahan.',
  },
  {
    id: 'manajemen-003',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai alasan pentingnya kepemimpinan dalam organisasi.',
    prompt:
      'Tim pemasaran dan tim pengembangan produk di sebuah *startup* kuliner sama-sama bekerja lembur setiap pekan. Namun, kampanye promosi tetap mempromosikan fitur lama yang sebenarnya sudah dihapus dari aplikasi sehingga peluncuran produk gagal mencapai target. Situasi ini menunjukkan pentingnya peran kepemimpinan dalam...',
    options: [
      'Memastikan seluruh divisi memiliki jumlah jam lembur yang sama setiap bulan',
      'Menyeragamkan latar belakang pendidikan seluruh anggota tim lintas divisi',
      'Menentukan arah bersama dan menyatukan tim agar setiap bagian bergerak selaras menuju tujuan yang sama',
      'Meminimalkan biaya teknologi dengan menunda setiap pembaruan aplikasi hingga tahun berikutnya',
    ],
    correctIndex: 2,
    explanation:
      'Salah satu alasan utama pentingnya kepemimpinan adalah menentukan arah dan menyatukan tim. Tanpa kedua fungsi tersebut, anggota yang bekerja keras secara terpisah tetap berisiko berjalan ke arah berbeda sehingga hasil kolektif gagal tercapai.',
  },
  {
    id: 'manajemen-004',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai fungsi dan peran pemimpin.',
    prompt:
      'Sebelum melaksanakan pameran tahunan kampus, Dinda memetakan keterampilan setiap anggota panitia: mahasiswa berlatar desain ditempatkan di divisi publikasi, sementara anggota yang teliti dalam pencatatan keuangan ditugaskan mengelola sponsor dan anggaran. Fungsi kepemimpinan yang sedang dijalankan Dinda adalah...',
    options: [
      'Menjadi teladan melalui disiplin pribadi dan integritas',
      'Menyelesaikan konflik antardivisi melalui mediasi terbuka',
      'Memotivasi anggota melalui pemberian penghargaan non-finansial',
      'Mengorganisasi tim dengan membagi tugas sesuai kemampuan masing-masing anggota',
    ],
    correctIndex: 3,
    explanation:
      'Fungsi mengorganisasi dalam kepemimpinan mencakup pembagian tugas dan tanggung jawab sesuai kemampuan anggota agar pekerjaan berjalan efektif, terarah, dan memanfaatkan potensi tim secara optimal.',
  },
  {
    id: 'manajemen-005',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat menganalisis penerapan peran pemimpin dalam kasus konflik kerja.',
    prompt:
      'Di sebuah perusahaan ritel, bagian penjualan menyalahkan bagian gudang karena keterlambatan pengiriman pesanan pelanggan, sedangkan bagian gudang mengeluhkan pesanan mendadak yang tidak sesuai prosedur. Sebagai manajer cabang yang menjalankan fungsi penyelesaian konflik dengan efektif, langkah pertama manakah yang paling tepat?',
    options: [
      'Memotong insentif kedua bagian sekaligus agar perselisihan segera berhenti tanpa dibahas lagi',
      'Mendengarkan penjelasan dari pihak penjualan maupun gudang secara seimbang untuk memetakan akar masalah dan mencari jalan keluar bersama',
      'Berpihak pada bagian penjualan karena divisi tersebut berhadapan langsung dengan sumber pendapatan perusahaan',
      'Membiarkan kedua kepala divisi saling berdebat di grup pesan kantor hingga salah satu mengundurkan diri',
    ],
    correctIndex: 1,
    explanation:
      'Dalam menjalankan fungsi menyelesaikan konflik, pemimpin harus bersikap objektif dengan mendengarkan seluruh pihak terkait, memahami penyebab perbedaan pandangan, lalu memfasilitasi jalan keluar yang adil dan mendukung tujuan bersama.',
  },
  {
    id: 'manajemen-006',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai karakteristik pemimpin efektif.',
    prompt:
      'Target penjualan kuartal kedua di sebuah cabang bank meleset akibat strategi promosi yang sebelumnya ditetapkan sendiri oleh kepala cabang. Dalam rapat evaluasi direksi, ia mengakui secara terbuka kekeliruan analisisnya, tidak menyalahkan staf lapangan, serta langsung mempresentasikan langkah perbaikan yang konsisten dengan laporan data sebenarnya. Karakteristik pemimpin efektif yang paling menonjol ditunjukkan kepala cabang tersebut adalah...',
    options: [
      'Gaya bebas (*laissez-faire*) karena menyerahkan seluruh penentuan promosi kembali kepada staf',
      'Empati semata karena mengutamakan perasaan pribadi dibandingkan pencapaian kinerja cabang',
      'Integritas dan tanggung jawab karena berkata jujur berdasarkan data serta berani menerima konsekuensi keputusannya',
      'Pendekatan otoriter karena langsung menutup ruang diskusi selama rapat evaluasi berlangsung',
    ],
    correctIndex: 2,
    explanation:
      'Pemimpin yang memiliki integritas bersikap jujur, konsisten, dan dapat dipercaya. Sikap tersebut diperkuat oleh rasa tanggung jawab ketika pemimpin berani mengakui dan menerima konsekuensi dari keputusan yang diambilnya, alih-alih melempar kesalahan kepada anggota tim.',
  },
  {
    id: 'manajemen-007',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat membedakan gaya kepemimpinan.',
    prompt:
      'Seorang direktur pabrik tekstil mengajak karyawannya memikirkan visi transisi menuju produksi ramah lingkungan. Ia rutin mengadakan sesi mentoring, mendorong pekerja mengusulkan inovasi penghematan energi, dan memfasilitasi pelatihan keahlian baru bagi operator mesin. Gaya kepemimpinan yang paling dominan diterapkan direktur tersebut adalah...',
    options: [
      'Kepemimpinan transformasional',
      'Kepemimpinan otoriter',
      'Kepemimpinan bebas (*laissez-faire*)',
      'Kepemimpinan transaksional murni',
    ],
    correctIndex: 0,
    explanation:
      'Kepemimpinan transformasional berfokus menginspirasi perubahan melalui visi yang bermakna, mendorong inovasi, serta mengembangkan potensi dan kemampuan anggota tim untuk bertumbuh bersama organisasi.',
  },
  {
    id: 'manajemen-008',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat membedakan gaya demokratis dan *laissez-faire*.',
    prompt:
      'Manakah perbandingan yang paling akurat antara gaya kepemimpinan demokratis dan gaya kepemimpinan bebas (*laissez-faire*) dalam pengelolaan tim kerja?',
    options: [
      'Gaya demokratis melarang anggota menyampaikan gagasan baru, sedangkan *laissez-faire* mewajibkan voting pada setiap keputusan harian',
      'Gaya demokratis hanya cocok untuk tim darurat keselamatan, sedangkan *laissez-faire* hanya cocok untuk pekerja baru tanpa pengalaman',
      'Keduanya menuntut pemimpin mengambil seluruh keputusan utama sendiri lalu menyampaikannya sebagai instruksi satu arah',
      'Gaya demokratis melibatkan anggota dalam diskusi sebelum mengambil keputusan bersama, sedangkan *laissez-faire* memberi kebebasan besar kepada anggota untuk mengatur sendiri pelaksanaan pekerjaannya',
    ],
    correctIndex: 3,
    explanation:
      'Pada gaya demokratis, pemimpin aktif memfasilitasi diskusi dan partisipasi anggota dalam merumuskan keputusan. Sebaliknya, pada gaya *laissez-faire*, pemimpin mendelegasikan kewenangan luas agar anggota dapat mengatur sendiri cara dan langkah pekerjaannya.',
  },
  {
    id: 'manajemen-009',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat menerapkan pendekatan kepemimpinan situasional.',
    prompt:
      'Nadia memimpin tim pengembangan perangkat lunak yang beranggotakan para insinyur senior berpengalaman. Saat tim merancang konsep fitur baru untuk kuartal mendatang, Nadia ingin memaksimalkan gagasan kreatif. Namun, ketika sistem pembayaran tiba-tiba mengalami kebocoran data yang menuntut pemutusan akses dalam lima menit, ia harus segera bertindak. Kombinasi penyesuaian gaya manakah yang paling tepat menurut pendekatan situasional?',
    options: [
      'Menerapkan gaya otoriter pada sesi pencarian ide fitur baru, lalu beralih ke *laissez-faire* saat kebocoran data terjadi',
      'Menggunakan gaya demokratis saat mencari ide fitur baru, lalu beralih ke gaya direktif/otoriter saat menangani insiden kebocoran data mendesak',
      'Mempertahankan gaya *laissez-faire* penuh di kedua situasi agar konsistensi pribadi pemimpin tetap terjaga',
      'Menggunakan gaya transaksional berupa janji bonus tahunan terlebih dahulu sebelum memutus akses sistem yang bocor',
    ],
    correctIndex: 1,
    explanation:
      'Pendekatan situasional menegaskan tidak ada satu gaya yang selalu terbaik. Saat mencari ide baru, gaya demokratis efektif karena membuka partisipasi; sebaliknya, dalam krisis mendesak seperti kebocoran data, gaya direktif/otoriter dibutuhkan untuk keputusan cepat dan instruksi tegas.',
  },
  {
    id: 'manajemen-010',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai strategi motivasi non-finansial pemimpin.',
    prompt:
      'Karena kebijakan efisiensi perusahaan tahun ini, sebuah divisi layanan pelanggan tidak memiliki anggaran tambahan untuk bonus tunai. Meski demikian, tingkat retensi dan semangat kerja staf tetap tinggi. Langkah manajer manakah yang paling efektif menjelaskan keberhasilan tersebut melalui motivasi non-finansial?',
    options: [
      'Menetapkan target harian yang melampaui kapasitas tim agar staf terbiasa bekerja di bawah tekanan tinggi',
      'Membatasi umpan balik hanya berupa teguran umum pada rapat akhir tahun tanpa menyebut pencapaian spesifik',
      'Memberikan pengakuan atas kontribusi, kepercayaan dalam menangani tugas penting, serta kesempatan belajar untuk berkembang',
      'Menghilangkan pembagian peran yang jelas agar setiap staf menebak sendiri prioritas pekerjaannya setiap pagi',
    ],
    correctIndex: 2,
    explanation:
      'Pemimpin dapat membangun motivasi tanpa selalu mengandalkan insentif uang. Bentuk motivasi non-finansial meliputi pengakuan atas kinerja, pemberian kepercayaan, serta kesempatan belajar dan berkembang dalam lingkungan kerja yang adil.',
  },

  // --- TRUE-FALSE (manajemen-011 .. manajemen-017) ---
  // Balance: 3 true, 4 false -> [false, true, false, true, false, true, false]
  {
    id: 'manajemen-011',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai hubungan antara jabatan struktural dan kepemimpinan berikut.',
    statement:
      'Seseorang baru dapat disebut memiliki kepemimpinan apabila telah menduduki jabatan formal seperti manajer, kepala divisi, atau direktur dalam struktur organisasi.',
    correctAnswer: false,
    explanation:
      'Salah. Kepemimpinan bukan sekadar jabatan formal, melainkan proses memengaruhi, mengarahkan, dan menggerakkan orang lain melalui kerja sama untuk mencapai tujuan bersama. Individu tanpa jabatan struktural tetap dapat menunjukkan kepemimpinan yang kuat.',
  },
  {
    id: 'manajemen-012',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai keterkaitan manajemen dan kepemimpinan berikut.',
    statement:
      'Manajemen dan kepemimpinan bersifat saling melengkapi karena organisasi membutuhkan keteraturan rencana sekaligus arah visi dan komitmen untuk bergerak maju menghadapi perubahan.',
    correctAnswer: true,
    explanation:
      'Benar. Manajemen menekankan perencanaan, pengaturan sumber daya, prosedur, target, dan pengendalian demi keteraturan, sedangkan kepemimpinan menekankan visi, motivasi, komitmen, dan inovasi demi gerak bersama. Keduanya saling membutuhkan.',
  },
  {
    id: 'manajemen-013',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai makna karakteristik percaya diri bagi seorang pemimpin.',
    statement:
      'Pemimpin yang percaya diri adalah pemimpin yang menolak kritik bawahan dan bersikap keras terhadap pendapat berbeda agar kewibawaannya tetap terjaga.',
    correctAnswer: false,
    explanation:
      'Salah. Dalam karakteristik pemimpin efektif, percaya diri berarti bersikap tegas dan yakin dalam mengarahkan tim tanpa merendahkan anggota maupun menutup diri terhadap masukan yang membangun.',
  },
  {
    id: 'manajemen-014',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai kesesuaian gaya kepemimpinan bebas (*laissez-faire*).',
    statement:
      'Pendekatan pendelegasian atau gaya *laissez-faire* berpotensi efektif apabila diterapkan pada tim yang anggotanya sudah berpengalaman, mandiri, dan memiliki kompetensi tinggi.',
    correctAnswer: true,
    explanation:
      'Benar. Berdasarkan pendekatan situasional, anggota yang sudah berpengalaman dan kompeten mampu mengatur pekerjaannya sendiri secara bertanggung jawab sehingga kebebasan yang terukur justru meningkatkan efisiensi dan rasa memiliki.',
  },
  {
    id: 'manajemen-015',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai ciri gaya kepemimpinan transaksional berikut.',
    statement:
      'Pemimpin bergaya transaksional terutama menggerakkan anggota melalui inspirasi visi perubahan besar dan pengembangan diri jangka panjang, bukan melalui target kerja, aturan, atau sistem penghargaan dan konsekuensi.',
    correctAnswer: false,
    explanation:
      'Salah. Pernyataan tersebut menggambarkan gaya transformasional. Kepemimpinan transaksional justru mengarahkan kinerja melalui kejelasan target, aturan, penghargaan atas pencapaian, serta konsekuensi atas penyimpangan.',
  },
  {
    id: 'manajemen-016',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai prinsip komunikasi efektif seorang pemimpin berikut.',
    statement:
      'Instruksi yang sudah disampaikan dengan kalimat jelas belum cukup disebut komunikasi efektif apabila pemimpin tidak membuka arus dua arah dan tidak memastikan bahwa pesan tersebut benar-benar dipahami anggota tim.',
    correctAnswer: true,
    explanation:
      'Benar. Komunikasi kepemimpinan yang efektif bersifat dua arah: selain menyampaikan instruksi secara jelas, pemimpin juga mendengarkan tanggapan, memberi umpan balik spesifik, dan memverifikasi pemahaman anggota agar tidak terjadi salah tafsir.',
  },
  {
    id: 'manajemen-017',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai relevansi gaya kepemimpinan otoriter dalam pendekatan situasional.',
    statement:
      'Dalam organisasi modern, gaya kepemimpinan otoriter selalu dianggap tidak layak digunakan pada kondisi apa pun karena bertentangan dengan semangat kerja sama tim.',
    correctAnswer: false,
    explanation:
      'Salah. Pendekatan situasional menekankan bahwa tidak ada satu gaya yang selalu terbaik. Dalam situasi mendesak atau menyangkut keselamatan yang menuntut keputusan cepat dan keseragaman tindakan, gaya direktif/otoriter justru paling tepat diterapkan.',
  },

  // --- MULTI-SELECT (manajemen-018 .. manajemen-024) ---
  {
    id: 'manajemen-018',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA pernyataan yang merupakan pilar utama dalam pengertian kepemimpinan.',
    prompt:
      'Manakah di antara unsur berikut yang menjadi tiga pilar utama dalam konsep kepemimpinan dalam organisasi?',
    options: [
      'Proses pengaruh untuk mengarahkan dan menggerakkan orang lain',
      'Tujuan bersama yang ingin dicapai oleh organisasi',
      'Kerja sama antaranggota tim dalam pelaksanaan aktivitas',
      'Penguasaan jabatan formal tertinggi di atas seluruh anggota',
      'Persaingan individual tanpa koordinasi untuk menonjolkan diri',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pengertian kepemimpinan dibangun atas tiga pilar: proses pengaruh, tujuan bersama, dan kerja sama. Kepemimpinan tidak mensyaratkan jabatan formal tertinggi dan justru berlawanan dengan persaingan individual tanpa koordinasi.',
  },
  {
    id: 'manajemen-019',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA aktivitas yang secara khusus menjadi fokus utama kepemimpinan dibandingkan manajemen.',
    prompt:
      'Seorang kepala cabang sedang memetakan mana saja aktivitasnya yang tergolong fokus kepemimpinan (bukan semata keteraturan manajemen). Pilihan manakah yang tepat?',
    options: [
      'Memberikan arah dan visi jangka panjang bagi tim cabang',
      'Memotivasi anggota dan membangun komitmen bersama',
      'Mendorong perubahan serta inovasi metode layanan',
      'Menetapkan prosedur kerja baku dan mengendalikan deviasi jadwal mingguan',
      'Mengatur alokasi sumber daya rutin agar sesuai pagu anggaran bulanan',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Fokus kepemimpinan meliputi pemberian arah dan visi, memotivasi dan membangun komitmen, serta mendorong perubahan dan inovasi. Sebaliknya, penetapan prosedur baku, pengendalian jadwal, dan pengaturan sumber daya rutin merupakan fokus utama fungsi manajemen.',
  },
  {
    id: 'manajemen-020',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang termasuk alasan pentingnya kepemimpinan dalam organisasi.',
    prompt:
      'Sebuah koperasi mahasiswa mengalami kebingungan arah dan penurunan semangat anggota saat harus beralih ke sistem layanan daring. Alasan manakah yang menjelaskan mengapa kehadiran kepemimpinan sangat krusial bagi organisasi tersebut?',
    options: [
      'Menentukan arah agar seluruh aktivitas tetap mengarah pada sasaran organisasi',
      'Membangun motivasi sehingga anggota bersedia berkontribusi optimal',
      'Menyatukan tim agar berbagai bagian bekerja secara selaras',
      'Membantu organisasi mengambil keputusan dan menghadapi perubahan',
      'Menghilangkan sepenuhnya kebutuhan akan aturan kerja dan perencanaan tertulis',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Lima alasan pentingnya kepemimpinan adalah menentukan arah, membangun motivasi, menyatukan tim, mengambil keputusan, dan menghadapi perubahan. Kepemimpinan tidak menggantikan atau menghapus kebutuhan atas aturan dan perencanaan yang tertib.',
  },
  {
    id: 'manajemen-021',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA tindakan yang sesuai dengan enam fungsi dan peran pemimpin efektif.',
    prompt:
      'Dalam proyek pembangunan aplikasi layanan publik, terjadi kesalahpahaman pembagian tugas dan penurunan motivasi tim akibat target yang berubah. Tindakan ketua proyek manakah yang mencerminkan pelaksanaan fungsi dan peran pemimpin secara tepat?',
    options: [
      'Mengorganisasi ulang dengan membagi tugas sesuai kemampuan masing-masing anggota',
      'Memotivasi tim melalui dukungan moral, penghargaan, dan umpan balik yang membangun',
      'Mendengarkan pihak-pihak yang berkonflik untuk mencari jalan keluar bersama',
      'Menghindari rapat evaluasi agar anggota menyelesaikan perselisihan sendiri tanpa arahan',
      'Mengambil keputusan secara terburu-buru berdasarkan rumor tanpa memeriksa informasi pendukung',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Enam fungsi pemimpin meliputi memberikan arahan, mengorganisasi sesuai kemampuan, memotivasi, mengambil keputusan berbasis informasi, menyelesaikan konflik dengan mendengarkan pihak terkait, serta menjadi teladan. Menghindari evaluasi atau memutuskan berdasarkan rumor menyalahi peran pemimpin.',
  },
  {
    id: 'manajemen-022',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA sikap yang mencerminkan karakteristik pemimpin efektif dalam situasi perubahan.',
    prompt:
      'Sebuah perusahaan percetakan sedang mengalihkan mesin manual ke mesin cetak otomatis sehingga banyak pekerja senior merasa cemas terhadap masa depan perannya. Sikap manajer manakah yang mencerminkan karakteristik pemimpin efektif?',
    options: [
      'Menunjukkan empati dengan memahami kecemasan serta kebutuhan belajar para pekerja senior',
      'Bersikap adaptif dengan menyesuaikan pendampingan antara staf senior dan staf baru',
      'Bertanggung jawab dengan menanggung konsekuensi jadwal transisi yang ditetapkannya',
      'Mempertahankan satu cara komunikasi yang kaku tanpa peduli kesiapan masing-masing tim',
      'Menyalahkan operator di depan rapat umum ketika terjadi kesalahan uji coba pertama',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Dalam masa transisi yang menantang, empati membantu pemimpin memahami kondisi anggota, sikap adaptif memungkinkan penyesuaian pendekatan sesuai situasi, dan tanggung jawab menjaga kredibilitas keputusan. Kekakuan dan mempermalukan anggota justru merusak kepercayaan tim.',
  },
  {
    id: 'manajemen-023',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA praktik yang mencerminkan komunikasi efektif seorang pemimpin.',
    prompt:
      'Manakah praktik di bawah ini yang termasuk prinsip komunikasi efektif dalam memimpin tim kerja?',
    options: [
      'Menyampaikan instruksi kerja secara jelas dan tidak menimbulkan tafsir ganda',
      'Mendengarkan pendapat serta kendala yang disampaikan oleh anggota tim',
      'Memberikan umpan balik (*feedback*) yang spesifik terhadap hasil kerja',
      'Memastikan pesan benar-benar dipahami melalui dialog dua arah',
      'Menganggap diamnya anggota rapat sebagai bukti mutlak bahwa seluruh instruksi telah dipahami',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Komunikasi efektif menuntut instruksi jelas, kemampuan mendengarkan pendapat, umpan balik spesifik, verifikasi pemahaman, dan arus dua arah. Diamnya anggota rapat tidak selalu berarti paham; bisa jadi mereka ragu atau enggan bertanya.',
  },
  {
    id: 'manajemen-024',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA contoh bentuk motivasi non-finansial yang dapat diterapkan pemimpin.',
    prompt:
      'Seorang manajer proyek ingin meningkatkan semangat tim dengan cara non-finansial. Bentuk motivasi manakah yang termasuk kategori non-finansial?',
    options: [
      'Memberikan pengakuan terbuka atas kontribusi anggota dalam rapat tim',
      'Memberikan kepercayaan kepada anggota untuk memimpin presentasi klien',
      'Membuka kesempatan belajar melalui program mentoring dan pelatihan keterampilan baru',
      'Menaikkan gaji pokok bulanan seluruh anggota tim sebesar sepuluh persen',
      'Memberikan bonus uang tunai tambahan atas pencapaian target kuartal',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pengakuan, pemberian kepercayaan, dan kesempatan belajar merupakan bentuk motivasi non-finansial yang efektif memperkuat keterikatan kerja. Kenaikan gaji pokok dan bonus uang tunai termasuk bentuk insentif finansial.',
  },

  // --- MATCHING (manajemen-025 .. manajemen-031) ---
  {
    id: 'manajemen-025',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap gaya kepemimpinan di kolom kiri dengan ciri utamanya di kolom kanan.',
    prompt: 'Hubungkan keempat gaya kepemimpinan berikut dengan karakteristik pelaksanaan yang paling tepat.',
    pairs: [
      {
        left: 'Otoriter',
        right: 'Keputusan utama ditetapkan langsung oleh pemimpin disertai instruksi yang jelas dan tegas',
      },
      {
        left: 'Demokratis',
        right: 'Melibatkan anggota tim secara aktif dalam diskusi dan proses pengambilan keputusan',
      },
      {
        left: '*Laissez-faire*',
        right: 'Memberikan kebebasan besar kepada anggota untuk mengatur sendiri pelaksanaan pekerjaannya',
      },
      {
        left: 'Transaksional',
        right: 'Mengarahkan kinerja melalui kejelasan target, aturan, penghargaan, serta konsekuensi',
      },
    ],
    explanation:
      'Setiap gaya memiliki mekanisme pengaruh yang berbeda: otoriter berpusat pada keputusan pemimpin, demokratis mengedepankan partisipasi diskusi, *laissez-faire* menekankan keleluasaan kerja anggota, dan transaksional bertumpu pada target, aturan, imbalan, serta konsekuensi.',
  },
  {
    id: 'manajemen-026',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap situasi organisasi di kolom kiri dengan gaya kepemimpinan paling sesuai di kolom kanan.',
    prompt: 'Berdasarkan pendekatan situasional, tentukan gaya kepemimpinan yang paling tepat untuk masing-masing kondisi berikut.',
    pairs: [
      {
        left: 'Kondisi mendesak yang menyangkut keselamatan kerja',
        right: 'Direktif atau otoriter agar keputusan cepat dan tindakan seragam',
      },
      {
        left: 'Tim ahli senior yang sangat berpengalaman dan kompeten',
        right: 'Pendelegasian atau *laissez-faire* dengan ruang otonomi luas',
      },
      {
        left: 'Sesi pengembangan konsep dan pencarian ide produk baru',
        right: 'Demokratis untuk mendorong partisipasi dan gagasan beragam',
      },
      {
        left: 'Operasional rutin bertarget ketat dengan SOP baku dan indikator kinerja jelas',
        right: 'Transaksional melalui aturan terukur, penghargaan, dan konsekuensi',
      },
    ],
    explanation:
      'Pendekatan situasional menyesuaikan gaya dengan tuntutan konteks: situasi darurat menuntut arahan direktif, tim ahli berpengalaman cocok diberi pendelegasian luas, pencarian ide membutuhkan partisipasi demokratis, dan target operasional baku selaras dengan pendekatan transaksional.',
  },
  {
    id: 'manajemen-027',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap fungsi pemimpin di kolom kiri dengan contoh tindakan konkretnya di kolom kanan.',
    prompt: 'Cocokkan empat fungsi dan peran pemimpin berikut dengan perilaku nyata dalam tim organisasi.',
    pairs: [
      {
        left: 'Memberikan arahan',
        right: 'Menjelaskan tujuan proyek, rincian tugas, dan standar mutu kerja sejak awal',
      },
      {
        left: 'Mengorganisasi',
        right: 'Membagi peran dan beban kerja berdasarkan keterampilan tiap anggota tim',
      },
      {
        left: 'Menyelesaikan konflik',
        right: 'Mendengarkan pihak-pihak yang berselisih secara adil lalu mencari solusi bersama',
      },
      {
        left: 'Menjadi teladan',
        right: 'Menjaga integritas, disiplin waktu, dan tanggung jawab dalam keseharian kerja',
      },
    ],
    explanation:
      'Keenam fungsi pemimpin saling melengkapi dalam praktik. Memberikan arahan menetapkan standar dan tujuan, mengorganisasi menyesuaikan tugas dengan kompetensi, menyelesaikan konflik memediasi pihak terkait, dan menjadi teladan menuntut konsistensi sikap pemimpin sendiri.',
  },
  {
    id: 'manajemen-028',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap karakteristik pemimpin efektif di kolom kiri dengan indikator perilakunya di kolom kanan.',
    prompt: 'Hubungkan keempat karakteristik pemimpin efektif berikut dengan wujud sikap yang sesuai.',
    pairs: [
      {
        left: 'Integritas',
        right: 'Berkata jujur, konsisten antara ucapan dan tindakan, serta dapat dipercaya tim',
      },
      {
        left: 'Komunikatif',
        right: 'Mampu menyampaikan arahan secara runtut sekaligus aktif mendengarkan masukan',
      },
      {
        left: 'Empati',
        right: 'Peka memahami kebutuhan, beban kerja, dan kondisi pribadi anggota tim',
      },
      {
        left: 'Adaptif',
        right: 'Luwes menyesuaikan pendekatan memimpin ketika situasi dan tantangan berubah',
      },
    ],
    explanation:
      'Integritas membangun kepercayaan lewat kejujuran dan konsistensi; komunikatif memastikan kelancaran arahan dan pendengaran; empati menumbuhkan kepedulian terhadap kondisi anggota; dan adaptif menjaga efektivitas di tengah dinamika perubahan.',
  },
  {
    id: 'manajemen-029',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap aktivitas organisasi di kolom kiri dengan kategori fokus dan peran yang tepat di kolom kanan.',
    prompt: 'Bedakan secara tepat dimensi manajemen dan kepemimpinan pada empat pernyataan berikut.',
    visual: {
      kind: 'quote',
      label: 'Prinsip Pelengkap',
      text: 'Manajemen berfokus menjaga keteraturan dan pencapaian rencana, sedangkan kepemimpinan berfokus pada pengaruh dan gerak bersama menuju masa depan organisasi.',
      source: 'Materi Kepemimpinan dalam Organisasi',
    },
    pairs: [
      {
        left: 'Menyusun jadwal kerja dan mengalokasikan sumber daya departemen',
        right: 'Manajemen: perencanaan dan pengaturan sumber daya agar operasional tertata',
      },
      {
        left: 'Menetapkan SOP layanan dan memantau kesesuaian target bulanan',
        right: 'Manajemen: penetapan prosedur dan pengendalian pelaksanaan rencana',
      },
      {
        left: 'Mengomunikasikan visi jangka panjang untuk menumbuhkan komitmen tim',
        right: 'Kepemimpinan: pemberian arah dan penguatan motivasi gerak bersama',
      },
      {
        left: 'Menginspirasi anggota agar berani mencoba inovasi proses kerja baru',
        right: 'Kepemimpinan: pendorong perubahan dan pengembangan potensi organisasi',
      },
    ],
    explanation:
      'Aktivitas penyusunan rencana sumber daya serta pengendalian SOP/target merupakan ranah manajemen yang menjaga keteraturan. Adapun penanaman visi, komitmen, dan dorongan inovasi merupakan ranah kepemimpinan yang menggerakkan perubahan.',
  },
  {
    id: 'manajemen-030',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap alasan pentingnya kepemimpinan di kolom kiri dengan dampak langsungnya bagi organisasi di kolom kanan.',
    prompt: 'Cocokkan empat alasan pentingnya kepemimpinan berikut dengan manfaat yang dihasilkan di lapangan.',
    pairs: [
      {
        left: 'Menentukan arah',
        right: 'Mencegah anggota bekerja keras tanpa sasaran atau saling tumpang tindih prioritas',
      },
      {
        left: 'Membangun motivasi',
        right: 'Mendorong semangat serta kesediaan anggota memberikan kontribusi terbaik',
      },
      {
        left: 'Menyatukan tim',
        right: 'Menciptakan koordinasi harmonis antarbagian yang memiliki keahlian berbeda',
      },
      {
        left: 'Menghadapi perubahan',
        right: 'Membantu organisasi tetap tangkas beradaptasi di tengah ketidakpastian lingkungan',
      },
    ],
    explanation:
      'Kepemimpinan vital karena setiap alasannya menjawab tantangan nyata organisasi: menentukan arah menghindari upaya sia-sia, motivasi menjaga energi kerja, penyatuan tim memperkuat kolaborasi, dan kemampuan menghadapi perubahan menjaga kelangsungan organisasi.',
  },
  {
    id: 'manajemen-031',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap prinsip membangun motivasi di kolom kiri dengan implementasi praktisnya di kolom kanan.',
    prompt: 'Hubungkan keempat prinsip motivasi tim berikut dengan contoh tindakan pemimpin yang paling tepat.',
    pairs: [
      {
        left: 'Tujuan yang realistis',
        right: 'Menetapkan target proyek yang menantang namun tetap mungkin dicapai sesuai kapasitas tim',
      },
      {
        left: 'Menghargai kontribusi',
        right: 'Menyebut secara spesifik keberhasilan anggota atas kontribusi nyata mereka dalam proyek',
      },
      {
        left: 'Kesempatan berkembang',
        right: 'Mengikutsertakan staf dalam proyek lintas fungsi dan pelatihan peningkatan kompetensi',
      },
      {
        left: 'Lingkungan kerja adil',
        right: 'Menerapkan penilaian kinerja dan pembagian tugas secara transparan tanpa pilih kasih',
      },
    ],
    explanation:
      'Motivasi yang berkelanjutan bertumpu pada sasaran yang realistis, penghargaan tulus atas kontribusi, peluang pengembangan diri, serta lingkungan kerja yang adil dan saling percaya.',
  },

  // --- ORDERING (manajemen-032 .. manajemen-034) ---
  {
    id: 'manajemen-032',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Urutkan langkah penyelesaian konflik tim oleh seorang pemimpin dari tahap pertama (#1) hingga keempat (#4).',
    prompt:
      'Terjadi ketegangan antara tim desain dan tim produksi terkait revisi kemasan mendadak menjelang peluncuran produk. Susunlah alur penyelesaian konflik yang efektif oleh pemimpin.',
    items: [
      'Mengidentifikasi adanya konflik serta menahan diri agar tidak memihak sebelum memperoleh fakta lengkap',
      'Mendengarkan pandangan dan kendala dari tim desain maupun tim produksi secara terbuka',
      'Menganalisis akar masalah bersama serta merumuskan alternatif jalan keluar yang realistis',
      'Menyepakati solusi terbaik bagi kedua pihak dan memantau konsistensi pelaksanaannya',
    ],
    explanation:
      'Dalam menyelesaikan konflik, pemimpin perlu mengenali situasi secara netral, mendengarkan seluruh pihak terkait, menganalisis akar masalah untuk merumuskan alternatif solusi, lalu menyepakati dan memantau pelaksanaan jalan keluar.',
  },
  {
    id: 'manajemen-033',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah urutan penerapan pendekatan kepemimpinan situasional dari langkah awal (#1) hingga akhir (#4).',
    prompt:
      'Karena tidak ada satu gaya kepemimpinan yang selalu terbaik di segala kondisi, urutkan proses adaptasi yang dilakukan seorang pemimpin situasional.',
    items: [
      'Mengenali situasi kerja yang sedang dihadapi, termasuk tingkat urgensi dan risikonya',
      'Menilai tingkat pengalaman, kesiapan, dan kompetensi anggota tim dalam menangani tugas tersebut',
      'Memilih gaya kepemimpinan yang paling sesuai dengan kombinasi tuntutan situasi dan kondisi tim',
      'Mengevaluasi respons serta perkembangan tim lalu menyesuaikan gaya apabila kondisi berubah',
    ],
    explanation:
      'Kepemimpinan situasional berjalan secara dinamis: dimulai dari membaca situasi dan urgensinya, menilai kesiapan serta kompetensi tim, menentukan gaya yang relevan (misalnya direktif, demokratis, atau pendelegasian), kemudian mengevaluasi dan menyesuaikan kembali bila keadaan berubah.',
  },
  {
    id: 'manajemen-034',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Urutkan tahapan komunikasi efektif pemimpin dalam mengarahkan dan mendelegasikan tugas baru dari langkah #1 hingga #5.',
    prompt:
      'Seorang kepala unit hendak menugaskan stafnya mengelola sistem pencatatan keluhan pelanggan yang baru. Susunlah alur komunikasi efektif agar tugas dapat dijalankan tanpa salah tafsir.',
    items: [
      'Merumuskan tujuan, ruang lingkup, dan standar kerja yang diharapkan sebelum berkomunikasi',
      'Menyampaikan instruksi tugas secara jelas, runtut, dan spesifik kepada anggota tim',
      'Membuka ruang komunikasi dua arah untuk mendengarkan pendapat, pertanyaan, dan kendala anggota',
      'Memastikan pemahaman anggota terhadap tanggung jawab dan ekspektasi sebelum pekerjaan dimulai',
      'Memberikan umpan balik spesifik selama proses berjalan dan setelah hasil kerja selesai',
    ],
    explanation:
      'Komunikasi efektif pemimpin tidak berhenti pada pemberian instruksi satu arah. Proses yang utuh dimulai dari kejelasan tujuan dan standar, penyampaian instruksi yang jelas, dialog dua arah dengan mendengarkan anggota, verifikasi pemahaman, hingga pemberian umpan balik spesifik.',
  },
];
