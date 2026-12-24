import type { Question } from '../../types/quiz';

export const manajemenQuestionsPart3: Question[] = [
  // === 10 PILIHAN GANDA (manajemen-069 s.d. manajemen-078) ===
  {
    id: 'manajemen-069',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai peran sumber daya manusia dalam organisasi.',
    prompt:
      'Sebuah perusahaan manufaktur membeli mesin otomatis berteknologi tinggi dan memperoleh pendanaan besar, tetapi produktivitasnya tetap stagnan karena operator kurang mampu mengoptimalkan alur kerja serta minim inisiatif perbaikan. Pelajaran manajerial apa yang paling mencerminkan kedudukan SDM dalam kasus tersebut?',
    options: [
      'Modal finansial merupakan satu-satunya faktor penentu keberhasilan organisasi modern',
      'SDM adalah sumber daya terpenting karena menyumbang tenaga, bakat, pikiran, kreativitas, dan usaha untuk menggerakkan sumber daya lain',
      'Keterbatasan mesin selalu lebih sulit diatasi dibandingkan masalah koordinasi tenaga kerja',
      'Teknologi tinggi secara otomatis menggantikan kebutuhan akan kontribusi bakat dan usaha manusia',
    ],
    correctIndex: 1,
    explanation:
      'Sumber daya manusia merupakan aset terpenting organisasi karena tanpa tenaga, bakat, pikiran, kreativitas, dan usaha manusia, sumber daya lain seperti modal dan mesin tidak dapat digerakkan secara optimal untuk mencapai tujuan perusahaan.',
  },
  {
    id: 'manajemen-070',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait pengertian manajemen personalia.',
    prompt:
      'Sebuah rumah sakit merancang kebijakan tenaga medis dengan membuka jalur pelatihan karier, menyusun pembagian tugas yang jelas agar target layanan tercapai, serta memastikan jam kerja manusiawi demi keselamatan pasien dan masyarakat sekitar. Kebijakan tersebut mencerminkan hakikat manajemen personalia karena mengintegrasikan...',
    options: [
      'efisiensi biaya operasional semata dengan cara meminimalkan jumlah tenaga medis',
      'pengawasan ketat terhadap karyawan tanpa perlu membuka ruang partisipasi kerja',
      'proses perekrutan cepat dan pemutusan hubungan kerja tanpa perencanaan jangka panjang',
      'pencapaian sasaran individu, organisasi, dan masyarakat melalui fungsi manajemen dan operasional SDM secara menyeluruh',
    ],
    correctIndex: 3,
    explanation:
      'Manajemen personalia adalah proses *planning*, *organizing*, *directing*, dan *controlling* atas *procurement*, *development*, kompensasi, *integration*, *maintenance*, serta *separation* SDM untuk mencapai sasaran individu, organisasi, dan masyarakat sekaligus memberi fasilitas perkembangan, pekerjaan, dan partisipasi.',
  },
  {
    id: 'manajemen-071',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai dua tujuan manajemen personalia.',
    prompt:
      'Manajer operasional di sebuah perusahaan logistik menekankan pemangkasan waktu bongkar muat, penghematan bahan bakar, dan peningkatan output per jam kerja karyawan. Fokus kebijakan tersebut terutama mencerminkan tujuan manajemen personalia yang disebut...',
    options: [
      '*production minded*, yaitu mendorong efisiensi dan daya guna dalam pelaksanaan kerja',
      '*people minded*, yaitu menumbuhkan kerja sama dan keharmonisan antarkaryawan',
      '*separation*, yaitu mengakhiri hubungan kerja secara terencana saat beban kerja turun',
      '*recruitment*, yaitu menarik pelamar sebanyak mungkin dari pasar tenaga kerja',
    ],
    correctIndex: 0,
    explanation:
      'Dua tujuan manajemen personalia adalah *production minded* (berorientasi pada efisiensi dan daya guna) serta *people minded* (berorientasi pada kerja sama). Fokus pada output, penghematan waktu, dan pemanfaatan sumber daya secara efisien termasuk *production minded*.',
  },
  {
    id: 'manajemen-072',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat untuk mengidentifikasi fungsi manajemen personalia.',
    prompt:
      'Setelah program pengembangan staf disetujui, kepala bagian personalia menyusun bagan hubungan antarjabatan di divisi SDM, menetapkan wewenang koordinator pelatihan, serta mengatur ruang kerja dan perangkat administrasi yang diperlukan. Fungsi manajemen yang sedang dijalankan adalah...',
    options: [
      'perencanaan (*planning*)',
      'pengarahan (*directing*)',
      'pengorganisasian (*organizing*)',
      'pengendalian (*controlling*)',
    ],
    correctIndex: 2,
    explanation:
      'Pengorganisasian (*organizing*) berfokus pada perancangan susunan hubungan antarjabatan personalia serta penataan faktor fisik pendukung agar seluruh kegiatan personalia memiliki struktur kerja dan alur wewenang yang jelas.',
  },
  {
    id: 'manajemen-073',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai fungsi pengawasan atau pengendalian.',
    prompt:
      'Selama enam bulan terakhir, divisi personalia mengamati tingkat keterlambatan dan ketidakhadiran karyawan, membandingkan data tersebut dengan target disiplin tahunan, lalu segera menyesuaikan sistem sif dan pendampingan atasan untuk memperbaiki penyimpangan. Rangkaian tindakan itu merupakan wujud fungsi...',
    options: [
      'perencanaan (*planning*) karena menyusun target kedisiplinan baru dari awal',
      'pengendalian (*controlling*) karena mengamati pelaksanaan, membandingkannya dengan rencana, dan mengoreksi penyimpangan',
      'pengadaan (*procurement*) karena berkaitan dengan penyesuaian jumlah tenaga kerja harian',
      'kompensasi (*compensation*) karena mengubah skema imbalan bagi karyawan yang disiplin',
    ],
    correctIndex: 1,
    explanation:
      'Fungsi pengawasan atau pengendalian (*controlling*) terdiri atas kegiatan mengamati (observasi), membandingkan pelaksanaan nyata dengan rencana yang telah ditetapkan, serta mengoreksi setiap penyimpangan yang muncul.',
  },
  {
    id: 'manajemen-074',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai fungsi operasional manajemen personalia.',
    prompt:
      'Ketika terjadi perbedaan pandangan antara manajemen yang ingin menaikkan jam lembur dan perwakilan karyawan yang khawatir akan kelelahan kerja, manajer personalia memfasilitasi dialog hingga tercapai jadwal bergilir yang adil bagi kedua pihak. Tindakan ini mencerminkan fungsi operasional...',
    options: [
      'pengadaan (*procurement*)',
      'pengembangan (*training development*)',
      'pemutusan hubungan kerja (*separation*)',
      'pengintegrasian (*integration*)',
    ],
    correctIndex: 3,
    explanation:
      'Pengintegrasian (*integration*) bertujuan menyelaraskan kepentingan perusahaan dengan kebutuhan dan aspirasi karyawan agar tercipta kerja sama yang harmonis dan saling menguntungkan.',
  },
  {
    id: 'manajemen-075',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat terkait fungsi pemeliharaan dan pemutusan hubungan kerja.',
    prompt:
      'Seorang karyawan senior memasuki usia pensiun. Divisi personalia menyiapkan perhitungan hak pensiun secara transparan, surat keterangan pengalaman kerja, serta program pembekalan masa purnabakti agar transisi karyawan kembali ke masyarakat berjalan baik. Fungsi operasional yang sedang dijalankan pada tahap akhir masa kerja tersebut adalah...',
    options: [
      'pemutusan hubungan kerja (*separation*) yang dikelola secara tertib dan bertanggung jawab',
      'pengadaan (*procurement*) untuk mencari pengganti dari pasar tenaga kerja',
      'pengembangan (*development*) untuk menyiapkan promosi jabatan struktural baru',
      'pengorganisasian (*organizing*) karena mengubah struktur jabatan seluruh perusahaan',
    ],
    correctIndex: 0,
    explanation:
      'Pemutusan hubungan kerja (*separation*) adalah fungsi operasional yang menangani pengembalian karyawan kepada masyarakat secara tertib dan adil, misalnya akibat pensiun, pengunduran diri, atau berakhirnya masa kerja.',
  },
  {
    id: 'manajemen-076',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan syarat perencanaan SDM yang baik.',
    prompt:
      'Sebuah perusahaan ritel menyusun rencana rekrutmen lima tahunan dengan uraian *job analysis* yang rapi. Namun, rencana itu gagal diterapkan karena perusahaan tidak memperhitungkan adopsi kasir digital tahun depan serta perubahan regulasi upah dan kontrak kerja dari pemerintah. Syarat perencanaan SDM manakah yang paling jelas diabaikan?',
    options: [
      'Mendeskripsikan masalah organisasi secara umum tanpa perlu rincian data',
      'Menentukan kompensasi berdasarkan intuisi pimpinan puncak',
      'Memproyeksikan peningkatan SDM dan teknologi masa depan serta memahami peraturan dan kebijakan pemerintah',
      'Menyusun susunan fisik kantor terlebih dahulu sebelum menghitung jumlah staf',
    ],
    correctIndex: 2,
    explanation:
      'Dua syarat penting perencanaan SDM yang baik adalah memproyeksikan perubahan teknologi dan peningkatan SDM di masa depan serta memahami peraturan dan kebijakan pemerintah di bidang ketenagakerjaan. Mengabaikan keduanya membuat rencana menjadi tidak realistis.',
  },
  {
    id: 'manajemen-077',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai tahapan perencanaan SDM.',
    prompt:
      'Tim personalia telah menyelesaikan pengelompokan dan analisis data SDM, lalu menyusun tiga alternatif pemenuhan staf: lembur terencana, rekrutmen karyawan kontrak, dan pelatihan silang staf internal. Langkah paling tepat berikutnya sebelum rencana disosialisasikan kepada karyawan adalah...',
    options: [
      'langsung melakukan wawancara massal tanpa mengevaluasi biaya dan risiko tiap opsi',
      'menghentikan proses perencanaan karena sudah ditemukan lebih dari satu alternatif',
      'memilih satu alternatif terbaik yang paling sesuai dengan kebutuhan dan kemampuan organisasi',
      'mengubah kembali kualifikasi pekerjaan tanpa melihat hasil analisis data',
    ],
    correctIndex: 2,
    explanation:
      'Dalam enam tahapan perencanaan SDM, setelah menetapkan beberapa alternatif yang sanggup ditempuh (tahap ke-4), langkah berikutnya adalah memilih alternatif terbaik (tahap ke-5), barulah menginformasikan rencana terpilih kepada karyawan untuk direalisasikan (tahap ke-6).',
  },
  {
    id: 'manajemen-078',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbedaan aktivitas personalia.',
    prompt:
      'Perusahaan makanan membuka pengumuman lowongan melalui kampus dan portal kerja agar banyak lulusan memenuhi syarat mengirimkan lamaran, lalu bulan berikutnya mengadakan tes tertulis dan wawancara untuk menentukan kandidat yang diterima. Perbedaan utama antara dua aktivitas tersebut adalah...',
    options: [
      'penarikan (*recruitment*) berupaya menjaring pelamar potensial, sedangkan seleksi menyaring pelamar untuk memilih yang paling sesuai dengan kebutuhan jabatan',
      'seleksi dilakukan sebelum analisis pekerjaan, sedangkan penarikan dilakukan setelah karyawan menerima kompensasi',
      'penarikan hanya ditujukan untuk promosi internal, sedangkan seleksi hanya menggunakan data keuangan perusahaan',
      'seleksi bertujuan meningkatkan loyalitas karyawan lama, sedangkan penarikan bertujuan mengakhiri kontrak kerja',
    ],
    correctIndex: 0,
    explanation:
      'Dalam urutan aktivitas personalia, penarikan tenaga kerja (*recruitment*) berfokus menarik sebanyak mungkin pelamar potensial yang memenuhi syarat, sedangkan seleksi tenaga kerja merupakan proses penyaringan untuk menentukan kandidat terbaik bagi jabatan yang tersedia.',
  },

  // === 6 BENAR / SALAH (manajemen-079 s.d. manajemen-084) ===
  {
    id: 'manajemen-079',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai hubungan antara dua tujuan manajemen personalia berikut.',
    statement:
      'Tujuan *production minded* (efisiensi dan daya guna) serta *people minded* (kerja sama) saling melengkapi dalam manajemen personalia sehingga keduanya perlu dijaga secara seimbang.',
    correctAnswer: true,
    explanation:
      'Benar. Efisiensi kerja tanpa kerja sama (*people minded*) mudah memicu konflik dan kelelahan tim, sedangkan kerja sama tanpa efisiensi (*production minded*) membuat perusahaan sulit mencapai target secara berdaya guna.',
  },
  {
    id: 'manajemen-080',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai ruang lingkup sasaran manajemen personalia berikut.',
    statement:
      'Manajemen personalia hanya berorientasi pada pencapaian sasaran organisasi semata sehingga tidak perlu mempertimbangkan sasaran individu karyawan maupun kepentingan masyarakat.',
    correctAnswer: false,
    explanation:
      'Salah. Manajemen personalia dirancang untuk mencapai tiga sasaran secara seimbang, yaitu sasaran individu, sasaran organisasi, dan sasaran masyarakat.',
  },
  {
    id: 'manajemen-081',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai peran manajer personalia dalam fungsi perencanaan berikut.',
    statement:
      'Dalam fungsi perencanaan (*planning*), manajer personalia perlu berpartisipasi aktif menentukan program personalia agar selaras dan mendukung pencapaian tujuan perusahaan.',
    correctAnswer: true,
    explanation:
      'Benar. Fungsi perencanaan dalam manajemen personalia menuntut partisipasi aktif manajer personalia untuk merancang program SDM yang membantu organisasi mencapai sasaran secara terarah.',
  },
  {
    id: 'manajemen-082',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai pembedaan fungsi operasional manajemen personalia berikut.',
    statement:
      'Fungsi operasional pemeliharaan (*maintenance*) terutama bertujuan meningkatkan keterampilan teknis karyawan melalui kursus, workshop, dan pendidikan formal baru.',
    correctAnswer: false,
    explanation:
      'Salah. Peningkatan keterampilan melalui pelatihan dan pendidikan termasuk fungsi pengembangan (*training development*). Fungsi pemeliharaan (*maintenance*) berfokus menjaga dan meningkatkan kondisi fisik, mental, serta sikap dan loyalitas karyawan.',
  },
  {
    id: 'manajemen-083',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai tahap akhir perencanaan SDM yang baik berikut.',
    statement:
      'Setelah alternatif rencana SDM terbaik dipilih, pimpinan sebaiknya merahasiakannya dari karyawan dan tidak perlu menyampaikannya agar pelaksanaan berjalan tanpa penyesuaian.',
    correctAnswer: false,
    explanation:
      'Salah. Tahap keenam dalam perencanaan SDM yang baik justru menginformasikan rencana yang telah dipilih kepada karyawan agar dapat dipahami dan direalisasikan bersama.',
  },
  {
    id: 'manajemen-084',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai keterkaitan antaraktivitas personalia berikut.',
    statement:
      'Analisis dan desain pekerjaan perlu dilakukan sebelum penarikan (*recruitment*) serta seleksi agar kriteria pelamar benar-benar sesuai dengan tuntutan jabatan.',
    correctAnswer: true,
    explanation:
      'Benar. Hasil analisis dan desain pekerjaan menghasilkan gambaran tugas dan kualifikasi jabatan (*job analysis*) yang menjadi dasar tepat bagi proses penarikan maupun seleksi tenaga kerja.',
  },

  // === 6 PILIHAN GANDA KOMPLEKS (manajemen-085 s.d. manajemen-090) ===
  {
    id: 'manajemen-085',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA kontribusi yang menjadikan SDM sebagai sumber daya terpenting organisasi.',
    prompt:
      'Bentuk sumbangsih apa saja yang diberikan oleh sumber daya manusia untuk menggerakkan organisasi menuju tujuannya?',
    options: [
      'Tenaga kerja untuk menjalankan aktivitas operasional sehari-hari',
      'Bakat dan kemampuan unik yang mendukung keunggulan organisasi',
      'Pikiran dan kreativitas dalam memecahkan masalah serta berinovasi',
      'Penyusutan otomatis nilai aset mesin dari waktu ke waktu',
      'Usaha nyata dan komitmen dalam mewujudkan rencana kerja',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'SDM merupakan sumber daya terpenting karena menyumbangkan tenaga, bakat, pikiran, kreativitas, dan usaha bagi organisasi. Penyusutan nilai mesin adalah konsep akuntansi aset tetap, bukan kontribusi SDM.',
  },
  {
    id: 'manajemen-086',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA sasaran yang dicapai melalui manajemen personalia.',
    prompt:
      'Dalam pengertian manajemen personalia, pengelolaan tenaga kerja diarahkan untuk mencapai tiga sasaran utama. Manakah yang termasuk ketiga sasaran tersebut?',
    options: [
      'Sasaran individu karyawan',
      'Sasaran monopoli pasar agar pesaing tidak dapat beroperasi',
      'Sasaran organisasi atau perusahaan',
      'Sasaran masyarakat secara luas',
      'Sasaran penghapusan seluruh peraturan ketenagakerjaan',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Manajemen personalia bertujuan mencapai sasaran individu, sasaran organisasi, dan sasaran masyarakat secara selaras melalui serangkaian fungsi manajemen dan operasional SDM.',
  },
  {
    id: 'manajemen-087',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA bentuk fasilitas yang disediakan manajemen personalia agar karyawan berkontribusi optimal.',
    prompt:
      'Manajemen personalia membantu karyawan bekerja optimal dengan menyediakan fasilitas yang tepat. Manakah yang termasuk ketiga bentuk fasilitas tersebut?',
    options: [
      'Menghapus seluruh standar evaluasi kinerja agar karyawan bebas bekerja tanpa target',
      'Memberi fasilitas perkembangan kemampuan dan potensi karyawan',
      'Menyediakan fasilitas pekerjaan yang memadai agar tugas berjalan lancar',
      'Membatasi hak menyampaikan pendapat hanya untuk jajaran direksi',
      'Membuka fasilitas partisipasi karyawan dalam kegiatan dan pengambilan keputusan yang relevan',
    ],
    correctIndices: [1, 2, 4],
    explanation:
      'Manajemen personalia dijalankan dengan cara memberikan fasilitas perkembangan, fasilitas pekerjaan, serta fasilitas partisipasi agar karyawan dapat tumbuh, bekerja efektif, dan ikut berperan dalam organisasi.',
  },
  {
    id: 'manajemen-088',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA fungsi yang termasuk empat fungsi manajemen dalam manajemen personalia.',
    prompt:
      'Seorang manajer personalia menjalankan fungsi manajemen umum dalam bidang SDM. Manakah dari daftar berikut yang termasuk keempat fungsi tersebut?',
    options: [
      'Perencanaan (*planning*) program personalia',
      'Pengorganisasian (*organizing*) hubungan antarjabatan dan faktor fisik',
      'Penetapan harga jual produk untuk kampanye pemasaran',
      'Pengarahan (*directing*) agar karyawan bekerja sama secara efektif',
      'Pengendalian (*controlling*) melalui observasi, perbandingan, dan koreksi penyimpangan',
    ],
    correctIndices: [0, 1, 3, 4],
    explanation:
      'Empat fungsi manajemen dalam manajemen personalia meliputi *planning*, *organizing*, *directing*, dan *controlling*. Penetapan harga jual berada di ranah manajemen pemasaran.',
  },
  {
    id: 'manajemen-089',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA syarat perencanaan SDM yang baik berdasarkan daftar berikut.',
    prompt:
      'Sebelum menetapkan strategi pemenuhan tenaga kerja, sebuah perusahaan memeriksa kelengkapan rencana SDM-nya. Manakah ciri yang memenuhi syarat perencanaan SDM yang baik?',
    options: [
      'Mendeskripsikan masalah SDM secara jelas serta mengumpulkan dan menganalisis informasi lengkap',
      'Mengabaikan persediaan SDM internal karena hanya berfokus pada pelamar dari luar',
      'Memproyeksikan situasi SDM saat ini dan mendatang termasuk peningkatan SDM serta teknologi',
      'Menyusun perkiraan jumlah staf hanya berdasarkan intuisi pimpinan tanpa *job analysis*',
      'Memahami peraturan dan kebijakan pemerintah di bidang ketenagakerjaan',
    ],
    correctIndices: [0, 2, 4],
    explanation:
      'Syarat perencanaan SDM yang baik meliputi deskripsi masalah yang jelas, pengumpulan dan analisis data SDM yang lengkap, uraian *job analysis* dan persediaan SDM, proyeksi situasi SDM saat ini dan mendatang termasuk perkembangan teknologi, serta pemahaman terhadap peraturan pemerintah.',
  },
  {
    id: 'manajemen-090',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih DUA fungsi operasional yang berfokus pada keselarasan hubungan kerja dan terjaganya kondisi karyawan.',
    prompt:
      'Setelah karyawan direkrut, dilatih, dan diberi imbalan, organisasi tetap perlu memastikan mereka bekerja harmonis serta terjaga kondisi fisik maupun mentalnya. Dua fungsi operasional manakah yang secara langsung menangani hal tersebut?',
    options: [
      'Pengadaan tenaga kerja (*procurement*)',
      'Pengintegrasian (*integration*)',
      'Pemberian kompensasi (*compensation*)',
      'Pemeliharaan (*maintenance*)',
    ],
    correctIndices: [1, 3],
    explanation:
      'Pengintegrasian (*integration*) menyatukan kepentingan perusahaan dan karyawan demi kerja sama harmonis, sedangkan pemeliharaan (*maintenance*) menjaga kondisi fisik, mental, serta loyalitas karyawan. Pengadaan berfokus pada pemenuhan tenaga kerja dan kompensasi berfokus pada balas jasa.',
  },

  // === 6 MENJODOHKAN (manajemen-091 s.d. manajemen-096) ===
  {
    id: 'manajemen-091',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap fungsi manajemen personalia di kolom kiri dengan deskripsi tugas utamanya di kolom kanan.',
    prompt: 'Hubungkan empat fungsi manajemen dalam pengelolaan personalia berikut dengan maknanya.',
    pairs: [
      {
        left: 'Perencanaan (*planning*)',
        right: 'Menentukan program personalia dengan partisipasi aktif manajer untuk mencapai tujuan perusahaan',
      },
      {
        left: 'Pengorganisasian (*organizing*)',
        right: 'Merancang susunan hubungan antarjabatan personalia serta penataan faktor fisik pendukung',
      },
      {
        left: 'Pengarahan (*directing*)',
        right: 'Mengusahakan agar karyawan bersedia bekerja sama secara efektif melaksanakan rencana',
      },
      {
        left: 'Pengendalian (*controlling*)',
        right: 'Mengamati pelaksanaan, membandingkannya dengan rencana, lalu mengoreksi penyimpangan',
      },
    ],
    explanation:
      'Keempat fungsi manajemen personalia berjalan berurutan: menetapkan program (*planning*), merancang struktur dan fasilitas (*organizing*), menggerakkan kerja sama (*directing*), serta mengawasi dan mengoreksi hasil (*controlling*).',
  },
  {
    id: 'manajemen-092',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap fungsi operasional personalia di kolom kiri dengan fokus kegiatannya di kolom kanan.',
    prompt: 'Hubungkan empat fungsi operasional manajemen personalia berikut dengan penjelasan yang tepat.',
    pairs: [
      {
        left: 'Pengadaan (*procurement*)',
        right: 'Memperoleh jumlah dan jenis tenaga kerja yang tepat sesuai kebutuhan jabatan',
      },
      {
        left: 'Pengembangan (*training development*)',
        right: 'Meningkatkan keterampilan, pengetahuan, dan kompetensi kerja karyawan melalui pelatihan',
      },
      {
        left: 'Kompensasi (*compensation*)',
        right: 'Memberikan balas jasa yang adil dan layak atas kontribusi tenaga kerja bagi organisasi',
      },
      {
        left: 'Pemeliharaan (*maintenance*)',
        right: 'Menjaga dan meningkatkan kondisi fisik, mental, serta sikap dan loyalitas karyawan',
      },
    ],
    explanation:
      'Setiap fungsi operasional memiliki fokus spesifik: pengadaan untuk pemenuhan staf, pengembangan untuk peningkatan kemampuan, kompensasi untuk balas jasa yang layak, dan pemeliharaan untuk menjaga kondisi serta loyalitas.',
  },
  {
    id: 'manajemen-093',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap tujuan atau fungsi personalia di kolom kiri dengan orientasi utamanya di kolom kanan.',
    prompt: 'Cocokkan dua tujuan manajemen personalia serta dua fungsi penyelarasan dan akhir masa kerja berikut.',
    pairs: [
      {
        left: '*Production minded*',
        right: 'Berorientasi pada efisiensi dan daya guna dalam pemanfaatan tenaga kerja',
      },
      {
        left: '*People minded*',
        right: 'Berorientasi pada terciptanya kerja sama yang baik di antara anggota organisasi',
      },
      {
        left: 'Pengintegrasian (*integration*)',
        right: 'Menyelaraskan kepentingan perusahaan dan karyawan untuk mewujudkan kerja sama saling menguntungkan',
      },
      {
        left: 'Pemutusan hubungan kerja (*separation*)',
        right: 'Menangani pengembalian karyawan ke masyarakat secara tertib akibat pensiun atau akhir masa kerja',
      },
    ],
    explanation:
      'Kedua tujuan personalia menekankan efisiensi (*production minded*) dan kerja sama (*people minded*), sementara *integration* menjaga keharmonisan kepentingan dan *separation* mengelola pengakhiran hubungan kerja secara tepat.',
  },
  {
    id: 'manajemen-094',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap syarat perencanaan SDM di kolom kiri dengan contoh penerapannya di kolom kanan.',
    prompt: 'Hubungkan empat syarat perencanaan SDM yang baik dengan praktik nyata di perusahaan.',
    pairs: [
      {
        left: 'Kejelasan masalah dan data SDM',
        right: 'Mencatat penyebab tingginya perpindahan staf berdasarkan laporan wawancara keluar secara terukur',
      },
      {
        left: 'Detail *job analysis* dan persediaan SDM',
        right: 'Memetakan uraian tugas tiap posisi serta daftar kompetensi karyawan yang dimiliki saat ini',
      },
      {
        left: 'Proyeksi masa depan dan teknologi',
        right: 'Memperkirakan kebutuhan operator analitik baru seiring rencana otomatisasi pabrik tahun depan',
      },
      {
        left: 'Pemahaman regulasi pemerintah',
        right: 'Menyesuaikan jadwal kerja, upah minimum, dan keselamatan kerja dengan aturan ketenagakerjaan',
      },
    ],
    explanation:
      'Perencanaan SDM yang efektif membutuhkan dasar masalah dan informasi yang jelas, rincian *job analysis* serta inventaris SDM, proyeksi kebutuhan dan teknologi ke depan, serta kepatuhan terhadap kebijakan pemerintah.',
  },
  {
    id: 'manajemen-095',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan empat aktivitas awal personalia di kolom kiri dengan contoh tindakannya di kolom kanan.',
    prompt: 'Hubungkan rangkaian aktivitas personalia sebelum karyawan bergabung dengan contoh implementasinya.',
    pairs: [
      {
        left: 'Perencanaan SDM',
        right: 'Menghitung kekurangan tenaga analis untuk proyek ekspansi semester depan',
      },
      {
        left: 'Analisis dan desain pekerjaan',
        right: 'Merumuskan tanggung jawab, wewenang, serta kualifikasi minimum bagi posisi baru',
      },
      {
        left: 'Penarikan tenaga kerja (*recruitment*)',
        right: 'Menyebarkan informasi lowongan ke perguruan tinggi dan portal karier guna menjaring pelamar',
      },
      {
        left: 'Seleksi tenaga kerja',
        right: 'Melakukan tes kompetensi dan wawancara mendalam untuk memilih kandidat terbaik',
      },
    ],
    explanation:
      'Empat aktivitas awal personalia berawal dari perencanaan kebutuhan SDM, penyusunan analisis dan desain pekerjaan, penarikan pelamar potensial (*recruitment*), hingga seleksi kandidat yang paling cocok.',
  },
  {
    id: 'manajemen-096',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan empat aktivitas lanjutan personalia di kolom kiri dengan contoh tindakannya di kolom kanan.',
    prompt: 'Hubungkan rangkaian aktivitas personalia setelah karyawan diterima bekerja dengan contoh implementasinya.',
    pairs: [
      {
        left: 'Orientasi, pelatihan, dan pengembangan',
        right: 'Memperkenalkan budaya kerja kepada staf baru dan mengadakan kelas peningkatan keahlian',
      },
      {
        left: 'Penilaian kinerja',
        right: 'Mengevaluasi capaian target kuartalan setiap karyawan secara objektif dan berkala',
      },
      {
        left: 'Pemberian kompensasi',
        right: 'Menyalurkan gaji pokok, tunjangan, dan bonus prestasi sesuai hasil evaluasi kerja',
      },
      {
        left: 'Pemeliharaan tenaga kerja',
        right: 'Menyediakan fasilitas keselamatan kerja, layanan kesehatan, dan suasana kerja yang mendukung',
      },
    ],
    explanation:
      'Setelah kandidat lolos seleksi, organisasi menjalankan orientasi, pelatihan, dan pengembangan; menilai kinerja; memberikan kompensasi; serta memelihara kondisi fisik dan psikologis tenaga kerja.',
  },

  // === 4 MENGURUTKAN (manajemen-097 s.d. manajemen-100) ===
  {
    id: 'manajemen-097',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun keempat fungsi manajemen dalam pengelolaan personalia dari tahap pertama (#1) hingga keempat (#4).',
    prompt: 'Urutkan siklus fungsi manajemen personalia yang logis ketika menjalankan program pembenahan SDM.',
    items: [
      'Perencanaan (*planning*): menentukan program personalia untuk mendukung tujuan perusahaan',
      'Pengorganisasian (*organizing*): merancang hubungan antarjabatan personalia dan faktor fisik',
      'Pengarahan (*directing*): mengusahakan karyawan bekerja sama secara efektif melaksanakan rencana',
      'Pengendalian (*controlling*): mengamati pelaksanaan, membandingkan dengan rencana, dan mengoreksi penyimpangan',
    ],
    explanation:
      'Siklus manajemen personalia dimulai dari *planning*, diikuti *organizing* untuk menata struktur dan sarana, *directing* untuk menggerakkan pelaksanaan, lalu *controlling* untuk mengevaluasi dan memperbaiki penyimpangan.',
  },
  {
    id: 'manajemen-098',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susun tahapan lanjutan perencanaan SDM berikut setelah kebutuhan kualitas dan kuantitas SDM ditetapkan, dari langkah pertama (#1) hingga kelima (#5).',
    prompt: 'Urutkan tahapan perencanaan SDM mulai dari pengumpulan data hingga sosialisasi rencana terpilih.',
    items: [
      'Mengumpulkan data dan informasi SDM secara lengkap',
      'Mengelompokkan dan menganalisis data serta informasi SDM yang terkumpul',
      'Menetapkan beberapa alternatif rencana yang sanggup ditempuh organisasi',
      'Memilih alternatif terbaik yang paling tepat bagi kebutuhan perusahaan',
      'Menginformasikan rencana terpilih kepada karyawan agar direalisasikan',
    ],
    explanation:
      'Setelah kualitas dan kuantitas SDM ditetapkan secara jelas (tahap ke-1), urutan tahap ke-2 hingga ke-6 adalah mengumpulkan data, mengelompokkan dan menganalisis data, merumuskan beberapa alternatif, memilih alternatif terbaik, lalu menginformasikan rencana terpilih kepada karyawan.',
  },
  {
    id: 'manajemen-099',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun empat aktivitas awal personalia dari tahap paling awal (#1) hingga keempat (#4).',
    prompt: 'Urutkan aktivitas personalia sejak identifikasi kebutuhan hingga terpilihnya kandidat baru.',
    items: [
      'Perencanaan SDM untuk memproyeksikan kebutuhan tenaga kerja',
      'Analisis dan desain pekerjaan untuk merumuskan tugas serta kualifikasi jabatan',
      'Penarikan tenaga kerja (*recruitment*) untuk menjaring pelamar potensial',
      'Seleksi tenaga kerja untuk menyaring dan memilih kandidat paling sesuai',
    ],
    explanation:
      'Dalam delapan aktivitas personalia, empat langkah awalnya selalu diawali perencanaan SDM, kemudian analisis dan desain pekerjaan sebagai dasar kualifikasi, diikuti penarikan (*recruitment*), dan diakhiri seleksi.',
  },
  {
    id: 'manajemen-100',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susun empat aktivitas lanjutan personalia setelah kandidat diterima bekerja, dari tahap pertama (#1) hingga keempat (#4).',
    prompt: 'Urutkan aktivitas personalia bagi karyawan yang telah lolos seleksi hingga upaya menjaga keberlanjutan mereka di organisasi.',
    items: [
      'Orientasi, pelatihan, dan pengembangan bagi karyawan baru',
      'Penilaian kinerja untuk mengevaluasi hasil kerja secara objektif',
      'Pemberian kompensasi yang selaras dengan kontribusi dan capaian kinerja',
      'Pemeliharaan tenaga kerja untuk menjaga kondisi fisik, mental, dan loyalitas',
    ],
    explanation:
      'Empat aktivitas terakhir dari rangkaian delapan aktivitas personalia adalah orientasi, pelatihan, dan pengembangan; penilaian kinerja; pemberian kompensasi; serta pemeliharaan tenaga kerja.',
  },
];
