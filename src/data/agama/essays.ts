import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const agamaEssayQuestions: EssayQuestion[] = [
  {
    id: 'agama-e-01',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah secara terstruktur dalam 2 sampai 4 kalimat akademik berdasarkan materi BAB I.',
    prompt:
      'Jelaskan perbedaan antara memandang Tuhan sekadar sebagai pencipta yang pasif dengan memahami Tuhan melalui makna istilah *ilaahun* dalam Islam, serta uraikan dampaknya terhadap sikap batin seseorang ketika menghadapi kesulitan hidup.',
    modelAnswer:
      'Dalam kajian ketuhanan Islam, istilah *ilaahun* tidak hanya bermakna Zat yang menciptakan alam semesta lalu meninggalkannya, melainkan Zat yang dipuja dengan penuh kecintaan hati, ditaati dengan merendahkan diri, serta menjadi tempat berharap sekaligus takut kepada-Nya. Pemahaman ini mendorong sikap pasrah, tawakkal, doa, dan permohonan perlindungan hanya kepada Allah saat manusia menghadapi kesulitan. Sebagai dampaknya, seseorang tidak mudah terpuruk secara batin karena mengingat Tuhan menghadirkan ketenangan dan ketenteraman jiwa.',
    explanation:
      'Materi BAB I menegaskan bahwa pengenalan yang benar terhadap Tuhan (*ilaahun*) memadukan keyakinan tentang keesaan Pencipta dengan dimensi kecintaan hati, ketundukan, tawakkal saat kesulitan, dan ketenangan batin ketika mengingat-Nya.',
    minWords: 25,
    placeholder: 'Uraikan makna ilaahun, perbedaannya dengan pencipta pasif, serta dampaknya saat menghadapi kesulitan...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan makna ilaahun secara utuh (cinta, tunduk, harap/takut)',
        weight: 35,
        keywords: ['ilaahun', 'kecintaan', 'tunduk', 'merendahkan', 'takut', 'harap', 'dipuja'],
      },
      {
        id: 'r2',
        label: 'Membedakan Tuhan aktif tempat bergantung dari pencipta pasif',
        weight: 35,
        keywords: ['pasif', 'pencipta', 'berpasrah', 'tawakkal', 'berdoa', 'perlindungan', 'kesulitan'],
      },
      {
        id: 'r3',
        label: 'Menyimpulkan dampak ketenangan jiwa saat mengingat Tuhan',
        weight: 30,
        keywords: ['ketenangan', 'tenang', 'batin', 'jiwa', 'mengingat', 'tenteram'],
      },
    ],
  },
  {
    id: 'agama-e-02',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Susunlah uraian analisis singkat dalam 2 sampai 4 kalimat akademik berdasarkan materi BAB I.',
    prompt:
      'Akal sehat dapat membuktikan keberadaan Tuhan tanpa pengamatan inderawi langsung. Sebutkan tiga dalil akal yang digunakan dalam materi BAB I, jelaskan mengapa akal tetap memiliki keterbatasan, dan kemukakan dua kriteria memilih kitab suci yang otentik sebagai jawaban atas keterbatasan tersebut.',
    modelAnswer:
      'Akal sehat membuktikan wujud Tuhan melalui tiga dalil, yaitu dalil kejadian (benda sudah ada sejak manusia lahir tanpa diketahui awalnya), dalil gerak (semua benda senantiasa bergerak), dan dalil keteraturan (alam berjalan serba tertib). Meski demikian, akal dan panca indera terbatas karena tidak mampu memastikan sifat Tuhan, perintah-Nya, dan larangan-Nya secara pasti tanpa wahyu. Oleh sebab itu, manusia perlu merujuk kitab suci agama samawi yang memenuhi dua kriteria, yakni kitab yang terakhir turun (telah diperbaharui) serta bahasanya masih asli dan belum diubah-ubah manusia.',
    explanation:
      'Pembuktian rasional (kejadian, gerak, keteraturan) mengantarkan manusia meyakini adanya Tuhan, sedangkan rincian kehendak, perintah, dan larangan Tuhan harus merujuk pada kitab suci samawi terakhir yang terjaga keaslian bahasanya.',
    minWords: 30,
    placeholder: 'Sebutkan tiga dalil akal, keterbatasan akal, dan dua kriteria kitab suci...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan tiga dalil akal (kejadian, gerak, keteraturan)',
        weight: 35,
        keywords: ['kejadian', 'gerak', 'keteraturan', 'bergerak', 'tertib', 'teratur'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan keterbatasan akal dan perlunya wahyu untuk perintah/larangan',
        weight: 35,
        keywords: ['terbatas', 'keterbatasan', 'wahyu', 'perintah', 'larangan', 'sifat', 'inderawi'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan dua kriteria kitab suci samawi yang otentik',
        weight: 30,
        keywords: ['samawi', 'terakhir', 'diperbaharui', 'asli', 'diubah', 'bahasa'],
      },
    ],
  },
  {
    id: 'agama-e-03',
    courseId: 'agama',
    topic: 'BAB I: Mengenal Tuhan',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Tulis jawaban analitis yang runtut dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Uraikan bagaimana konsep manusia tentang Tuhan dapat bergeser sepanjang perkembangan peradaban hingga mempertuhankan materi atau uang, lalu jelaskan bagaimana wahyu Islam (seperti QS Al-Ikhlas dan QS Al-An\'am ayat 101 sampai 103) serta kesadaran atas keterbatasan pasti manusia meluruskan pandangan tersebut.',
    modelAnswer:
      'Pemikiran manusia yang terlepas dari wahyu menggeser konsep Tuhan berturut-turut dari unsur kebendaan, pemujaan akal, simbolisasi kekuasaan, ideologi hasil kemajuan IPTEK, hingga mempertuhankan uang ketika ekonomi mendominasi kehidupan. Wahyu Islam meluruskan pergeseran itu dengan menegaskan melalui QS Al-Ikhlas dan QS Al-An\'am ayat 101 sampai 103 bahwa Allah adalah Pencipta yang Maha Esa, tidak beranak dan tidak diperanakkan, tidak serupa dengan makhluk, serta tidak terjangkau penglihatan fisik. Selain itu, kesadaran atas keterbatasan manusia yang kadang gagal, sakit, miskin, namun pasti mati menyadarkan bahwa ada kekuasaan mutlak di luar kendali materi.',
    explanation:
      'Perkembangan konsep Tuhan versi manusia bergerak dari kebendaan menuju akal, simbol, ideologi, dan uang. Tauhid Islam meluruskan penyimpangan ini dengan menegaskan kemahakuasaan dan keesaan Allah serta menumbuhkan kesadaran akan kefanaan manusia.',
    minWords: 30,
    placeholder: 'Jelaskan pergeseran konsep Tuhan, pelurusan wahyu Islam, dan keterbatasan pasti manusia...',
    rubric: [
      {
        id: 'r1',
        label: 'Menguraikan tahapan pergeseran konsep Tuhan (kebendaan hingga uang)',
        weight: 35,
        keywords: ['kebendaan', 'akal', 'simbol', 'ideologi', 'uang', 'ekonomi'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan pelurusan oleh wahyu Islam tentang keesaan Allah',
        weight: 35,
        keywords: ['esa', 'pencipta', 'serupa', 'ikhlas', 'penglihatan', 'beranak', 'makhluk'],
      },
      {
        id: 'r3',
        label: 'Mengaitkan dengan keterbatasan manusia, terutama kematian yang pasti',
        weight: 30,
        keywords: ['keterbatasan', 'gagal', 'sakit', 'miskin', 'mati', 'kematian', 'mutlak'],
      },
    ],
  },
  {
    id: 'agama-e-04',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah dengan mengaitkan definisi konsep dan contoh perilaku nyata dalam 2 sampai 4 kalimat.',
    prompt:
      'Jelaskan tiga unsur pembentuk iman secara terminologi dan hubungannya dengan taqwa. Berikan satu contoh perilaku seorang mahasiswa yang membuktikan bahwa iman tidak berhenti pada pengakuan batin atau lisan semata.',
    modelAnswer:
      'Secara terminologi, iman mencakup tiga unsur tak terpisahkan: meyakini kebenaran dalam hati (*aqdun bil qolbi*), mengikrarkan dengan lisan (*iqrorun bil lisaani*), dan mengamalkan dengan anggota badan (*a\'malun bil arkaani*). Pengamalan nyata inilah yang menghubungkan iman secara erat dengan taqwa, yaitu menjalankan semua perintah Allah dan menjauhi semua larangan-Nya sehingga perbedaan keduanya sangat tipis. Sebagai contoh, seorang mahasiswa menjaga amanah kepanitiaan, menepati janji, serta tidak mencela atau mengghibah temannya sebagaimana diperintahkan dalam QS Al-Hujurat ayat 11 sampai 12.',
    explanation:
      'Iman menuntut kesatuan hati, lisan, dan perbuatan nyata. Taqwa merupakan perwujudan ketaatan tersebut dalam sikap amanah, kejujuran, serta penjagaan etika sosial.',
    minWords: 25,
    placeholder: 'Sebutkan tiga unsur iman, kaitannya dengan taqwa, dan satu contoh perilaku mahasiswa...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan tiga unsur iman (hati, lisan, anggota badan/amal)',
        weight: 40,
        keywords: ['hati', 'qolbi', 'lisan', 'lisaani', 'anggota badan', 'arkaani', 'mengamalkan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan kaitan erat iman dan taqwa (perintah dan larangan)',
        weight: 30,
        keywords: ['taqwa', 'perintah', 'larangan', 'tipis', 'wujud', 'taat'],
      },
      {
        id: 'r3',
        label: 'Memberikan contoh konkret pengamalan mahasiswa (amanah/etika sosial)',
        weight: 30,
        keywords: ['amanah', 'janji', 'ghibah', 'mencela', 'jujur', 'sholat', 'gelar buruk'],
      },
    ],
  },
  {
    id: 'agama-e-05',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Analisis persoalan masyarakat modern beserta solusinya dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Masyarakat modern kerap mengalami tekanan akibat penggunaan mesin, kemajuan teknologi, dan kesenjangan ekonomi. Uraikan minimal tiga problem masyarakat modern tersebut dan jelaskan bagaimana empat peranan IMTAQ dapat menjadi solusinya.',
    modelAnswer:
      'Problem masyarakat modern meliputi manusia yang bermental mesin akibat ketergantungan pada mesin, penyalahgunaan hasil teknologi karena lemahnya kesiapan mental, gaya hidup materialistis, kesenjangan kaya-miskin yang memicu kerawanan sosial, serta sikap egois yang menggerus gotong royong. Untuk menjawabnya, IMTAQ berperan menumbuhkan persaudaraan dan semangat saling membantu (QS Al-Hujurat: 10), menjadi filter penyaring budaya negatif, memberikan ketabahan serta kesabaran dalam menghadapi persaingan hidup, dan menghadirkan kedamaian serta kesejukan batin. Dengan demikian, kemajuan fisik dan teknologi tetap terkendali oleh arah moral dan spiritual.',
    explanation:
      'BAB II memetakan lima krisis utama masyarakat modern yang tidak cukup diselesaikan secara teknis, melainkan membutuhkan empat peran strategis IMTAQ sebagai pengendali sosial, budaya, dan batin.',
    minWords: 30,
    placeholder: 'Sebutkan minimal tiga problem masyarakat modern dan hubungkan dengan empat peran IMTAQ...',
    rubric: [
      {
        id: 'r1',
        label: 'Mengidentifikasi minimal tiga problem masyarakat modern dari materi',
        weight: 35,
        keywords: ['mental mesin', 'teknologi', 'materialistis', 'kesenjangan', 'kerawanan', 'egois', 'gotong royong'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan peran persaudaraan dan filter budaya negatif',
        weight: 35,
        keywords: ['persaudaraan', 'membantu', 'filter', 'menyaring', 'budaya negatif', 'kebersamaan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan peran ketabahan/kesabaran dan kedamaian batin',
        weight: 30,
        keywords: ['ketabahan', 'kesabaran', 'persaingan', 'kedamaian', 'kesejukan', 'batin'],
      },
    ],
  },
  {
    id: 'agama-e-06',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan keterkaitan antar konsep penciptaan, tauhid, dan kerja manusia dalam 3 sampai 4 kalimat.',
    prompt:
      'Berdasarkan QS As-Sajdah ayat 9 dan QS Adz-Dzariyat ayat 56, jelaskan bagaimana kesatuan unsur jasmani dan rohani manusia berhubungan dengan peran hamba (berlandaskan tauhid) dan peran khalifah dalam mengelola alam sehingga aktivitas kerja sehari-hari bernilai ibadah.',
    modelAnswer:
      'Menurut QS As-Sajdah ayat 9, manusia merupakan kesatuan utuh unsur materi berupa tubuh dari tanah (jasmani) dan unsur immateri berupa roh ciptaan Tuhan (rohani) yang dianugerahi pendengaran, penglihatan, dan hati. Sejalan dengan tujuan penciptaan untuk beribadah (QS Adz-Dzariyat: 56), peran manusia sebagai hamba menanamkan Tauhid Rububiyah dan Tauhid Uluhiyah sekaligus menjauhi syirik sehingga jiwanya tunduk kepada Allah. Prinsip tauhid tersebut melandasi peran khalifah dalam mengolah alam secara produktif dan lestari, misalnya di bidang pertanian, industri besi, tekstil, dan bangunan, sehingga seluruh kerja yang diniatkan untuk Allah bernilai ibadah.',
    explanation:
      'Islam tidak memisahkan kerja duniawi dari pengabdian spiritual. Ketika kesatuan jasmani-rohani diikat oleh tauhid dalam peran hamba, maka karya manusia sebagai khalifah otomatis berorientasi kepada Allah dan bernilai ibadah.',
    minWords: 30,
    placeholder: 'Hubungkan jasmani-rohani, Tauhid Rububiyah/Uluhiyah, dan peran khalifah dalam bekerja...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan kesatuan unsur materi (jasmani) dan immateri (rohani)',
        weight: 30,
        keywords: ['jasmani', 'rohani', 'tanah', 'roh', 'materi', 'immateri', 'pendengaran', 'hati'],
      },
      {
        id: 'r2',
        label: 'Mengaitkan peran hamba dengan prinsip tauhid dan menjauhi syirik',
        weight: 35,
        keywords: ['hamba', 'tauhid', 'rububiyah', 'uluhiyah', 'syirik', 'tunduk', 'orientasi'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan peran khalifah dalam mengelola alam agar kerja bernilai ibadah',
        weight: 35,
        keywords: ['khalifah', 'alam', 'pertanian', 'besi', 'tekstil', 'bangunan', 'ibadah', 'kerja'],
      },
    ],
  },
  {
    id: 'agama-e-07',
    courseId: 'agama',
    topic: 'BAB III: Hakikat Manusia',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Bandingkan kedua perspektif secara objektif dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Bandingkan konsep Hak Asasi Manusia (HAM) dalam perspektif Islam dengan perspektif Barat atau Deklarasi Universal PBB. Sertakan pembedaan istilah *huququllah* dan *huququl ibad* serta minimal dua contoh hak asasi dalam Islam beserta penerapannya.',
    modelAnswer:
      'HAM dalam Islam bersifat teosentris karena bersumber dari Allah, dianugerahkan sejak lahir, bertujuan untuk Allah, dan menjadi konsekuensi dari pelaksanaan kewajiban kepada-Nya; sebaliknya, HAM Barat/PBB bersifat antroposentris yang berpusat mutlak pada manusia tanpa mengaitkan dengan ketentuan Tuhan, agama, dan moral. Syariat Islam membedakan *huququllah* sebagai hak Allah yang wajib ditunaikan manusia dan *huququl ibad* sebagai hak sesama manusia yang tidak boleh dilanggar. Contoh penerapannya meliputi hak memperoleh keadilan bagi seluruh umat manusia tanpa memandang kelompok (QS Al-Maidah: 8), kesamaan derajat manusia atau prinsip egaliter (QS Al-Hujurat: 13), serta hak memperoleh kebutuhan hidup bagi yang kesusahan (QS Adz-Dzariyat: 19).',
    explanation:
      'Pembeda mendasar HAM Islam terletak pada orientasi teosentrisnya yang menyeimbangkan hak dan kewajiban di hadapan Tuhan (*huququllah*) sekaligus melindungi hak dasar sesama manusia (*huququl ibad*).',
    minWords: 30,
    placeholder: 'Bandingkan teosentris vs antroposentris, huququllah vs huququl ibad, dan contoh HAM Islam...',
    rubric: [
      {
        id: 'r1',
        label: 'Membandingkan sifat teosentris (Islam) dengan antroposentris (Barat/PBB)',
        weight: 35,
        keywords: ['teosentris', 'antroposentris', 'allah', 'kewajiban', 'kebebasan', 'barat', 'pbb'],
      },
      {
        id: 'r2',
        label: 'Membedakan huququllah dan huququl ibad secara tepat',
        weight: 35,
        keywords: ['huququllah', 'huququl ibad', 'hak allah', 'hak manusia', 'kewajiban'],
      },
      {
        id: 'r3',
        label: 'Memberikan minimal dua contoh HAM Islam dari materi',
        weight: 30,
        keywords: ['keadilan', 'egaliter', 'kesamaan derajat', 'kebutuhan hidup', 'hak hidup', 'wanita'],
      },
    ],
  },
  {
    id: 'agama-e-08',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah secara ringkas dan jelas dalam 2 sampai 4 kalimat akademik.',
    prompt:
      'Bedakan karakteristik *Syariat* dan *Fiqih* dalam kajian hukum Islam, lalu jelaskan pembagian ruang lingkup keduanya ke dalam bidang ibadah (*ubudiyah*) dan bidang *muamalah* beserta masing-masing contohnya.',
    modelAnswer:
      'Syariat adalah hukum Islam yang ditetapkan langsung dan tegas oleh Allah, menjadi landasan fiqih, serta bersifat konstan sepanjang zaman. Sebaliknya, fiqih merupakan hasil pemahaman atau ijtihad mujtahid terhadap pokok ajaran Islam sehingga bersifat fleksibel, elastis, dapat berubah dari masa ke masa, dan bisa berbeda antar tempat. Keduanya mengatur dua bidang utama, yakni bidang ibadah atau *ubudiyah* (hubungan dengan Allah seperti sholat, zakat, puasa, dan haji) serta bidang *muamalah* (hubungan sosial antar manusia seperti pernikahan, perdagangan, kesehatan, pendidikan, dan politik).',
    explanation:
      'Memahami perbedaan sifat konstan Syariat dan sifat dinamis Fiqih menghindarkan sikap kaku dalam masalah perbedaan pendapat ijtihad sekaligus menjaga keteguhan pada pokok ajaran Allah.',
    minWords: 25,
    placeholder: 'Bedakan sifat Syariat vs Fiqih dan jelaskan bidang ibadah serta muamalah beserta contoh...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan sifat Syariat (langsung dari Allah, konstan) dan Fiqih (ijtihad, fleksibel)',
        weight: 40,
        keywords: ['syariat', 'fiqih', 'konstan', 'fleksibel', 'elastis', 'ijtihad', 'allah'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan bidang ibadah/ubudiyah beserta contohnya',
        weight: 30,
        keywords: ['ibadah', 'ubudiyah', 'sholat', 'zakat', 'puasa', 'haji'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan bidang muamalah beserta contohnya',
        weight: 30,
        keywords: ['muamalah', 'sosial', 'pernikahan', 'perdagangan', 'kesehatan', 'pendidikan', 'politik'],
      },
    ],
  },
  {
    id: 'agama-e-09',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan fungsi dan kualitas hadits secara sistematis dalam 3 sampai 4 kalimat.',
    prompt:
      'Sebagai sumber hukum Islam kedua setelah Al-Qur\'an, jelaskan tiga fungsi Sunnah atau Hadits terhadap Al-Qur\'an serta bedakan tiga tingkatan kualitas hadits berdasarkan keandalan *sanad* dan sifat perawinya (*rowi*).',
    modelAnswer:
      'Tiga fungsi hadits terhadap Al-Qur\'an ialah *Bayan ta\'kid* (menguatkan dan menegaskan hukum yang sudah tercantum dalam Al-Qur\'an), *Bayan tafsir* (menjelaskan serta memerinci ayat yang masih bersifat umum), dan *Bayan tasyri\'* (menetapkan hukum baru yang tidak dijelaskan secara eksplisit dalam Al-Qur\'an). Dari segi kualitas perawi, hadits terbagi menjadi Hadits Shahih (sanad bersambung serta seluruh rowi jujur dan cerdas), Hadits Hasan (sanad bersambung dan rowi jujur, tetapi ada yang kurang cerdas), serta Hadits Dhoif (sanad terputus atau terdapat rowi yang pendusta).',
    explanation:
      'Pembedaan fungsi dan derajat kesahihan hadits sangat penting agar umat Islam dapat menempatkan dalil Sunnah secara tepat dalam istinbath hukum.',
    minWords: 30,
    placeholder: 'Sebutkan Bayan ta\'kid, tafsir, tasyri\' serta perbedaan Shahih, Hasan, dan Dhoif...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan fungsi Bayan ta\'kid, Bayan tafsir, dan Bayan tasyri\'',
        weight: 40,
        keywords: ['ta\'kid', 'takid', 'tafsir', 'tasyri', 'menguatkan', 'memerinci', 'hukum baru'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan kriteria Hadits Shahih dan Hadits Hasan',
        weight: 30,
        keywords: ['shahih', 'hasan', 'bersambung', 'jujur', 'cerdas', 'kurang cerdas'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan kriteria Hadits Dhoif',
        weight: 30,
        keywords: ['dhoif', 'dhaif', 'terputus', 'pendusta', 'sanad', 'rowi'],
      },
    ],
  },
  {
    id: 'agama-e-10',
    courseId: 'agama',
    topic: 'BAB IV: Hukum Islam',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Analisis mekanisme ijtihad dan syarat pelakunya dalam 3 sampai 4 kalimat akademik.',
    prompt:
      'Mengapa perbedaan pendapat fiqih (seperti batalnya wudhu karena sentuhan kulit non-mahram) wajar terjadi dalam Islam? Jelaskan dua jenis objek ijtihad, tiga metode yang digunakan, dan minimal tiga syarat keilmuan atau akhlak yang wajib dimiliki seorang *mujtahid*.',
    modelAnswer:
      'Perbedaan pendapat fiqih wajar terjadi karena salah satu objek ijtihad adalah ayat Al-Qur\'an atau hadits yang bersifat *dhonni* (maknanya masih umum sehingga membuka ruang penafsiran), selain objek kedua berupa *masalah furuiyah* yang belum dijelaskan langsung dalam Al-Qur\'an dan hadits seperti hukum persoalan baru. Dalam menggali hukum, seorang mujtahid dapat menggunakan tiga metode, yaitu *Ijma\'*, *Qiyas*, dan *Maslahah Mursalah*. Agar hasil ijtihad dapat dipertanggungjawabkan, mujtahid wajib memenuhi syarat antara lain menguasai dalil Al-Qur\'an dan hadits hukum serta bahasa Arab, menguasai ilmu *ushul fiqih*, memahami kondisi daerah setempat, serta teguh iman dan berakhlakul karimah.',
    explanation:
      'Ijtihad bukan kebebasan berpendapat tanpa dasar, melainkan pencurahan kemampuan akal oleh ulama yang memenuhi syarat keilmuan dan moral untuk menafsirkan dalil *dhonni* maupun menyelesaikan masalah *furuiyah*.',
    minWords: 30,
    placeholder: 'Uraikan objek dhonni dan furuiyah, tiga metode ijtihad, dan syarat seorang mujtahid...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan dua objek ijtihad (dalil dhonni dan masalah furuiyah)',
        weight: 35,
        keywords: ['dhonni', 'furuiyah', 'umum', 'penafsiran', 'sentuhan', 'tidak dijelaskan'],
      },
      {
        id: 'r2',
        label: 'Menyebutkan tiga metode ijtihad (Ijma\', Qiyas, Maslahah Mursalah)',
        weight: 35,
        keywords: ['ijma', 'qiyas', 'maslahah', 'mursalah', 'metode'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan syarat keilmuan dan akhlak seorang mujtahid',
        weight: 30,
        keywords: ['mujtahid', 'bahasa arab', 'ushul fiqih', 'kondisi daerah', 'akhlak', 'iman', 'dalil'],
      },
    ],
  },
];

