import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const manajemenEssayQuestions: EssayQuestion[] = [
  {
    id: 'manajemen-e-01',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jawablah secara terstruktur dalam 2 sampai 4 kalimat akademik berdasarkan materi Kepemimpinan dalam Organisasi.',
    prompt:
      'Dalam sebuah proyek tim organisasi, sering muncul anggapan bahwa peran manajer dan pemimpin adalah sama. Bandingkan fokus utama **Manajemen** dengan **Kepemimpinan**, lalu jelaskan mengapa keduanya harus saling melengkapi agar proyek berjalan sukses.',
    modelAnswer:
      'Manajemen berfokus pada keteraturan dan efisiensi melalui proses perencanaan, pengorganisasian, pengaturan anggaran, serta pengendalian agar target proyek tercapai sesuai jadwal dan prosedur. Sebaliknya, kepemimpinan berfokus pada perubahan dan arah jangka panjang dengan membangun visi bersama, menyelaraskan anggota tim, serta memotivasi dan menginspirasi orang lain. Keduanya saling melengkapi karena proyek yang hanya dikelola tanpa kepemimpinan berisiko kehilangan semangat dan inovasi, sedangkan kepemimpinan tanpa manajemen yang rapi berisiko mengalami kekacauan teknis dan kegagalan eksekusi.',
    explanation:
      'Manajemen menjaga stabilitas dan ketertiban pelaksanaan, sementara kepemimpinan menggerakkan orang dan perubahan menuju visi. Keberhasilan proyek tim membutuhkan keduanya secara seimbang.',
    minWords: 25,
    placeholder: 'Bandingkan fokus manajemen vs kepemimpinan serta alasan keduanya saling melengkapi...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan fokus utama manajemen (keteraturan, efisiensi, perencanaan, pengendalian, prosedur)',
        weight: 35,
        keywords: ['manajemen', 'keteraturan', 'efisiensi', 'perencanaan', 'pengendalian', 'prosedur', 'anggaran'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan fokus utama kepemimpinan (visi, arah, perubahan, memotivasi, menginspirasi tim)',
        weight: 35,
        keywords: ['kepemimpinan', 'visi', 'arah', 'perubahan', 'memotivasi', 'menginspirasi', 'menyelaraskan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan alasan keduanya harus saling melengkapi beserta risiko jika timpang',
        weight: 30,
        keywords: ['melengkapi', 'seimbang', 'risiko', 'kekacauan', 'eksekusi', 'inovasi', 'semangat'],
      },
    ],
  },
  {
    id: 'manajemen-e-02',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan pemilihan gaya kepemimpinan untuk ketiga skenario dan lengkapi perbandingan kelima gaya dalam 3 sampai 5 kalimat.',
    prompt:
      'Pendekatan kepemimpinan situasional menegaskan bahwa tidak ada satu gaya yang selalu terbaik untuk semua kondisi. Tentukan gaya yang paling tepat dari lima gaya kepemimpinan (Otoriter, Demokratis, *Laissez-faire*, Transformasional, dan Transaksional) untuk tiga skenario berikut: (a) kondisi darurat keselamatan kerja, (b) tim senior yang sangat mandiri, dan (c) sesi *brainstorming* inovasi produk baru. Jelaskan pula peran kedua gaya lainnya dalam organisasi.',
    modelAnswer:
      'Pada kondisi darurat keselamatan kerja, gaya **otoriter** paling tepat diterapkan karena situasi mendesak menuntut instruksi tegas, cepat, dan terpusat demi melindungi seluruh anggota. Untuk tim senior yang sudah sangat kompeten dan mandiri, gaya ***laissez-faire*** efektif karena memberi ruang otonomi luas dan kebebasan mengambil keputusan teknis sehari-hari. Pada sesi *brainstorming* inovasi produk baru, gaya **demokratis** tepat untuk menampung ide partisipatif secara setara dan membangun rasa memiliki tim. Sementara itu, gaya **transformasional** berperan mendorong perubahan budaya dan menginspirasi visi besar jangka panjang ketika organisasi menghadapi transformasi, sedangkan gaya **transaksional** efektif menjaga kepatuhan terhadap target operasional rutin melalui sistem imbalan dan evaluasi berbasis hasil.',
    explanation:
      'Pemimpin situasional menyesuaikan gaya dengan tingkat urgensi, kematangan anggota, dan kebutuhan tugas sehingga kelima gaya memiliki konteks penerapan yang tepat.',
    minWords: 30,
    placeholder: 'Pilih gaya paling tepat untuk tiap skenario (a, b, c) dan jelaskan peran kedua gaya lainnya...',
    rubric: [
      {
        id: 'r1',
        label: 'Memilih gaya otoriter untuk darurat keselamatan beserta alasan kecepatan dan ketegasan instruksi',
        weight: 25,
        keywords: ['otoriter', 'darurat', 'keselamatan', 'cepat', 'tegas', 'instruksi', 'terpusat'],
      },
      {
        id: 'r2',
        label: 'Memilih gaya laissez-faire untuk tim senior mandiri beserta alasan otonomi dan kompetensi',
        weight: 25,
        keywords: ['laissez-faire', 'senior', 'mandiri', 'otonomi', 'kebebasan', 'kompeten'],
      },
      {
        id: 'r3',
        label: 'Memilih gaya demokratis untuk brainstorming inovasi beserta alasan partisipasi ide',
        weight: 25,
        keywords: ['demokratis', 'brainstorming', 'inovasi', 'partisipatif', 'ide', 'rasa memiliki'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan peran gaya transformasional (visi/perubahan) dan transaksional (target/imbalan)',
        weight: 25,
        keywords: ['transformasional', 'transaksional', 'visi', 'perubahan', 'target', 'imbalan', 'evaluasi'],
      },
    ],
  },
  {
    id: 'manajemen-e-03',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Analisis kasus menggunakan enam karakteristik pemimpin efektif dan prinsip komunikasi dua arah dalam 3 sampai 5 kalimat.',
    prompt:
      'Sebuah divisi mengalami konflik berkepanjangan dan keterlambatan tugas akibat pimpinan sering mengubah instruksi secara mendadak, menyalahkan bawahan di depan umum, serta menolak mendengar masukan. Analisislah kegagalan kepemimpinan tersebut menggunakan enam karakteristik pemimpin efektif (integritas, komunikatif, bertanggung jawab, percaya diri, empati, dan adaptif) serta jelaskan langkah perbaikan berbasis komunikasi efektif dua arah.',
    modelAnswer:
      'Kegagalan pimpinan tersebut melanggar seluruh enam karakteristik pemimpin efektif: tidak memiliki **integritas** karena gagal menjaga konsistensi kata dan perbuatan, tidak **komunikatif** karena instruksi berubah tanpa kejelasan, serta lari dari sikap **bertanggung jawab** saat menyalahkan bawahan. Selain itu, pimpinan tampak kurang **percaya diri** dalam mengambil keputusan matang, tidak menunjukkan **empati** terhadap beban dan perasaan tim, serta gagal bersikap **adaptif** secara terukur karena mengubah arahan tanpa koordinasi. Untuk memulihkan kondisi, pimpinan harus menerapkan komunikasi efektif dua arah melalui penyampaian informasi yang jelas dan terbuka, mendengarkan aktif setiap keluhan anggota, membuka ruang umpan balik dan klarifikasi tanpa ancaman, serta menyepakati tindak lanjut bersama agar kepercayaan tim pulih.',
    explanation:
      'Analisis yang kuat memetakan perilaku bermasalah pada kasus ke masing-masing karakteristik pemimpin efektif, lalu merumuskan solusi konkret berbasis dialog dua arah.',
    minWords: 30,
    placeholder: 'Analisis perilaku pimpinan dengan 6 karakteristik pemimpin efektif dan solusi komunikasi dua arah...',
    rubric: [
      {
        id: 'r1',
        label: 'Menganalisis pelanggaran integritas, komunikatif, dan tanggung jawab pada kasus',
        weight: 30,
        keywords: ['integritas', 'konsisten', 'komunikatif', 'instruksi', 'bertanggung jawab', 'menyalahkan'],
      },
      {
        id: 'r2',
        label: 'Menganalisis pelanggaran percaya diri, empati, dan adaptif pada kasus',
        weight: 30,
        keywords: ['percaya diri', 'empati', 'perasaan', 'adaptif', 'koordinasi', 'keputusan'],
      },
      {
        id: 'r3',
        label: 'Merumuskan perbaikan dengan prinsip komunikasi efektif dua arah',
        weight: 40,
        keywords: ['dua arah', 'mendengarkan aktif', 'umpan balik', 'klarifikasi', 'terbuka', 'dialog', 'kepercayaan'],
      },
    ],
  },
  {
    id: 'manajemen-e-04',
    courseId: 'manajemen',
    topic: 'Motivasi dalam Manajemen',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Bandingkan jenis-jenis motivasi dan dampak jangka panjangnya dalam 2 sampai 4 kalimat akademik.',
    prompt:
      'Jelaskan perbedaan antara **motivasi intrinsik** dengan **motivasi ekstrinsik**, serta antara **motivasi positif** dengan **motivasi negatif**. Mengapa ketergantungan berlebihan pada motivasi negatif dan ekstrinsik semata dapat menurunkan semangat serta efisiensi kerja dalam jangka panjang?',
    modelAnswer:
      'Motivasi intrinsik berasal dari dorongan dalam diri individu seperti rasa bangga, kepuasan batin, dan kesadaran atas manfaat pekerjaan, sedangkan motivasi ekstrinsik berasal dari luar diri seperti gaji, bonus, promosi, atau penghargaan. Motivasi positif mendorong karyawan melalui rangsangan menyenangkan seperti apresiasi, insentif, dan dukungan, sedangkan motivasi negatif menggunakan tekanan atau ancaman seperti teguran, pemotongan upah, atau sanksi agar kesalahan tidak terjadi. Jika organisasi terlalu bergantung pada motivasi negatif dan ekstrinsik semata, karyawan cenderung bekerja hanya karena takut atau mengejar imbalan sesaat, sehingga dalam jangka panjang memicu stres, menurunkan inisiatif kreatif, meningkatkan pergantian pegawai, serta merusak semangat dan efisiensi kerja.',
    explanation:
      'Motivasi intrinsik dan positif menumbuhkan komitmen jangka panjang, sementara motivasi negatif sebaiknya hanya dipakai terbatas untuk menjaga disiplin dasar.',
    minWords: 25,
    placeholder: 'Bedakan intrinsik vs ekstrinsik, positif vs negatif, dan dampak jangka panjangnya...',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan motivasi intrinsik (dalam diri) dan ekstrinsik (luar diri) dengan contoh',
        weight: 35,
        keywords: ['intrinsik', 'ekstrinsik', 'dalam diri', 'luar diri', 'kepuasan', 'gaji', 'bonus'],
      },
      {
        id: 'r2',
        label: 'Membedakan motivasi positif (penghargaan/apresiasi) dan negatif (ancaman/sanksi)',
        weight: 35,
        keywords: ['positif', 'negatif', 'apresiasi', 'insentif', 'ancaman', 'sanksi', 'teguran'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan dampak jangka panjang terhadap semangat, inisiatif, dan efisiensi kerja',
        weight: 30,
        keywords: ['jangka panjang', 'stres', 'takut', 'inisiatif', 'semangat', 'efisiensi', 'loyalitas'],
      },
    ],
  },
  {
    id: 'manajemen-e-05',
    courseId: 'manajemen',
    topic: 'Motivasi dalam Manajemen',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Gunakan Teori Dua Faktor dan Teori Keadilan untuk menganalisis studi kasus dalam 3 sampai 5 kalimat.',
    prompt:
      'Raka adalah karyawan berkinerja tinggi yang selalu melampaui target, tetapi belakangan semangatnya merosot karena mengetahui gajinya lebih rendah dibanding rekan dengan beban kerja serupa serta ia jarang mendapat pengakuan atas prestasinya. Analisislah akar masalah Raka menggunakan **Teori Dua Faktor** (*Herzberg*) dan **Teori Keadilan** (*Equity Theory*), lalu berikan solusi manajerial.',
    modelAnswer:
      'Menurut **Teori Dua Faktor** (*Herzberg*), masalah Raka mencakup dua sisi sekaligus: ketidakpuasan dipicu oleh faktor *hygiene* berupa gaji yang dirasa tidak memadai, sementara hilangnya dorongan berprestasi disebabkan absennya faktor *motivator* berupa pengakuan atas hasil kerjanya. Menurut **Teori Keadilan** (*Equity Theory*), Raka membandingkan rasio kontribusi kerja (*input*) dan imbalan (*outcome*) miliknya dengan rekan sejawat, lalu merasakan ketidakadilan karena kontribusi tinggi tidak dibalas secara proporsional sehingga memicu penurunan motivasi. Solusi manajerialnya adalah meninjau ulang serta menyesuaikan struktur gaji secara objektif dan transparan berdasarkan beban kerja untuk memulihkan keadilan (*hygiene*), sekaligus membangun sistem pengakuan prestasi, tanggung jawab lebih, dan peluang pengembangan karier (*motivator*).',
    explanation:
      'Perbaikan gaji saja hanya mencegah ketidakpuasan (*hygiene*); kepuasan dan motivasi tinggi baru pulih jika diiringi keadilan imbalan dan pengakuan prestasi (*motivator*).',
    minWords: 30,
    placeholder: 'Analisis kasus Raka memakai Teori Dua Faktor dan Teori Keadilan beserta solusinya...',
    rubric: [
      {
        id: 'r1',
        label: 'Menerapkan Teori Dua Faktor (memisahkan faktor hygiene/gaji dan motivator/pengakuan)',
        weight: 35,
        keywords: ['dua faktor', 'herzberg', 'hygiene', 'motivator', 'gaji', 'pengakuan', 'ketidakpuasan'],
      },
      {
        id: 'r2',
        label: 'Menerapkan Teori Keadilan (perbandingan rasio input-outcome dengan rekan kerja)',
        weight: 35,
        keywords: ['keadilan', 'equity', 'perbandingan', 'rasio', 'input', 'outcome', 'rekan'],
      },
      {
        id: 'r3',
        label: 'Merumuskan solusi manajerial yang mencakup penyesuaian gaji adil dan pengakuan prestasi',
        weight: 30,
        keywords: ['solusi', 'transparan', 'objektif', 'penyesuaian', 'apresiasi', 'karier', 'tanggung jawab'],
      },
    ],
  },
  {
    id: 'manajemen-e-06',
    courseId: 'manajemen',
    topic: 'Motivasi dalam Manajemen',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Jelaskan konsep Teori Harapan dan keterpaduannya dengan empat bentuk motivasi dalam 3 sampai 5 kalimat.',
    prompt:
      'Jelaskan tiga unsur utama dalam **Teori Harapan** (*Expectancy Theory*), lalu uraikan bagaimana seorang manajer dapat memadukan empat bentuk motivasi (kompensasi uang, pengarahan dan pengendalian, pola kerja aktif, serta kebajikan) agar target tim benar-benar tercapai.',
    modelAnswer:
      '**Teori Harapan** (*Expectancy Theory*) menyatakan bahwa motivasi seseorang dipengaruhi oleh tiga unsur: *expectancy* (keyakinan bahwa usaha keras akan menghasilkan kinerja baik), *instrumentality* (keyakinan bahwa kinerja baik akan diikuti imbalan yang dijanjikan), dan *valence* (nilai atau arti penting imbalan tersebut bagi individu). Untuk memperkuat ketiga unsur itu, manajer dapat memadukan empat bentuk motivasi: memberi **kompensasi uang** yang adil dan jelas guna memperkuat *instrumentality* serta *valence*, melakukan **pengarahan dan pengendalian** agar karyawan memahami jalur kerja menuju kinerja optimal (*expectancy*), menetapkan **pola kerja aktif** melalui penjadwalan serta pembagian tugas yang efektif tanpa membosankan, serta menerapkan sikap **kebajikan** seperti kepedulian dan dukungan moral agar karyawan merasa dihargai sebagai manusia.',
    explanation:
      'Kinerja optimal muncul ketika karyawan percaya usahanya mampu mencapai target, yakin target tersebut dihargai secara nyata, dan menganggap imbalannya bermakna.',
    minWords: 30,
    placeholder: 'Jelaskan 3 unsur Teori Harapan dan padukan dengan 4 bentuk motivasi...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan tiga unsur Teori Harapan (expectancy, instrumentality, valence)',
        weight: 40,
        keywords: ['harapan', 'expectancy', 'instrumentality', 'valence', 'usaha', 'kinerja', 'imbalan'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan penerapan kompensasi uang serta pengarahan dan pengendalian',
        weight: 30,
        keywords: ['kompensasi', 'uang', 'pengarahan', 'pengendalian', 'target', 'jalur'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan penerapan pola kerja aktif dan kebajikan dalam mendorong pencapaian target',
        weight: 30,
        keywords: ['pola kerja aktif', 'kebajikan', 'penjadwalan', 'kepedulian', 'dukungan', 'dihargai'],
      },
    ],
  },
  {
    id: 'manajemen-e-07',
    courseId: 'manajemen',
    topic: 'Motivasi dalam Manajemen',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Rancang program motivasi berbasis empat langkah dan kaitkan dengan empat fungsi motivasi dalam 3 sampai 5 kalimat.',
    prompt:
      'Sebuah perusahaan sedang merekrut banyak karyawan baru sementara tingkat kejenuhan karyawan lama mulai meningkat. Rancanglah program peningkatan motivasi yang menggabungkan empat langkah (*training*, *reward*, pendekatan kinerja optimal, dan kegiatan kekeluargaan), lalu kaitkan rancangan tersebut dengan empat fungsi motivasi dalam organisasi.',
    modelAnswer:
      'Program peningkatan motivasi terpadu dimulai dengan ***training*** (pelatihan dan orientasi terarah) agar karyawan baru cepat menguasai keterampilan kerja dan karyawan lama mendapat penyegaran kompetensi. Selanjutnya, perusahaan menerapkan sistem ***reward*** berbasis capaian baik finansial maupun non-finansial, dipadukan dengan **pendekatan kinerja optimal** berupa penetapan target realistis, umpan balik berkala, dan pembinaan karier yang jelas guna mengatasi kejenuhan. Program ini dilengkapi **kegiatan kekeluargaan** lintas angkatan seperti *gathering* atau diskusi santai agar ikatan sosial menguat. Secara keseluruhan, rancangan ini menjalankan empat fungsi motivasi organisasi: mendorong gairah dan produktivitas kerja, menjaga stabilitas loyalitas serta disiplin pegawai, menumbuhkan kreativitas dan tanggung jawab dalam menghadapi tantangan, serta meningkatkan kerja sama dan efisiensi pencapaian tujuan perusahaan.',
    explanation:
      'Kombinasi pelatihan, penghargaan, pembinaan kinerja, dan kegiatan kekeluargaan menyasar kebutuhan teknis, psikologis, maupun sosial bagi karyawan baru dan lama sekaligus.',
    minWords: 30,
    placeholder: 'Rancang program dengan 4 langkah motivasi dan hubungkan dengan 4 fungsi motivasi organisasi...',
    rubric: [
      {
        id: 'r1',
        label: 'Merancang program training dan reward bagi karyawan baru maupun lama',
        weight: 30,
        keywords: ['training', 'pelatihan', 'reward', 'penghargaan', 'karyawan baru', 'karyawan lama'],
      },
      {
        id: 'r2',
        label: 'Merancang pendekatan kinerja optimal dan kegiatan kekeluargaan',
        weight: 30,
        keywords: ['kinerja optimal', 'target', 'umpan balik', 'karier', 'kekeluargaan', 'gathering', 'kejenuhan'],
      },
      {
        id: 'r3',
        label: 'Mengaitkan program dengan empat fungsi motivasi (produktivitas, stabilitas/loyalitas, kreativitas/tanggung jawab, efisiensi)',
        weight: 40,
        keywords: ['fungsi motivasi', 'produktivitas', 'loyalitas', 'disiplin', 'kreativitas', 'tanggung jawab', 'efisiensi'],
      },
    ],
  },
  {
    id: 'manajemen-e-08',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Uraikan dua orientasi tujuan manajemen personalia dan sasaran tiga pihaknya dalam 2 sampai 4 kalimat akademik.',
    prompt:
      'Jelaskan dua tujuan utama manajemen personalia, yaitu ***Production Minded*** dan ***People Minded***. Mengapa organisasi harus menjaga keseimbangan di antara keduanya agar sasaran individu, organisasi, dan masyarakat dapat tercapai bersama?',
    modelAnswer:
      '***Production Minded*** adalah orientasi manajemen personalia untuk meningkatkan efisiensi, produktivitas, dan kualitas hasil kerja demi tercapainya target organisasi. Sebaliknya, ***People Minded*** berfokus pada kesejahteraan, kepuasan kerja, keamanan, serta pengembangan potensi karyawan sebagai manusia yang bermartabat. Keduanya wajib diseimbangkan karena orientasi produksi semata memicu kelelahan dan tingginya keluar-masuk pegawai, sementara perhatian pada manusia tanpa target kinerja menurunkan daya saing usaha; keseimbangan keduanya memastikan sasaran individu (kesejahteraan dan karier), organisasi (produktivitas dan keberlanjutan), serta masyarakat (pelayanan bermutu dan tanggung jawab sosial) terpenuhi secara harmonis.',
    explanation:
      'Manajemen personalia tidak sekadar mengejar angka output ataupun sekadar menyenangkan karyawan, melainkan menyatukan kinerja usaha dengan kesejahteraan manusia.',
    minWords: 25,
    placeholder: 'Jelaskan Production Minded, People Minded, dan keseimbangannya bagi individu, organisasi, dan masyarakat...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan tujuan Production Minded (efisiensi, produktivitas, hasil kerja)',
        weight: 30,
        keywords: ['production minded', 'produksi', 'efisiensi', 'produktivitas', 'target', 'hasil kerja'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan tujuan People Minded (kesejahteraan, kepuasan, pengembangan manusia)',
        weight: 30,
        keywords: ['people minded', 'manusia', 'kesejahteraan', 'kepuasan', 'pengembangan', 'keamanan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan pentingnya keseimbangan bagi sasaran individu, organisasi, dan masyarakat',
        weight: 40,
        keywords: ['seimbang', 'keseimbangan', 'individu', 'organisasi', 'masyarakat', 'daya saing', 'harmonis'],
      },
    ],
  },
  {
    id: 'manajemen-e-09',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Bandingkan fungsi manajerial dan fungsi operasional personalia secara runtut dalam 3 sampai 5 kalimat.',
    prompt:
      'Dalam pengelolaan sumber daya manusia dikenal dua kelompok fungsi manajemen personalia. Bedakan empat **fungsi manajemen** (*planning, organizing, directing, controlling*) dari lima **fungsi operasional** (*procurement, training and development, compensation, integration, maintenance*), serta jelaskan bagaimana keduanya saling bekerja sama.',
    modelAnswer:
      'Empat **fungsi manajemen** bersifat umum dalam memimpin sumber daya: *planning* (merencanakan program dan kebutuhan SDM), *organizing* (menyusun struktur tugas serta wewenang), *directing* (mengarahkan dan memotivasi karyawan bekerja sesuai tujuan), dan *controlling* (mengawasi serta mengevaluasi hasil kerja dibanding standar). Sementara itu, lima **fungsi operasional** berfokus pada aktivitas teknis khusus SDM: *procurement* (pengadaan tenaga kerja), *training and development* (pelatihan dan pengembangan kompetensi), *compensation* (pemberian balas jasa yang adil), *integration* (menyelaraskan kepentingan individu dengan organisasi), serta *maintenance* (memelihara kondisi fisik dan semangat kerja). Kedua kelompok fungsi saling terkait karena setiap fungsi operasional hanya berjalan efektif bila direncanakan, diorganisasi, diarahkan, dan dikendalikan melalui fungsi manajemen.',
    explanation:
      'Fungsi manajemen adalah kerangka proses pengaturan secara menyeluruh, sedangkan fungsi operasional adalah bidang kerja teknis spesifik yang dikelola oleh unit personalia.',
    minWords: 30,
    placeholder: 'Bedakan 4 fungsi manajemen dan 5 fungsi operasional SDM serta keterkaitannya...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan empat fungsi manajemen (planning, organizing, directing, controlling)',
        weight: 35,
        keywords: ['planning', 'organizing', 'directing', 'controlling', 'merencanakan', 'mengawasi', 'fungsi manajemen'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan lima fungsi operasional (procurement, training and development, compensation, integration, maintenance)',
        weight: 40,
        keywords: ['procurement', 'training', 'development', 'compensation', 'integration', 'maintenance', 'operasional'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan keterkaitan keduanya dalam pengelolaan SDM secara utuh',
        weight: 25,
        keywords: ['terkait', 'bekerja sama', 'teknis', 'umum', 'efektif', 'sdm'],
      },
    ],
  },
  {
    id: 'manajemen-e-10',
    courseId: 'manajemen',
    topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Susun uraian perencanaan SDM dan hubungannya dengan alur aktivitas personalia dalam 4 sampai 6 kalimat.',
    prompt:
      'Sebuah perusahaan rintisan berencana membuka dua cabang baru tahun depan sehingga membutuhkan tambahan tenaga kerja terampil. Susunlah analisis **perencanaan SDM** berdasarkan enam syarat dan enam tahapan perencanaan SDM, lalu kaitkan hasilnya dengan alur aktivitas personalia mulai dari rekrutmen hingga pemeliharaan karyawan.',
    modelAnswer:
      'Agar pembukaan cabang berhasil, perencanaan SDM wajib memenuhi enam syarat: akurat berbasis data nyata, jelas serta selaras dengan strategi perusahaan, fleksibel menghadapi perubahan pasar, realistis sesuai anggaran, partisipatif melibatkan pimpinan unit, dan berkelanjutan untuk dievaluasi. Perencanaan tersebut ditempuh melalui enam tahapan berurutan: menetapkan tujuan dan strategi organisasi, menganalisis kondisi persediaan SDM saat ini, memperkirakan kebutuhan SDM di kedua cabang baru, melakukan analisis kesenjangan (*gap analysis*), menyusun rencana program pemenuhan tenaga kerja, serta mengevaluasi hasil pelaksanaannya. Hasil perencanaan ini langsung memandu alur aktivitas personalia: dimulai dari **rekrutmen** untuk menarik pelamar sesuai kriteria, **seleksi** guna menyaring kandidat terbaik, **orientasi dan pelatihan** agar siap bertugas, **penilaian kinerja** untuk mengukur capaian cabang, pemberian **kompensasi** yang adil dan kompetitif, hingga **pemeliharaan** kesehatan, hubungan kerja, dan loyalitas pegawai secara berkelanjutan.',
    explanation:
      'Perencanaan SDM yang memenuhi syarat dan dijalankan bertahap mencegah kekurangan atau kelebihan tenaga kerja, sekaligus menjadi peta jalan bagi seluruh aktivitas operasional personalia.',
    minWords: 30,
    placeholder: 'Uraikan 6 syarat dan 6 tahapan perencanaan SDM lalu kaitkan dengan alur aktivitas personalia...',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan enam syarat perencanaan SDM (akurat, jelas/selaras, fleksibel, realistis, partisipatif, berkelanjutan)',
        weight: 30,
        keywords: ['akurat', 'jelas', 'fleksibel', 'realistis', 'partisipatif', 'berkelanjutan', 'syarat'],
      },
      {
        id: 'r2',
        label: 'Menguraikan enam tahapan perencanaan SDM dari analisis tujuan hingga evaluasi',
        weight: 35,
        keywords: ['tahapan', 'strategi', 'persediaan', 'kebutuhan', 'kesenjangan', 'gap', 'evaluasi'],
      },
      {
        id: 'r3',
        label: 'Mengaitkan hasil perencanaan dengan alur aktivitas personalia (rekrutmen sampai pemeliharaan)',
        weight: 35,
        keywords: ['rekrutmen', 'seleksi', 'orientasi', 'pelatihan', 'penilaian kinerja', 'kompensasi', 'pemeliharaan'],
      },
    ],
  },
];

