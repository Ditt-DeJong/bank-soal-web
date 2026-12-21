import type { Question } from '../../types/quiz';

export const dtiQuestionsPart2: Question[] = [
  // =========================================================================
  // TOPIK 4: Perangkat Lunak, OS & Jaringan (dti-051 s.d. dti-066, 16 soal)
  // Distribusi: 6 mcq, 1 fill-blank, 4 matching, 3 true-false, 2 multi-select
  // =========================================================================
  {
    id: 'dti-051',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Perangkat lunak yang berfungsi menjadi perantara langsung antara perangkat keras dan program aplikasi, sekaligus mengelola sumber daya komputer, disebut:',
    options: [
      'Application Software',
      'System Software',
      'Software Suite',
      'Off-the-shelf Spreadsheet',
    ],
    correctIndex: 1,
    explanation:
      'System Software (terutama Sistem Operasi dan utilitas) mengelola serta mengendalikan perangkat keras agar Application Software dapat berjalan di atasnya.',
  },
  {
    id: 'dti-052',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Layanan sistem operasi yang memungkinkan komputer menjalankan program berukuran lebih besar daripada kapasitas RAM fisik dengan meminjam sebagian ruang penyimpanan sekunder disebut:',
    options: [
      'Fault Tolerance',
      'Collision Avoidance',
      'Line Access',
      'Virtual Memory',
    ],
    correctIndex: 3,
    explanation:
      'Virtual Memory memetakan sebagian ruang disk sebagai perluasan logis RAM sehingga program berukuran besar atau banyak aplikasi tetap dapat berjalan secara bergantian.',
  },
  {
    id: 'dti-053',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Sebuah perusahaan rintisan membeli paket aplikasi perkantoran siap pakai dari vendor yang sudah tersedia secara luas di pasaran tanpa memesan pembuatan kode khusus. Kategori perangkat lunak ini adalah:',
    options: [
      'Proprietary (custom) software',
      'Firmware pabrik',
      'Off-the-shelf software',
      'Kernel jaringan',
    ],
    correctIndex: 2,
    explanation:
      'Off-the-shelf software adalah perangkat lunak komersial siap pakai yang dapat langsung dibeli dan digunakan, berbeda dengan proprietary/custom software yang dibangun khusus untuk kebutuhan satu organisasi.',
  },
  {
    id: 'dti-054',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Dalam kelompok System Support Program, perangkat lunak yang bertugas melacak tingkat pemakaian CPU, memori, dan antrean I/O secara berkala guna menemukan hambatan kinerja sistem adalah:',
    options: [
      'Performance Monitor',
      'Security Monitor',
      'Software Suite',
      'Network Adapter',
    ],
    correctIndex: 0,
    explanation:
      'Performance Monitor mengukur dan melaporkan penggunaan sumber daya komputer (CPU, RAM, disk) agar administrator dapat mengoptimalkan kinerja, sedangkan Security Monitor memantau akses dan ancaman keamanan.',
  },
  {
    id: 'dti-055',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Pada jaringan komputer, manakah perbedaan utama antara Ethernet dan TCP/IP?',
    options: [
      'Ethernet mengatur alamat situs web, sedangkan TCP/IP mengatur tegangan kabel tembaga',
      'Ethernet adalah protokol/teknologi jaringan lokal (seperti 10 Base-T atau Gigabit) pada lapisan akses media, sedangkan TCP/IP adalah rangkaian protokol pengiriman paket dan pengalamatan antarjaringan',
      'Ethernet hanya bekerja di internet publik, sedangkan TCP/IP hanya bekerja di komputer tunggal',
      'Ethernet adalah sistem operasi server, sedangkan TCP/IP adalah aplikasi spreadsheet',
    ],
    correctIndex: 1,
    explanation:
      'Ethernet (misalnya 10 Base-T, Gigabit Ethernet) menangani komunikasi bingkai data di jaringan lokal (LAN), sedangkan TCP/IP mengatur pengalamatan logis, perutean, dan keandalan transmisi paket antarjaringan.',
  },
  {
    id: 'dti-056',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Konsep Open System dan Open Source dalam ekosistem perangkat lunak memiliki fokus berbeda namun saling mendukung. Pernyataan manakah yang paling tepat?',
    options: [
      'Open System menekankan standar terbuka agar sistem/perangkat berbeda dapat saling terhubung (interoperabilitas), sedangkan Open Source merujuk pada keterbukaan kode sumber yang boleh dipelajari, dimodifikasi, dan dibagikan sesuai lisensi',
      'Open System berarti perangkat lunak bebas lisensi, sedangkan Open Source melarang modifikasi kode',
      'Open System hanya berlaku untuk perangkat keras optik, sedangkan Open Source hanya berlaku untuk dokumen teks',
      'Keduanya mewajibkan perusahaan membuka seluruh rahasia dagang keuangan kepada publik',
    ],
    correctIndex: 0,
    explanation:
      'Open System berfokus pada kompatibilitas dan interoperabilitas berbasis standar industri terbuka. Open Source berfokus pada ketersediaan kode sumber program untuk diaudit, dikembangkan, dan didistribusikan kembali menurut ketentuan lisensinya.',
  },
  {
    id: 'dti-057',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah setiap kotak dengan istilah singkat bahasa Inggris yang tepat.',
    prompt:
      'Dalam komunikasi jaringan lokal, dua fungsi utama protokol pengendalian akses saluran adalah mengatur kapan sebuah perangkat boleh mengakses media kabel yang disebut ________, dan mencegah atau mengurangi tabrakan paket data saat dua node mengirim serentak yang disebut ________.',
    blanks: [
      {
        label: 'Fungsi pengaturan hak akses media',
        placeholder: 'Mis. Line Access',
        acceptedAnswers: ['Line Access', 'line access'],
        mode: 'text',
      },
      {
        label: 'Fungsi penghindaran tabrakan paket',
        placeholder: 'Mis. Collision Avoidance',
        acceptedAnswers: ['Collision Avoidance', 'collision avoidance'],
        mode: 'text',
      },
    ],
    explanation:
      'Dua fungsi pokok protokol akses saluran adalah Line Access (mengatur giliran akses saluran transmisi) dan Collision Avoidance (mencegah benturan dua frame data pada media yang sama).',
  },
  {
    id: 'dti-058',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap layanan utama Sistem Operasi di kiri dengan fungsinya di kanan.',
    prompt: 'Jodohkan layanan System Control Program (OS) berikut:',
    pairs: [
      { left: 'Proses Manajemen', right: 'Menjadwalkan dan mengalokasikan waktu CPU bagi banyak proses/task' },
      { left: 'Virtual Memori', right: 'Menggunakan ruang disk sebagai perluasan logis dari RAM fisik' },
      { left: 'Manajemen File & Security', right: 'Mengatur struktur direktori serta hak baca/tulis pengguna pada file' },
      { left: 'Fault Tolerance', right: 'Mempertahankan sistem tetap berjalan saat terjadi kegagalan komponen' },
    ],
    explanation:
      'Selain antarmuka pengguna (GUI), keempat layanan inti OS tersebut memastikan multitasking stabil, memori cukup, file aman, dan sistem tahan gangguan.',
  },
  {
    id: 'dti-059',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap contoh program pendukung sistem di kiri dengan perannya di kanan.',
    prompt: 'Jodohkan komponen System Support Program dan perangkat lunak jaringan berikut:',
    pairs: [
      { left: 'Utility Program', right: 'Alat bantu pemeliharaan rutin seperti kompresi file dan defragmentasi' },
      { left: 'Security Monitor', right: 'Memantau aktivitas login, hak akses, dan percobaan gangguan sistem' },
      { left: 'NOS (Network OS)', right: 'Sistem operasi yang mengelola server, berbagi file, dan sumber daya jaringan' },
      { left: 'Software Suite', right: 'Kumpulan aplikasi perkantoran terintegrasi dalam satu paket penjualan' },
    ],
    explanation:
      'Utility, Performance Monitor, dan Security Monitor masuk dalam System Support Program; NOS mengelola operasi jaringan; Software Suite memaketkan beberapa aplikasi produktivitas yang saling kompatibel.',
  },
  {
    id: 'dti-060',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap organisasi standar komunikasi di kiri dengan fokus standarisasinya di kanan.',
    prompt: 'Jodohkan organisasi standar telekomunikasi dan jaringan internasional berikut:',
    pairs: [
      { left: 'EIA', right: 'Standar antarmuka kelistrikan dan kabel perangkat elektronik (mis. RS-232)' },
      { left: 'CCITT (kini ITU-T)', right: 'Standar internasional telekomunikasi, telepon, dan transmisi data publik' },
      { left: 'ISO', right: 'Standar internasional lintas industri termasuk model referensi OSI 7 lapis' },
      { left: 'IEEE', right: 'Standar teknis jaringan lokal termasuk keluarga Ethernet (802.3)' },
    ],
    explanation:
      'EIA berfokus pada standar elektronik/kabel, CCITT (sekarang ITU-T) pada telekomunikasi global, ISO pada standar internasional termasuk model OSI, dan IEEE pada spesifikasi LAN seperti Ethernet.',
  },
  {
    id: 'dti-061',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan istilah pengelolaan lisensi perangkat lunak di kiri dengan maknanya di kanan.',
    prompt: 'Jodohkan konsep bisnis perangkat lunak berikut:',
    pairs: [
      { left: 'Licensing', right: 'Hak legal penggunaan perangkat lunak sesuai ketentuan jumlah pengguna/mesin' },
      { left: 'Upgrade', right: 'Pembaruan ke versi mayor terbaru untuk menambah fitur dan dukungan' },
      { left: 'Proprietary Software', right: 'Aplikasi berhak milik yang dibuat khusus atau kodenya tertutup bagi pembeli' },
      { left: 'GUI', right: 'Antarmuka grafis berbasis jendela, ikon, dan menu yang mudah dipahami' },
    ],
    explanation:
      'Pemahaman lisensi, skema upgrade, perbedaan proprietary vs off-the-shelf, serta antarmuka GUI penting dalam tata kelola TI organisasi.',
  },
  {
    id: 'dti-062',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi fungsi antarmuka pengguna (GUI) pada sistem operasi.',
    statement:
      'Graphical User Interface (GUI) menggantikan kebutuhan mengetik seluruh perintah berbasis teks dengan elemen visual seperti ikon, jendela, dan menu sehingga mempercepat pembelajaran pengguna baru.',
    correctAnswer: true,
    explanation:
      'Benar. GUI menjadi salah satu layanan utama sistem operasi modern yang memudahkan interaksi manusia dengan komputer secara intuitif dibanding antarmuka baris perintah murni.',
  },
  {
    id: 'dti-063',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi peran Network Operating System (NOS).',
    statement:
      'Network Operating System (NOS) hanya diperlukan untuk menjalankan aplikasi kalkulator lokal dan tidak berperan dalam autentikasi pengguna jaringan maupun berbagi printer antarkomputer.',
    correctAnswer: false,
    explanation:
      'Salah. NOS justru dirancang untuk mengoordinasikan sumber daya bersama di jaringan, seperti file server, printer jaringan, layanan direktori, serta autentikasi hak akses pengguna.',
  },
  {
    id: 'dti-064',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi perbandingan kecepatan teknologi Ethernet.',
    statement:
      'Standar 10 Base-T Ethernet menyediakan laju transmisi nominal 10 Mbps melalui kabel twisted pair, sedangkan Gigabit Ethernet meningkatkan kapasitas tersebut hingga 1.000 Mbps (1 Gbps).',
    correctAnswer: true,
    explanation:
      'Benar. Angka 10 pada 10 Base-T menunjukkan kecepatan 10 Mbps (baseband, twisted pair), sementara Gigabit Ethernet bekerja pada 1 Gbps (100 kali lebih cepat).',
  },
  {
    id: 'dti-065',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk lima layanan inti Sistem Operasi (System Control Program)?',
    options: [
      'Desain brosur cetak fisik',
      'Manajemen proses (process management)',
      'Memori virtual (virtual memory)',
      'Manajemen file dan keamanan (file management & security)',
      'Toleransi kesalahan (fault tolerance) dan antarmuka GUI',
    ],
    correctIndices: [1, 2, 3, 4],
    explanation:
      'Lima layanan utama OS meliputi manajemen proses, virtual memory, manajemen file & keamanan, fault tolerance, dan antarmuka pengguna (GUI).',
  },
  {
    id: 'dti-066',
    courseId: 'dti',
    topic: 'Perangkat Lunak, OS & Jaringan',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk contoh System Support Program?',
    options: [
      'Utility Program (kompresi, backup, perawatan disk)',
      'Performance Monitor',
      'Security Monitor',
      'Aplikasi pengolah presentasi untuk rapat penjualan',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'System Support Program terdiri atas Utility Program, Performance Monitor, dan Security Monitor. Aplikasi pengolah presentasi termasuk Application Software.',
  },

  // =========================================================================
  // TOPIK 5: Keamanan Sistem Informasi (dti-067 s.d. dti-083, 17 soal)
  // Distribusi: 5 mcq, 2 fill-blank, 3 matching, 3 true-false, 4 multi-select
  // =========================================================================
  {
    id: 'dti-067',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Ketika seorang penyerang berhasil mengubah nominal tagihan di basis data transaksi tanpa izin, aspek CIA Triad manakah yang terutama dilanggar?',
    options: ['Confidentiality', 'Integrity', 'Availability', 'Scalability'],
    correctIndex: 1,
    explanation:
      'Integrity menjamin data akurat, utuh, dan tidak diubah secara tidak sah. Perubahan nilai transaksi secara ilegal melanggar aspek Integrity.',
  },
  {
    id: 'dti-068',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Pada model risiko keamanan informasi, bagaimana hubungan antara Threat (ancaman), Vulnerability (kerentanan), dan Risk (risiko)?',
    options: [
      'Risk muncul ketika Threat mengeksploitasi Vulnerability yang ada pada aset',
      'Risk hanya muncul jika tidak ada aset sama sekali di dalam sistem',
      'Vulnerability adalah upaya pertahanan yang menghapus Threat secara otomatis',
      'Threat dan Vulnerability selalu saling meniadakan sehingga risiko bernilai nol',
    ],
    correctIndex: 0,
    explanation:
      'Model risiko menyatakan bahwa pertemuan antara Threat (ancaman) dan Vulnerability (celah kerentanan) pada suatu aset menciptakan Risk (risiko keamanan).',
  },
  {
    id: 'dti-069',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Prinsip arsitektur Zero Trust Security berbeda tajam dari model keamanan perimeter klasik karena menerapkan semboyan operasional:',
    options: [
      '"Trust everyone inside the office LAN"',
      '"Backup once a year, delete logs daily"',
      '"Disable encryption for internal speed"',
      '"Never trust, always verify"',
    ],
    correctIndex: 3,
    explanation:
      'Zero Trust tidak lagi menganggap lalu lintas di dalam jaringan internal otomatis aman. Setiap pengguna, perangkat, dan permintaan akses harus selalu diverifikasi ("Never trust, always verify").',
  },
  {
    id: 'dti-070',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Dalam arsitektur Defense in Depth lima lapis, urutan lapisan perlindungan yang tepat dari bagian terluar menuju aset paling inti adalah:',
    options: [
      'Data -> Aplikasi -> Host -> Jaringan -> Fisik',
      'Fisik -> Jaringan -> Host -> Aplikasi -> Data',
      'Aplikasi -> Fisik -> Data -> Jaringan -> Host',
      'Host -> Fisik -> Aplikasi -> Jaringan -> Data',
    ],
    correctIndex: 1,
    explanation:
      'Defense in Depth menyusun pertahanan berlapis dari luar ke dalam: Fisik, Jaringan, Host (perangkat/server), Aplikasi, hingga lapisan paling dalam yaitu Data.',
  },
  {
    id: 'dti-071',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Sebuah tim keuangan ingin memastikan: (1) file cadangan laporan keuangan yang tersimpan di disk tidak terbaca pencuri, (2) komunikasi browser ke server aman saat transmisi, dan (3) file yang diunduh tidak berubah satu bit pun. Kombinasi standar kriptografi yang tepat secara berurutan adalah:',
    options: [
      'SHA-256, AES-256, TLS 1.3',
      'DMZ, RBAC, MFA',
      'TLS 1.3 (at rest), SHA-256 (in transit), AES-256 (backup media)',
      'AES-256 (at rest), TLS 1.3 (in transit), SHA-256 (hashing integritas)',
    ],
    correctIndex: 3,
    explanation:
      'AES-256 lazim dipakai untuk enkripsi data tersimpan (data at rest), TLS 1.3 mengamankan jalur transmisi (data in transit), dan fungsi hash SHA-256 memverifikasi keutuhan/integritas data.',
  },
  {
    id: 'dti-072',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah setiap kotak dengan angka yang tepat sesuai konteks data nasional.',
    prompt:
      'Berdasarkan konteks lanskap ancaman siber nasional dalam materi kuliah, laporan BSSN 2025 mencatat sekitar ________ miliar anomali lalu lintas siber, dengan estimasi kerugian kejahatan siber mencapai sekitar Rp ________ triliun per tahun.',
    blanks: [
      {
        label: 'Anomali siber BSSN 2025 (miliar)',
        placeholder: 'Mis. 5,5',
        suffix: 'miliar',
        acceptedAnswers: ['5,5', '5.5'],
        mode: 'number',
      },
      {
        label: 'Estimasi kerugian per tahun (Rp triliun)',
        placeholder: 'Mis. 18',
        prefix: 'Rp',
        suffix: 'triliun/th',
        acceptedAnswers: ['18'],
        mode: 'number',
      },
    ],
    explanation:
      'Materi menyoroti tingginya urgensi keamanan informasi melalui catatan BSSN 2025 sebanyak 5,5 miliar anomali trafik serta estimasi kerugian ekonomi sekitar Rp 18 triliun per tahun.',
  },
  {
    id: 'dti-073',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah aturan angka untuk strategi pencadangan Backup 3-2-1.',
    prompt:
      'Strategi Backup 3-2-1 mewajibkan organisasi menyimpan minimal ________ salinan data, pada ________ jenis media penyimpanan yang berbeda, dengan minimal ________ salinan berada di lokasi terpisah (offsite).',
    blanks: [
      {
        label: 'Jumlah total salinan',
        acceptedAnswers: ['3'],
        mode: 'number',
      },
      {
        label: 'Jumlah jenis media berbeda',
        acceptedAnswers: ['2'],
        mode: 'number',
      },
      {
        label: 'Jumlah salinan offsite',
        acceptedAnswers: ['1'],
        mode: 'number',
      },
    ],
    explanation:
      'Backup 3-2-1: 3 salinan data (1 utama + 2 cadangan), 2 jenis media berbeda (misalnya disk dan pita/cloud), serta 1 salinan di luar lokasi fisik utama (offsite) untuk ketahanan bencana.',
  },
  {
    id: 'dti-074',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap jenis kontrol keamanan di kiri dengan contoh tindakannya di kanan.',
    prompt: 'Jodohkan tiga kategori kontrol keamanan beserta mekanisme manajemen identitas berikut:',
    pairs: [
      { left: 'Kontrol Preventif', right: 'Firewall, enkripsi, dan penerapan MFA untuk mencegah insiden terjadi' },
      { left: 'Kontrol Detektif', right: 'SIEM, IDS, dan audit log untuk mengenali aktivitas mencurigakan' },
      { left: 'Kontrol Korektif', right: 'Pemulihan data dari backup dan patching setelah insiden terdeteksi' },
      { left: 'Least Privilege', right: 'Memberikan hak akses minimum sesuai kebutuhan tugas masing-masing peran' },
    ],
    explanation:
      'Kontrol Preventif mencegah serangan, Detektif mengidentifikasi insiden yang sedang/telah terjadi, Korektif memulihkan sistem, dan Least Privilege membatasi ruang gerak bila kredensial diretas.',
  },
  {
    id: 'dti-075',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap istilah teknis pengamanan sistem di kiri dengan fungsinya di kanan.',
    prompt: 'Jodohkan istilah IAM, jaringan aman, dan regulasi keamanan informasi berikut:',
    pairs: [
      { left: 'DMZ (Demilitarized Zone)', right: 'Zona jaringan penyangga yang memisahkan server publik dari jaringan internal' },
      { left: 'Hardening & Patching', right: 'Menonaktifkan layanan tidak perlu dan menutup celah perangkat lunak rutin' },
      { left: 'RBAC', right: 'Pemberian hak akses sistem berdasarkan peran jabatan pengguna' },
      { left: 'ISO 27001', right: 'Standar internasional Sistem Manajemen Keamanan Informasi (SMKI)' },
    ],
    explanation:
      'DMZ mengisolasi layanan publik, Hardening/Patching mempersempit permukaan serangan, RBAC menyederhanakan kontrol akses berbasis peran, dan ISO 27001 menjadi acuan tata kelola keamanan informasi.',
  },
  {
    id: 'dti-076',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap tahap siklus respons insiden SOC di kiri dengan aktivitasnya di kanan.',
    prompt: 'Jodohkan alur kerja Security Operations Center (SOC) berikut:',
    pairs: [
      { left: '1. Deteksi (SIEM)', right: 'Mengumpulkan dan mengorelasikan log untuk mendeteksi anomali sedini mungkin' },
      { left: '2. Isolasi (Containment)', right: 'Memutus host terinfeksi dari jaringan agar ancaman tidak menyebar' },
      { left: '3. Pemulihan (Recovery)', right: 'Mengembalikan sistem bersih dari backup terverifikasi dan menutup celah' },
      { left: '4. Evaluasi (Post-Incident)', right: 'Menganalisis akar masalah dan memperbarui kontrol agar tidak terulang' },
    ],
    explanation:
      'Siklus penanganan insiden SOC berjalan berurutan dari pemantauan/deteksi melalui SIEM, isolasi ancaman, pemulihan operasional, hingga evaluasi pembelajaran.',
  },
  {
    id: 'dti-077',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi kepatuhan perlindungan data pribadi di Indonesia.',
    statement:
      'UU PDP (Undang-Undang Pelindungan Data Pribadi) mewajibkan pengendali data menjaga keamanan serta kerahasiaan data pribadi pengguna dan memberi landasan hukum atas sanksi kebocoran data.',
    correctAnswer: true,
    explanation:
      'Benar. UU PDP mengatur kewajiban pengendali dan pemroses data dalam melindungi data pribadi subjek data serta menetapkan sanksi administratif maupun pidana atas pelanggarannya.',
  },
  {
    id: 'dti-078',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi perbedaan enkripsi simetris dan fungsi hash.',
    statement:
      'Fungsi hash SHA-256 dirancang agar dapat didekripsi kembali dengan kunci rahasia menjadi teks asli apabila pengguna ingin membaca ulang dokumen.',
    correctAnswer: false,
    explanation:
      'Salah. SHA-256 adalah fungsi hash satu arah (one-way) untuk menghasilkan sidik jari digital integritas data. Prosesnya tidak dapat dibalik/didekripsi menjadi teks asli, berbeda dari enkripsi AES-256.',
  },
  {
    id: 'dti-079',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi aspek Availability pada serangan DDoS.',
    statement:
      'Serangan DDoS (Distributed Denial of Service) yang membanjiri server hingga tidak dapat diakses oleh pengguna sah terutama mengancam pilar Availability dalam CIA Triad.',
    correctAnswer: true,
    explanation:
      'Benar. Availability menjamin sistem dan data tersedia saat dibutuhkan oleh pihak yang berwenang. Kelumpuhan layanan akibat DDoS langsung merusak aspek ini.',
  },
  {
    id: 'dti-080',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk pilar utama CIA Triad dan praktik IAM (Identity & Access Management)?',
    options: [
      'Confidentiality, Integrity, dan Availability',
      'Multi-Factor Authentication (MFA)',
      'Berbagi satu kata sandi admin untuk seluruh karyawan',
      'Role-Based Access Control (RBAC)',
      'Prinsip Least Privilege dan Audit Kredensial',
    ],
    correctIndices: [0, 1, 3, 4],
    explanation:
      'CIA Triad meliputi Confidentiality, Integrity, Availability. Praktik IAM yang baik meliputi MFA, RBAC, Least Privilege, serta audit kredensial berkala. Berbagi akun admin sangat melanggar akuntabilitas dan keamanan.',
  },
  {
    id: 'dti-081',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk empat domain aset yang perlu dilindungi dalam keamanan sistem informasi organisasi?',
    options: [
      'Ramalan cuaca harian publik',
      'Perangkat keras (hardware) dan infrastruktur',
      'Perangkat lunak (software) dan aplikasi',
      'Data dan informasi organisasi',
      'Sumber daya manusia (people) serta proses',
    ],
    correctIndices: [1, 2, 3, 4],
    explanation:
      'Empat domain aset dalam perlindungan keamanan SI mencakup perangkat keras/infrastruktur, perangkat lunak, data/informasi, serta manusia/proses operasional.',
  },
  {
    id: 'dti-082',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Pernyataan manakah yang tepat menggambarkan perbandingan Perimeter Klasik vs Zero Trust?',
    options: [
      'Perimeter klasik mempercayai perangkat yang sudah berada di dalam jaringan internal',
      'Zero Trust memverifikasi identitas, status perangkat, dan izin pada setiap permintaan akses',
      'Zero Trust mengurangi risiko pergerakan lateral (lateral movement) penyerang di jaringan internal',
      'Zero Trust mengharuskan pencabutan enkripsi di seluruh jalur internal',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Perimeter klasik menganut model "benteng dan parit", sedangkan Zero Trust menerapkan verifikasi berkelanjutan dan mikrosegmentasi untuk menekan pergerakan lateral penyerang.',
  },
  {
    id: 'dti-083',
    courseId: 'dti',
    topic: 'Keamanan Sistem Informasi',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Tindakan manakah yang termasuk praktik Hardening dan pencegahan intrusi yang efektif pada server produksi?',
    options: [
      'Menempatkan layanan publik seperti web server di zona DMZ',
      'Menutup port dan mematikan layanan yang tidak diperlukan',
      'Menerapkan pembaruan keamanan (patching) secara terjadwal',
      'Mengaudit kredensial dan menonaktifkan akun karyawan yang sudah tidak aktif',
      'Membiarkan kata sandi bawaan pabrik pada panel administrasi',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Penempatan layanan di DMZ, penutupan port/layanan tidak terpakai, patching berkala, dan audit kredensial semuanya menurunkan risiko eksploitasi secara signifikan.',
  },

  // =========================================================================
  // TOPIK 6: Big Data, Data Mining & Machine Learning (dti-084 s.d. dti-100, 17 soal)
  // Distribusi: 5 mcq, 4 fill-blank, 3 matching, 2 true-false, 3 multi-select
  // =========================================================================
  {
    id: 'dti-084',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Apa maksud utama dari paradigma pemrosesan *In-Situ* dalam arsitektur Big Data?',
    options: [
      'Memindahkan seluruh petabyte data dari server ke laptop analis sebelum dihitung',
      'Membawa komputasi mendekati lokasi data berada (bring computation to data) untuk meminimalkan perpindahan data besar lewat jaringan',
      'Menghapus data mentah segera setelah satu laporan selesai dicetak',
      'Mengubah seluruh data video menjadi tabel Excel statis',
    ],
    correctIndex: 1,
    explanation:
      'Pada Big Data, memindahkan data raksasa terlalu mahal dan lambat. Paradigma In-Situ mengirim logika komputasi langsung ke node penyimpanan tempat data tersimpan.',
  },
  {
    id: 'dti-085',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Sebuah perusahaan e-commerce membangun model yang tidak hanya memprediksi penurunan penjualan bulan depan, tetapi juga menyarankan kombinasi diskon dan stok terbaik yang harus dipilih untuk memaksimalkan laba. Level analitik ini adalah:',
    options: [
      'Analitik Deskriptif',
      'Analitik Diagnostik',
      'Analitik Prediktif',
      'Analitik Preskriptif',
    ],
    correctIndex: 3,
    explanation:
      'Empat level analitik: Deskriptif (apa yang terjadi), Diagnostik (mengapa terjadi), Prediktif (apa yang mungkin terjadi), dan Preskriptif (tindakan terbaik apa yang harus diambil).',
  },
  {
    id: 'dti-086',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Dalam tahapan pipeline Big Data yang dibahas di kelas, urutan alur yang benar mulai dari pengambilan/aliran data hingga visualisasi interaktif adalah:',
    options: [
      'Apache Zeppelin -> Apache Hive -> Apache Spark -> Apache NiFi',
      'Apache NiFi -> Apache Spark -> Apache Hive -> Apache Zeppelin',
      'Apache Hive -> Apache NiFi -> Apache Zeppelin -> Apache Spark',
      'Apache Spark -> Apache Zeppelin -> Apache NiFi -> Apache Hive',
    ],
    correctIndex: 1,
    explanation:
      'Apache NiFi menangani ingest dan aliran data, Apache Spark melakukan pemrosesan cepat terdistribusi, Apache Hive mengelola kueri/data warehouse di atas HDFS, dan Apache Zeppelin menampilkan visualisasi serta notebook interaktif.',
  },
  {
    id: 'dti-087',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Skala pengukuran data yang memiliki urutan peringkat yang jelas namun jarak antarperingkat tidak selalu sama (contoh: tingkat kepuasan Sangat Kurang, Kurang, Cukup, Puas, Sangat Puas) adalah skala:',
    options: ['Nominal', 'Ordinal', 'Interval', 'Ratio'],
    correctIndex: 1,
    explanation:
      'Skala Nominal hanya label tanpa urutan; Ordinal memiliki urutan peringkat namun selisih tidak seragam; Interval memiliki jarak sama tanpa nol mutlak; Ratio memiliki jarak sama dan nol mutlak.',
  },
  {
    id: 'dti-088',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih satu jawaban yang paling tepat.',
    prompt:
      'Manakah pasangan yang tepat antara peran Data Mining dan paradigma pembelajarannya?',
    options: [
      'Klastering pelanggan tanpa label kelas -> Unsupervised Learning',
      'Klasifikasi email spam berlabel -> Unsupervised Learning',
      'Aturan asosiasi keranjang belanja -> Supervised Regression',
      'Estimasi harga rumah dari data berlabel -> Klastering murni',
    ],
    correctIndex: 0,
    explanation:
      'Klastering (pengelompokan berdasarkan kemiripan fitur tanpa label kelas) merupakan contoh klasik Unsupervised Learning. Sebaliknya, Klasifikasi, Estimasi, dan Forecasting dengan data berlabel termasuk Supervised Learning.',
  },
  {
    id: 'dti-089',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah nilai Support dan Confidence aturan asosiasi berikut dalam persen.',
    prompt:
      'Dari $200$ transaksi supermarket, diketahui $80$ transaksi membeli Roti ($A$), $100$ transaksi membeli Susu ($B$), dan $60$ transaksi membeli Roti sekaligus Susu ($A \\cap B$). Hitunglah nilai $\\text{Support}(A \\to B)$ dan $\\text{Confidence}(A \\to B)$ dalam persen!',
    blanks: [
      {
        label: 'Support(A -> B)',
        placeholder: 'Angka persen',
        suffix: '%',
        acceptedAnswers: ['30', '30%'],
        mode: 'number',
      },
      {
        label: 'Confidence(A -> B)',
        placeholder: 'Angka persen',
        suffix: '%',
        acceptedAnswers: ['75', '75%'],
        mode: 'number',
      },
    ],
    explanation:
      '$\\text{Support}(A \\to B) = \\frac{n(A \\cap B)}{N} = \\frac{60}{200} = 0{,}30 = 30\\%$. Sedangkan $\\text{Confidence}(A \\to B) = \\frac{n(A \\cap B)}{n(A)} = \\frac{60}{80} = 0{,}75 = 75\\%$.',
  },
  {
    id: 'dti-090',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Hitunglah Support, Confidence, dan Lift Ratio aturan asosiasi berikut.',
    prompt:
      'Pada $500$ struk transaksi kedai kopi, $125$ struk memuat Kopi ($A$), $200$ struk memuat Croissant ($B$), dan $75$ struk memuat keduanya ($A \\cap B$). Hitunglah $\\text{Support}(A \\to B)$, $\\text{Confidence}(A \\to B)$, serta $\\text{Lift}(A \\to B)$!',
    blanks: [
      {
        label: 'Support(A -> B)',
        suffix: '%',
        acceptedAnswers: ['15', '15%'],
        mode: 'number',
      },
      {
        label: 'Confidence(A -> B)',
        suffix: '%',
        acceptedAnswers: ['60', '60%'],
        mode: 'number',
      },
      {
        label: 'Lift Ratio',
        acceptedAnswers: ['1.5', '1,5'],
        mode: 'number',
      },
    ],
    explanation:
      '$\\text{Support}(A \\to B) = \\frac{75}{500} = 15\\%$. $\\text{Confidence}(A \\to B) = \\frac{75}{125} = 60\\%$. $\\text{Support}(B) = \\frac{200}{500} = 40\\%$. Maka $\\text{Lift} = \\frac{0{,}60}{0{,}40} = 1{,}5$ (menunjukkan asosiasi positif karena Lift > 1).',
  },
  {
    id: 'dti-091',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah rentang persentase estimasi data tidak terstruktur dari sumber manusia.',
    prompt:
      'Dari tiga sumber utama Big Data (Machine, People, Organization), data yang berasal dari aktivitas manusia (People) seperti teks media sosial, gambar, dan video diperkirakan sekitar ________% hingga ________% berupa data tidak terstruktur (unstructured).',
    blanks: [
      {
        label: 'Batas bawah (%)',
        suffix: '%',
        acceptedAnswers: ['80', '80%'],
        mode: 'number',
      },
      {
        label: 'Batas atas (%)',
        suffix: '%',
        acceptedAnswers: ['90', '90%'],
        mode: 'number',
      },
    ],
    explanation:
      'Mayoritas data hasil interaksi manusia (People), yakni sekitar 80% sampai 90%, berwujud data tidak terstruktur seperti komentar teks, pesan suara, foto, dan video.',
  },
  {
    id: 'dti-092',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung nilai Confidence apabila diketahui jumlah kemunculan itemset.',
    prompt:
      'Diketahui $\\text{Support}(A \\cap B) = 24\\%$ dan $\\text{Support}(A) = 40\\%$ pada sebuah dataset transaksi. Berapakah nilai $\\text{Confidence}(A \\to B)$ dalam persen?',
    blanks: [
      {
        label: 'Confidence(A -> B)',
        suffix: '%',
        acceptedAnswers: ['60', '60%'],
        mode: 'number',
      },
    ],
    explanation:
      '$\\text{Confidence}(A \\to B) = \\frac{\\text{Support}(A \\cap B)}{\\text{Support}(A)} = \\frac{24\\%}{40\\%} = 0{,}60 = 60\\%$.',
  },
  {
    id: 'dti-093',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap dimensi 7V Big Data di kiri dengan maknanya di kanan.',
    prompt: 'Jodohkan karakteristik utama Big Data (5V/7V) berikut:',
    pairs: [
      { left: 'Volume', right: 'Skala ukuran data yang sangat besar hingga TB, PB, bahkan ZB' },
      { left: 'Velocity', right: 'Kecepatan tinggi data dihasilkan, mengalir, dan harus diolah' },
      { left: 'Variety', right: 'Keragaman format data (terstruktur, semi-terstruktur, dan tidak terstruktur)' },
      { left: 'Veracity', right: 'Tingkat keakuratan, konsistensi, dan kepercayaan kualitas data' },
    ],
    explanation:
      'Selain Volume, Velocity, Variety, dan Veracity, tiga dimensi tambahan dalam 7V adalah Value (nilai bisnis), Variability (perubahan makna/pola data), dan Visualization (penyajian hasil yang mudah dipahami).',
  },
  {
    id: 'dti-094',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap peran Data Mining di kiri dengan metrik evaluasi yang tepat di kanan.',
    prompt: 'Jodohkan jenis tugas Data Mining dengan metrik evaluasinya:',
    pairs: [
      { left: 'Estimasi / Forecasting (numerik)', right: 'RMSE, MSE, dan MAPE' },
      { left: 'Klasifikasi (kelas diskrit)', right: 'Confusion Matrix, Akurasi, dan ROC-AUC' },
      { left: 'Klastering (tanpa label)', right: 'Davies-Bouldin Index (DBI) dan Dunn Index' },
      { left: 'Asosiasi (aturan keranjang)', right: 'Support, Confidence, Lift Ratio, dan F-measure' },
    ],
    explanation:
      'Pemilihan metrik evaluasi harus sesuai tugas: galat numerik (RMSE/MSE/MAPE) untuk estimasi/forecasting, Confusion Matrix/ROC-AUC untuk klasifikasi, DBI/Dunn untuk kualitas klaster, serta Lift Ratio untuk asosiasi.',
  },
  {
    id: 'dti-095',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap skala tipe data di kiri dengan contohnya di kanan.',
    prompt: 'Jodohkan empat skala pengukuran tipe data berikut:',
    pairs: [
      { left: 'Nominal', right: 'Kategori tanpa urutan seperti kode warna atau jenis kelamin' },
      { left: 'Ordinal', right: 'Peringkat berurutan seperti tingkat pendidikan atau rating bintang' },
      { left: 'Interval', right: 'Suhu dalam derajat Celsius (selisih sama tanpa nol mutlak)' },
      { left: 'Ratio', right: 'Pendapatan bulanan atau berat badan (memiliki titik nol mutlak)' },
    ],
    explanation:
      'Pembeda utama Interval dan Ratio adalah keberadaan nol mutlak: 0 derajat Celsius tidak berarti ketiadaan panas, sedangkan Rp 0 atau 0 kg berarti benar-benar tidak ada nilai.',
  },
  {
    id: 'dti-096',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi perbedaan antara Data Mining dan Machine Learning.',
    statement:
      'Data Mining berfokus menemukan pola dan pengetahuan bermakna dari himpunan data besar (sering menggunakan bantuan teknik statistik dan algoritma ML), sedangkan Machine Learning berfokus merancang algoritma agar sistem dapat belajar dari data untuk memprediksi atau mengambil keputusan secara otomatis.',
    correctAnswer: true,
    explanation:
      'Benar. Keduanya beririsan erat: Data Mining menekankan penemuan pola/insight historis, sementara Machine Learning menekankan kemampuan model belajar dan menggeneralisasi prediksi pada data baru.',
  },
  {
    id: 'dti-097',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi paradigma Semi-Supervised Learning.',
    statement:
      'Semi-Supervised Learning hanya menggunakan data yang 100% tanpa label dan tidak pernah memanfaatkan data berlabel sedikit pun.',
    correctAnswer: false,
    explanation:
      'Salah. Semi-Supervised Learning menggabungkan sebagian kecil data berlabel dengan sebagian besar data tanpa label untuk meningkatkan performa model ketika pelabelan manual mahal.',
  },
  {
    id: 'dti-098',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang merupakan tiga pilar kemampuan utama seorang Data Scientist?',
    options: [
      'Matematika dan Statistika',
      'Ilmu Komputer dan Pemrograman (Hacking Skills / IT)',
      'Pengetahuan Domain Bisnis (Substantive / Domain Expertise)',
      'Penguasaan perawatan jaringan listrik tegangan tinggi',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Tiga pilar keahlian Data Scientist adalah Matematika/Statistika, Ilmu Komputer/Pemrograman, dan Pemahaman Domain Bisnis (substantive expertise).',
  },
  {
    id: 'dti-099',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah yang termasuk lima peran utama Data Mining?',
    options: [
      'Estimasi (Estimation)',
      'Kompresi audio MP3',
      'Peramalan deret waktu (Forecasting)',
      'Klasifikasi (Classification)',
      'Klastering (Clustering) dan Asosiasi (Association)',
    ],
    correctIndices: [0, 2, 3, 4],
    explanation:
      'Lima peran pokok Data Mining adalah Estimasi, Forecasting, Klasifikasi, Klastering, dan Asosiasi. Kompresi audio merupakan pemrosesan sinyal multimedia.',
  },
  {
    id: 'dti-100',
    courseId: 'dti',
    topic: 'Big Data, Data Mining & Machine Learning',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar (lebih dari satu jawaban).',
    prompt: 'Manakah aktivitas penting yang dilakukan pada tahap persiapan data (data preparation) sebelum pemodelan?',
    options: [
      'Membersihkan nilai kosong (missing values) dan data duplikat',
      'Menangani data derau (noise) serta pencilan (outliers)',
      'Melakukan transformasi atau normalisasi skala fitur numerik',
      'Memilih atribut/fitur yang relevan untuk analisis',
      'Menghapus seluruh atribut target pada kasus klasifikasi',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Persiapan data meliputi pembersihan missing value/duplikat, penanganan outlier, transformasi/normalisasi, dan seleksi fitur agar model bekerja akurat. Menghapus label target justru mencegah Supervised Learning berjalan.',
  },
];
