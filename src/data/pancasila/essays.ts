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
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Susunlah penjelasan hierarkis beserta contoh kebijakan publik dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Uraikan hubungan hierarkis antara empat pilar Tujuan Nasional (Pembukaan UUD 1945 alinea IV), Tujuan Pendidikan Nasional, dan Tujuan Pendidikan Pancasila. Berikan dua contoh kebijakan pemerintah yang mewujudkan pilar Tujuan Nasional yang berbeda.',
    modelAnswer:
      'Secara hierarkis, empat pilar Tujuan Nasional dalam Pembukaan UUD 1945 alinea IV (melindungi segenap bangsa dan tumpah darah, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, serta ikut melaksanakan ketertiban dunia) menjadi arah normatif tertinggi bagi Tujuan Pendidikan Nasional. Tujuan Pendidikan Nasional selanjutnya diterjemahkan ke dalam Tujuan Pendidikan Pancasila agar lulusan tidak hanya cakap secara akademik, tetapi juga beriman, bertakwa, bermoral, dan berkontribusi pada cita-cita negara. Contoh nyatanya adalah program beasiswa serta pembangunan sekolah di daerah terpencil untuk mencerdaskan kehidupan bangsa, serta misi kemanusiaan atau pasukan perdamaian internasional untuk melaksanakan ketertiban dunia.',
    explanation:
      'Pendidikan Pancasila tidak berdiri terpisah dari agenda kebangsaan; seluruh capaian sikap dan kompetensi lulusan diarahkan agar selaras dengan Tujuan Pendidikan Nasional dan empat pilar Tujuan Nasional.',
    minWords: 30,
    placeholder: 'Jelaskan hierarki tujuan dan berikan dua contoh kebijakan untuk pilar berbeda...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan empat pilar Tujuan Nasional dalam Pembukaan UUD 1945 alinea IV',
        weight: 35,
        keywords: ['melindungi', 'kesejahteraan', 'mencerdaskan', 'ketertiban dunia', 'pembukaan', 'alinea'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan hubungan hierarkis menuju Tujuan Pendidikan Nasional dan Pancasila',
        weight: 35,
        keywords: ['hierarki', 'pendidikan nasional', 'pendidikan pancasila', 'lulusan', 'cita-cita', 'selaras'],
      },
      {
        id: 'r3',
        label: 'Memberikan dua contoh kebijakan publik untuk pilar berbeda',
        weight: 30,
        keywords: ['beasiswa', 'sekolah', 'kesehatan', 'pertahanan', 'bencana', 'perdamaian', 'kemanusiaan', 'infrastruktur'],
      },
    ],
  },
  {
    id: 'pancasila-e-03',
    courseId: 'pancasila',
    topic: 'Landasan & Tujuan Pendidikan Pancasila',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Analisis kasus kampus menggunakan keempat sikap atau kemampuan tujuan Pendidikan Pancasila.',
    prompt:
      'Di lingkungan kampus, mahasiswa menghadapi tantangan plagiarisme akibat kecerdasan buatan (AI), isu ketimpangan akses belajar, dan gesekan antar kelompok daerah. Jelaskan bagaimana keempat sikap atau kemampuan dalam Tujuan Pendidikan Pancasila diterapkan untuk menyikapi tantangan tersebut.',
    modelAnswer:
      'Pertama, sikap bertanggung jawab sesuai hati nurani mendorong mahasiswa menolak plagiarisme dan memanipulasi tugas meskipun tidak diawasi langsung. Kedua, kemampuan mengenali masalah hidup dan kesejahteraan serta cara pemecahannya mendorong lahirnya program solidaritas atau solusi bagi mahasiswa yang kesulitan akses belajar. Ketiga, kemampuan mengenali perubahan iptek dan seni secara kritis memungkinkan mahasiswa memanfaatkan AI secara etis tanpa menyebarkan disinformasi. Keempat, kemampuan memaknai peristiwa sejarah dan nilai budaya bangsa mengarahkan keberagaman asal daerah untuk menggalang persatuan Indonesia.',
    explanation:
      'Di samping landasan iman dan takwa kepada Tuhan YME, keempat sikap dan kemampuan tersebut dirancang langsung untuk menjawab tantangan integritas, kesejahteraan sosial, literasi iptek, dan persatuan bangsa.',
    minWords: 30,
    placeholder: 'Hubungkan kasus AI, ketimpangan belajar, dan gesekan daerah dengan keempat tujuan...',
    rubric: [
      {
        id: 'r1',
        label: 'Sikap bertanggung jawab sesuai hati nurani (menolak plagiarisme)',
        weight: 25,
        keywords: ['hati nurani', 'tanggung jawab', 'plagiarisme', 'jujur', 'integritas'],
      },
      {
        id: 'r2',
        label: 'Mengenali masalah hidup dan kesejahteraan serta solusinya',
        weight: 25,
        keywords: ['masalah hidup', 'kesejahteraan', 'solusi', 'pemecahan', 'ketimpangan', 'akses'],
      },
      {
        id: 'r3',
        label: 'Mengenali perkembangan iptek dan seni secara kritis dan etis',
        weight: 25,
        keywords: ['iptek', 'teknologi', 'seni', 'kritis', 'etis', 'disinformasi', 'ai'],
      },
      {
        id: 'r4',
        label: 'Memaknai sejarah dan budaya bangsa untuk menggalang persatuan',
        weight: 25,
        keywords: ['sejarah', 'budaya', 'persatuan', 'keberagaman', 'daerah', 'suku'],
      },
    ],
  },
  {
    id: 'pancasila-e-04',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Bandingkan ketiga konsep secara tepat beserta penerapannya pada kasus dalam 2 sampai 4 kalimat.',
    prompt:
      'Seorang pejabat publik selalu berbicara lembut, tersenyum, dan berpakaian rapi di hadapan warga, tetapi diam-diam memanipulasi nota anggaran bantuan sosial. Bedakan pengertian *etika*, *etiket*, dan *moral*, lalu nilai tindakan pejabat tersebut berdasarkan ketiganya.',
    modelAnswer:
      'Etiket (*etiquette*) menyangkut tata krama dan kesopanan lahiriah dalam interaksi sosial, moral (*mos* atau *morale*) berkaitan dengan keyakinan batin internal seseorang tentang baik dan buruk, sedangkan etika (*ethos*) merupakan refleksi kritis serta wujud perilaku substansial manusia dalam lingkungannya. Dalam kasus tersebut, pejabat itu memenuhi etiket lahiriah karena tampil sopan dan rapi di depan publik. Namun, tindakannya tetap melanggar substansi etika sekaligus mencerminkan kerusakan kesadaran moral internal karena manipulasi anggaran merugikan hak masyarakat.',
    explanation:
      'Kesopanan lahiriah (etiket) tidak dapat membenarkan kecurangan substansial. Evaluasi menyeluruh atas perilaku publik selalu menuntut keselarasan antara moral batin, etika tindakan, dan etiket pergaulan.',
    minWords: 25,
    placeholder: 'Bedakan etika, etiket, dan moral lalu nilai perilaku pejabat tersebut...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan pengertian etiket sebagai tata krama lahiriah',
        weight: 30,
        keywords: ['etiket', 'etiquette', 'lahiriah', 'sopan', 'tata krama', 'rapi'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan perbedaan moral (batin internal) dan etika (refleksi kritis/substansi)',
        weight: 40,
        keywords: ['moral', 'batin', 'internal', 'etika', 'ethos', 'substansi', 'kritis'],
      },
      {
        id: 'r3',
        label: 'Menilai kasus dengan tepat (memenuhi etiket namun melanggar etika dan moral)',
        weight: 30,
        keywords: ['memenuhi etiket', 'melanggar', 'manipulasi', 'tidak beretika', 'curang', 'anggaran'],
      },
    ],
  },
  {
    id: 'pancasila-e-05',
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
    id: 'pancasila-e-06',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Evaluasi kasus jabatan publik menggunakan nilai etika berbangsa dan amanat penyelenggara negara.',
    prompt:
      'Sebuah fasilitas umum roboh akibat kelalaian pengawasan pejabat yang berwenang. Jelaskan bagaimana enam nilai pokok etika berbangsa dan dua amanat pokok penyelenggara negara seharusnya membimbing sikap pejabat tersebut dalam mempertanggungjawabkan kejadian ini.',
    modelAnswer:
      'Enam nilai pokok etika berbangsa mencakup jujur, amanah, keteladanan, toleransi, rasa malu untuk berbuat tercela, serta tanggung jawab menjaga kehormatan bangsa. Sejalan dengan nilai tersebut, pejabat yang lalai wajib bersikap jujur membuka fakta anggaran dan pengawasan, tidak mengintervensi audit hukum, serta menanggung kesalahan secara ksatria. Hal ini sesuai dengan dua amanat pokok penyelenggara negara dalam etika politik Pancasila, yaitu memberikan pelayanan publik terbaik bagi masyarakat dan berjiwa besar siap mengundurkan diri apabila terbukti bersalah atau gagal mengemban amanat.',
    explanation:
      'Jabatan publik bukan hak milik pribadi melainkan kepercayaan rakyat. Kejujuran, rasa malu, keterbukaan audit, dan kesiapan mundur merupakan wujud nyata tanggung jawab etis penyelenggara negara.',
    minWords: 30,
    placeholder: 'Sebutkan nilai pokok etika berbangsa dan dua amanat penyelenggara negara dalam kasus ini...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan nilai pokok etika berbangsa (jujur, amanah, keteladanan, toleransi, rasa malu, tanggung jawab)',
        weight: 35,
        keywords: ['jujur', 'amanah', 'keteladanan', 'toleransi', 'rasa malu', 'tanggung jawab', 'kehormatan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan amanat pelayanan publik yang baik serta transparansi fakta',
        weight: 30,
        keywords: ['pelayanan publik', 'transparan', 'audit', 'fakta', 'hukum', 'akuntabel'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan amanat siap mengundurkan diri bila melanggar etika atau gagal',
        weight: 35,
        keywords: ['mundur', 'mengundurkan diri', 'berjiwa besar', 'melanggar', 'gagal', 'jabatan'],
      },
    ],
  },
  {
    id: 'pancasila-e-07',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Analisis penyebab kemunduran etika berbangsa dan kaitannya dengan target etika politik dalam 3 sampai 4 kalimat.',
    prompt:
      'Uraikan minimal empat faktor domestik penyebab kemunduran etika kehidupan berbangsa di Indonesia, lalu jelaskan mengapa pembenahan faktor-faktor tersebut penting untuk mencapai tiga target etika politik dan pemerintahan.',
    modelAnswer:
      'Faktor domestik kemunduran etika berbangsa meliputi pemahaman ajaran agama yang sempit dan eksklusif, praktik sentralisasi kekuasaan yang memicu fanatisme daerah, lemahnya pemahaman terhadap kebhinekaan, ketidakadilan ekonomi yang memperlebar kesenjangan sosial, serta kurangnya keteladanan para pemimpin. Jika tidak dibenahi, faktor-faktor ini merusak kepercayaan publik, memicu konflik horizontal, dan melemahkan supremasi hukum. Oleh karena itu, perbaikan etika berbangsa sangat menentukan tercapainya tiga target etika politik dan pemerintahan, yakni pemerintahan yang bersih, efisien, dan efektif; suasana politik yang demokratis dan menghargai perbedaan; serta kehidupan politik yang bermartabat, menjunjung HAM, dan taat hukum.',
    explanation:
      'Tiga target etika politik tidak dapat tercapai hanya lewat aturan formal apabila akar masalah domestik seperti ketidakadilan ekonomi, pemahaman sempit, dan krisis keteladanan tidak diperbaiki.',
    minWords: 30,
    placeholder: 'Sebutkan faktor domestik kemunduran etika berbangsa dan tiga target etika politik...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan minimal empat faktor domestik kemunduran etika berbangsa',
        weight: 35,
        keywords: ['agama', 'sempit', 'sentralisasi', 'fanatisme', 'kebhinekaan', 'ketidakadilan', 'keteladanan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan dampak negatif faktor tersebut terhadap kepercayaan atau persatuan',
        weight: 30,
        keywords: ['konflik', 'kesenjangan', 'kepercayaan', 'eksklusif', 'persaudaraan', 'merusak'],
      },
      {
        id: 'r3',
        label: 'Mengaitkan dengan tiga target etika politik dan pemerintahan',
        weight: 35,
        keywords: ['bersih', 'efisien', 'efektif', 'demokratis', 'ham', 'taat hukum', 'bermartabat'],
      },
    ],
  },
  {
    id: 'pancasila-e-08',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah dengan membedakan dua dimensi filsafat dan sifat keutuhan Pancasila dalam 2 sampai 4 kalimat.',
    prompt:
      'Jelaskan perbedaan antara filsafat sebagai *proses* dan filsafat sebagai *produk*, lalu uraikan makna susunan *organis* (majemuk tunggal) Pancasila beserta konsekuensinya apabila salah satu sila dihilangkan dari praktik bernegara.',
    modelAnswer:
      'Filsafat sebagai *proses* adalah aktivitas berfilsafat berupa kegiatan berpikir kritis, mendalam, radikal, dan sistematis untuk mencari kebenaran hakiki, sedangkan filsafat sebagai *produk* adalah hasil perenungan berupa konsep, ajaran, atau sistem nilai seperti rumusan Pancasila. Sebagai suatu sistem, susunan Pancasila bersifat *organis* atau majemuk tunggal, artinya kelima sila merupakan satu kesatuan utuh yang saling bergantung dan tidak boleh saling bertentangan. Konsekuensinya, tidak ada satu sila pun yang dapat dipisahkan atau dihilangkan karena tindakan tersebut akan merusak makna keseluruhan Pancasila.',
    explanation:
      'Dalam kajian filsafat, berpikir kritis (proses) melahirkan sistem pemikiran utuh (produk). Susunan organis Pancasila menolak upaya memilih sila tertentu sambil mengabaikan sila lainnya.',
    minWords: 25,
    placeholder: 'Bedakan filsafat proses vs produk dan jelaskan akibat jika satu sila dihilangkan...',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan filsafat sebagai proses (aktivitas berpikir) dan produk (sistem nilai)',
        weight: 35,
        keywords: ['proses', 'produk', 'berpikir kritis', 'aktivitas', 'sistem nilai', 'hasil'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan susunan organis / majemuk tunggal Pancasila',
        weight: 35,
        keywords: ['organis', 'majemuk tunggal', 'kesatuan', 'utuh', 'bergantung', 'bertentangan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan konsekuensi bila satu sila dihilangkan',
        weight: 30,
        keywords: ['dihilangkan', 'dipisahkan', 'merusak', 'makna', 'tidak utuh'],
      },
    ],
  },
  {
    id: 'pancasila-e-09',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Filsafat',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan kaidah piramidal Pancasila dan contoh penerapannya dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Jelaskan kaidah hubungan sila-sila Pancasila dalam susunan hierarkis-piramidal, khususnya posisi Sila ke-1, Sila ke-3, dan Sila ke-5. Berikan satu contoh kebijakan publik yang memperlihatkan bagaimana kelima sila saling menjiwai.',
    modelAnswer:
      'Dalam susunan hierarkis-piramidal, urutan sila tidak dapat dibalik karena setiap sila sebelumnya mendasari dan menjiwai sila sesudahnya. Sila ke-1 (Ketuhanan Yang Maha Esa) menempati basis terluas yang meliputi dan menjiwai sila ke-2 hingga ke-5; Sila ke-3 (Persatuan Indonesia) didasari dan dijiwai sila ke-1 serta ke-2 sekaligus mendasari sila ke-4 dan ke-5; sedangkan Sila ke-5 (Keadilan Sosial) menjadi puncak tujuan yang didasari dan dijiwai sila ke-1 hingga ke-4. Sebagai contoh, kebijakan layanan kesehatan merata di daerah terpencil lahir dari nilai moral ketuhanan dan penghormatan kemanusiaan, memperkokoh persatuan nasional, diputuskan lewat musyawarah perwakilan, dan bertujuan mewujudkan keadilan sosial.',
    explanation:
      'Struktur hierarkis-piramidal memastikan keadilan sosial di Indonesia bukan keadilan materialistis yang terlepas dari ketuhanan, kemanusiaan, persatuan, dan demokrasi permusyawaratan.',
    minWords: 30,
    placeholder: 'Jelaskan posisi Sila ke-1, ke-3, ke-5 dan berikan satu contoh kebijakan publik...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan prinsip saling mendasari dan menjiwai (urutan tidak dapat dibalik)',
        weight: 30,
        keywords: ['hierarkis', 'piramidal', 'mendasari', 'menjiwai', 'dibalik', 'berjenjang'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan posisi Sila ke-1 (basis), Sila ke-3 (tengah), dan Sila ke-5 (puncak)',
        weight: 40,
        keywords: ['basis', 'puncak', 'ketuhanan', 'persatuan', 'keadilan sosial', 'dijiwai'],
      },
      {
        id: 'r3',
        label: 'Memberikan contoh kebijakan publik yang mencerminkan keterkaitan antarsila',
        weight: 30,
        keywords: ['kebijakan', 'kesehatan', 'pendidikan', 'musyawarah', 'merata', 'kemanusiaan'],
      },
    ],
  },
  {
    id: 'pancasila-e-10',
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
];