export const agamaEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Susun jawaban dalam tiga bagian singkat: definisi atau prinsip ayat, kaitan dengan tantangan nyata sehari-hari, lalu kesimpulan sikap yang harus diambil.',
  question: {
    id: 'agama-ex-06',
    courseId: 'agama',
    topic: 'BAB II: Peranan IMTAQ',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Jawablah dengan mengaitkan dalil etika sosial pada BAB II dengan situasi komunikasi di ruang digital.',
    prompt:
      'Di grup pesan dan media sosial, sering muncul kebiasaan memberi julukan buruk kepada teman, mencari-cari kesalahan orang lain, dan menyebarkan aibnya. Jelaskan bagaimana tanda keimanan dalam QS Al-Hujurat ayat 11 sampai 12 melarang perilaku tersebut serta hubungannya dengan peran IMTAQ dalam menjaga persaudaraan (QS Al-Hujurat: 10).',
    modelAnswer:
      'Berdasarkan materi BAB II, tanda keimanan dalam QS Al-Hujurat ayat 11 melarang seorang mukmin mencela dan memberi gelar yang buruk kepada orang lain, sedangkan ayat 12 melarang mencari-cari kesalahan orang lain dan melakukan ghibah. Kebiasaan mengejek, mengumbar aib, dan memberi julukan buruk di media sosial bertentangan langsung dengan tanda keimanan tersebut karena merusak kehormatan sesama. Apabila nilai IMTAQ diamalkan, larangan itu menjadi filter budaya negatif sekaligus memperkuat semangat persaudaraan dan sikap saling membantu (QS Al-Hujurat: 10) untuk melawan sikap egois di masyarakat modern.',
    explanation:
      'Jawaban yang baik tidak hanya mengutip larangan dalam QS Al-Hujurat: 11-12, tetapi juga menghubungkannya dengan kasus media sosial dan peran IMTAQ menumbuhkan persaudaraan sesuai QS Al-Hujurat: 10.',
    minWords: 25,
    placeholder: 'Kaitkan larangan QS Al-Hujurat 11-12 dengan kasus media sosial dan peran persaudaraan IMTAQ...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan larangan mencela dan memberi gelar buruk (QS 49:11)',
        weight: 35,
        keywords: ['mencela', 'gelar buruk', 'julukan', 'hujurat', '11'],
      },
      {
        id: 'r2',
        label: 'Menyebutkan larangan mencari kesalahan dan ghibah (QS 49:12)',
        weight: 35,
        keywords: ['mencari', 'kesalahan', 'ghibah', 'aib', '12'],
      },
      {
        id: 'r3',
        label: 'Menghubungkan dengan peran IMTAQ sebagai filter budaya dan penjaga persaudaraan',
        weight: 30,
        keywords: ['persaudaraan', 'filter', 'budaya', 'egois', 'membantu', '10'],
      },
    ],
  },
};
