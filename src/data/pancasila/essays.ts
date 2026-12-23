import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const pancasilaEssayQuestions: EssayQuestion[] = [
  {
    id: 'pancasila-e-01',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah secara terstruktur dalam 2 sampai 4 kalimat akademik berdasarkan materi Pendidikan Pancasila.',
    prompt:
      'Sebagian pihak menganggap Pendidikan Pancasila hanya relevan bagi mahasiswa hukum dan ilmu politik, bukan bagi mahasiswa sains atau teknik. Bantahlah anggapan tersebut dengan mengaitkan landasan yuridis, historis (*kausa materialis*), dan kultural Pendidikan Pancasila.',
    modelAnswer:
      'Anggapan tersebut keliru karena secara yuridis Pendidikan Pancasila ditetapkan sebagai Mata Kuliah Pengembangan Kepribadian (MKPK) wajib lintas jenjang dan lintas program studi guna membentuk kesadaran berbangsa bagi setiap lulusan. Dari sisi historis (*kausa materialis*), nilai-nilai Pancasila digali langsung dari sejarah, tradisi, dan perjuangan bangsa Indonesia sendiri sehingga relevan bagi seluruh warga negara tanpa terkecuali. Selain itu, landasan kultural menegaskan bahwa Pancasila adalah refleksi filosofis kolektif dari budaya bersama bangsa, bukan milik satu disiplin ilmu atau pemikiran perseorangan.',
    explanation:
      'Ketiga landasan tersebut menunjukkan bahwa Pendidikan Pancasila bukan sekadar teori politik jurusan tertentu, melainkan fondasi kepribadian bersama yang diwajibkan secara hukum dan berakar pada sejarah serta budaya bangsa.',
    minWords: 25,
    placeholder: 'Bantah anggapan tersebut menggunakan landasan yuridis, historis, dan kultural...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan landasan yuridis (MKPK wajib lintas jenjang dan jurusan)',
        weight: 35,
        keywords: ['yuridis', 'mkpk', 'wajib', 'lintas jenjang', 'program studi', 'hukum'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan landasan historis sebagai kausa materialis bangsa',
        weight: 35,
        keywords: ['historis', 'kausa materialis', 'sejarah', 'perjuangan', 'tradisi', 'asal'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan landasan kultural sebagai refleksi filosofis kolektif',
        weight: 30,
        keywords: ['kultural', 'kolektif', 'budaya', 'refleksi', 'perseorangan', 'bersama'],
      },
    ],
  },
  {
    id: 'pancasila-e-02',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan tahapan transformasi nilai dan klasifikasi sanksi norma dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Mengapa sila-sila Pancasila tidak langsung digunakan oleh aparat sebagai pasal hukuman teknis di lapangan? Jelaskan alur transformasi nilai Pancasila hingga menjadi aturan operasional, serta bedakan sumber dan sanksi dari empat macam norma dalam masyarakat.',
    modelAnswer:
      'Sila-sila Pancasila merupakan nilai dasar yang bersifat umum dan abstrak sehingga harus ditransformasikan terlebih dahulu menjadi norma moral atau etika publik, lalu dijabarkan menjadi norma hukum positif berupa undang-undang dan peraturan teknis sebelum ditegakkan. Dalam masyarakat dikenal empat macam norma dengan sumber dan sanksi berbeda: norma agama (wahyu Tuhan dengan sanksi dosa), norma kesusilaan (hati nurani dengan sanksi penyesalan batin), norma kemasyarakatan (kebiasaan sosial dengan sanksi celaan atau pengucilan), dan norma hukum (lembaga negara dengan sanksi tegas, nyata, serta memaksa seperti denda atau penjara).',
    explanation:
      'Nilai Pancasila memberi arah filosofis umum; agar memiliki daya ikat teknis, ia harus melewati penjabaran moral menuju aturan hukum positif yang bersanksi tegas.',
    minWords: 30,
    placeholder: 'Jelaskan mengapa sila perlu ditransformasikan serta sumber dan sanksi empat norma...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan alasan nilai dasar Pancasila bersifat umum dan abstrak',
        weight: 30,
        keywords: ['abstrak', 'umum', 'nilai dasar', 'teknis', 'operasional'],
      },
      {
        id: 'r2',
        label: 'Menguraikan alur transformasi (nilai dasar -> norma moral -> norma hukum positif)',
        weight: 35,
        keywords: ['transformasi', 'norma moral', 'etika', 'hukum positif', 'undang-undang'],
      },
      {
        id: 'r3',
        label: 'Membedakan empat jenis norma beserta sumber atau sanksinya',
        weight: 35,
        keywords: ['agama', 'kesusilaan', 'kemasyarakatan', 'hukum', 'dosa', 'hati nurani', 'pengucilan', 'memaksa'],
      },
    ],
  },
  {
    id: 'pancasila-e-03',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Analisis keterpaduan ketiga dasar filsafati Pancasila dalam menilai inovasi atau kebijakan modern.',
    prompt:
      'Bagaimana dasar ontologis (antropologis), dasar epistemologis, dan dasar aksiologis Pancasila saling terpadu dalam menilai suatu inovasi teknologi modern? Gunakan konsep manusia *monopluralis* dan tiga tingkatan nilai (material, vital, kerohanian) dalam jawaban Anda.',
    modelAnswer:
      'Dasar ontologis Pancasila menempatkan manusia sebagai pendukung pokok yang bersifat *monopluralis*, yaitu kesatuan susunan kodrat (jasmani-rohani), sifat kodrat (individu-sosial), dan kedudukan kodrat (pribadi berdiri sendiri-makhluk Tuhan YME), sehingga teknologi wajib melayani manusia secara utuh. Selanjutnya, dasar epistemologis menuntut pengembangan pengetahuan dan teknologi tidak bebas nilai, melainkan selaras dengan kerangka moralitas kodrat manusia serta moralitas religius. Akhirnya, dasar aksiologis menilai manfaat teknologi pada tiga tingkat nilai sekaligus: nilai material (kebutuhan fisik), nilai vital (penunjang aktivitas kerja), dan nilai kerohanian (kebenaran ilmiah, keindahan, kebaikan moral, dan religius).',
    explanation:
      'Filsafat Pancasila menyatukan pertanyaan siapa subjek manusia (ontologi), bagaimana pengetahuan disusun secara bermoral (epistemologi), dan untuk nilai apa inovasi dimanfaatkan (aksiologi).',
    minWords: 30,
    placeholder: 'Hubungkan ontologis (monopluralis), epistemologis (bermoral), dan aksiologis (material, vital, kerohanian)...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan dasar ontologis/antropologis dan tiga aspek manusia monopluralis',
        weight: 35,
        keywords: ['ontologis', 'antropologis', 'monopluralis', 'jasmani', 'rohani', 'individu', 'sosial', 'tuhan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan dasar epistemologis (pengetahuan terikat moralitas kodrat dan religius)',
        weight: 30,
        keywords: ['epistemologis', 'pengetahuan', 'bebas nilai', 'moralitas', 'religius', 'kodrat'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan dasar aksiologis (nilai material, vital, dan kerohanian)',
        weight: 35,
        keywords: ['aksiologis', 'material', 'vital', 'kerohanian', 'kebenaran', 'keindahan', 'moral'],
      },
    ],
  },
  {
    id: 'pancasila-e-04',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah secara terstruktur dalam 2 sampai 4 kalimat akademik mengenai hukum dasar tertulis dan konvensi.',
    prompt:
      'Jelaskan perbedaan antara hukum dasar tertulis dan hukum dasar tidak tertulis (konvensi ketatanegaraan), syarat agar suatu konvensi sah diterapkan dalam negara hukum Indonesia, serta berikan dua contoh praktiknya dalam ketatanegaraan Indonesia.',
    modelAnswer:
      'Hukum dasar tertulis (UUD 1945) adalah aturan dasar negara yang dituangkan secara resmi dalam naskah tertulis dan disahkan melalui prosedur formal, sedangkan hukum dasar tidak tertulis atau konvensi ketatanegaraan merupakan kebiasaan yang hidup serta terpelihara dalam praktik penyelenggaraan negara. Agar sah diterapkan, konvensi tidak boleh bertentangan dengan UUD 1945, bersifat melengkapi atau mengisi kekosongan aturan praktis, serta diterima dan ditaati secara berulang. Contoh konvensi di Indonesia adalah Pidato Kenegaraan Presiden setiap tanggal 16 Agustus di hadapan DPR/MPR dan penyampaian keterangan pemerintah mengenai Rancangan Anggaran Pendapatan dan Belanja Negara (RAPBN).',
    explanation:
      'UUD 1945 sebagai hukum dasar tertulis hanya memuat garis besar; konvensi ketatanegaraan membantu melengkapi praktik penyelenggaraan negara selama tetap sejalan dengan konstitusi tertulis.',
    minWords: 25,
    placeholder: 'Bedakan hukum dasar tertulis vs konvensi, syaratnya, dan dua contoh di Indonesia...',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan hukum dasar tertulis (UUD 1945) dan tidak tertulis (konvensi ketatanegaraan)',
        weight: 35,
        keywords: ['tertulis', 'tidak tertulis', 'konvensi', 'ketatanegaraan', 'uud 1945', 'kebiasaan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan syarat konvensi tidak bertentangan dengan UUD 1945 dan melengkapi praktik',
        weight: 35,
        keywords: ['tidak bertentangan', 'melengkapi', 'kekosongan', 'berulang', 'ditaati', 'sah'],
      },
      {
        id: 'r3',
        label: 'Memberikan dua contoh praktik konvensi ketatanegaraan Indonesia',
        weight: 30,
        keywords: ['pidato kenegaraan', '16 agustus', 'rapbn', 'presiden', 'dpr', 'keterangan pemerintah'],
      },
    ],
  },
  {
    id: 'pancasila-e-05',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Analisis sifat UUD 1945 dan konsekuensi asas *lex superior derogat legi inferiori* dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Mengapa UUD 1945 dapat disebut sekaligus bersifat supel (fleksibel) dan kaku (*rigid*)? Jelaskan pula bagaimana asas *lex superior derogat legi inferiori* bekerja dalam hierarki UU No. 12 Tahun 2011 Pasal 7 apabila suatu Perda atau Undang-Undang bertentangan dengan UUD 1945.',
    modelAnswer:
      'UUD 1945 bersifat supel atau fleksibel karena hanya memuat aturan pokok dan garis besar sehingga mudah mengikuti perkembangan zaman melalui peraturan pelaksana di bawahnya, sekaligus bersifat kaku (*rigid*) karena prosedur perubahannya lebih ketat dibanding undang-undang biasa sebagaimana diatur Pasal 37. Dalam hierarki UU No. 12 Tahun 2011 Pasal 7 (UUD NRI 1945, TAP MPR, UU/Perppu, PP, Perpres, Perda Provinsi, dan Perda Kabupaten/Kota), asas *lex superior derogat legi inferiori* menegaskan bahwa peraturan yang lebih tinggi mengesampingkan peraturan yang lebih rendah. Oleh sebab itu, jika suatu UU atau Perda bertentangan dengan UUD 1945, aturan tersebut tidak sah secara konstitusional dan dapat dibatalkan melalui mekanisme uji materiil di Mahkamah Konstitusi (untuk UU terhadap UUD 1945) atau Mahkamah Agung (untuk peraturan di bawah UU terhadap UU).',
    explanation:
      'Kombinasi sifat supel dan kaku menjaga stabilitas nilai dasar negara sekaligus memberi ruang adaptasi. Asas *lex superior* memastikan kesatuan tata hukum dari puncak konstitusi hingga tingkat daerah.',
    minWords: 30,
    placeholder: 'Jelaskan sifat supel vs kaku UUD 1945 dan penerapan asas lex superior pada UU/Perda...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan mengapa UUD 1945 sekaligus supel/fleksibel dan kaku/rigid',
        weight: 35,
        keywords: ['supel', 'fleksibel', 'kaku', 'rigid', 'aturan pokok', 'pasal 37', 'perkembangan zaman'],
      },
      {
        id: 'r2',
        label: 'Menguraikan asas lex superior dalam hierarki UU No. 12 Tahun 2011 Pasal 7',
        weight: 35,
        keywords: ['lex superior', 'uu no. 12 tahun 2011', 'pasal 7', 'hierarki', 'tap mpr', 'perppu', 'perpres', 'perda'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan konsekuensi bila UU atau Perda bertentangan dengan UUD 1945',
        weight: 30,
        keywords: ['bertentangan', 'dibatalkan', 'uji materiil', 'mahkamah konstitusi', 'mahkamah agung', 'konstitusional'],
      },
    ],
  },
  {
    id: 'pancasila-e-06',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan kedudukan Pembukaan dan keterkaitan keempat Pokok Pikiran dengan pasal Batang Tubuh dalam 3 sampai 4 kalimat.',
    prompt:
      'Meskipun Batang Tubuh UUD 1945 telah diamandemen empat kali, mengapa Pembukaan UUD 1945 bersifat tetap dan tidak dapat diubah? Jelaskan pula hubungan keempat Pokok Pikiran dalam Pembukaan UUD 1945 dengan pasal-pasal konkret pada Batang Tubuh.',
    modelAnswer:
      'Pembukaan UUD 1945 bersifat tetap dan tidak dapat diubah karena berfungsi sebagai kaidah fundamental negara (*staatsfundamentalnorm*) yang memuat dasar negara Pancasila, cita-cita kemerdekaan, serta tujuan negara yang melekat pada Proklamasi 17 Agustus 1945, sehingga mengubahnya berarti membubarkan Negara Kesatuan Republik Indonesia yang diproklamasikan. Keempat Pokok Pikiran Pembukaan selanjutnya dijabarkan ke dalam Batang Tubuh: Pokok Pikiran pertama (Persatuan) tampak pada Pasal 1 ayat (1) mengenai negara kesatuan serta Pasal 35 sampai 36B tentang identitas nasional. Pokok Pikiran kedua (Keadilan Sosial) diwujudkan pada Pasal 33 dan Pasal 34 mengenai perekonomian dan kesejahteraan sosial, Pokok Pikiran ketiga (Kedaulatan Rakyat) tampak pada Pasal 1 ayat (2), Pasal 2 sampai 3, serta Pasal 22E tentang pemilu, dan Pokok Pikiran keempat (Ketuhanan YME menurut dasar kemanusiaan yang adil dan beradab) dijabarkan dalam Pasal 29 serta Pasal 28E.',
    explanation:
      'Batang Tubuh dapat disesuaikan dengan perkembangan ketatanegaraan selama tetap bersumber pada empat Pokok Pikiran dan dasar filosofis Pancasila di dalam Pembukaan UUD 1945.',
    minWords: 30,
    placeholder: 'Jelaskan alasan Pembukaan tidak dapat diubah dan hubungkan 4 Pokok Pikiran dengan pasal UUD 1945...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan kedudukan Pembukaan yang tetap dan alasan tidak dapat diubah',
        weight: 35,
        keywords: ['tetap', 'tidak dapat diubah', 'staatsfundamentalnorm', 'proklamasi', 'membubarkan', 'dasar negara', 'pancasila'],
      },
      {
        id: 'r2',
        label: 'Menyebutkan keempat Pokok Pikiran Pembukaan UUD 1945 secara tepat',
        weight: 35,
        keywords: ['persatuan', 'keadilan sosial', 'kedaulatan rakyat', 'ketuhanan', 'kemanusiaan', 'pokok pikiran'],
      },
      {
        id: 'r3',
        label: 'Mengaitkan keempat Pokok Pikiran dengan pasal konkret Batang Tubuh',
        weight: 30,
        keywords: ['pasal 1', 'pasal 29', 'pasal 33', 'pasal 34', 'pasal 22e', 'batang tubuh', 'pasal 35'],
      },
    ],
  },
  {
    id: 'pancasila-e-07',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Analisis mekanisme saling mengawasi dan mengimbangi antarlembaga negara dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Pasca-amandemen UUD 1945, Indonesia menghapus kedudukan MPR sebagai lembaga tertinggi negara dan menerapkan prinsip *checks and balances*. Jelaskan bagaimana prinsip tersebut bekerja dalam hubungan antara Presiden, DPR, Mahkamah Agung (MA), dan Mahkamah Konstitusi (MK) sehingga mencegah kekuasaan absolut.',
    modelAnswer:
      'Prinsip *checks and balances* menempatkan seluruh lembaga negara pada kedudukan sejajar sehingga tidak ada satu lembaga pun yang memegang kekuasaan absolut atau membawahi lembaga lainnya. Presiden dan DPR saling mengimbangi dalam pembentukan undang-undang serta penyusunan APBN; DPR menjalankan fungsi pengawasan melalui hak interpelasi, angket, dan menyatakan pendapat, tetapi Presiden tidak dapat membubarkan DPR (Pasal 7C) dan tidak bertanggung jawab kepada DPR karena dipilih langsung oleh rakyat. Di ranah yudikatif yang independen, MK mengimbangi DPR dan Presiden melalui pengujian UU terhadap UUD 1945 (*judicial review*), penyelesaian sengketa kewenangan lembaga negara, serta putusan atas pendapat DPR dalam proses pemakzulan. Sementara itu, MA menjaga supremasi hukum di puncak empat lingkungan peradilan dan menguji peraturan di bawah UU terhadap UU agar kebijakan eksekutif tetap patuh pada undang-undang.',
    explanation:
      'Keseimbangan kekuasaan pasca-amandemen menuntut pembagian fungsi yang jelas sekaligus mekanisme kontrol timbal balik antar cabang eksekutif, legislatif, dan yudikatif.',
    minWords: 30,
    placeholder: 'Jelaskan cara kerja checks and balances antara Presiden, DPR, MA, dan MK...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan makna checks and balances dan penghapusan lembaga tertinggi negara',
        weight: 25,
        keywords: ['checks and balances', 'lembaga tertinggi', 'sejajar', 'absolut', 'saling mengimbangi', 'mpr'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan keseimbangan dan pengawasan antara Presiden dan DPR',
        weight: 25,
        keywords: ['presiden', 'dpr', 'legislasi', 'apbn', 'pengawasan', 'membubarkan', 'pasal 7c'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan peran MK dalam mengimbangi kekuasaan legislatif dan eksekutif',
        weight: 25,
        keywords: ['mk', 'mahkamah konstitusi', 'uu terhadap uud', 'judicial review', 'sengketa', 'pemakzulan'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan peran MA sebagai kekuasaan kehakiman independen dan penguji aturan di bawah UU',
        weight: 25,
        keywords: ['ma', 'mahkamah agung', 'di bawah uu', 'kasasi', 'independen', 'peradilan'],
      },
    ],
  },
  {
    id: 'pancasila-e-08',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Analisis keseimbangan jaminan HAM dan pembatasan konstitusionalnya pada kasus ruang digital.',
    prompt:
      'Seorang pengguna media sosial menyebarkan hoaks yang memicu kebencian antar kelompok dengan dalih kebebasan berekspresi. Analisislah kasus tersebut dengan membedakan jaminan HAM pada Pasal 28A sampai 28I (termasuk *non-derogable rights* pada Pasal 28I ayat (1)) serta kewajiban menghormati hak orang lain dan pembatasan oleh undang-undang pada Pasal 28J.',
    modelAnswer:
      'UUD 1945 menjamin spektrum luas hak asasi manusia dalam Pasal 28A sampai 28I, termasuk kebebasan berkomunikasi dan menyampaikan pendapat (Pasal 28E ayat (3) dan 28F), serta menetapkan *non-derogable rights* pada Pasal 28I ayat (1) yakni hak yang tidak dapat dikurangi dalam keadaan apa pun seperti hak untuk hidup, tidak disiksa, kemerdekaan pikiran dan hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut atas dasar hukum yang berlaku surut. Namun, hak berekspresi tidak bersifat mutlak tanpa batas karena Pasal 28J ayat (1) mewajibkan setiap orang menghormati hak asasi orang lain dalam tertib kehidupan bermasyarakat, berbangsa, dan bernegara. Sejalan dengan Pasal 28J ayat (2), dalam menjalankan hak dan kebebasannya setiap orang wajib tunduk pada pembatasan yang ditetapkan dengan undang-undang untuk menjamin pengakuan serta penghormatan atas hak orang lain, pertimbangan moral, nilai-nilai agama, keamanan, dan ketertiban umum. Oleh karena itu, penyebaran hoaks dan ujaran kebencian tidak dilindungi sebagai kebebasan berekspresi yang sah dan dapat diproses secara hukum.',
    explanation:
      'Konstitusi Indonesia melindungi hak dasar secara tegas termasuk hak yang tidak dapat dikurangi (*non-derogable*), namun pelaksanaan kebebasan di ruang publik tetap dibingkai oleh kewajiban asasi dan pembatasan proporsional berbasis undang-undang.',
    minWords: 30,
    placeholder: 'Hubungkan Pasal 28A-28I (non-derogable rights) dengan Pasal 28J pada kasus hoaks/ujaran kebencian...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan jaminan HAM Pasal 28A-28I termasuk non-derogable rights Pasal 28I ayat (1)',
        weight: 35,
        keywords: ['pasal 28a', 'pasal 28i', 'non-derogable rights', 'hak hidup', 'beragama', 'surut', 'tidak dapat dikurangi'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan kewajiban menghormati hak orang lain dan pembatasan UU pada Pasal 28J',
        weight: 35,
        keywords: ['pasal 28j', 'menghormati', 'pembatasan', 'undang-undang', 'ketertiban umum', 'moral', 'nilai-nilai agama'],
      },
      {
        id: 'r3',
        label: 'Menerapkan analisis keseimbangan hak dan batas pada kasus ujaran kebencian atau hoaks',
        weight: 30,
        keywords: ['ujaran kebencian', 'hoaks', 'media sosial', 'kebebasan berekspresi', 'hukum', 'merugikan', 'mutlak'],
      },
    ],
  },
  {
    id: 'pancasila-e-09',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah secara runtut dalam 2 sampai 4 kalimat mengenai Bab XV UUD 1945 dan UU No. 24 Tahun 2009.',
    prompt:
      'Uraikan keempat identitas nasional yang diatur dalam Bab XV UUD 1945 (Pasal 35, 36, 36A, dan 36B) beserta fungsinya bagi bangsa Indonesia, lalu jelaskan tanggung jawab warga negara dan adanya sanksi hukum menurut UU No. 24 Tahun 2009.',
    modelAnswer:
      'Bab XV UUD 1945 menetapkan empat identitas nasional negara: Bendera Negara Sang Merah Putih (Pasal 35), Bahasa Negara Bahasa Indonesia (Pasal 36), Lambang Negara Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika (Pasal 36A), dan Lagu Kebangsaan Indonesia Raya (Pasal 36B). Keempatnya berfungsi sebagai pemersatu bangsa yang majemuk, penanda jati diri nasional, serta simbol kedaulatan dan kehormatan Negara Kesatuan Republik Indonesia. Oleh karena itu, setiap warga negara bertanggung jawab menjaga, memelihara, dan menggunakannya secara patut sesuai tata cara resmi, sebab UU No. 24 Tahun 2009 mengatur larangan perbuatan merendahkan kehormatan simbol negara beserta ancaman sanksi pidana penjara maupun denda.',
    explanation:
      'Pengaturan simbol negara pada tingkat konstitusi dan UU No. 24 Tahun 2009 menegaskan bahwa bendera, bahasa, lambang negara, dan lagu kebangsaan bukan sekadar hiasan seremonial, melainkan penopang persatuan dan wibawa hukum negara.',
    minWords: 25,
    placeholder: 'Sebutkan Pasal 35-36B, fungsi identitas nasional, tanggung jawab warga, dan UU No. 24 Tahun 2009...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan empat identitas nasional Bab XV UUD 1945 beserta pasalnya',
        weight: 40,
        keywords: ['pasal 35', 'pasal 36', 'pasal 36a', 'pasal 36b', 'merah putih', 'bahasa indonesia', 'garuda pancasila', 'indonesia raya'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan fungsi identitas nasional sebagai pemersatu, jati diri, dan simbol kedaulatan',
        weight: 30,
        keywords: ['identitas nasional', 'pemersatu', 'kedaulatan', 'bhinneka tunggal ika', 'jati diri', 'kehormatan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan tanggung jawab warga negara dan sanksi dalam UU No. 24 Tahun 2009',
        weight: 30,
        keywords: ['uu no. 24 tahun 2009', 'tanggung jawab', 'menghormati', 'sanksi', 'pidana', 'denda', 'merendahkan'],
      },
    ],
  },
  {
    id: 'pancasila-e-10',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Susunlah penjelasan lengkap mengenai Pasal 37, lima Kesepakatan Dasar MPR, serta Aturan Peralihan dan Tambahan.',
    prompt:
      'Jelaskan prosedur perubahan pasal UUD 1945 menurut Pasal 37 beserta lima Kesepakatan Dasar MPR dalam amandemen. Kemudian, uraikan peran Aturan Peralihan dalam mencegah *rechtsvacuum* (kekosongan hukum) serta fungsi Aturan Tambahan pasca-amandemen keempat.',
    modelAnswer:
      'Menurut Pasal 37 UUD 1945, usul perubahan pasal dapat diagendakan bila diajukan oleh sekurang-kurangnya 1/3 dari jumlah anggota MPR secara tertulis dengan menyebutkan bagian yang diusulkan dan alasannya; sidang MPR harus dihadiri sekurang-kurangnya 2/3 anggota; putusan perubahan wajib disetujui sekurang-kurangnya 50% ditambah 1 dari seluruh anggota MPR; serta khusus bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan. Dalam pelaksanaannya, MPR berpegang pada lima Kesepakatan Dasar: tidak mengubah Pembukaan UUD 1945, tetap mempertahankan NKRI, mempertegas sistem pemerintahan presidensial, memindahkan materi penjelasan yang normatif ke dalam pasal-pasal, dan melakukan perubahan secara adendum. Sementara itu, Aturan Peralihan berperan mencegah *rechtsvacuum* (kekosongan hukum) dengan mempertahankan keberlakuan peraturan dan lembaga negara yang ada selama masa transisi hingga terbentuk yang baru sesuai UUD. Adapun Aturan Tambahan pasca-amandemen menugaskan MPR melakukan peninjauan terhadap materi dan status hukum Ketetapan MPRS dan MPR serta menetapkan bahwa dengan diundangkannya perubahan, UUD NRI 1945 terdiri atas Pembukaan dan pasal-pasal.',
    explanation:
      'Kombinasi syarat ketat Pasal 37, lima Kesepakatan Dasar MPR, Aturan Peralihan, dan Aturan Tambahan menjamin perubahan konstitusi berlangsung sah, terjaga jati dirinya, dan tidak melumpuhkan sistem hukum nasional.',
    minWords: 30,
    placeholder: 'Uraikan prosedur Pasal 37, 5 Kesepakatan Dasar MPR, Aturan Peralihan, dan Aturan Tambahan...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan syarat dan prosedur amandemen Pasal 37 (1/3, tertulis, kuorum 2/3, 50%+1, NKRI tetap)',
        weight: 35,
        keywords: ['pasal 37', '1/3', 'tertulis', '2/3', '50%', 'seluruh anggota', 'nkri', 'tidak dapat diubah'],
      },
      {
        id: 'r2',
        label: 'Menyebutkan lima Kesepakatan Dasar MPR dalam amandemen UUD 1945',
        weight: 35,
        keywords: ['kesepakatan dasar', 'pembukaan', 'nkri', 'presidensial', 'penjelasan', 'normatif', 'adendum'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan fungsi Aturan Peralihan (mencegah rechtsvacuum) dan Aturan Tambahan pasca-amandemen',
        weight: 30,
        keywords: ['aturan peralihan', 'rechtsvacuum', 'kekosongan hukum', 'transisi', 'aturan tambahan', 'tap mpr', 'pembukaan dan pasal'],
      },
    ],
  },
];

