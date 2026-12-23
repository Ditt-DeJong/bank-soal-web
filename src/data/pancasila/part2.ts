import type { Question } from '../../types/quiz';

export const pancasilaQuestionsPart2: Question[] = [
  // =========================================================================
  // TOPIK 1: Hukum Dasar & Kedudukan UUD 1945 (pancasila-044 .. pancasila-058)
  // Distribusi: 4 mcq, 3 true-false, 3 multi-select, 3 matching, 2 ordering
  // =========================================================================

  // --- MCQ (pancasila-044 .. pancasila-047) ---
  {
    id: 'pancasila-044',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan analisis konvensi ketatanegaraan berikut.',
    prompt:
      'Setiap tanggal 16 Agustus, Presiden secara rutin menyampaikan Pidato Kenegaraan di hadapan sidang bersama DPR dan DPD serta menyampaikan keterangan pemerintah mengenai RAPBN. Praktik ini tetap dijalankan secara konsisten meskipun tidak diatur secara rinci dalam pasal UUD NRI 1945. Secara ketatanegaraan, praktik tersebut tergolong sah sebagai hukum dasar tidak tertulis (*konvensi ketatanegaraan*) apabila memenuhi syarat...',
    options: [
      'Ditetapkan melalui referendum nasional dan menggantikan ketentuan pasal-pasal UUD NRI 1945',
      'Dilakukan berulang kali dalam praktik penyelenggaraan negara, diterima luas, serta tidak bertentangan dengan UUD NRI 1945',
      'Dituangkan terlebih dahulu dalam Peraturan Daerah agar memperoleh kekuatan memaksa secara pidana',
      'Disahkan secara sepihak oleh lembaga eksekutif meskipun menggeser batas masa jabatan Presiden',
    ],
    correctIndex: 1,
    explanation:
      'Konvensi ketatanegaraan merupakan hukum dasar tidak tertulis yang tumbuh dari kebiasaan berulang, diterima oleh penyelenggara negara, dan wajib selaras (tidak bertentangan) dengan aturan pokok dalam UUD NRI 1945.',
  },
  {
    id: 'pancasila-045',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai sifat UUD NRI 1945.',
    prompt:
      'Pemerintah bersama DPR tidak dapat mengubah ketentuan masa jabatan Presiden melalui pembentukan Undang-Undang (UU) biasa maupun Peraturan Pemerintah Pengganti Undang-Undang (Perppu), melainkan wajib menempuh mekanisme khusus menurut Pasal 37 oleh MPR. Fakta ini membuktikan bahwa UUD NRI 1945 memiliki sifat...',
    options: [
      'Singkat (*concise*), karena hanya memuat pasal-pasal pokok tanpa rincian teknis',
      'Supel (*elastic*), karena mengikuti dinamika sosial melalui penafsiran pengadilan',
      'Kaku (*rigid*), karena perubahannya mensyaratkan prosedur khusus yang lebih ketat dibanding undang-undang biasa',
      'Tidak tertulis, karena bersumber dari kebiasaan yang terus berulang dalam sidang parlemen',
    ],
    correctIndex: 2,
    explanation:
      'Sifat kaku (*rigid*) menunjukkan bahwa UUD NRI 1945 tidak bisa diubah lewat mekanisme legislasi biasa seperti UU atau Perppu, tetapi memerlukan prosedur konstitusional khusus sebagaimana diatur dalam Pasal 37.',
  },
  {
    id: 'pancasila-046',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai hierarki peraturan perundang-undangan.',
    prompt:
      'Sebuah Peraturan Daerah (Perda) Kabupaten mengatur pungutan yang membatasi hak warga memperoleh pendidikan dasar, padahal UU Pendidikan dan Pasal 31 ayat (1) UUD NRI 1945 menjamin hak tersebut. Berdasarkan Pasal 7 UU No. 12 Tahun 2011 dan asas *lex superior derogat legi inferiori*, bagaimana kedudukan hukum Perda tersebut?',
    options: [
      'Tetap berlaku mengikat di wilayah kabupaten karena diterbitkan lebih baru daripada UUD NRI 1945',
      'Dapat mengesampingkan Undang-Undang sepanjang disetujui oleh kepala daerah setempat',
      'Memiliki kedudukan setara dengan Peraturan Presiden sehingga hanya dapat dibatalkan melalui sidang MPR',
      'Tidak boleh bertentangan dan dapat dikesampingkan atau dibatalkan karena peraturan yang lebih tinggi mengalahkan peraturan yang lebih rendah',
    ],
    correctIndex: 3,
    explanation:
      'Asas *lex superior derogat legi inferiori* menegaskan bahwa aturan yang berada di tingkat lebih tinggi (seperti UUD NRI 1945 dan UU) mengesampingkan aturan di bawahnya (seperti Perda) apabila terjadi pertentangan norma.',
  },
  {
    id: 'pancasila-047',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat terkait fungsi dan tujuan UUD NRI 1945.',
    prompt:
      'Ketika Mahkamah Konstitusi (MK) memeriksa suatu pasal dalam Undang-Undang yang dianggap merampas kebebasan warga negara dan kemudian menyatakannya bertentangan dengan UUD NRI 1945, fungsi UUD NRI 1945 yang sedang bekerja adalah sebagai...',
    options: [
      'Alat kontrol atau batu uji apakah norma hukum di bawahnya telah selaras dengan konstitusi',
      'Kontrak sosial informal yang tidak memiliki akibat hukum mengikat bagi pembentuk undang-undang',
      'Instrumen politik luar negeri bebas-aktif untuk mengirim pasukan perdamaian internasional',
      'Pedoman protokoler untuk mengatur tata urutan upacara kenegaraan tahunan',
    ],
    correctIndex: 0,
    explanation:
      'Sebagai alat kontrol (batu uji), UUD NRI 1945 menjadi tolok ukur konstitusionalitas bagi seluruh peraturan perundang-undangan di bawahnya, khususnya dalam pengujian undang-undang di Mahkamah Konstitusi.',
  },

  // --- TRUE/FALSE (pancasila-048 .. pancasila-050) ---
  {
    id: 'pancasila-048',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat supel dan sifat kaku pada UUD NRI 1945.',
    statement:
      'UUD NRI 1945 bersifat supel (*elastic* atau *living constitution*) sehingga dapat mengikuti perkembangan zaman melalui aturan turunan dan penafsiran konstitusional, meskipun secara prosedur perubahan naskahnya tetap bersifat kaku (*rigid*).',
    correctAnswer: true,
    explanation:
      'Benar. Karena hanya memuat aturan pokok (singkat), UUD NRI 1945 mampu menyesuaikan diri dengan perubahan masyarakat melalui undang-undang pelaksana dan tafsir konstitusi (supel), sementara perubahan teks pasalnya tetap terikat prosedur ketat Pasal 37 (kaku).',
  },
  {
    id: 'pancasila-049',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai posisi konvensi ketatanegaraan terhadap konstitusi tertulis.',
    statement:
      'Apabila sebuah kebiasaan ketatanegaraan sudah berjalan selama sepuluh tahun berturut-turut, kebiasaan tersebut otomatis membolehkan penyelenggara negara mengesampingkan ketentuan tertulis dalam UUD NRI 1945.',
    correctAnswer: false,
    explanation:
      'Salah. Konvensi ketatanegaraan berfungsi melengkapi dan menghidupkan praktik penyelenggaraan negara, tetapi tidak pernah boleh bertentangan dengan atau membatalkan ketentuan tertulis UUD NRI 1945.',
  },
  {
    id: 'pancasila-050',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai kedudukan UUD NRI 1945 sebagai pembatas kekuasaan.',
    statement:
      'Pembatasan masa jabatan Presiden dan Wakil Presiden maksimal dua periode masing-masing lima tahun mencerminkan fungsi UUD NRI 1945 sebagai pengatur dan pembatas kekuasaan negara.',
    correctAnswer: true,
    explanation:
      'Benar. Salah satu fungsi inti konstitusi adalah mengatur sekaligus membatasi kekuasaan penyelenggara negara guna mencegah penyalahgunaan wewenang dan pemusatan kekuasaan secara permanen.',
  },

  // --- MULTI-SELECT (pancasila-051 .. pancasila-053) ---
  {
    id: 'pancasila-051',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA unsur pokok yang umumnya diatur oleh suatu hukum dasar (konstitusi).',
    prompt:
      'Berdasarkan maknanya sebagai aturan pokok penyelenggaraan negara, substansi apa saja yang diatur dalam hukum dasar suatu negara?',
    options: [
      'Bentuk negara dan bentuk pemerintahan',
      'Jadwal harian rapat internal setiap kantor kementerian',
      'Sistem pembagian dan pembatasan kekuasaan antarlembaga negara',
      'Hak asasi serta kewajiban pokok warga negara',
      'Besaran tarif parkir di fasilitas umum tingkat kelurahan',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Hukum dasar hanya memuat ketentuan fundamental penyelenggaraan negara, meliputi bentuk negara, sistem pemerintahan, pembagian kekuasaan, serta hak dan kewajiban warga negara. Hal teknis harian diatur oleh peraturan pelaksana.',
  },
  {
    id: 'pancasila-052',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang tepat mengenai lima sifat UUD NRI 1945.',
    prompt:
      'Manakah di antara karakteristik berikut yang benar-benar melekat pada UUD NRI 1945 sebagai konstitusi Indonesia?',
    options: [
      'Tertulis (*written constitution*) dalam satu naskah resmi yang dapat dibaca dan diuji bersama',
      'Singkat (*concise*) karena hanya memuat kaidah pokok tanpa mengurai hal teknis secara berlebihan',
      'Fleksibel penuh sehingga setiap pasal dapat direvisi cukup melalui Peraturan Pemerintah',
      'Suprematif (*supreme law of the land*) sehingga seluruh aturan di bawahnya wajib tunduk padanya',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Lima sifat UUD NRI 1945 adalah tertulis, singkat, supel/fleksibel (dalam penerapannya melalui aturan turunan), kaku (dalam prosedur perubahannya), dan suprematif. Mengubah pasal melalui Peraturan Pemerintah jelas bertentangan dengan sifat kaku dan suprematifnya.',
  },
  {
    id: 'pancasila-053',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA kebijakan nyata yang sejalan dengan empat tujuan negara dalam UUD NRI 1945.',
    prompt:
      'Di antara kebijakan pemerintah berikut, manakah yang secara langsung mencerminkan perwujudan tujuan mencerdaskan kehidupan bangsa dan ikut melaksanakan ketertiban dunia?',
    options: [
      'Penyelenggaraan program wajib belajar 12 tahun secara merata di berbagai daerah',
      'Pemberian bantuan pendidikan tinggi melalui KIP Kuliah dan beasiswa LPDP',
      'Pengiriman Kontingen Garuda dalam misi pemeliharaan perdamaian PBB',
      'Penutupan total seluruh hubungan diplomatik dengan negara anggota PBB',
      'Pengalihan seluruh anggaran pendidikan nasional untuk pembangunan gedung mewah pejabat',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Wajib belajar 12 tahun, KIP Kuliah, dan LPDP merealisasikan tujuan mencerdaskan kehidupan bangsa, sedangkan pengiriman Kontingen Garuda PBB merupakan implementasi politik luar negeri bebas-aktif demi ketertiban dunia.',
  },

  // --- MATCHING (pancasila-054 .. pancasila-056) ---
  {
    id: 'pancasila-054',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap kedudukan UUD NRI 1945 di kolom kiri dengan penjelasan yang paling tepat di kolom kanan.',
    prompt: 'Hubungkan empat kedudukan utama UUD NRI 1945 dengan makna konstitusionalnya.',
    pairs: [
      {
        left: 'Hukum dasar tertulis',
        right: 'Mengatur bentuk negara, lembaga negara, dan pembagian kekuasaan eksekutif-legislatif-yudikatif',
      },
      {
        left: 'Puncak hierarki peraturan',
        right: 'Menjadi sumber hukum tertinggi yang membawahi TAP MPR, UU/Perppu, PP, Perpres, hingga Perda',
      },
      {
        left: 'Kontrak sosial bangsa',
        right: 'Kesepakatan luhur seluruh rakyat Indonesia mengenai aturan main hidup bernegara',
      },
      {
        left: 'Identitas dan jati diri bangsa',
        right: 'Mencerminkan nilai Pancasila, persatuan, dan karakter khas kebangsaan Indonesia',
      },
    ],
    explanation:
      'Keempat kedudukan UUD NRI 1945 saling melengkapi: sebagai landasan tertulis struktur kekuasaan, puncak tata urutan hukum, kesepakatan kolektif bangsa (kontrak sosial), serta cerminan jati diri Indonesia.',
  },
  {
    id: 'pancasila-055',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap sifat UUD NRI 1945 di kolom kiri dengan implikasi praktisnya di kolom kanan.',
    prompt: 'Cocokkan sifat konstitusi dengan bukti penerapannya dalam sistem hukum Indonesia.',
    pairs: [
      {
        left: 'Singkat (*concise*)',
        right: 'Rincian teknis penyelenggaraan pemilu dan pajak didelegasikan ke undang-undang pelaksana',
      },
      {
        left: 'Supel (*living constitution*)',
        right: 'Nilai pokok konstitusi tetap relevan menghadapi tantangan digitalisasi dan perubahan zaman',
      },
      {
        left: 'Kaku (*rigid*)',
        right: 'Amandemen pasal wajib melewati kuorum dan mekanisme persetujuan khusus Pasal 37',
      },
      {
        left: 'Suprematif (*supreme law of the land*)',
        right: 'Peraturan apa pun yang bertentangan dengan UUD NRI 1945 batal atau tidak memiliki kekuatan mengikat',
      },
    ],
    explanation:
      'Membedakan sifat singkat, supel, kaku, dan suprematif membantu memahami mengapa UUD NRI 1945 stabil secara naskah namun tetap adaptif secara penerapan hukum.',
  },
  {
    id: 'pancasila-056',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap contoh norma atau praktik berikut dengan pasal rujukan yang sesuai.',
    prompt: 'Hubungkan substansi dasar penyelenggaraan negara dengan pasal dalam UUD NRI 1945.',
    pairs: [
      {
        left: 'Bentuk negara kesatuan yang berbentuk republik',
        right: 'Pasal 1 ayat (1) UUD NRI 1945',
      },
      {
        left: 'Keanggotaan MPR terdiri dari anggota DPR dan DPD',
        right: 'Pasal 2 ayat (1) UUD NRI 1945',
      },
      {
        left: 'Presiden memegang kekuasaan pemerintahan menurut UUD',
        right: 'Pasal 4 ayat (1) UUD NRI 1945',
      },
      {
        left: 'Setiap warga negara berhak mendapat pendidikan',
        right: 'Pasal 31 ayat (1) UUD NRI 1945',
      },
    ],
    explanation:
      'Pasal 1 ayat (1), Pasal 2 ayat (1), Pasal 4 ayat (1), dan Pasal 31 ayat (1) menegaskan kedudukan UUD NRI 1945 sebagai hukum dasar tertulis yang menata bentuk negara, legislatif, eksekutif, serta hak warga.',
  },

  // --- ORDERING (pancasila-057 .. pancasila-058) ---
  {
    id: 'pancasila-057',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Urutkan lima tingkat teratas hierarki peraturan perundang-undangan menurut Pasal 7 UU No. 12 Tahun 2011 dari yang tertinggi (#1) ke yang lebih rendah (#5).',
    prompt: 'Susun urutan tata urutan peraturan berikut sesuai asas *lex superior derogat legi inferiori*.',
    items: [
      'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
      'Ketetapan Majelis Permusyawaratan Rakyat (TAP MPR)',
      'Undang-Undang (UU) / Peraturan Pemerintah Pengganti Undang-Undang (Perppu)',
      'Peraturan Pemerintah (PP)',
      'Peraturan Presiden (Perpres)',
    ],
    explanation:
      'Pasal 7 UU No. 12 Tahun 2011 menempatkan urutan dari puncak: UUD NRI 1945, TAP MPR, UU/Perppu, PP, Perpres, kemudian dilanjutkan Perda Provinsi dan Perda Kabupaten/Kota.',
  },
  {
    id: 'pancasila-058',
    courseId: 'pancasila',
    topic: 'Hukum Dasar & Kedudukan UUD 1945',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Urutkan lima jenjang akhir hierarki peraturan perundang-undangan dari tingkat lebih tinggi (#1) hingga terendah (#5).',
    prompt: 'Susun jenjang aturan pelaksana nasional hingga daerah berdasarkan Pasal 7 UU No. 12 Tahun 2011.',
    items: [
      'Undang-Undang (UU) / Perppu',
      'Peraturan Pemerintah (PP)',
      'Peraturan Presiden (Perpres)',
      'Peraturan Daerah (Perda) Provinsi',
      'Peraturan Daerah (Perda) Kabupaten/Kota',
    ],
    explanation:
      'Setiap norma di tingkat bawah (hingga Perda Kabupaten/Kota) hanya sah apabila dibentuk untuk melaksanakan atau selaras dengan peraturan yang berada di atasnya.',
  },

  // =========================================================================
  // TOPIK 2: Pembukaan UUD 1945 & Pokok Pikiran (pancasila-059 .. pancasila-072)
  // Distribusi: 4 mcq, 3 true-false, 2 multi-select, 3 matching, 2 ordering
  // =========================================================================

  // --- MCQ (pancasila-059 .. pancasila-062) ---
  {
    id: 'pancasila-059',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan analisis isi alinea Pembukaan UUD 1945.',
    prompt:
      'Alinea pertama Pembukaan UUD 1945 menegaskan bahwa penjajahan di atas dunia harus dihapuskan karena tidak sesuai dengan perikemanusiaan dan perikeadilan. Implikasi konstitusional dari pernyataan ini dalam hubungan antarbangsa adalah...',
    options: [
      'Indonesia mengakui kemerdekaan hanya bagi negara-negara yang serumpun secara geografis',
      'Indonesia mewajibkan diri melakukan intervensi militer ke setiap negara yang sedang berkonflik',
      'Indonesia menunda pengakuan kedaulatan hingga seluruh bangsa lain memiliki sistem ekonomi serupa',
      'Indonesia menempatkan kemerdekaan sebagai hak asasi universal segala bangsa sekaligus dasar moral menolak segala bentuk penindasan kolonial',
    ],
    correctIndex: 3,
    explanation:
      'Alinea I mengandung nilai kemanusiaan universal: kemerdekaan adalah hak kodrati segala bangsa sehingga penjajahan dalam bentuk apa pun bertentangan dengan martabat manusia dan rasa keadilan.',
  },
  {
    id: 'pancasila-060',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbedaan makna antaralinea Pembukaan.',
    prompt:
      'Rumusan kemerdekaan Indonesia dalam Pembukaan UUD 1945 secara tegas menolak anggapan bahwa kemerdekaan diperoleh sebagai hadiah bangsa lain. Selain itu, diakui pula adanya dorongan spiritual dalam tercapainya kemerdekaan tersebut. Penegasan keduanya secara berurutan terkandung pada...',
    options: [
      'Alinea I (hasil perjuangan) dan Alinea II (berkat rahmat Tuhan)',
      'Alinea III (hasil perjuangan) dan Alinea IV (berkat rahmat Tuhan)',
      'Alinea II (hasil perjuangan menuju pintu gerbang merdeka) dan Alinea III (atas berkat rahmat Allah YMK)',
      'Alinea I (cita-cita keadilan sosial) dan Alinea IV (penghapusan penjajahan)',
    ],
    correctIndex: 2,
    explanation:
      'Alinea II menekankan perjuangan bersama bangsa yang mengantarkan Indonesia ke pintu gerbang negara merdeka, bersatu, berdaulat, adil, dan makmur (nilai persatuan), sedangkan Alinea III menyatakan pengakuan spiritual atas berkat rahmat Allah YMK (nilai ketuhanan).',
  },
  {
    id: 'pancasila-061',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai hubungan Pokok Pikiran dengan Batang Tubuh.',
    prompt:
      'Pemerintah memperluas jaminan kesehatan bagi keluarga prasejahtera, mengelola cabang produksi penting bagi hajat hidup orang banyak, serta memperluas akses lapangan kerja layak. Rangkaian kebijakan tersebut merupakan penjabaran operasional dari Pokok Pikiran Keadilan Sosial yang terhubung langsung dengan pasal-pasal...',
    options: [
      'Pasal 27 ayat (2), Pasal 31, Pasal 33, dan Pasal 34 UUD NRI 1945',
      'Pasal 1 ayat (1) dan Pasal 25A tentang bentuk negara dan wilayah kepulauan',
      'Pasal 2 ayat (1) dan Pasal 22E tentang susunan MPR dan penyelenggaraan pemilu',
      'Pasal 35 dan Pasal 36B tentang bendera negara dan lagu kebangsaan',
    ],
    correctIndex: 0,
    explanation:
      'Pokok Pikiran Keadilan Sosial dijabarkan dalam Batang Tubuh antara lain pada Pasal 27 ayat (2) (pekerjaan dan penghidupan layak), Pasal 31 (pendidikan), Pasal 33 (perekonomian untuk kemakmuran rakyat), dan Pasal 34 (fakir miskin serta jaminan sosial).',
  },
  {
    id: 'pancasila-062',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai hubungan kedudukan Pembukaan dan Batang Tubuh.',
    prompt:
      'Selama periode 1999 hingga 2002, MPR melakukan empat kali perubahan terhadap pasal-pasal Batang Tubuh UUD 1945, tetapi tetap sepakat tidak mengubah satu kalimat pun dalam Pembukaan UUD 1945. Alasan konstitusional paling mendasar dari sikap tersebut adalah...',
    options: [
      'Pembukaan hanya berfungsi sebagai pengantar sastra yang tidak memiliki daya ikat hukum',
      'Pasal 37 melarang pembacaan ulang Pembukaan dalam sidang tahunan MPR',
      'Batang Tubuh memiliki kedudukan lebih tinggi daripada Pembukaan sehingga cukup Batang Tubuh saja yang diperhatikan',
      'Pembukaan berkedudukan sebagai kaidah fundamental negara yang memuat dasar filosofis serta cita-cita berdirinya negara sehingga mengubahnya berarti membubarkan eksistensi negara Proklamasi',
    ],
    correctIndex: 3,
    explanation:
      'Pembukaan lebih tinggi secara fundamental daripada Batang Tubuh karena merupakan kaidah negara fundamental yang memuat Pancasila, tujuan negara, dan bentuk republik berkedaulatan rakyat. Batang Tubuh adalah penjabaran operasional yang dapat diamandemen mengikuti perkembangan zaman.',
  },

  // --- TRUE/FALSE (pancasila-063 .. pancasila-065) ---
  {
    id: 'pancasila-063',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai rumusan dasar negara dalam Pembukaan UUD 1945.',
    statement:
      'Alinea keempat Pembukaan UUD 1945 memuat empat unsur penting secara sekaligus, yaitu tujuan negara, penyusunan kemerdekaan dalam suatu UUD, bentuk negara republik berkedaulatan rakyat, serta rumusan lima sila dasar negara Pancasila.',
    correctAnswer: true,
    explanation:
      'Benar. Alinea IV menjadi bagian paling operasional dalam Pembukaan karena merumuskan tujuan nasional, keberadaan UUD, sistem republik berkedaulatan rakyat, dan kelima sila Pancasila.',
  },
  {
    id: 'pancasila-064',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat perubahan Pembukaan dan Batang Tubuh UUD 1945.',
    statement:
      'Sebagaimana pasal-pasal Batang Tubuh yang telah mengalami empat kali amandemen (1999, 2000, 2001, dan 2002), alinea Pembukaan UUD 1945 juga telah direvisi sebanyak empat kali untuk menyesuaikan situasi politik modern.',
    correctAnswer: false,
    explanation:
      'Salah. Hanya Batang Tubuh (pasal-pasal) yang mengalami empat kali amandemen pada 1999-2002. Pembukaan UUD 1945 bersifat tetap dan tidak diubah karena menjadi kaidah fundamental negara.',
  },
  {
    id: 'pancasila-065',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai kaitan Pokok Pikiran Kedaulatan Rakyat dengan pasal konstitusi.',
    statement:
      'Ketentuan Pasal 1 ayat (2), Pasal 2, dan Pasal 22E mengenai kedaulatan di tangan rakyat, keanggotaan MPR, serta pemilu merupakan penjabaran langsung dari Pokok Pikiran Persatuan.',
    correctAnswer: false,
    explanation:
      'Salah. Pasal 1 ayat (2), Pasal 2, dan Pasal 22E merupakan penjabaran Pokok Pikiran Kedaulatan Rakyat (ketiga), sedangkan Pokok Pikiran Persatuan (pertama) dijabarkan antara lain pada Pasal 1 ayat (1) dan Pasal 25A.',
  },

  // --- MULTI-SELECT (pancasila-066 .. pancasila-067) ---
  {
    id: 'pancasila-066',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang tepat mengenai tiga makna utama Pembukaan UUD 1945.',
    prompt:
      'Apa saja tiga makna fundamental yang terkandung dalam Pembukaan UUD 1945 bagi negara Indonesia?',
    options: [
      'Menegaskan bahwa kemerdekaan merupakan hak segala bangsa yang tidak boleh dirampas',
      'Mengatur tarif pajak penghasilan dan struktur organisasi kementerian secara rinci',
      'Merumuskan cita-cita luhur dan tujuan berdirinya negara Indonesia',
      'Menjadi sumber nilai hukum sekaligus kaidah negara fundamental bagi seluruh aturan di bawahnya',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Tiga makna utama Pembukaan UUD 1945 adalah pernyataan hak kemerdekaan segala bangsa, perumusan cita-cita serta tujuan negara, dan kedudukannya sebagai sumber nilai hukum (kaidah negara fundamental). Aturan teknis pajak atau kementerian berada di tingkat undang-undang.',
  },
  {
    id: 'pancasila-067',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA pasal Batang Tubuh yang merupakan penjabaran dari Pokok Pikiran Ketuhanan dan Kemanusiaan.',
    prompt:
      'Dalam struktur konstitusi, Pokok Pikiran keempat (Ketuhanan menurut dasar kemanusiaan yang adil dan beradab) tercermin dalam pasal-pasal berikut, yaitu...',
    options: [
      'Pasal 29 ayat (1) tentang negara berdasar atas Ketuhanan Yang Maha Esa',
      'Pasal 25A tentang batas dan ciri negara kepulauan yang berciri nusantara',
      'Pasal 29 ayat (2) tentang jaminan kemerdekaan tiap penduduk memeluk agama dan beribadat',
      'Pasal 28A sampai dengan Pasal 28J mengenai perlindungan hak asasi manusia',
      'Pasal 23D tentang keberadaan bank sentral',
    ],
    correctIndices: [0, 2, 3],
    explanation:
      'Pokok Pikiran Ketuhanan dan Kemanusiaan dijabarkan secara tegas melalui Pasal 29 ayat (1)-(2) dan rangkaian jaminan HAM pada Bab XA Pasal 28A-28J. Sementara Pasal 25A terkait Pokok Pikiran Persatuan dan Pasal 23D mengatur bank sentral.',
  },

  // --- MATCHING (pancasila-068 .. pancasila-070) ---
  {
    id: 'pancasila-068',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap alinea Pembukaan UUD 1945 di kolom kiri dengan nilai dominan dan fokus utamanya di kolom kanan.',
    prompt: 'Hubungkan keempat alinea Pembukaan dengan muatan nilai pokoknya.',
    pairs: [
      {
        left: 'Alinea I',
        right: 'Penolakan penjajahan karena bertentangan dengan perikemanusiaan dan perikeadilan (nilai kemanusiaan)',
      },
      {
        left: 'Alinea II',
        right: 'Kemerdekaan hasil perjuangan menuju negara merdeka, bersatu, berdaulat, adil, dan makmur (nilai persatuan)',
      },
      {
        left: 'Alinea III',
        right: 'Pengakuan atas berkat rahmat Allah YMK dan keinginan luhur berkehidupan bebas (nilai ketuhanan)',
      },
      {
        left: 'Alinea IV',
        right: 'Tujuan negara, penyusunan UUD, republik berkedaulatan rakyat, serta lima sila Pancasila',
      },
    ],
    explanation:
      'Setiap alinea memiliki fungsi berkesinambungan: dasar kemanusiaan universal (I), kesatuan perjuangan dan cita-cita negara (II), landasan religius-spiritual (III), dan arah operasional kenegaraan beserta Pancasila (IV).',
  },
  {
    id: 'pancasila-069',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap Pokok Pikiran Pembukaan di kolom kiri dengan gugus pasal Batang Tubuh di kolom kanan.',
    prompt: 'Cocokkan empat Pokok Pikiran dengan penjabaran normatifnya dalam pasal UUD NRI 1945.',
    pairs: [
      {
        left: 'Pokok Pikiran Persatuan',
        right: 'Pasal 1 ayat (1) dan Pasal 25A',
      },
      {
        left: 'Pokok Pikiran Keadilan Sosial',
        right: 'Pasal 27 ayat (2), Pasal 31, Pasal 33, dan Pasal 34',
      },
      {
        left: 'Pokok Pikiran Kedaulatan Rakyat',
        right: 'Pasal 1 ayat (2), Pasal 2, dan Pasal 22E',
      },
      {
        left: 'Pokok Pikiran Ketuhanan dan Kemanusiaan',
        right: 'Pasal 29 ayat (1)-(2) dan Pasal 28A-28J',
      },
    ],
    explanation:
      'Empat Pokok Pikiran tersebut menjadi jembatan normatif dari cita-cita Pancasila dalam Pembukaan menuju aturan konkret dalam Batang Tubuh UUD NRI 1945.',
  },
  {
    id: 'pancasila-070',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap ciri di kolom kiri dengan bagian naskah UUD NRI 1945 yang tepat di kolom kanan.',
    prompt: 'Bandingkan karakteristik kedudukan Pembukaan dan Batang Tubuh melalui contoh-contoh berikut.',
    pairs: [
      {
        left: 'Berkedudukan sebagai kaidah fundamental negara dan tidak diubah',
        right: 'Pembukaan UUD 1945',
      },
      {
        left: 'Telah mengalami empat kali amandemen (1999, 2000, 2001, 2002)',
        right: 'Batang Tubuh UUD NRI 1945',
      },
      {
        left: 'Memuat cita-cita merdeka, bersatu, berdaulat, adil, dan makmur',
        right: 'Pembukaan UUD 1945 alinea kedua',
      },
      {
        left: 'Menjabarkan wewenang lembaga negara secara operasional dalam pasal-pasal',
        right: 'Batang Tubuh UUD NRI 1945',
      },
    ],
    explanation:
      'Pembukaan memuat fondasi nilai yang bersifat tetap, sedangkan Batang Tubuh menjabarkan nilai tersebut ke dalam norma operasional yang adaptif melalui amandemen konstitusi.',
  },

  // --- ORDERING (pancasila-071 .. pancasila-072) ---
  {
    id: 'pancasila-071',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Urutkan empat gagasan pokok alinea Pembukaan UUD 1945 sesuai susunan resminya dari Alinea I (#1) hingga Alinea IV (#4).',
    prompt: 'Susun alur logis Pembukaan UUD 1945 secara berurutan.',
    items: [
      'Kemerdekaan ialah hak segala bangsa dan penjajahan bertentangan dengan perikemanusiaan serta perikeadilan',
      'Perjuangan pergerakan mengantarkan rakyat ke pintu gerbang negara merdeka, bersatu, berdaulat, adil, dan makmur',
      'Pengakuan bahwa kemerdekaan dinyatakan atas berkat rahmat Allah Yang Maha Kuasa dan keinginan luhur bangsa',
      'Penetapan tujuan negara, penyusunan UUD, republik berkedaulatan rakyat, serta lima sila Pancasila',
    ],
    explanation:
      'Rangkaian alinea Pembukaan bergerak sistematis dari hak asasi universal (I), realitas perjuangan dan cita-cita negara (II), kesadaran religius (III), hingga pembentukan struktur negara dan dasar Pancasila (IV).',
  },
  {
    id: 'pancasila-072',
    courseId: 'pancasila',
    topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Urutkan alur penurunan nilai dari kaidah fundamental (#1) hingga kebijakan pelaksana nyata (#4).',
    prompt: 'Susun keterkaitan hierarkis antara Pembukaan, Pokok Pikiran, Batang Tubuh, dan kebijakan publik.',
    items: [
      'Nilai dasar dan tujuan bernegara dalam Pembukaan UUD 1945 (kaidah fundamental negara)',
      'Empat Pokok Pikiran yang menyarikan jiwa persatuan, keadilan, kedaulatan rakyat, dan ketuhanan-kemanusiaan',
      'Pasal-pasal operasional dalam Batang Tubuh UUD NRI 1945',
      'Undang-undang dan kebijakan publik yang dijalankan lembaga negara bagi warga',
    ],
    explanation:
      'Setiap kebijakan pemerintah harus dapat ditelusuri kesesuaiannya ke pasal Batang Tubuh, lalu ke empat Pokok Pikiran, hingga bermuara pada kaidah fundamental dalam Pembukaan UUD 1945.',
  },

  // =========================================================================
  // TOPIK 3: Sistem Pemerintahan, Lembaga Negara & HAM (pancasila-073 .. pancasila-087)
  // Distribusi: 5 mcq, 3 true-false, 3 multi-select, 3 matching, 1 ordering
  // =========================================================================

  // --- MCQ (pancasila-073 .. pancasila-077) ---
  {
    id: 'pancasila-073',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan prinsip negara hukum dan *checks and balances*.',
    prompt:
      'Pasca-amandemen UUD NRI 1945, MPR tidak lagi berkedudukan sebagai lembaga tertinggi negara yang membawahi Presiden, DPR, maupun lembaga peradilan. Perubahan struktur tersebut bertujuan mewujudkan prinsip *checks and balances*, yaitu...',
    options: [
      'Menghapus seluruh batas kewenangan antarlembaga agar semua lembaga dapat membuat undang-undang sendiri',
      'Menempatkan semua lembaga negara pada posisi sejajar sesuai kewenangan konstitusional untuk saling mengawasi dan mengimbangi',
      'Memusatkan pengawasan lembaga legislatif dan yudikatif di bawah perintah langsung Presiden',
      'Mengalihkan kewenangan pemilu lima tahunan dari KPU kepada pemerintah daerah provinsi',
    ],
    correctIndex: 1,
    explanation:
      'Prinsip *checks and balances* menghapus hierarki lembaga tertinggi dan menggantinya dengan kedudukan sejajar antarlembaga negara agar tidak terjadi dominasi satu cabang kekuasaan atas cabang lainnya.',
  },
  {
    id: 'pancasila-074',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan pembagian kewenangan pengujian peraturan.',
    prompt:
      'Sebuah kelompok masyarakat menggugat dua regulasi sekaligus: (1) satu pasal dalam Undang-Undang yang dinilai melanggar kebebasan berekspresi dalam UUD NRI 1945, dan (2) satu Peraturan Menteri yang dinilai bertentangan dengan Undang-Undang di atasnya. Ke lembaga peradilan mana kedua gugatan tersebut harus diajukan secara tepat?',
    options: [
      'Keduanya diajukan ke Komisi Yudisial (KY) karena menyangkut integritas aturan hukum',
      'Gugatan UU diajukan ke Mahkamah Agung (MA), sedangkan gugatan Peraturan Menteri diajukan ke Mahkamah Konstitusi (MK)',
      'Gugatan UU terhadap UUD diajukan ke Mahkamah Konstitusi (MK), sedangkan gugatan Peraturan Menteri terhadap UU diajukan ke Mahkamah Agung (MA)',
      'Keduanya diajukan ke Badan Pemeriksa Keuangan (BPK) sebagai lembaga audit independen',
    ],
    correctIndex: 2,
    explanation:
      'Berdasarkan Pasal 24C, MK berwenang melakukan *judicial review* atas UU terhadap UUD NRI 1945. Berdasarkan Pasal 24A, MA berwenang menguji peraturan perundang-undangan di bawah UU (seperti PP, Perpres, atau Permen) terhadap UU.',
  },
  {
    id: 'pancasila-075',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai hak prerogatif Presiden pasca-amandemen.',
    prompt:
      'Seorang terpidana mengajukan permohonan grasi untuk pengurangan hukuman, sementara di kasus terpisah pemerintah dan parlemen mempertimbangkan pemberian amnesti massal. Berdasarkan Pasal 14 UUD NRI 1945, lembaga yang wajib memberikan pertimbangan kepada Presiden untuk kedua tindakan tersebut secara berurutan adalah...',
    options: [
      'Mahkamah Agung (MA) untuk grasi, dan Dewan Perwakilan Rakyat (DPR) untuk amnesti',
      'Dewan Perwakilan Rakyat (DPR) untuk grasi, dan Mahkamah Konstitusi (MK) untuk amnesti',
      'Komisi Yudisial (KY) untuk grasi, dan Dewan Perwakilan Daerah (DPD) untuk amnesti',
      'Mahkamah Konstitusi (MK) untuk grasi, dan Badan Pemeriksa Keuangan (BPK) untuk amnesti',
    ],
    correctIndex: 0,
    explanation:
      'Pasal 14 UUD NRI 1945 mengatur bahwa Presiden memberi grasi dan rehabilitasi dengan memperhatikan pertimbangan Mahkamah Agung (MA), serta memberi amnesti dan abolisi dengan memperhatikan pertimbangan Dewan Perwakilan Rakyat (DPR).',
  },
  {
    id: 'pancasila-076',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai kewenangan DPD RI.',
    prompt:
      'Dewan Perwakilan Daerah (DPD) memiliki 152 anggota (4 wakil dari masing-masing 38 provinsi) yang bergabung bersama 580 anggota DPR membentuk MPR. Manakah di antara tugas berikut yang benar-benar berada dalam kewenangan DPD menurut Pasal 22D UUD NRI 1945?',
    options: [
      'Menyetujui pengangkatan hakim konstitusi dari unsur pemerintah',
      'Memutuskan sengketa hasil pemilihan umum secara final dan mengikat',
      'Mengajukan dan ikut membahas RUU terkait otonomi daerah, hubungan pusat-daerah, pemekaran, dan pengelolaan SDA, serta memberi pertimbangan soal APBN, pajak, pendidikan, dan agama',
      'Mengesahkan setiap rancangan undang-undang pidana nasional secara sepihak tanpa persetujuan DPR dan Presiden',
    ],
    correctIndex: 2,
    explanation:
      'Pasal 22D memberi DPD peran representasi daerah untuk mengajukan serta ikut membahas RUU otonomi daerah, pusat-daerah, pemekaran, dan SDA, serta memberi pertimbangan kepada DPR atas RUU APBN, pajak, pendidikan, dan agama.',
  },
  {
    id: 'pancasila-077',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai *non-derogable rights* dalam Bab XA UUD NRI 1945.',
    prompt:
      'Dalam situasi darurat bencana atau gangguan keamanan berat, negara berwenang membatasi beberapa kebebasan teknis melalui undang-undang sesuai Pasal 28J ayat (2). Namun, Pasal 28I ayat (1) menetapkan hak-hak tertentu yang tetap tidak dapat dikurangi dalam keadaan apa pun (*non-derogable rights*). Prinsip apa yang ditegaskan oleh Pasal 28I secara menyeluruh?',
    options: [
      'Negara boleh meniadakan hak hidup warga selama telah disetujui peraturan daerah setempat',
      'Kebebasan penuh bagi individu untuk melanggar hak asasi orang lain tanpa batas undang-undang',
      'Pencabutan hak warga negara untuk berkomunikasi ketika terjadi perbedaan pendapat politik',
      'Jaminan hak asasi dasar yang tidak dapat dikurangi dalam keadaan apa pun serta hak untuk bebas dari perlakuan diskriminatif',
    ],
    correctIndex: 3,
    explanation:
      'Pasal 28I menjamin *non-derogable rights* (seperti hak hidup, hak untuk tidak disiksa, kemerdekaan pikiran dan hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut atas hukum berlaku surut) serta perlindungan dari diskriminasi.',
  },

  // --- TRUE/FALSE (pancasila-078 .. pancasila-080) ---
  {
    id: 'pancasila-078',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai prinsip negara hukum pada Pasal 1 ayat (3) UUD NRI 1945.',
    statement:
      'Sebagai negara hukum (*law supremacy*), seluruh warga negara termasuk pejabat tinggi negara wajib mematuhi hukum dan memiliki kedudukan yang sama di hadapan hukum (*equality before the law*).',
    correctAnswer: true,
    explanation:
      'Benar. Pasal 1 ayat (3) menegaskan Indonesia sebagai negara hukum sehingga supremasi hukum dan persamaan kedudukan di hadapan hukum berlaku tanpa pengecualian bagi seluruh rakyat maupun penyelenggara negara.',
  },
  {
    id: 'pancasila-079',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai sifat putusan Mahkamah Konstitusi.',
    statement:
      'Putusan Mahkamah Konstitusi atas sengketa hasil pemilihan umum maupun pengujian undang-undang terhadap UUD NRI 1945 dapat diajukan banding ke Mahkamah Agung apabila salah satu pihak tidak puas.',
    correctAnswer: false,
    explanation:
      'Salah. Berdasarkan Pasal 24C ayat (1) UUD NRI 1945, putusan Mahkamah Konstitusi pada tingkat pertama dan terakhir bersifat final dan mengikat sehingga tidak ada upaya banding ke Mahkamah Agung.',
  },
  {
    id: 'pancasila-080',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai batas pelaksanaan hak asasi manusia dalam konstitusi.',
    statement:
      'Berdasarkan Pasal 28J ayat (1)-(2), kebebasan berekspresi setiap warga negara bersifat mutlak tanpa batas sehingga tidak wajib menghormati hak asasi orang lain maupun pembatasan yang ditetapkan undang-undang.',
    correctAnswer: false,
    explanation:
      'Salah. Pasal 28J ayat (1) mewajibkan setiap orang menghormati HAM orang lain, dan ayat (2) mewajibkan setiap orang tunduk kepada pembatasan yang ditetapkan undang-undang demi menjamin pengakuan serta penghormatan hak orang lain dan ketertiban umum.',
  },

  // --- MULTI-SELECT (pancasila-081 .. pancasila-083) ---
  {
    id: 'pancasila-081',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA kewenangan yang dimiliki Mahkamah Konstitusi (MK) menurut Pasal 24C UUD NRI 1945.',
    prompt:
      'Dari daftar berikut, manakah yang termasuk wewenang dan kewajiban konstitusional Mahkamah Konstitusi yang terdiri atas 9 hakim (3 usulan MA, 3 usulan DPR, 3 usulan Presiden)?',
    options: [
      'Menguji undang-undang terhadap UUD NRI 1945 (*judicial review*)',
      'Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan UUD',
      'Memeriksa laporan keuangan pemerintah daerah dan menyerahkan hasil auditnya ke DPRD',
      'Memutus pembubaran partai politik dan perselisihan hasil pemilihan umum',
      'Wajib memberi putusan atas pendapat DPR mengenai dugaan pelanggaran oleh Presiden/Wapres',
    ],
    correctIndices: [0, 1, 3, 4],
    explanation:
      'Empat wewenang dan satu kewajiban MK mencakup uji UU terhadap UUD, sengketa kewenangan lembaga negara, pembubaran parpol, sengketa hasil pemilu, serta memutus pendapat DPR terkait pemakzulan Presiden/Wapres. Memeriksa keuangan negara adalah tugas BPK.',
  },
  {
    id: 'pancasila-082',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih SEMUA ketentuan yang termasuk kewajiban dasar warga negara dalam UUD NRI 1945.',
    prompt:
      'Berbeda dengan hak warga negara, manakah ketentuan konstitusi berikut yang secara tegas merupakan kewajiban warga negara?',
    options: [
      'Menjunjung hukum dan pemerintahan tanpa pengecualian (Pasal 27 ayat (1))',
      'Mendapatkan pekerjaan dan penghidupan yang layak (Pasal 27 ayat (2))',
      'Ikut serta dalam upaya pembelaan negara (Pasal 27 ayat (3))',
      'Membayar pajak dan pungutan lain yang bersifat memaksa berdasarkan UU (Pasal 23A)',
      'Mengikuti pendidikan dasar (Pasal 31 ayat (2)) dan usaha pertahanan-keamanan (Pasal 30 ayat (1))',
    ],
    correctIndices: [0, 2, 3, 4],
    explanation:
      'Pasal 27 ayat (1) kewajiban menjunjung hukum, Pasal 27 ayat (3) bela negara, Pasal 23A pajak, Pasal 30 ayat (1) hankam, dan Pasal 31 ayat (2) pendidikan dasar adalah kewajiban. Sedangkan Pasal 27 ayat (2) merupakan hak warga negara.',
  },
  {
    id: 'pancasila-083',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA pernyataan yang tepat mengenai BPK, KY, KPU, dan Bank Indonesia.',
    prompt:
      'Evaluasi pernyataan mengenai kedudukan lembaga-lembaga negara pendukung sistem ketatanegaraan berikut. Manakah yang BENAR?',
    options: [
      'DPR memiliki tiga fungsi utama yaitu legislasi, audit keuangan daerah, dan memutus perkara kasasi',
      'BPK terdiri dari 9 anggota bebas mandiri yang dipilih DPR dengan pertimbangan DPD dan melapor ke DPR, DPD, serta DPRD',
      'KY bersifat mandiri dengan 7 anggota yang mengusulkan pengangkatan hakim agung serta menjaga kehormatan dan perilaku hakim',
      'KPU adalah komisi pemilihan umum yang bersifat nasional, tetap, dan mandiri (Pasal 22E ayat (5))',
      'Bank Indonesia berkedudukan sebagai bank sentral negara menurut Pasal 23D UUD NRI 1945',
    ],
    correctIndices: [1, 2, 3, 4],
    explanation:
      'Profil BPK, KY, KPU, dan BI sesuai dengan UUD NRI 1945. Adapun tiga fungsi DPR adalah legislasi, anggaran, dan pengawasan (bukan audit keuangan daerah atau memutus kasasi yang merupakan tugas BPK dan MA).',
  },

  // --- MATCHING (pancasila-084 .. pancasila-086) ---
  {
    id: 'pancasila-084',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap lembaga negara di kolom kiri dengan ciri keanggotaan atau kewenangan utamanya di kolom kanan.',
    prompt: 'Cocokkan lembaga negara berikut dengan fungsi konstitusionalnya dalam sistem *checks and balances*.',
    pairs: [
      {
        left: 'MPR (732 anggota: 580 DPR + 152 DPD)',
        right: 'Mengubah dan menetapkan UUD, melantik serta memberhentikan Presiden/Wapres menurut UUD',
      },
      {
        left: 'DPR (580 anggota)',
        right: 'Fungsi legislasi, anggaran, dan pengawasan dengan hak interpelasi, angket, serta menyatakan pendapat',
      },
      {
        left: 'MA (puncak 4 lingkungan peradilan)',
        right: 'Mengadili tingkat kasasi serta menguji peraturan di bawah UU terhadap UU',
      },
      {
        left: 'Presiden (kepala negara dan pemerintahan)',
        right: 'Panglima tertinggi TNI, mengajukan RUU, menetapkan PP, serta menyatakan perang dengan persetujuan DPR',
      },
    ],
    explanation:
      'Setiap lembaga memiliki mandat konstitusional berbeda namun saling terkait: MPR (konstituen dan pelantikan), DPR (legislasi dan pengawasan), MA (puncak peradilan umum, agama, militer, TUN), dan Presiden (eksekutif).',
  },
  {
    id: 'pancasila-085',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap pasal HAM Bab XA UUD NRI 1945 di kolom kiri dengan cakupan hak yang dijaminnya di kolom kanan.',
    prompt: 'Hubungkan pasal HAM berikut dengan substansi perlindungannya.',
    pairs: [
      {
        left: 'Pasal 28A',
        right: 'Hak untuk hidup serta mempertahankan hidup dan kehidupannya',
      },
      {
        left: 'Pasal 28B',
        right: 'Hak membentuk keluarga serta hak anak atas kelangsungan hidup, tumbuh, dan perlindungan dari kekerasan',
      },
      {
        left: 'Pasal 28C',
        right: 'Hak mengembangkan diri melalui pemenuhan kebutuhan dasar, pendidikan, ilmu pengetahuan, dan seni budaya',
      },
      {
        left: 'Pasal 28D',
        right: 'Hak atas pengakuan, jaminan, kepastian hukum yang adil, serta perlakuan sama di hadapan hukum',
      },
    ],
    explanation:
      'Pasal 28A sampai 28D melindungi kebutuhan dasar eksistensi manusia secara berjenjang: hidup (28A), keluarga dan anak (28B), pengembangan diri (28C), serta kepastian dan persamaan hukum (28D).',
  },
  {
    id: 'pancasila-086',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap pasal HAM Bab XA berikut dengan perlindungan spesifiknya.',
    prompt: 'Hubungkan pasal 28E hingga 28H dengan hak warga negara yang relevan.',
    pairs: [
      {
        left: 'Pasal 28E',
        right: 'Kebebasan memeluk agama, meyakini kepercayaan, berserikat, berkumpul, dan mengeluarkan pendapat',
      },
      {
        left: 'Pasal 28F',
        right: 'Hak berkomunikasi serta mencari, memperoleh, memiliki, menyimpan, dan menyampaikan informasi',
      },
      {
        left: 'Pasal 28G',
        right: 'Hak perlindungan diri pribadi, keluarga, kehormatan, martabat, harta benda, dan rasa aman',
      },
      {
        left: 'Pasal 28H',
        right: 'Hak hidup sejahtera lahir batin, lingkungan hidup sehat, serta memperoleh pelayanan kesehatan',
      },
    ],
    explanation:
      'Pengelompokan pasal 28E-28H menjamin kebebasan sipil-agama (28E), akses informasi (28F), rasa aman dan martabat (28G), serta kesejahteraan dan kesehatan (28H).',
  },

  // --- ORDERING (pancasila-087) ---
  {
    id: 'pancasila-087',
    courseId: 'pancasila',
    topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Urutkan empat tonggak sejarah penguatan hukum HAM di Indonesia dari yang paling awal (#1) hingga yang paling akhir (#4).',
    prompt: 'Susun kronologi kelembagaan dan regulasi HAM Indonesia berikut secara tepat.',
    items: [
      'Pembentukan Komnas HAM pada tahun 1993',
      'Penerbitan TAP MPR No. XVII/MPR/1998 tentang Hak Asasi Manusia',
      'Pengesahan Undang-Undang No. 39 Tahun 1999 tentang Hak Asasi Manusia',
      'Perubahan Kedua UUD NRI 1945 tahun 2000 yang menambahkan Bab XA (Pasal 28A-28J)',
    ],
    explanation:
      'Penguatan HAM nasional bergerak berjenjang dari kelembagaan (Komnas HAM 1993), ketetapan politik (TAP MPR XVII/MPR/1998), payung undang-undang (UU No. 39 Tahun 1999), hingga konstitusionalisasi dalam Bab XA UUD NRI 1945 (2000).',
  },

  // =========================================================================
  // TOPIK 4: Lambang Negara, Amandemen & Aturan Peralihan (pancasila-088 .. pancasila-100)
  // Distribusi: 4 mcq, 2 true-false, 3 multi-select, 2 matching, 2 ordering
  // =========================================================================

  // --- MCQ (pancasila-088 .. pancasila-091) ---
  {
    id: 'pancasila-088',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan Bab XV UUD NRI 1945 dan UU No. 24 Tahun 2009.',
    prompt:
      'Sebuah perusahaan ritel mencetak logo Bendera Sang Merah Putih dengan tambahan slogan iklan di bagian tengahnya untuk mempromosikan diskon musiman. Sementara itu, di kota lain seseorang sengaja merusak dan merobek lambang Garuda Pancasila dalam sebuah aksi vandalisme. Bagaimana perbedaan sanksi pidana menurut UU No. 24 Tahun 2009 untuk kedua perbuatan tersebut?',
    options: [
      'Keduanya sama-sama hanya dikenai sanksi teguran administratif tanpa ancaman pidana',
      'Memakai bendera untuk iklan atau mencoret-coretnya diancam pidana penjara maks 1 tahun atau denda maks Rp100 juta (Pasal 67), sedangkan menodai atau merusak lambang negara diancam pidana penjara maks 5 tahun atau denda maks Rp500 juta',
      'Memakai bendera untuk iklan dihukum maks 5 tahun penjara, sedangkan merusak Garuda Pancasila hanya didenda administratif',
      'Keduanya dibebaskan dari hukum apabila dilakukan untuk tujuan komersial dalam negeri',
    ],
    correctIndex: 1,
    explanation:
      'UU No. 24 Tahun 2009 membedakan tingkat ancaman pidana: tindakan merusak atau menghina simbol negara secara berat (bendera Pasal 66, Garuda Pancasila) diancam maks 5 tahun atau Rp500 juta, sedangkan penyalahgunaan iklan/coretan bendera (Pasal 67), logo rusak (Pasal 69), atau mengubah nada/komersialisasi lagu kebangsaan (Pasal 70) diancam maks 1 tahun atau Rp100 juta.',
  },
  {
    id: 'pancasila-089',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat berdasarkan ketentuan prosedur Pasal 37 UUD NRI 1945.',
    prompt:
      'Dengan jumlah anggota MPR sebanyak 732 orang, sebuah kelompok anggota ingin mengusulkan perubahan satu pasal UUD NRI 1945. Agar usul dapat diagendakan, sidang sah mengambil keputusan, dan perubahan pasal resmi disahkan sesuai Pasal 37 ayat (1), (3), dan (4), syarat berjenjang yang wajib dipenuhi adalah...',
    options: [
      'Usul oleh minimal 1/3 anggota MPR, sidang dihadiri minimal 2/3 anggota MPR, dan putusan disetujui oleh sekurang-kurangnya lima puluh persen ditambah satu anggota dari seluruh anggota MPR',
      'Usul oleh minimal 1/2 anggota MPR, sidang dihadiri minimal 1/2 anggota MPR, dan putusan disetujui oleh 1/3 anggota yang hadir',
      'Usul oleh Presiden seorang diri, sidang dihadiri seluruh anggota DPR saja, dan putusan disahkan oleh Mahkamah Konstitusi',
      'Usul oleh 1/4 anggota DPD, sidang dihadiri 2/3 anggota MPR, dan putusan disetujui 50% anggota yang hadir saat itu',
    ],
    correctIndex: 0,
    explanation:
      'Sesuai Pasal 37 UUD NRI 1945: usul minimal 1/3 anggota MPR (Ayat 1), tertulis dengan pasal dan alasan (Ayat 2), kuorum sidang minimal 2/3 anggota MPR (Ayat 3), putusan perubahan pasal dilakukan dengan persetujuan sekurang-kurangnya lima puluh persen ditambah satu anggota dari seluruh anggota MPR (Ayat 4), serta bentuk NKRI tidak dapat diubah (Ayat 5).',
  },
  {
    id: 'pancasila-090',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai substansi kronologi Perubahan UUD NRI 1945.',
    prompt:
      'Lahirnya Dewan Perwakilan Daerah (DPD), Komisi Pemilihan Umum (KPU), Komisi Yudisial (KY), Mahkamah Konstitusi (MK), serta penegasan Indonesia sebagai negara hukum dalam Pasal 1 ayat (3) merupakan bagian dari gelombang amandemen...',
    options: [
      'Perubahan Pertama (Oktober 1999)',
      'Perubahan Kedua (18 Agustus 2000)',
      'Perubahan Ketiga (9 November 2001)',
      'Perubahan Keempat (10 Agustus 2002)',
    ],
    correctIndex: 2,
    explanation:
      'Perubahan Ketiga (9 November 2001) menata ulang arsitektur lembaga negara secara besar-besaran: negara hukum Pasal 1 ayat (3), pemilihan Presiden langsung dan pemakzulan, DPD (22C-22D), KPU (22E), BPK (23E-23G), serta MA/KY/MK (24-24C).',
  },
  {
    id: 'pancasila-091',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai fungsi Aturan Peralihan dan Aturan Tambahan.',
    prompt:
      'Ketika UUD NRI 1945 diamandemen pada tahun 2002, lembaga baru seperti Mahkamah Konstitusi belum langsung berdiri pada hari pengesahan. Untuk mencegah timbulnya kekosongan hukum (*rechtsvacuum*) selama masa transisi hingga MK dibentuk paling lambat 17 Agustus 2003, instrumen konstitusi yang berperan langsung adalah...',
    options: [
      'Pembukaan UUD 1945 alinea pertama',
      'Aturan Peralihan sebagai jembatan antara aturan lama dan baru untuk menjamin kepastian hukum masa transisi',
      'Ketentuan pidana dalam UU No. 24 Tahun 2009 tentang lambang negara',
      'Konvensi ketatanegaraan tentang pidato tahunan 16 Agustus',
    ],
    correctIndex: 1,
    explanation:
      'Aturan Peralihan berfungsi menjembatani hukum lama menuju tatanan baru, mencegah kekosongan hukum (*rechtsvacuum*), menjaga kepastian hukum, dan memberikan batas waktu transisi (termasuk tenggat pembentukan MK paling lambat 17 Agustus 2003).',
  },

  // --- TRUE/FALSE (pancasila-092 .. pancasila-093) ---
  {
    id: 'pancasila-092',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai ketentuan Pasal 37 ayat (5) UUD NRI 1945.',
    statement:
      'Apabila seluruh anggota MPR menghadiri sidang dan memberikan suara setuju secara bulat, MPR tetap tidak dapat mengubah ketentuan mengenai bentuk Negara Kesatuan Republik Indonesia (NKRI).',
    correctAnswer: true,
    explanation:
      'Benar. Pasal 37 ayat (5) secara mutlak mengunci bahwa khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan, berapa pun jumlah suara yang mendukung.',
  },
  {
    id: 'pancasila-093',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi pernyataan mengenai makna simbolik Bendera Negara dan Garuda Pancasila.',
    statement:
      'Ukuran resmi Bendera Sang Merah Putih memiliki rasio lebar tiga perempat dari panjangnya, sedangkan jumlah helai bulu pada leher Garuda Pancasila melambangkan tahun kemerdekaan yakni 19 helai.',
    correctAnswer: false,
    explanation:
      'Salah. Rasio resmi Bendera Sang Merah Putih adalah lebar dua pertiga (2/3) dari panjangnya. Pada Garuda Pancasila, jumlah bulu melambangkan 17 Agustus 1945: 17 helai sayap, 8 helai ekor, 19 helai pangkal ekor, dan 45 helai di leher.',
  },

  // --- MULTI-SELECT (pancasila-094 .. pancasila-096) ---
  {
    id: 'pancasila-094',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA faktor yang menjadi alasan utama dilakukannya amandemen UUD 1945.',
    prompt:
      'Mengapa MPR memandang perlu melakukan perubahan terhadap Batang Tubuh UUD 1945 pada era reformasi?',
    options: [
      'Kurangnya mekanisme saling mengawasi dan mengimbangi (*checks and balances*) antarlembaga negara',
      'Kekuasaan Presiden yang terlalu besar dan rentan disalahgunakan tanpa pembatasan masa jabatan tegas',
      'Keinginan mengganti dasar negara Pancasila dan bentuk Negara Kesatuan Republik Indonesia',
      'Banyak pasal yang terlalu luwes dan multitafsir sehingga mudah ditafsirkan sepihak oleh penguasa',
      'Terbatasnya jaminan hak asasi manusia secara eksplisit dalam batang tubuh sebelumnya',
    ],
    correctIndices: [0, 1, 3, 4],
    explanation:
      'Empat alasan utama amandemen adalah lemahnya *checks and balances*, dominasi kekuasaan Presiden, sifat pasal yang multitafsir, serta minimnya jaminan HAM. Pancasila dalam Pembukaan dan bentuk NKRI justru disepakati tetap dipertahankan.',
  },
  {
    id: 'pancasila-095',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih SEMUA prinsip yang termasuk dalam lima Kesepakatan Dasar MPR saat melakukan amandemen UUD NRI 1945.',
    prompt:
      'Agar perubahan konstitusi tetap menjaga jati diri bangsa dan ketertiban naskah hukum, lima kesepakatan dasar apa saja yang disetujui MPR?',
    options: [
      'Tidak mengubah Pembukaan UUD 1945 dan tetap mempertahankan bentuk NKRI',
      'Mempertegas sistem pemerintahan presidensial',
      'Menghapus seluruh naskah asli UUD 1945 lalu menerbitkan konstitusi baru dari nol',
      'Memasukkan hal-hal normatif dalam Penjelasan ke dalam pasal-pasal Batang Tubuh',
      'Melakukan perubahan dengan cara adendum (melampirkan perubahan tanpa menghilangkan naskah asli)',
    ],
    correctIndices: [0, 1, 3, 4],
    explanation:
      'Lima kesepakatan dasar MPR: (1) tidak mengubah Pembukaan, (2) mempertahankan NKRI, (3) mempertegas sistem presidensial, (4) melebur Penjelasan normatif ke pasal-pasal, dan (5) menggunakan sistem adendum sehingga naskah asli tetap utuh secara historis.',
  },
  {
    id: 'pancasila-096',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih SEMUA substansi yang disahkan dalam Perubahan Keempat UUD NRI 1945 (10 Agustus 2002).',
    prompt:
      'Manakah di antara pembaruan konstitusional berikut yang merupakan hasil Perubahan Keempat pada tahun 2002?',
    options: [
      'Susunan keanggotaan MPR terdiri atas DPR dan DPD (Pasal 2 ayat (1)) serta penghapusan DPA',
      'Penambahan Bab XA tentang Hak Asasi Manusia (Pasal 28A-28J)',
      'Keberadaan bank sentral Bank Indonesia dalam Pasal 23D',
      'Prioritas anggaran pendidikan minimal 20% dan kebudayaan (Pasal 31-32) serta perekonomian/kesejahteraan sosial (Pasal 33-34)',
      'Penyempurnaan Pasal 37 beserta Aturan Peralihan dan Aturan Tambahan',
    ],
    correctIndices: [0, 2, 3, 4],
    explanation:
      'Perubahan Keempat (10 Agustus 2002) menuntaskan reformasi konstitusi terkait komposisi MPR, penghapusan DPA, Bank Indonesia, pendidikan dan kesejahteraan sosial, Pasal 37, serta Aturan Peralihan/Tambahan. Bab XA HAM disahkan pada Perubahan Kedua (18 Agustus 2000).',
  },

  // --- MATCHING (pancasila-097 .. pancasila-098) ---
  {
    id: 'pancasila-097',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap pasal Bab XV UUD NRI 1945 di kolom kiri dengan simbol negara dan ketentuannya di kolom kanan.',
    prompt: 'Cocokkan identitas resmi negara menurut Bab XV UUD NRI 1945 dan UU No. 24 Tahun 2009.',
    pairs: [
      {
        left: 'Pasal 35 (Bendera Sang Merah Putih)',
        right: 'Merah berarti keberanian/jasmani, putih berarti kesucian/rohani; rasio lebar 2/3 panjang; dikibarkan matahari terbit hingga terbenam',
      },
      {
        left: 'Pasal 36 (Bahasa Indonesia)',
        right: 'Bahasa resmi negara di tengah lebih dari 700 bahasa daerah; wajib dalam dokumen resmi, pidato kenegaraan, dan pendidikan',
      },
      {
        left: 'Pasal 36A (Garuda Pancasila dan Bhinneka Tunggal Ika)',
        right: 'Semboyan dari kakawin Sutasoma; bulu 17-8-19-45; perisai 5 sila dengan garis khatulistiwa',
      },
      {
        left: 'Pasal 36B (Lagu Indonesia Raya)',
        right: 'Wajib dihormati dengan berdiri tegak sikap hormat; mengubah nada atau mengomersialkan terancam pidana maks 1 tahun / Rp100 juta',
      },
    ],
    explanation:
      'Bab XV UUD NRI 1945 (Pasal 35, 36, 36A, 36B, dan 36C yang mendelegasikan pengaturan ke undang-undang) mengukuhkan simbol pemersatu bangsa yang diatur lebih rinci dalam UU No. 24 Tahun 2009.',
  },
  {
    id: 'pancasila-098',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap tahap Perubahan UUD NRI 1945 di kolom kiri dengan fokus utamanya di kolom kanan.',
    prompt: 'Hubungkan kronologi empat kali amandemen dengan materi inti yang disahkannya.',
    pairs: [
      {
        left: 'Perubahan Pertama (Oktober 1999)',
        right: 'Pembatasan kekuasaan Presiden (maks 2 periode @ 5 tahun), pertimbangan DPR/MA, dan penguatan DPR membentuk UU',
      },
      {
        left: 'Perubahan Kedua (18 Agustus 2000)',
        right: 'Pemda (18), DPR (19/20A), wilayah negara (25A), Bab XA HAM (28A-28J), hankam (30), dan lambang negara (36A-36C)',
      },
      {
        left: 'Perubahan Ketiga (9 November 2001)',
        right: 'Negara hukum (1(3)), pemilu Presiden langsung, pemakzulan, DPD (22C-22D), KPU, BPK, serta MA/KY/MK',
      },
      {
        left: 'Perubahan Keempat (10 Agustus 2002)',
        right: 'MPR=DPR+DPD, hapus DPA, BI (23D), pendidikan 20% dan kesos (31-34), Pasal 37, Aturan Peralihan dan Tambahan',
      },
    ],
    explanation:
      'Memahami fokus tiap gelombang amandemen (1999, 2000, 2001, 2002) menunjukkan rancangan bertahap dari pembatasan eksekutif, jaminan HAM dan otonomi, restrukturisasi lembaga negara, hingga penyempurnaan akhir.',
  },

  // --- ORDERING (pancasila-099 .. pancasila-100) ---
  {
    id: 'pancasila-099',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Urutkan empat tahapan resmi perubahan pasal-pasal UUD NRI 1945 berdasarkan Pasal 37 ayat (1) hingga ayat (4) dari langkah awal (#1) sampai penetapan putusan (#4).',
    prompt: 'Susun prosedur konstitusional amandemen UUD NRI 1945 secara berurutan.',
    items: [
      'Usul perubahan pasal diagendakan apabila diajukan oleh sekurang-kurangnya 1/3 dari jumlah anggota MPR',
      'Usul perubahan diajukan secara tertulis dan menunjukkan dengan jelas bagian yang diusulkan serta alasannya',
      'Sidang MPR untuk mengubah pasal-pasal dihadiri oleh sekurang-kurangnya 2/3 dari jumlah anggota MPR',
      'Putusan perubahan pasal dilakukan dengan persetujuan sekurang-kurangnya lima puluh persen ditambah satu anggota dari seluruh anggota MPR',
    ],
    explanation:
      'Urutan ketat pada Pasal 37 ayat (1)-(4) menjamin amandemen dilakukan secara matang, transparan, dan didukung representasi luas. Ayat (5) melengkapi dengan larangan mutlak mengubah bentuk NKRI.',
  },
  {
    id: 'pancasila-100',
    courseId: 'pancasila',
    topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Urutkan empat gelombang amandemen UUD NRI 1945 dari yang paling awal (#1) hingga yang paling akhir (#4) sesuai waktu pengesahannya.',
    prompt: 'Susun kronologi keempat perubahan UUD NRI 1945 beserta fokus kuncinya.',
    items: [
      'Oktober 1999: membatasi masa jabatan Presiden maksimal 2 periode dan memperkuat peran DPR membentuk UU',
      '18 Agustus 2000: menambahkan Bab XA HAM, otonomi daerah, wilayah negara, hankam, dan identitas nasional',
      '9 November 2001: menegaskan negara hukum, pemilu Presiden langsung, serta membentuk DPD, KPU, KY, dan MK',
      '10 Agustus 2002: menyatukan MPR (DPR+DPD), menghapus DPA, mengatur BI, anggaran pendidikan 20%, serta Aturan Peralihan dan Tambahan',
    ],
    explanation:
      'Kronologi 1999 hingga 2002 mencerminkan transformasi konstitusional Indonesia secara bertahap dan terukur menuju sistem demokrasi presidensial yang menjamin negara hukum serta hak asasi manusia.',
  },
];
