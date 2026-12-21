import type { Question } from '../../types/quiz';

export const pancasilaQuestionsPart2: Question[] = [
  // =========================================================================
  // BAB 2 (Part B): Pancasila sebagai Sistem Etika & Politik (pancasila-051 .. pancasila-067)
  // In part2: 7 multi-select, 7 matching, 3 ordering
  // =========================================================================

  // --- MULTI-SELECT (pancasila-051 .. pancasila-057) ---
  {
    id: 'pancasila-051',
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
    id: 'pancasila-052',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang merupakan ciri pemerintahan yang bersih dan demokratis.',
    prompt:
      'Pemerintahan yang bersih dan demokratis dalam bingkai etika politik Pancasila ditandai oleh...',
    options: [
      'Transparansi dalam pengelolaan anggaran dan pengambilan keputusan publik',
      'Akuntabilitas serta kepatuhan penuh terhadap supremasi hukum',
      'Pelayanan publik yang adil dan bebas dari praktik korupsi, kolusi, serta nepotisme',
      'Penghormatan terhadap partisipasi warga negara dan hak asasi manusia',
      'Pembatasan seluruh kritik rakyat agar kebijakan pemerintah tidak pernah dipertanyakan',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Pemerintahan bersih dan demokratis menjamin keterbukaan, akuntabilitas, supremasi hukum, layanan publik bebas KKN, serta menghormati kritik dan partisipasi masyarakat.',
  },
  {
    id: 'pancasila-053',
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
    id: 'pancasila-054',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA sikap yang dituntut dari pejabat atau elit politik dalam etika pemerintahan.',
    prompt:
      'Dalam mengemban jabatan publik, sikap-sikap etis manakah yang wajib dimiliki seorang pejabat atau elit politik?',
    options: [
      'Jujur, amanah, dan siap melayani kepentingan masyarakat luas',
      'Berjiwa besar, rendah hati, serta memiliki keteladanan dalam perkataan dan tindakan',
      'Sportif dalam kompetisi dan bertanggung jawab penuh atas kebijakan yang diambil',
      'Siap mengundurkan diri apabila terbukti melanggar etika atau gagal mengemban amanat rakyat',
      'Menghindari transparansi harta kekayaan demi menjaga privasi jabatan',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Delapan sikap pejabat/elit mencakup jujur, amanah, siap melayani, berjiwa besar, memiliki keteladanan, rendah hati, sportif/legowo, dan bertanggung jawab termasuk siap mundur dari jabatan apabila bersalah.',
  },
  {
    id: 'pancasila-055',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA contoh wujud konkret perilaku etika politik dalam kehidupan bernegara.',
    prompt:
      'Tindakan manakah yang termasuk wujud konkret penerapan etika politik Pancasila?',
    options: [
      'Menolak politik uang, suap, dan nepotisme dalam proses pemilu maupun pengangkatan pejabat',
      'Membuka akses informasi penggunaan anggaran publik agar dapat diawasi warga',
      'Menghormati pendapat berbeda dari kelompok oposisi secara santun dalam forum resmi',
      'Menggunakan fasilitas negara untuk mendukung kampanye pribadi kerabat pejabat',
      'Mematuhi putusan hukum dan bersedia menanggung sanksi bila terjadi pelanggaran',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'Wujud konkret etika politik meliputi menolak KKN/politik uang, transparansi anggaran, menghormati perbedaan/oposisi, mengutamakan kepentingan publik, tidak menyalahgunakan wewenang, dan patuh pada hukum.',
  },
  {
    id: 'pancasila-056',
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
  {
    id: 'pancasila-057',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA contoh penerapan yang tepat terkait empat macam norma dalam masyarakat.',
    prompt:
      'Manakah pernyataan yang benar mengenai karakteristik dan sanksi keempat macam norma?',
    options: [
      'Norma agama bersumber dari wahyu Tuhan dengan sanksi spiritual seperti dosa',
      'Norma kesusilaan bersumber dari hati nurani manusia dengan sanksi penyesalan batin',
      'Norma kemasyarakatan bersumber dari kebiasaan sosial dengan sanksi celaan atau pengucilan',
      'Norma hukum bersumber dari lembaga negara berwenang dengan sanksi tegas yang memaksa',
      'Norma kemasyarakatan menjatuhkan hukuman penjara apabila seseorang lupa mengucapkan salam',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Keempat norma memiliki sumber dan sanksi berbeda: agama (wahyu/dosa), kesusilaan (hati nurani/penyesalan), kemasyarakatan (kebiasaan sosial/celaan), dan hukum (negara/sanksi tegas memaksa).',
  },

  // --- MATCHING (pancasila-058 .. pancasila-064) ---
  {
    id: 'pancasila-058',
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
    id: 'pancasila-059',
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
    id: 'pancasila-060',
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
  {
    id: 'pancasila-061',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap situasi publik di kolom kiri dengan nilai pokok etika berbangsa yang paling sesuai di kolom kanan.',
    prompt: 'Hubungkan contoh perilaku berikut dengan nilai pokok etika berbangsa (TAP MPR No. VI/MPR/2001).',
    pairs: [
      { left: 'Menyampaikan laporan keuangan proyek sesuai fakta tanpa manipulasi', right: 'Jujur' },
      { left: 'Menjalankan wewenang jabatan publik semata demi kepentingan rakyat', right: 'Amanah' },
      { left: 'Menghormati umat agama lain yang sedang merayakan hari besar', right: 'Toleransi' },
      { left: 'Menghindari perilaku korupsi karena merendahkan martabat diri dan negara', right: 'Rasa malu dan tanggung jawab kehormatan bangsa' },
    ],
    explanation:
      'Nilai pokok etika berbangsa tercermin nyata saat pejabat jujur pada fakta, amanah memegang kepercayaan, toleran terhadap keragaman, serta memiliki rasa malu untuk merusak kehormatan bangsa.',
  },
  {
    id: 'pancasila-062',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap faktor domestik kemunduran etika berbangsa di kolom kiri dengan gejala nyatanya di kolom kanan.',
    prompt: 'Cocokkan penyebab kemunduran etika berbangsa berikut dengan dampak yang ditimbulkannya.',
    pairs: [
      { left: 'Pemahaman agama yang sempit', right: 'Sikap eksklusif dan mudah menyalahkan kelompok berkeyakinan berbeda' },
      { left: 'Sentralisasi kekuasaan masa lalu', right: 'Memicu ketidakpuasan lokal dan fanatisme daerah berlebihan' },
      { left: 'Lemahnya pemahaman kebhinekaan', right: 'Rentan terjadi konflik horizontal akibat perbedaan suku dan budaya' },
      { left: 'Ketidakadilan ekonomi', right: 'Kesenjangan sosial tajam yang menggerus rasa persaudaraan nasional' },
    ],
    explanation:
      'Keempat faktor domestik tersebut (bersama kurangnya keteladanan pemimpin) merupakan akar utama pelemahan etika kehidupan berbangsa di Indonesia.',
  },
  {
    id: 'pancasila-063',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap sikap pejabat/elit di kolom kiri dengan contoh penerapannya di kolom kanan.',
    prompt: 'Hubungkan karakter etis penyelenggara negara berikut dengan tindakan konkretnya.',
    pairs: [
      { left: 'Siap melayani', right: 'Mempermudah prosedur izin usaha bagi warga kecil tanpa pungutan liar' },
      { left: 'Berjiwa besar', right: 'Menerima kekalahan dalam pemilu secara sportif dan memberi selamat pada pemenang' },
      { left: 'Rendah hati', right: 'Mendengarkan kritik warga secara terbuka tanpa merasa paling benar' },
      { left: 'Siap mundur', right: 'Meletakkan jabatan secara sukarela setelah terbukti melanggar kode etik publik' },
    ],
    explanation:
      'Etika politik menuntut pejabat memiliki jiwa melayani, kebesaran hati, kerendahan hati menerima kritik, serta kesediaan mundur sebagai pertanggungjawaban moral.',
  },
  {
    id: 'pancasila-064',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap target etika politik dan pemerintahan di kolom kiri dengan indikator keberhasilannya di kolom kanan.',
    prompt: 'Hubungkan konsep kunci tata kelola pemerintahan berikut dengan ukuran keberhasilannya.',
    pairs: [
      { left: 'Pemerintahan bersih, efisien, dan efektif', right: 'Anggaran terserap tepat sasaran tanpa kebocoran suap maupun birokrasi berbelit' },
      { left: 'Suasana politik demokratis', right: 'Persaingan gagasan berlangsung jujur, terbuka, dan menghormati perbedaan' },
      { left: 'Kehidupan politik bermartabat dan taat hukum', right: 'Hak asasi manusia dilindungi dan hukum berlaku setara bagi setiap warga' },
      { left: 'Amanat pelayanan publik penyelenggara negara', right: 'Kualitas layanan kesehatan, pendidikan, dan administrasi meningkat merata' },
    ],
    explanation:
      'Tiga target etika politik dan pemerintahan diukur melalui birokrasi yang bersih-efektif, kualitas demokrasi yang jujur dan inklusif, serta perlindungan HAM dan kepastian hukum.',
  },

  // --- ORDERING (pancasila-065 .. pancasila-067) ---
  {
    id: 'pancasila-065',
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
  {
    id: 'pancasila-066',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah keempat jenis norma berikut berdasarkan tingkat daya paksa eksternal sanksinya, dari paling internal/non-paksa (#1) hingga paling tegas dan memaksa secara negara (#4).',
    prompt: 'Urutkan norma berikut dari sanksi paling bersifat batin pribadi menuju sanksi paksaan aparat negara.',
    items: [
      'Norma Kesusilaan (sanksi penyesalan batin dari hati nurani sendiri)',
      'Norma Agama (sanksi spiritual berupa dosa dan pertanggungjawaban kepada Tuhan)',
      'Norma Kemasyarakatan (sanksi sosial berupa celaan atau pengucilan dari lingkungan)',
      'Norma Hukum (sanksi fisik/finansial yang tegas dan memaksa dari negara)',
    ],
    explanation:
      'Secara bertahap dari dalam diri ke paksaan institusional negara: kesusilaan bekerja melalui hati nurani, agama melalui kesadaran spiritual, kemasyarakatan melalui kontrol sosial, dan hukum melalui aparat negara yang memaksa.',
  },
  {
    id: 'pancasila-067',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah alur pertanggungjawaban etis seorang pejabat publik ketika muncul dugaan penyalahgunaan wewenang di instansinya.',
    prompt: 'Urutkan langkah penanganan krisis integritas pejabat sesuai prinsip etika politik Pancasila (#1 ke #4).',
    items: [
      'Membuka informasi dan fakta anggaran secara jujur serta transparan kepada publik',
      'Menghormati proses audit dan pemeriksaan hukum tanpa intervensi kekuasaan',
      'Mengakui kesalahan secara berjiwa besar dan siap mundur jika terbukti melanggar etika/amanat',
      'Memulihkan kepercayaan masyarakat melalui perbaikan layanan publik yang bersih dan akuntabel',
    ],
    explanation:
      'Pejabat beretika mendahulukan transparansi fakta, tunduk pada pemeriksaan objektif, berani mundur jika terbukti melanggar amanat, dan mendorong perbaikan sistem pelayanan publik.',
  },

  // =========================================================================
  // BAB 3: Pancasila sebagai Sistem Filsafat (pancasila-068 .. pancasila-100)
  // Distribution: 10 mcq, 6 true-false, 7 multi-select, 6 matching, 4 ordering
  // =========================================================================

  // --- MCQ (pancasila-068 .. pancasila-077) ---
  {
    id: 'pancasila-068',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai etimologi kata filsafat.',
    prompt:
      'Secara etimologis, istilah filsafat berasal dari bahasa Yunani *philein*/*philos* dan *sophos*/*sophia*. Apa arti harfiah gabungan kedua kata tersebut?',
    options: [
      'Cinta akan kebijaksanaan atau kearifan',
      'Ilmu tentang kekuasaan negara dan hukum tertulis',
      'Pengetahuan mutlak tentang eksperimen laboratorium',
      'Tata cara sopan santun dalam kehidupan sehari-hari',
    ],
    correctIndex: 0,
    explanation:
      'Kata *philein*/*philos* berarti mencintai atau sahabat, sedangkan *sophos*/*sophia* berarti kebijaksanaan atau kearifan. Jadi filsafat secara harfiah berarti cinta akan kebijaksanaan.',
  },
  {
    id: 'pancasila-069',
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
    id: 'pancasila-070',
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
    id: 'pancasila-071',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai ciri Pancasila sebagai sistem.',
    prompt:
      'Sila-sila Pancasila masing-masing memiliki makna tersendiri, namun saling berhubungan dan saling bergantung untuk mencapai tujuan bangsa yang adil dan makmur. Hal ini paling tepat menggambarkan Pancasila sebagai suatu...',
    options: [
      'Daftar slogan terpisah yang dapat dipilih sesuai selera kelompok',
      'Sistem, yaitu kesatuan bagian-bagian berinteraksi yang bekerja sama menuju satu tujuan bersama',
      'Kumpulan etiket formal yang berubah mengikuti musim politik',
      'Rumusan teknis sementara yang tidak berkaitan antarsila',
    ],
    correctIndex: 1,
    explanation:
      'Suatu sistem memiliki ciri: kesatuan bagian-bagian, fungsi masing-masing bagian, saling hubungan dan ketergantungan, tujuan bersama, serta berada dalam lingkungan kompleks.',
  },
  {
    id: 'pancasila-072',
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
    id: 'pancasila-073',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai kaidah hierarkis-piramidal Pancasila.',
    prompt:
      'Dalam susunan hierarkis-piramidal Pancasila, bagaimana hubungan antara Sila ke-1 (Ketuhanan Yang Maha Esa) dengan Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)?',
    options: [
      'Sila ke-5 menjadi dasar paling luas yang membatasi makna Sila ke-1',
      'Sila ke-1 dan Sila ke-5 berdiri terpisah dan tidak memiliki hubungan penjiwaan',
      'Urutan sila dapat dibalik dari Sila ke-5 ke Sila ke-1 karena kedudukannya setara tanpa hierarki',
      'Sila ke-1 menjadi dasar yang paling luas meliputi dan menjiwai sila ke-2 hingga ke-5, sedangkan Sila ke-5 merupakan puncak yang didasari dan dijiwai Sila ke-1 hingga ke-4',
    ],
    correctIndex: 3,
    explanation:
      'Pada susunan hierarkis-piramidal, Sila ke-1 berada di basis terluas yang meliputi dan menjiwai sila-sila di atasnya, sementara Sila ke-5 berada di puncak sebagai tujuan yang didasari dan dijiwai Sila ke-1 sampai ke-4.',
  },
  {
    id: 'pancasila-074',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai dasar ontologis/antropologis.',
    prompt:
      'Dasar ontologis (antropologis) Pancasila memandang manusia sebagai makhluk *monopluralis*. Manakah pasangan yang paling tepat menggambarkan dimensi *sifat kodrat* manusia?',
    options: [
      'Jasmani dan rohani',
      'Makhluk individu dan makhluk sosial',
      'Makhluk pribadi berdiri sendiri dan makhluk Tuhan YME',
      'Nilai material dan nilai vital',
    ],
    correctIndex: 1,
    explanation:
      'Hakikat manusia *monopluralis* mencakup tiga aspek: susunan kodrat (jasmani-rohani), sifat kodrat (makhluk individu-sosial), dan kedudukan kodrat (makhluk pribadi berdiri sendiri-makhluk Tuhan YME).',
  },
  {
    id: 'pancasila-075',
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
  {
    id: 'pancasila-076',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai klasifikasi nilai aksiologis.',
    prompt:
      'Sebuah laptop berkecepatan tinggi yang digunakan mahasiswa untuk menyusun tugas riset dan mengolah data termasuk ke dalam jenis nilai apa dalam kajian aksiologis Pancasila?',
    options: [
      'Nilai vital, karena berguna untuk menunjang aktivitas dan kegiatan hidup manusia',
      'Nilai material, karena sekadar memberi rasa kenyang pada jasmani',
      'Nilai kebenaran, karena otomatis membedakan fakta dari kebohongan tanpa akal manusia',
      'Nilai keindahan, karena hanya dinikmati sebagai pajangan seni',
    ],
    correctIndex: 0,
    explanation:
      'Nilai vital mencakup segala sesuatu yang berguna bagi manusia untuk menjalankan aktivitas atau kegiatan hidupnya, seperti alat kerja, sarana transportasi, dan perangkat riset.',
  },
  {
    id: 'pancasila-077',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat menganalisis penerapan nilai kerohanian.',
    prompt:
      'Sebuah tim ilmuwan menolak manipulasi data uji klinis obat (menjaga kebenaran), mengutamakan keselamatan pasien (kebaikan moral), dan menghargai karya desain edukasi kesehatan yang menarik (keindahan). Ketiganya termasuk dalam rumpun...',
    options: [
      'Nilai material',
      'Nilai kerohanian',
      'Nilai vital',
      'Nilai etiket formal',
    ],
    correctIndex: 1,
    explanation:
      'Nilai kerohanian mencakup segala sesuatu yang berguna bagi rohani/batin manusia, meliputi nilai kebenaran (rasio/akal), kebaikan moral (etis/kehendak), dan keindahan (estetis/rasa), selain nilai religius.',
  },

  // --- TRUE/FALSE (pancasila-078 .. pancasila-083) ---
  {
    id: 'pancasila-078',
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
    id: 'pancasila-079',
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
    id: 'pancasila-080',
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
  {
    id: 'pancasila-081',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai hakikat manusia *monopluralis*.',
    statement:
      'Pada aspek kedudukan kodrat manusia *monopluralis*, manusia dipahami sebagai makhluk yang sepenuhnya terlepas dari Tuhan dan hanya tunduk pada dorongan jasmani.',
    correctAnswer: false,
    explanation:
      'Salah. Kedudukan kodrat manusia *monopluralis* memadukan posisi manusia sebagai makhluk pribadi yang berdiri sendiri sekaligus sebagai makhluk ciptaan Tuhan Yang Maha Esa.',
  },
  {
    id: 'pancasila-082',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai cabang filsafat epistemologi dan metodologi.',
    statement:
      'Epistemologi membahas hakikat dan sumber pengetahuan, sedangkan metodologi membahas cara atau prosedur sistematis untuk memperoleh serta menguji pengetahuan tersebut.',
    correctAnswer: true,
    explanation:
      'Benar. Epistemologi menyoroti "apa dan dari mana pengetahuan itu", sedangkan metodologi menyoroti "bagaimana langkah dan prosedur memperoleh pengetahuan secara sahih".',
  },
  {
    id: 'pancasila-083',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai contoh nilai material dalam aksiologi Pancasila.',
    statement:
      'Makanan bergizi, air minum bersih, dan tempat tinggal layak dikategorikan sebagai nilai material karena memenuhi kebutuhan jasmani manusia.',
    correctAnswer: true,
    explanation:
      'Benar. Nilai material merujuk pada segala sesuatu yang bermanfaat langsung bagi keberlangsungan unsur jasmani atau fisik manusia.',
  },

  // --- MULTI-SELECT (pancasila-084 .. pancasila-090) ---
  {
    id: 'pancasila-084',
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
    id: 'pancasila-085',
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
    id: 'pancasila-086',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA dimensi yang menyusun kodrat manusia sebagai makhluk *monopluralis*.',
    prompt:
      'Dalam dasar ontologis/antropologis Pancasila, tiga aspek kodrat manusia *monopluralis* terdiri atas...',
    options: [
      'Susunan kodrat: jasmani (raga) dan rohani (jiwa)',
      'Sifat kodrat: makhluk individu dan makhluk sosial',
      'Kedudukan kodrat: makhluk pribadi berdiri sendiri dan makhluk Tuhan YME',
      'Status sosial: kelas penguasa tunggal dan kelas pekerja tanpa hak',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Manusia *monopluralis* memiliki kesatuan majemuk tunggal pada susunan kodrat (jasmani-rohani), sifat kodrat (individu-sosial), dan kedudukan kodrat (pribadi berdiri sendiri-makhluk Tuhan YME).',
  },
  {
    id: 'pancasila-087',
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
  {
    id: 'pancasila-088',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA implikasi logis dari susunan organis (majemuk tunggal) Pancasila.',
    prompt:
      'Apabila Pancasila dipahami secara organis sebagai kesatuan majemuk tunggal, konsekuensi manakah yang berlaku?',
    options: [
      'Tidak ada satu sila pun yang boleh dihilangkan dari kesatuan Pancasila',
      'Pelaksanaan Sila Demokrasi (ke-4) tidak boleh bertentangan dengan nilai Kemanusiaan (ke-2)',
      'Persatuan Indonesia (ke-3) harus dimaknai selaras dengan Ketuhanan, Kemanusiaan, Demokrasi, dan Keadilan Sosial',
      'Setiap daerah boleh memilih dua sila favorit dan mengabaikan tiga sila sisanya',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Kesatuan majemuk tunggal menegaskan kelima sila tak terpisahkan dan tak saling bertentangan; memilih sebagian sila dan mengabaikan sisanya merusak hakikat Pancasila.',
  },
  {
    id: 'pancasila-089',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA aspek yang dikaji dalam dasar epistemologis Pancasila.',
    prompt:
      'Kajian epistemologi Pancasila menyoroti persoalan-persoalan dasar berikut:',
    options: [
      'Sumber pengetahuan yang digali dari pengalaman sejarah, budaya, dan kehidupan bangsa',
      'Objek serta susunan sistematis pengetahuan dalam Pancasila',
      'Keterkaitan pengetahuan dengan kerangka moralitas kodrat manusia dan moralitas religius',
      'Penghapusan seluruh pertimbangan etis demi mengejar efisiensi semata',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Epistemologi Pancasila mengkaji sumber, objek, dan susunan pengetahuan Pancasila serta menuntut keselarasan pengetahuan dengan moralitas kodrat manusia dan moralitas religius.',
  },
  {
    id: 'pancasila-090',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA contoh benda atau sarana yang tergolong nilai vital.',
    prompt:
      'Di lingkungan perguruan tinggi, manakah yang termasuk contoh *nilai vital* dalam aksiologi Pancasila?',
    options: [
      'Perangkat lunak simulasi teknik untuk menunjang kegiatan praktikum mahasiswa',
      'Peralatan laboratorium kimia yang digunakan dalam kegiatan penelitian',
      'Kendaraan operasional kampus untuk mendukung aktivitas pengabdian masyarakat',
      'Keyakinan batin tentang kejujuran ilmiah dan kebenaran data',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Nilai vital adalah sarana yang berguna bagi aktivitas atau kegiatan manusia (perangkat lunak, alat lab, kendaraan). Kejujuran ilmiah dan kebenaran data merupakan nilai kerohanian (kebenaran dan moral).',
  },

  // --- MATCHING (pancasila-091 .. pancasila-096) ---
  {
    id: 'pancasila-091',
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
    id: 'pancasila-092',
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
    id: 'pancasila-093',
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
  {
    id: 'pancasila-094',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap dimensi manusia *monopluralis* di kolom kiri dengan pasangan unsurnya di kolom kanan.',
    prompt: 'Hubungkan tiga dimensi kodrat manusia *monopluralis* dengan komponen pembentuknya.',
    pairs: [
      { left: 'Susunan kodrat', right: 'Kesatuan unsur jasmani (raga) dan rohani (jiwa)' },
      { left: 'Sifat kodrat', right: 'Kesatuan makhluk individu dan makhluk sosial' },
      { left: 'Kedudukan kodrat', right: 'Kesatuan makhluk pribadi berdiri sendiri dan makhluk Tuhan YME' },
      { left: 'Makna *monopluralis*', right: 'Satu kesatuan utuh yang tersusun dari unsur-unsur majemuk tak terpisah' },
    ],
    explanation:
      'Manusia *monopluralis* bersifat tunggal sekaligus majemuk: jasmani-rohani (susunan), individu-sosial (sifat), serta pribadi berdiri sendiri-makhluk Tuhan YME (kedudukan).',
  },
  {
    id: 'pancasila-095',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap konsep filsafat di kolom kiri dengan contoh penerapannya di kolom kanan.',
    prompt: 'Cocokkan istilah kunci Bab 3 berikut dengan manifestasinya dalam kehidupan berbangsa.',
    pairs: [
      { left: 'Filsafat sebagai Produk', right: 'Rumusan sistematis lima sila Pancasila sebagai pandangan hidup bangsa' },
      { left: 'Filsafat sebagai Proses', right: 'Diskusi kritis warga dalam menguji keadilan suatu rancangan kebijakan publik' },
      { left: 'Metodologi', right: 'Langkah dan prosedur ilmiah terstruktur saat melakukan penelitian sosial' },
      { left: 'Etika (cabang filsafat)', right: 'Kajian moral mengenai baik-buruk tindakan manusia dalam kehidupan bersama' },
    ],
    explanation:
      'Produk menunjuk hasil sistem pemikiran, proses menunjuk aktivitas berpikir kritis, metodologi menunjuk cara/prosedur ilmiah, dan etika mengkaji moralitas tindakan.',
  },
  {
    id: 'pancasila-096',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap pernyataan kaidah hierarkis-piramidal di kolom kiri dengan sila yang sesuai di kolom kanan.',
    prompt: 'Tentukan kedudukan setiap sila dalam struktur hierarkis-piramidal Pancasila.',
    pairs: [
      { left: 'Dasar paling luas yang meliputi dan menjiwai seluruh sila lainnya', right: 'Sila ke-1: Ketuhanan Yang Maha Esa' },
      { left: 'Dijiwai Sila ke-1 serta menjiwai Sila ke-3, ke-4, dan ke-5', right: 'Sila ke-2: Kemanusiaan yang Adil dan Beradab' },
      { left: 'Dijiwai Sila ke-1 sampai ke-3 serta menjiwai Sila ke-5', right: 'Sila ke-4: Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan' },
      { left: 'Puncak piramida yang didasari dan dijiwai Sila ke-1 sampai ke-4', right: 'Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia' },
    ],
    explanation:
      'Dalam bentuk piramida, Sila ke-1 menempati basis terluas yang menjiwai sila-sila di atasnya, berlanjut berjenjang hingga Sila ke-5 sebagai puncak tujuan yang dijiwai keempat sila sebelumnya.',
  },

  // --- ORDERING (pancasila-097 .. pancasila-100) ---
  {
    id: 'pancasila-097',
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
  {
    id: 'pancasila-098',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah tingkatan nilai dalam aksiologi Pancasila dari yang paling menyangkut kebutuhan jasmani dasar (#1) hingga nilai tertinggi yang menyentuh dimensi rohani/batin (#4).',
    prompt: 'Urutkan kategori nilai berikut dari tingkatan jasmani-praktis ke tingkatan rohani-transendental.',
    items: [
      'Nilai material (kebutuhan fisik/jasmani seperti pangan dan papan)',
      'Nilai vital (sarana dan alat penunjang aktivitas/kegiatan manusia)',
      'Nilai kerohanian insani (kebenaran akal, keindahan estetis, kebaikan moral)',
      'Nilai religius (nilai kerohanian tertinggi yang bersumber dari ketuhanan)',
    ],
    explanation:
      'Secara aksiologis, pemenuhan nilai berkembang dari jasmani dasar (material), alat aktivitas (vital), pengembangan akal-rasa-moral (kerohanian insani), menuju nilai religius tertinggi.',
  },
  {
    id: 'pancasila-099',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah alur logis keterkaitan tiga cabang filsafat berikut dalam membangun pengetahuan yang bertanggung jawab.',
    prompt: 'Urutkan peran cabang filsafat dari hakikat pengetahuan (#1) hingga penilaian moral penerapannya (#4).',
    items: [
      'Epistemologi: menetapkan sumber, objek, dan batas pengetahuan yang sah',
      'Metodologi: merancang cara dan prosedur sistematis untuk meneliti objek tersebut',
      'Logika: menguji konsistensi penalaran dan kesahihan kesimpulan',
      'Etika: menilai baik-buruk dampak penerapan pengetahuan bagi kehidupan manusia',
    ],
    explanation:
      'Pengetahuan berawal dari pertanyaan sumber/validitas (epistemologi), diteliti melalui prosedur sistematis (metodologi), diuji ketepatan penalarannya (logika), lalu diarahkan manfaat moralnya (etika).',
  },
  {
    id: 'pancasila-100',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah alur keterpaduan tiga dasar kesatuan filsafati Pancasila dari subjek manusia hingga perwujudan sistem nilai di masyarakat.',
    prompt: 'Urutkan urutan logis kajian filsafat Pancasila dimulai dari dasar keberadaan subjek pendukungnya (#1 ke #3).',
    items: [
      'Dasar Ontologis / Antropologis: memahami manusia *monopluralis* sebagai pendukung pokok Pancasila',
      'Dasar Epistemologis: merumuskan sumber, susunan pengetahuan, serta kerangka moralitas kodrat dan religius',
      'Dasar Aksiologis: mewujudkan nilai material, vital, dan kerohanian dalam kehidupan nyata bangsa',
    ],
    explanation:
      'Filsafat Pancasila dimulai dari hakikat keberadaan manusia sebagai subjek pendukung (ontologis/antropologis), dilanjutkan pada cara dan dasar pengetahuannya (epistemologis), lalu bermuara pada penerapan sistem nilainya (aksiologis).',
  },
];