export const pancasilaEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Pecah perbandingan berdasarkan kewenangan utama, komposisi atau posisi kelembagaan, serta mekanisme pengawasan timbal balik agar jawaban tajam dan mudah dinilai.',
  question: {
    id: 'pancasila-ex-06',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Bandingkan kewenangan MK dan MA serta jelaskan fungsi pengawasan DPR terhadap Presiden dalam 2 sampai 4 kalimat.',
    prompt:
      'Dalam sistem ketatanegaraan Indonesia pasca-amandemen, bandingkan kewenangan serta susunan hakim Mahkamah Konstitusi (MK) dengan Mahkamah Agung (MA). Jelaskan pula tiga fungsi utama DPR dalam mengimbangi jalannya pemerintahan oleh Presiden.',
    modelAnswer:
      'Mahkamah Konstitusi (MK) berwenang menguji undang-undang terhadap UUD 1945 (*judicial review*) dengan putusan bersifat final dan mengikat, serta terdiri atas sembilan hakim konstitusi yang masing-masing tiga orang diajukan oleh MA, DPR, dan Presiden. Sebaliknya, Mahkamah Agung (MA) berada di puncak empat lingkungan peradilan, berwenang mengadili pada tingkat kasasi, dan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang. Di luar ranah yudikatif, DPR mengimbangi kekuasaan Presiden melalui tiga fungsi konstitusional, yaitu fungsi legislasi (membentuk undang-undang bersama Presiden), fungsi anggaran (membahas dan menetapkan APBN), serta fungsi pengawasan terhadap pelaksanaan pemerintahan.',
    explanation:
      'Contoh jawaban ini membedakan secara presisi objek uji materiil MK dan MA, komposisi hakim MK, sifat putusannya, serta tiga fungsi utama DPR dalam kerangka *checks and balances*.',
    minWords: 25,
    placeholder: 'Bandingkan MK (judicial review, 9 hakim, final) vs MA (kasasi, di bawah UU) dan fungsi DPR...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan kewenangan, komposisi 9 hakim (3 MA, 3 DPR, 3 Presiden), dan sifat putusan MK',
        weight: 35,
        keywords: ['mk', 'mahkamah konstitusi', 'uu terhadap uud', '9 hakim', '3 ma', '3 dpr', '3 presiden', 'final'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan kewenangan MA (kasasi, uji aturan di bawah UU, puncak empat peradilan)',
        weight: 35,
        keywords: ['ma', 'mahkamah agung', 'kasasi', 'di bawah uu', 'empat peradilan', 'lingkungan peradilan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan tiga fungsi utama DPR dalam mengimbangi Presiden (legislasi, anggaran, pengawasan)',
        weight: 30,
        keywords: ['dpr', 'presiden', 'legislasi', 'anggaran', 'apbn', 'pengawasan'],
      },
    ],
  },
};