export const pancasilaEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Awali jawaban dengan definisi singkat masing-masing konsep, lalu terapkan langsung pada dua sisi perilaku dalam studi kasus agar penalaran terlihat runtut.',
  question: {
    id: 'pancasila-ex-06',
    courseId: 'pancasila',
    topic: 'Pancasila sebagai Sistem Etika & Politik',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan klasifikasi etika khusus berdasarkan studi kasus profesional muda dalam 2 sampai 4 kalimat.',
    prompt:
      'Seorang analis data sangat disiplin menjaga kesehatan dan integritas belajarnya secara pribadi, tetapi ia menjual data pribadi nasabah kepada pihak luar demi komisi tambahan. Jelaskan perbedaan *Etika Umum* dengan *Etika Khusus*, lalu klasifikasikan perilaku analis data tersebut ke dalam *Etika Individual* dan *Etika Sosial*.',
    modelAnswer:
      'Etika Umum membahas prinsip dasar dan syarat manusia bertindak secara etis, sedangkan Etika Khusus menerapkan prinsip dasar tersebut pada peran atau bidang kehidupan tertentu. Etika Khusus terbagi menjadi Etika Individual (kewajiban moral terhadap diri sendiri) dan Etika Sosial (kewajiban sebagai anggota masyarakat, termasuk etika profesi). Pada kasus tersebut, kedisiplinan menjaga kesehatan dan pengembangan diri menunjukkan pemenuhan Etika Individual, namun penjualan data pribadi nasabah merupakan pelanggaran berat terhadap Etika Sosial karena merugikan hak dan kepercayaan masyarakat.',
    explanation:
      'Contoh jawaban ini menunjukkan cara yang tepat memisahkan dimensi personal dan sosial dari sebuah kasus etika profesi menggunakan klasifikasi resmi materi kuliah.',
    minWords: 25,
    placeholder: 'Bedakan Etika Umum dan Khusus, lalu analisis dimensi Individual dan Sosial pada kasus...',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan Etika Umum (prinsip dasar) dan Etika Khusus (penerapan peran)',
        weight: 30,
        keywords: ['etika umum', 'etika khusus', 'prinsip dasar', 'penerapan', 'bidang', 'peran'],
      },
      {
        id: 'r2',
        label: 'Mengaitkan disiplin diri dengan Etika Individual',
        weight: 35,
        keywords: ['individual', 'diri sendiri', 'kesehatan', 'disiplin', 'kewajiban'],
      },
      {
        id: 'r3',
        label: 'Mengaitkan penjualan data nasabah sebagai pelanggaran Etika Sosial/profesi',
        weight: 35,
        keywords: ['sosial', 'profesi', 'masyarakat', 'nasabah', 'melanggar', 'data pribadi'],
      },
    ],
  },
};