export const manajemenEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Identifikasi kelemahan pendekatan satu arah dan sanksi, lalu padukan solusi gaya kepemimpinan yang partisipatif atau inspiratif dengan motivasi non-finansial yang konkret.',
  question: {
    id: 'manajemen-ex-06',
    courseId: 'manajemen',
    topic: 'Kepemimpinan dalam Organisasi',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Analisis kelemahan gaya manajer dan rumuskan solusi keseimbangan kepemimpinan serta motivasi dalam 2 sampai 4 kalimat.',
    prompt:
      'Seorang manajer operasional terbiasa memberi instruksi satu arah dan selalu mengandalkan ancaman sanksi ketika target meleset, sehingga karyawan menjadi pasif dan enggan mengusulkan ide perbaikan. Mengapa pendekatan tersebut kurang efektif, dan bagaimana manajer perlu menyeimbangkan kepemimpinan transformasional atau demokratis dengan motivasi non-finansial?',
    modelAnswer:
      'Pendekatan instruksi satu arah dan ancaman sanksi kurang efektif dalam jangka panjang karena hanya memicu kepatuhan akibat rasa takut, mematikan inisiatif kreatif, serta merusak komunikasi terbuka antara atasan dan bawahan. Manajer perlu menyeimbangkannya dengan gaya **demokratis** untuk membuka dialog dua arah serta melibatkan karyawan dalam pengambilan keputusan perbaikan, dan gaya **transformasional** untuk menginspirasi visi bersama. Langkah tersebut harus diperkuat oleh motivasi non-finansial seperti **pengakuan** atas kontribusi kerja, pemberian **kepercayaan** serta otonomi yang proporsional, dan **kesempatan belajar** agar karyawan merasa dihargai, bertumbuh, dan termotivasi melampaui target secara sukarela.',
    explanation:
      'Contoh jawaban ini menunjukkan bahwa ketakutan akibat sanksi hanya menghasilkan kepatuhan semu, sedangkan kombinasi kepemimpinan partisipatif-inspiratif dan motivasi non-finansial membangun komitmen serta inovasi.',
    minWords: 25,
    placeholder: 'Jelaskan kelemahan instruksi satu arah/sanksi serta paduan gaya kepemimpinan dan motivasi non-finansial...',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan kelemahan instruksi satu arah dan ancaman sanksi (takut, pasif, menghambat inovasi)',
        weight: 30,
        keywords: ['satu arah', 'ancaman', 'sanksi', 'takut', 'pasif', 'inisiatif', 'kreatif'],
      },
      {
        id: 'r2',
        label: 'Menyeimbangkan dengan gaya demokratis atau transformasional (dialog dua arah, partisipasi, visi)',
        weight: 35,
        keywords: ['demokratis', 'transformasional', 'dua arah', 'dialog', 'partisipasi', 'visi', 'menginspirasi'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan motivasi non-finansial konkret (pengakuan, kepercayaan, kesempatan belajar)',
        weight: 35,
        keywords: ['non-finansial', 'pengakuan', 'kepercayaan', 'kesempatan belajar', 'otonomi', 'dihargai'],
      },
    ],
  },
};
