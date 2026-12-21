import type { Question } from '../../types/quiz';

export const ekonomiQuestionsPart1: Question[] = [
  // =========================================================================
  // BAB 2: Penghitungan Pendapatan Nasional (ekonomi-001 .. ekonomi-025)
  // =========================================================================
  {
    id: 'ekonomi-001',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih satu jawaban yang paling tepat mengenai perbedaan konsep PDB dan PNB.',
    prompt:
      'Dalam penghitungan pendapatan nasional, perbedaan utama antara Produk Domestik Bruto (PDB) dan Produk Nasional Bruto (PNB) terletak pada dasar cakupannya, yaitu:',
    options: [
      'PDB menghitung nilai barang dan jasa yang diproduksi di dalam batas wilayah suatu negara, sedangkan PNB menghitung nilai produksi milik warga negara di dalam maupun luar negeri.',
      'PDB hanya mencakup sektor industri manufaktur, sedangkan PNB mencakup seluruh sektor pertanian dan jasa.',
      'PDB selalu dihitung atas dasar harga tetap, sedangkan PNB selalu dihitung atas dasar harga berlaku.',
      'PDB sudah dikurangi nilai penyusutan barang modal, sedangkan PNB belum dikurangi penyusutan.',
    ],
    correctIndex: 0,
    explanation:
      'PDB (GDP) berorientasi pada batas wilayah geografis (domestik), sehingga mencakup seluruh produksi di dalam negeri baik oleh warga negara sendiri maupun warga negara asing. Sebaliknya, PNB (GNP) berorientasi pada kewarganegaraan, yaitu $PNB = PDB + \\text{Pendapatan Faktor Neto dari Luar Negeri}$.',
  },
  {
    id: 'ekonomi-002',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Hitunglah Produk Domestik Bruto (PDB) berdasarkan pendekatan pengeluaran dari tabel berikut.',
    prompt:
      'Berdasarkan data makroekonomi pada tabel di atas, berapakah besarnya Produk Domestik Bruto (PDB) dengan menggunakan cara pengeluaran?',
    visual: {
      kind: 'table',
      title: 'Komponen Makroekonomi Negara X (dalam Rp triliun)',
      headers: ['Komponen', 'Nilai (Rp triliun)'],
      rows: [
        ['Pengeluaran konsumsi rumah tangga ($C$)', '1.400'],
        ['Investasi bruto sektor swasta ($I$)', '450'],
        ['Pengeluaran konsumsi dan investasi pemerintah ($G$)', '520'],
        ['Ekspor barang dan jasa ($X$)', '380'],
        ['Impor barang dan jasa ($M$)', '310'],
        ['Pajak tak langsung', '150'],
        ['Depresiasi barang modal', '120'],
      ],
    },
    options: ['Rp 2.440 triliun', 'Rp 2.320 triliun', 'Rp 2.590 triliun', 'Rp 3.060 triliun'],
    correctIndex: 0,
    explanation:
      'Dengan pendekatan pengeluaran, PDB dihitung melalui rumus $PDB = C + I + G + (X - M)$. Maka $PDB = 1.400 + 450 + 520 + (380 - 310) = 2.370 + 70 = 2.440$ triliun rupiah. Pajak tak langsung dan depresiasi tidak dimasukkan secara terpisah dalam penjumlahan komponen pengeluaran.',
  },
  {
    id: 'ekonomi-003',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapi perhitungan nilai tambah (value added) pada rantai produksi berikut.',
    prompt:
      'Perhatikan tabel tahapan produksi industri pakaian jadi berikut. Untuk menghindari penghitungan ganda (double counting), hitunglah nilai tambah tahap penenunan kain serta total kontribusi rantai produksi tersebut terhadap PDB.',
    visual: {
      kind: 'table',
      title: 'Rantai Produksi Industri Pakaian Jadi (dalam Rp miliar)',
      headers: ['Tahap Produksi', 'Nilai Output', 'Nilai Bahan Antara', 'Nilai Tambah'],
      rows: [
        ['1. Perkebunan kapas', '200', '0', '200'],
        ['2. Pemintalan benang', '450', '200', '250'],
        ['3. Penenunan kain', '800', '450', '?'],
        ['4. Konveksi pakaian jadi', '1.250', '800', '450'],
      ],
    },
    blanks: [
      {
        label: 'Nilai tambah tahap 3 (penenunan kain)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['350'],
        mode: 'number',
      },
      {
        label: 'Total nilai tambah seluruh rantai produksi',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['1250'],
        mode: 'number',
      },
    ],
    explanation:
      'Nilai tambah pada tahap penenunan kain adalah $\\text{Nilai Output} - \\text{Bahan Antara} = 800 - 450 = 350$ miliar. Total nilai tambah seluruh tahap adalah $200 + 250 + 350 + 450 = 1.250$ miliar rupiah, yang nilainya persis sama dengan nilai barang akhir (pakaian jadi).',
  },
  {
    id: 'ekonomi-004',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih alasan teoretis yang paling tepat mengenai pendekatan produksi.',
    prompt:
      'Mengapa dalam penghitungan pendapatan nasional menggunakan cara produksi (nilai tambah), nilai bahan mentah atau barang antara tidak dijumlahkan secara utuh bersama nilai barang akhir?',
    options: [
      'Untuk menghindari penghitungan ganda (double counting) yang membuat nilai PDB tercatat terlalu besar.',
      'Karena bahan mentah selalu berasal dari sektor luar negeri melalui kegiatan impor.',
      'Karena harga bahan mentah tidak dipengaruhi oleh mekanisme pasar dan inflasi.',
      'Agar nilai Produk Domestik Bruto selalu lebih kecil daripada Produk Nasional Neto.',
    ],
    correctIndex: 0,
    explanation:
      'Nilai barang antara sudah melekat di dalam harga jual barang pada tahap produksi berikutnya. Jika seluruh nilai jual dijumlahkan tanpa mengurangkan bahan antara, terjadi penghitungan ganda (double counting). Karena itu, cara produksi hanya menjumlahkan nilai tambah (value added) tiap sektor.',
  },
  {
    id: 'ekonomi-005',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah nilai PNB dan PNN berdasarkan data pada tabel.',
    prompt:
      'Diketahui data pendapatan suatu negara pada tabel di atas. Tentukan besarnya Produk Nasional Bruto (PNB) dan Produk Nasional Neto (PNN) atas dasar harga pasar.',
    visual: {
      kind: 'table',
      title: 'Data Agregat Pendapatan Negara Y (Rp miliar)',
      headers: ['Pos Data', 'Nilai (Rp miliar)'],
      rows: [
        ['Produk Domestik Bruto (PDB)', '4.800'],
        ['Pendapatan faktor produksi WNA di dalam negeri', '320'],
        ['Pendapatan faktor produksi WNI di luar negeri', '190'],
        ['Penyusutan (Depresiasi) barang modal', '270'],
      ],
    },
    blanks: [
      {
        label: 'Produk Nasional Bruto (PNB)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['4670'],
        mode: 'number',
      },
      {
        label: 'Produk Nasional Neto (PNN)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['4400'],
        mode: 'number',
      },
    ],
    explanation:
      'Pendapatan Faktor Neto dari Luar Negeri (PFNLN) = Pendapatan WNI di LN $-$ Pendapatan WNA di DN $= 190 - 320 = -130$. Maka $PNB = PDB + PFNLN = 4.800 + (-130) = 4.670$ miliar. Selanjutnya, $PNN = PNB - \\text{Depresiasi} = 4.670 - 270 = 4.400$ miliar rupiah.',
  },
  {
    id: 'ekonomi-006',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Hitunglah Pendapatan Nasional (PNN atas dasar biaya faktor) dari data yang diberikan.',
    prompt:
      'Jika Produk Nasional Neto (PNN) atas dasar harga pasar suatu negara adalah Rp 3.500 triliun, pajak tak langsung sebesar Rp 420 triliun, dan subsidi pemerintah sebesar Rp 110 triliun, maka besarnya Pendapatan Nasional (National Income / PNN harga faktor) adalah:',
    options: ['Rp 3.190 triliun', 'Rp 3.810 triliun', 'Rp 2.970 triliun', 'Rp 3.080 triliun'],
    correctIndex: 0,
    explanation:
      'Konversi dari harga pasar ke biaya faktor dilakukan dengan mengurangkan pajak tak langsung dan menambahkan subsidi: $NI = PNN_{\\text{harga pasar}} - \\text{Pajak Tak Langsung} + \\text{Subsidi} = 3.500 - 420 + 110 = 3.190$ triliun rupiah.',
  },
  {
    id: 'ekonomi-007',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Hitung Pendapatan Pribadi (PI) dan Pendapatan Disposebel (Yd) dari tabel berikut.',
    prompt:
      'Berdasarkan komponen penyesuaian pada tabel di atas, hitunglah besarnya Pendapatan Pribadi (Personal Income / PI) dan Pendapatan Disposebel ($Y_d$).',
    visual: {
      kind: 'table',
      title: 'Komponen Konversi NI ke PI dan Yd (dalam Rp miliar)',
      headers: ['Komponen', 'Nilai (Rp miliar)'],
      rows: [
        ['Pendapatan Nasional (NI)', '3.200'],
        ['Pajak keuntungan perusahaan', '180'],
        ['Keuntungan yang tidak dibagikan (laba ditahan)', '140'],
        ['Iuran dana pensiun', '90'],
        ['Bunga pinjaman pemerintah', '70'],
        ['Bunga pinjaman konsumen', '50'],
        ['Pembayaran pindahan (transfer payment)', '110'],
        ['Pajak pendapatan perseorangan', '220'],
      ],
    },
    blanks: [
      {
        label: 'Pendapatan Pribadi (PI)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['3020'],
        mode: 'number',
      },
      {
        label: 'Pendapatan Disposebel (Yd)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['2800'],
        mode: 'number',
      },
    ],
    explanation:
      'Pertama, hitung $PI = NI - (\\text{pajak keuntungan perusahaan} + \\text{keuntungan tak dibagi} + \\text{dana pensiun}) + (\\text{bunga pinjaman pemerintah} + \\text{bunga pinjaman konsumen} + \\text{transfer payment}) = 3.200 - (180 + 140 + 90) + (70 + 50 + 110) = 3.200 - 410 + 230 = 3.020$ miliar. Kedua, $Y_d = PI - \\text{pajak pendapatan perseorangan} = 3.020 - 220 = 2.800$ miliar.',
  },
  {
    id: 'ekonomi-008',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap istilah pendapatan nasional di sisi kiri dengan definisinya di sisi kanan.',
    prompt: 'Jodohkan konsep-konsep dasar penghitungan pendapatan nasional berikut dengan pengertiannya yang tepat:',
    pairs: [
      {
        left: 'Produk Domestik Bruto (PDB)',
        right: 'Nilai barang dan jasa akhir yang dihasilkan dalam batas wilayah suatu negara dalam satu tahun',
      },
      {
        left: 'Produk Nasional Bruto (PNB)',
        right: 'PDB ditambah pendapatan faktor produksi neto yang diterima dari luar negeri',
      },
      {
        left: 'Produk Nasional Neto (PNN)',
        right: 'PNB dikurangi nilai penyusutan (depresiasi) barang modal',
      },
      {
        left: 'Pendapatan Disposebel (Yd)',
        right: 'Pendapatan pribadi yang siap dibelanjakan atau ditabung setelah dikurangi pajak perseorangan',
      },
    ],
    explanation:
      'Setiap tingkatan agregat memiliki cakupan berbeda: PDB berbasis wilayah, PNB berbasis kewarganegaraan, PNN memperhitungkan penyusutan modal, dan $Y_d$ adalah pendapatan bersih yang siap digunakan rumah tangga untuk konsumsi atau tabungan.',
  },
  {
    id: 'ekonomi-009',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Nilaiilah perlakuan pembayaran pindahan (transfer payment) dalam penghitungan PDB pendekatan pengeluaran.',
    statement:
      'Pembayaran pindahan pemerintah seperti bantuan tunai sosial dan pensiun pegawai negeri tidak dimasukkan dalam komponen pengeluaran pemerintah ($G$) saat menghitung PDB, karena tidak mencerminkan balas jasa atas produksi barang atau jasa tahun berjalan.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Pembayaran pindahan (transfer payment) hanya memindahkan daya beli dari pembayar pajak kepada penerima tanpa ada imbalan produksi barang atau jasa baru, sehingga tidak dihitung dalam PDB, namun ditambahkan saat menghitung Pendapatan Pribadi ($PI$).',
  },
  {
    id: 'ekonomi-010',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua komponen yang benar (lebih dari satu jawaban).',
    prompt:
      'Dalam mengonversi Pendapatan Nasional ($NI$) menjadi Pendapatan Pribadi ($PI$) menurut buku teks Sadono Sukirno, komponen manakah yang harus **dikurangkan** dari $NI$?',
    options: [
      'Pajak keuntungan perusahaan',
      'Keuntungan yang tidak dibagikan (laba ditahan)',
      'Iuran dana pensiun dan jaminan sosial',
      'Pembayaran pindahan (transfer payment)',
      'Bunga pinjaman pemerintah kepada masyarakat',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pajak keuntungan perusahaan, laba ditahan, dan iuran dana pensiun merupakan bagian dari Pendapatan Nasional yang tidak diterima langsung oleh rumah tangga sebagai pendapatan tunai, sehingga harus dikurangkan dari $NI$. Sebaliknya, transfer payment dan bunga pinjaman pemerintah justru ditambahkan ke dalam $PI$.',
  },
  {
    id: 'ekonomi-011',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah Pendapatan Nasional dengan cara pendapatan dari tabel berikut.',
    prompt:
      'Berdasarkan tabel balas jasa faktor produksi di atas, hitunglah besarnya Pendapatan Nasional (National Income) menggunakan pendekatan pendapatan (income approach).',
    visual: {
      kind: 'table',
      title: 'Pendapatan Faktor Produksi Negara Z (Rp miliar)',
      headers: ['Jenis Pendapatan / Pos', 'Nilai (Rp miliar)'],
      rows: [
        ['Upah dan gaji pekerja', '1.650'],
        ['Sewa tanah dan bangunan', '280'],
        ['Bunga neto atas modal', '190'],
        ['Keuntungan perusahaan & usaha perorangan', '580'],
        ['Depresiasi barang modal (informasi tambahan)', '200'],
      ],
    },
    blanks: [
      {
        label: 'Pendapatan Nasional (pendekatan pendapatan)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['2700'],
        mode: 'number',
      },
    ],
    explanation:
      'Pendekatan pendapatan menjumlahkan seluruh balas jasa pemilik faktor produksi (sewa, upah, bunga neto, dan keuntungan): $NI = 1.650 + 280 + 190 + 580 = 2.700$ miliar rupiah. Depresiasi tidak dijumlahkan ke dalam pendapatan faktor produksi neto.',
  },
  {
    id: 'ekonomi-012',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Hitung laju pertumbuhan ekonomi riil berdasarkan PDB harga tetap.',
    prompt:
      'PDB atas dasar harga tetap (PDB riil) suatu negara meningkat dari Rp 12.000 triliun pada tahun 2023 menjadi Rp 12.720 triliun pada tahun 2024. Berapakah laju pertumbuhan ekonomi negara tersebut pada tahun 2024?',
    options: ['6,0%', '5,66%', '7,2%', '12,0%'],
    correctIndex: 0,
    explanation:
      'Laju pertumbuhan ekonomi riil dihitung dari perubahan persentase PDB harga tetap: $g = \\frac{PDB_{2024} - PDB_{2023}}{PDB_{2023}} \\times 100\\% = \\frac{12.720 - 12.000}{12.000} \\times 100\\% = \\frac{720}{12.000} \\times 100\\% = 6{,}0\\%$.',
  },
  {
    id: 'ekonomi-013',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah nilai PDB harga tetap (PDB riil) dari data PDB harga berlaku dan indeks harga.',
    prompt:
      'Diketahui PDB atas dasar harga berlaku pada tahun $t$ sebesar Rp 6.600 triliun, sedangkan indeks harga (Deflator PDB, tahun dasar $= 100$) pada tahun tersebut adalah $120$. Hitunglah besarnya PDB atas dasar harga tetap (PDB riil) pada tahun $t$.',
    blanks: [
      {
        label: 'PDB Harga Tetap (Riil)',
        prefix: 'Rp',
        suffix: 'triliun',
        acceptedAnswers: ['5500'],
        mode: 'number',
      },
    ],
    explanation:
      'Untuk mendeflasikan PDB harga berlaku ke harga tahun dasar, digunakan rumus $PDB_{\\text{riil}} = \\frac{100}{\\text{Indeks Harga}} \\times PDB_{\\text{berlaku}} = \\frac{100}{120} \\times 6.600 = 5.500$ triliun rupiah.',
  },
  {
    id: 'ekonomi-014',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Analisis makna kenaikan PDB atas dasar harga berlaku dalam pengukuran pertumbuhan ekonomi.',
    statement:
      'Kenaikan PDB atas dasar harga berlaku sebesar 8% dalam satu tahun selalu berarti bahwa volume fisik barang dan jasa yang diproduksi oleh perekonomian juga naik tepat sebesar 8%.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. PDB atas dasar harga berlaku dipengaruhi baik oleh perubahan volume produksi (kuantitas) maupun oleh perubahan tingkat harga (inflasi). Untuk mengetahui kenaikan volume produksi riil, kita harus menggunakan PDB atas dasar harga tetap (konstan).',
  },
  {
    id: 'ekonomi-015',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan contoh transaksi ekonomi di kiri dengan kategorinya dalam penghitungan pendapatan nasional.',
    prompt: 'Jodohkan setiap pos transaksi berikut dengan klasifikasi yang tepat:',
    pairs: [
      {
        left: 'Pembelian mesin pabrik baru oleh perusahaan manufaktur',
        right: 'Pengeluaran investasi bruto (I)',
      },
      {
        left: 'Gaji guru sekolah negeri dan pembangunan jalan tol negara',
        right: 'Pengeluaran pemerintah (G)',
      },
      {
        left: 'Dividen yang diterima warga negara Indonesia dari saham pabrik di Singapura',
        right: 'Pendapatan faktor produksi dari luar negeri (menambah PNB)',
      },
      {
        left: 'Penjualan mobil bekas pakai tahun 2020 pada tahun 2024',
        right: 'Tidak dimasukkan dalam PDB tahun 2024 (bukan produksi baru)',
      },
    ],
    explanation:
      'Pembelian mesin baru masuk ke investasi ($I$), belanja operasional dan infrastruktur pemerintah masuk $G$, pendapatan faktor WNI di luar negeri menambah PNB, sedangkan jual-beli barang bekas tidak mencerminkan produksi tahun berjalan sehingga tidak masuk PDB.',
  },
  {
    id: 'ekonomi-016',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar mengenai kendala penghitungan pendapatan nasional.',
    prompt:
      'Menurut Sadono Sukirno, kendala dan kelemahan praktis apa saja yang sering dihadapi dalam menghitung pendapatan nasional suatu negara?',
    options: [
      'Kesulitan mengumpulkan data yang akurat dari usaha kecil dan sektor informal',
      'Kesulitan membedakan barang jadi dan barang setengah jadi untuk mencegah penghitungan ganda',
      'Banyak kegiatan ekonomi non-pasar (seperti pekerjaan rumah tangga sendiri) tidak tercatat dalam nilai pasar',
      'Perbaikan kualitas atau mutu barang dari tahun ke tahun sulit tercermin sempurna dalam angka harga',
      'Ekspor barang selalu bernilai nol apabila dibayar menggunakan mata uang asing',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Keempat poin pertama adalah masalah nyata dalam statistik pendapatan nasional (data sektor informal, risiko double counting, kegiatan non-pasar/subsisten, dan perubahan mutu barang). Adapun ekspor yang dibayar valuta asing tetap dicatat dalam PDB setelah dikonversi ke mata uang domestik.',
  },
  {
    id: 'ekonomi-017',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan kegunaan data pendapatan nasional di kiri dengan jenis analisisnya di kanan.',
    prompt: 'Jodohkan fungsi data pendapatan nasional berikut dengan contoh pemanfaatannya:',
    pairs: [
      {
        left: 'Menilai prestasi kegiatan ekonomi dari waktu ke waktu',
        right: 'Membandingkan PDB riil tahun ini dengan tahun-tahun sebelumnya',
      },
      {
        left: 'Menentukan tingkat kemakmuran rata-rata penduduk',
        right: 'Menghitung pendapatan per kapita dengan membagi PDB dengan jumlah penduduk',
      },
      {
        left: 'Melihat struktur perekonomian suatu negara',
        right: 'Mengukur kontribusi sektor pertanian, industri, dan jasa terhadap PDB',
      },
      {
        left: 'Menjadi pedoman perumusan kebijakan ekonomi pemerintah',
        right: 'Merancang anggaran fiskal dan target pertumbuhan ekonomi tahunan',
      },
    ],
    explanation:
      'Data pendapatan nasional digunakan untuk memantau pertumbuhan ekonomi, mengukur pendapatan per kapita, memetakan kontribusi sektoral, serta menjadi landasan perumusan kebijakan makroekonomi.',
  },
  {
    id: 'ekonomi-018',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Hitunglah pendapatan per kapita dalam satuan juta rupiah.',
    prompt:
      'Pada tahun tertentu, PDB riil suatu negara tercatat sebesar Rp 1.800 triliun dan jumlah penduduknya adalah 150 juta jiwa. Berapakah pendapatan per kapita negara tersebut?',
    blanks: [
      {
        label: 'Pendapatan per kapita',
        prefix: 'Rp',
        suffix: 'juta per jiwa',
        acceptedAnswers: ['12'],
        mode: 'number',
      },
    ],
    explanation:
      'Pendapatan per kapita $= \\frac{\\text{PDB}}{\\text{Jumlah Penduduk}} = \\frac{1.800 \\times 10^{12}}{150 \\times 10^{6}} = 12 \\times 10^{6} = \\text{Rp } 12$ juta per jiwa.',
  },
  {
    id: 'ekonomi-019',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi hubungan antara PDB, PNB, dan Pendapatan Faktor Neto dari Luar Negeri.',
    statement:
      'Apabila pendapatan yang diperoleh perusahaan dan tenaga kerja asing di dalam negeri lebih besar daripada pendapatan warga negara kita di luar negeri, maka nilai Produk Nasional Bruto (PNB) akan lebih besar daripada Produk Domestik Bruto (PDB).',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Jika pendapatan faktor produksi asing di dalam negeri lebih besar daripada pendapatan warga negara di luar negeri, maka Pendapatan Faktor Neto dari Luar Negeri bernilai negatif, sehingga $PNB < PDB$.',
  },
  {
    id: 'ekonomi-020',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih semua pernyataan yang tepat (lebih dari satu jawaban).',
    prompt:
      'Manakah pernyataan yang benar mengenai perbedaan dan kegunaan PDB Harga Berlaku serta PDB Harga Tetap (Konstan)?',
    options: [
      'Pada tahun dasar (base year), nilai PDB harga berlaku sama persis dengan nilai PDB harga tetap.',
      'PDB harga tetap digunakan untuk mengukur laju pertumbuhan ekonomi riil dari tahun ke tahun.',
      'Jika terjadi inflasi positif setelah tahun dasar, PDB harga berlaku umumnya lebih tinggi daripada PDB harga tetap.',
      'PDB harga berlaku tidak memerlukan konversi indeks harga dalam penyusunannya karena langsung memakai harga pasar tahun berjalan.',
      'PDB harga tetap selalu bernilai lebih besar daripada PDB harga berlaku selama terjadi inflasi.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Pada tahun dasar, indeks harga bernilai 100 sehingga PDB nominal sama dengan PDB riil. Setelah tahun dasar, jika harga naik (inflasi), PDB harga berlaku menjadi lebih besar daripada PDB harga tetap (sehingga opsi ke-5 salah). Untuk mengukur pertumbuhan output fisik, digunakan PDB harga tetap.',
  },
  {
    id: 'ekonomi-021',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap persamaan konversi agregat pendapatan nasional dengan hasilnya.',
    prompt: 'Jodohkan rumus penyesuaian di sisi kiri dengan konsep pendapatan yang dihasilkan di sisi kanan:',
    pairs: [
      {
        left: '$C + I + G + (X - M)$',
        right: 'Produk Domestik Bruto (PDB) pendekatan pengeluaran',
      },
      {
        left: '$PNB - \\text{Depresiasi}$',
        right: 'Produk Nasional Neto (PNN) atas dasar harga pasar',
      },
      {
        left: '$PNN_{\\text{harga pasar}} - \\text{Pajak Tak Langsung} + \\text{Subsidi}$',
        right: 'Pendapatan Nasional (NI / PNN biaya faktor)',
      },
      {
        left: '$PI - \\text{Pajak Pendapatan Perseorangan}$',
        right: 'Pendapatan Disposebel ($Y_d$)',
      },
    ],
    explanation:
      'Urutan konversi standar dalam makroekonomi adalah PDB pengeluaran $\\rightarrow$ PNB (tambah faktor neto LN) $\\rightarrow$ PNN harga pasar (kurangi depresiasi) $\\rightarrow$ NI (kurangi pajak tak langsung, tambah subsidi) $\\rightarrow$ PI $\\rightarrow$ $Y_d$.',
  },
  {
    id: 'ekonomi-022',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Analisis pengaruh pertumbuhan PDB nominal, inflasi, dan pertumbuhan penduduk terhadap kemakmuran.',
    prompt:
      'Dalam satu tahun, PDB harga berlaku suatu negara tumbuh sebesar $10\\%$, sementara tingkat inflasi (kenaikan indeks harga) tercatat $6\\%$ dan laju pertambahan penduduk adalah $4\\%$. Kesimpulan paling tepat mengenai perkembangan kemakmuran ekonomi riil per kapita pada tahun tersebut adalah:',
    options: [
      'Pendapatan riil per kapita cenderung stagnan atau sedikit menurun, karena pertumbuhan output riil ($\\approx 3{,}77\\%$) hampir seluruhnya terserap oleh pertumbuhan penduduk ($4\\%$).',
      'Kemakmuran riil penduduk melonjak sebesar $10\\%$ karena seluruh kenaikan PDB mencerminkan barang baru.',
      'Pendapatan riil per kapita pasti naik sebesar $6\\%$ karena inflasi meningkatkan daya beli masyarakat.',
      'Pendapatan riil per kapita turun drastis sebesar $10\\%$ akibat tingginya laju pertumbuhan penduduk.',
    ],
    correctIndex: 0,
    explanation:
      'Laju pertumbuhan PDB riil dapat didekati dengan $\\frac{1{,}10}{1{,}06} - 1 \\approx 3{,}77\\%$ (atau aproksimasi $10\\% - 6\\% = 4\\%$). Karena pertumbuhan penduduk sebesar $4\\%$, kenaikan output riil terbagi oleh pertambahan jumlah penduduk sehingga pendapatan riil per kapita praktis stagnan atau turun tipis.',
  },
  {
    id: 'ekonomi-023',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Tentukan besarnya subsidi pemerintah berdasarkan tabel data pendapatan nasional berikut.',
    prompt:
      'Diketahui data agregat suatu perekonomian pada tabel di atas. Hitunglah besarnya subsidi yang diberikan pemerintah pada tahun tersebut.',
    visual: {
      kind: 'table',
      title: 'Data Agregat Nasional Negara W (Rp miliar)',
      headers: ['Komponen', 'Nilai (Rp miliar)'],
      rows: [
        ['Produk Nasional Bruto (PNB)', '5.200'],
        ['Depresiasi (Penyusutan)', '350'],
        ['Pajak Tak Langsung', '410'],
        ['Pendapatan Nasional (NI / PNN biaya faktor)', '4.560'],
      ],
    },
    blanks: [
      {
        label: 'Besarnya Subsidi Pemerintah',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['120'],
        mode: 'number',
      },
    ],
    explanation:
      'Pertama hitung $PNN_{\\text{harga pasar}} = PNB - \\text{Depresiasi} = 5.200 - 350 = 4.850$ miliar. Gunakan hubungan $NI = PNN_{\\text{harga pasar}} - \\text{Pajak Tak Langsung} + \\text{Subsidi} \\Rightarrow 4.560 = 4.850 - 410 + \\text{Subsidi} \\Rightarrow 4.560 = 4.440 + \\text{Subsidi}$, sehingga $\\text{Subsidi} = 120$ miliar rupiah.',
  },
  {
    id: 'ekonomi-024',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Nilaiilah cakupan kegiatan ekonomi rumah tangga non-pasar dalam statistik PDB.',
    statement:
      'Jasa pekerjaan rumah tangga yang dilakukan sendiri untuk keluarga (seperti memasak atau mengasuh anak sendiri) tanpa transaksi pasar pada umumnya tidak masuk dalam perhitungan PDB resmi.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Karena tidak melalui transaksi pasar dan tidak memiliki harga jual yang tercatat, kegiatan produksi maupun jasa rumah tangga untuk dikonsumsi sendiri umumnya luput dari pencatatan PDB resmi.',
  },
  {
    id: 'ekonomi-025',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua komponen yang termasuk dalam rumus pendekatan pengeluaran.',
    prompt:
      'Komponen pengeluaran manakah yang dijumlahkan secara langsung dalam rumus PDB pendekatan pengeluaran $PDB = C + I + G + (X - M)$?',
    options: [
      'Pengeluaran konsumsi rumah tangga untuk barang dan jasa akhir ($C$)',
      'Pembentukan modal tetap bruto dan perubahan persediaan oleh sektor perusahaan ($I$)',
      'Belanja pemerintah untuk barang dan jasa operasional maupun infrastruktur ($G$)',
      'Nilai ekspor neto, yaitu selisih antara ekspor dan impor ($X - M$)',
      'Pembayaran pajak penghasilan oleh pekerja rumah tangga',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Pendekatan pengeluaran menjumlahkan konsumsi rumah tangga ($C$), investasi swasta bruto ($I$), pengeluaran pemerintah atas barang/jasa ($G$), dan ekspor neto ($X - M$). Pajak penghasilan bukan komponen pengeluaran agregat.',
  },

  // =========================================================================
  // BAB 4: Keseimbangan Ekonomi 2 Sektor (ekonomi-026 .. ekonomi-050)
  // =========================================================================
  {
    id: 'ekonomi-026',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih jawaban yang tepat mengenai hubungan Y dan Yd pada model 2 sektor.',
    prompt:
      'Dalam model analisis keseimbangan perekonomian 2 sektor (hanya terdiri atas sektor rumah tangga dan sektor perusahaan), mengapa pendapatan nasional ($Y$) nilainya sama persis dengan pendapatan disposebel ($Y_d$)?',
    options: [
      'Karena diasumsikan tidak ada sektor pemerintah yang memungut pajak maupun memberikan pembayaran pindahan.',
      'Karena seluruh tabungan rumah tangga langsung dibagikan sebagai upah.',
      'Karena investasi perusahaan selalu bernilai nol pada saat keseimbangan.',
      'Karena ekspor selalu sama dengan impor sehingga pendapatan bersih tidak berubah.',
    ],
    correctIndex: 0,
    explanation:
      'Pada perekonomian 2 sektor, belum ada campur tangan pemerintah (tidak ada pajak $T$ maupun transfer payment) dan seluruh pendapatan faktor produksi mengalir penuh ke rumah tangga, sehingga $Y = Y_d = C + S$.',
  },
  {
    id: 'ekonomi-027',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Lengkapi perhitungan MPC dan nilai tabungan pada tabel skedul konsumsi berikut.',
    prompt:
      'Perhatikan tabel skedul konsumsi dan tabungan rumah tangga di atas. Hitunglah nilai kecenderungan mengonsumsi marjinal ($MPC$) dan besarnya tabungan ($S$) ketika pendapatan disposebel $Y_d = 1.200$.',
    visual: {
      kind: 'table',
      title: 'Skedul Konsumsi dan Tabungan (dalam Rp miliar)',
      headers: ['Pendapatan Disposebel ($Y_d$)', 'Konsumsi ($C$)', 'Tabungan ($S$)'],
      rows: [
        ['0', '150', '-150'],
        ['400', '450', '-50'],
        ['800', '750', '50'],
        ['1.200', '1.050', '?'],
      ],
    },
    blanks: [
      {
        label: 'Nilai MPC',
        acceptedAnswers: ['0.75', '0,75'],
        mode: 'number',
      },
      {
        label: 'Tabungan (S) saat Yd = 1.200',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['150'],
        mode: 'number',
      },
    ],
    explanation:
      'Nilai $MPC = \\frac{\\Delta C}{\\Delta Y_d} = \\frac{750 - 450}{800 - 400} = \\frac{300}{400} = 0{,}75$. Pada saat $Y_d = 1.200$ dan $C = 1.050$, besarnya tabungan adalah $S = Y_d - C = 1.200 - 1.050 = 150$ miliar rupiah.',
  },
  {
    id: 'ekonomi-028',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih penjelasan yang tepat untuk kondisi dissaving.',
    prompt:
      'Dalam fungsi konsumsi rumah tangga $C = a + bY_d$ dengan $a > 0$, kondisi mengorek tabungan (*dissaving*, yaitu $S < 0$) terjadi ketika:',
    options: [
      'Pendapatan disposebel lebih kecil daripada pengeluaran konsumsi ($Y_d < C$), terutama pada tingkat pendapatan rendah.',
      'Kecenderungan mengonsumsi marjinal ($MPC$) lebih kecil daripada $MPS$.',
      'Tingkat suku bunga bank meningkat tajam sehingga masyarakat menambah investasi.',
      'Pendapatan disposebel telah melampaui titik impas pendapatan (*break-even income*).',
    ],
    correctIndex: 0,
    explanation:
      'Rumah tangga tetap harus memenuhi konsumsi minimum (konsumsi otonomi $a$) meskipun pendapatannya sangat rendah atau nol. Ketika $Y_d < C$, selisihnya dibiayai dengan menggunakan tabungan masa lalu atau berutang sehingga $S = Y_d - C < 0$ (*dissaving*).',
  },
  {
    id: 'ekonomi-029',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah titik impas pendapatan (break-even income) dari fungsi konsumsi berikut.',
    prompt:
      'Diketahui fungsi konsumsi rumah tangga adalah $C = 240 + 0{,}8Y_d$. Pada tingkat pendapatan disposebel ($Y_d$) berapakah rumah tangga mencapai titik impas (tabungan $S = 0$)?',
    blanks: [
      {
        label: 'Titik impas pendapatan (Yd)',
        prefix: 'Yd =',
        acceptedAnswers: ['1200'],
        mode: 'number',
      },
    ],
    explanation:
      'Titik impas terjadi saat seluruh pendapatan habis dikonsumsi ($C = Y_d$, atau $S = 0$). Dari $Y_d = 240 + 0{,}8Y_d$, diperoleh $0{,}2Y_d = 240 \\Rightarrow Y_d = \\frac{240}{0{,}2} = 1.200$.',
  },
  {
    id: 'ekonomi-030',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi perilaku kecenderungan mengonsumsi rata-rata ($APC$) ketika pendapatan meningkat.',
    statement:
      'Pada fungsi konsumsi linear $C = a + bY_d$ dengan konsumsi otonomi positif ($a > 0$), semakin tinggi pendapatan disposebel ($Y_d$), nilai $APC$ ($C/Y_d$) akan semakin menurun dan mendekati nilai $MPC$.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Karena $APC = \\frac{C}{Y_d} = \\frac{a}{Y_d} + b$, ketika $Y_d$ semakin besar, suku $\\frac{a}{Y_d}$ semakin kecil mendekati nol, sehingga $APC$ turun mendekati $b$ ($MPC$).',
  },
  {
    id: 'ekonomi-031',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan matematis yang selalu berlaku (lebih dari satu jawaban).',
    prompt:
      'Berdasarkan hubungan antara fungsi konsumsi dan fungsi tabungan pada tingkat pendapatan $Y_d > 0$, identitas mana saja yang selalu berlaku benar?',
    options: [
      '$MPC + MPS = 1$',
      '$APC + APS = 1$',
      'Ketika terjadi *dissaving* ($S < 0$), nilai $APC > 1$ dan $APS < 0$',
      'Pada titik impas pendapatan ($S = 0$), nilai $APC = 1$ dan $APS = 0$',
      'Nilai $MPC$ selalu lebih besar daripada $1$',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Karena $Y_d = C + S$ dan $\\Delta Y_d = \\Delta C + \\Delta S$, pembagian dengan $Y_d$ menghasilkan $APC + APS = 1$ dan pembagian dengan $\\Delta Y_d$ menghasilkan $MPC + MPS = 1$. Saat $S < 0$, $C > Y_d$ sehingga $APC > 1$. Nilai $MPC$ normalnya berada di antara $0$ dan $1$ ($0 < MPC < 1$).',
  },
  {
    id: 'ekonomi-032',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap konsep kecenderungan mengonsumsi dan menabung dengan rumusnya.',
    prompt: 'Jodohkan istilah di sebelah kiri dengan definisi matematisnya di sebelah kanan:',
    pairs: [
      {
        left: 'Kecenderungan Mengonsumsi Marjinal ($MPC$)',
        right: '$\\Delta C / \\Delta Y_d$',
      },
      {
        left: 'Kecenderungan Menabung Marjinal ($MPS$)',
        right: '$\\Delta S / \\Delta Y_d$',
      },
      {
        left: 'Kecenderungan Mengonsumsi Rata-rata ($APC$)',
        right: '$C / Y_d$',
      },
      {
        left: 'Kecenderungan Menabung Rata-rata ($APS$)',
        right: '$S / Y_d$',
      },
    ],
    explanation:
      'Konsep *marginal* ($MPC, MPS$) mengukur rasio perubahan ($\\Delta$), sedangkan konsep *average* atau rata-rata ($APC, APS$) mengukur rasio total konsumsi atau tabungan terhadap total pendapatan disposebel ($Y_d$).',
  },
  {
    id: 'ekonomi-033',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah nilai APC dan APS dari fungsi konsumsi yang diberikan.',
    prompt:
      'Diketahui fungsi konsumsi rumah tangga adalah $C = 180 + 0{,}7Y_d$. Hitunglah nilai $APC$ dan $APS$ ketika tingkat pendapatan disposebel $Y_d = 1.000$.',
    blanks: [
      {
        label: 'Nilai APC saat Yd = 1.000',
        acceptedAnswers: ['0.88', '0,88'],
        mode: 'number',
      },
      {
        label: 'Nilai APS saat Yd = 1.000',
        acceptedAnswers: ['0.12', '0,12'],
        mode: 'number',
      },
    ],
    explanation:
      'Saat $Y_d = 1.000$, konsumsi $C = 180 + 0{,}7(1.000) = 880$, sehingga $APC = \\frac{880}{1.000} = 0{,}88$. Tabungan $S = 1.000 - 880 = 120$, sehingga $APS = \\frac{120}{1.000} = 0{,}12$ (dan memenuhi $APC + APS = 1$).',
  },
  {
    id: 'ekonomi-034',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Analisis kurva Efisiensi Investasi Marjinal (MEI) pada grafik berikut.',
    prompt:
      'Perhatikan kurva *Marginal Efficiency of Investment* (MEI) di atas yang menurun dari kiri atas ke kanan bawah. Mengapa penurunan tingkat suku bunga ($r$) di bawah $r_0$ akan mendorong peningkatan jumlah investasi ($I$) di atas $I_0$?',
    visual: {
      kind: 'econ-chart',
      title: 'Kurva Efisiensi Investasi Marjinal (MEI)',
      chartType: 'mei',
    },
    options: [
      'Karena semakin banyak proyek investasi yang tingkat pengembalian modalnya ($R$) menjadi lebih tinggi daripada biaya bunga ($r$), sehingga layak dijalankan.',
      'Karena penurunan suku bunga menurunkan biaya bahan mentah secara otomatis hingga nol.',
      'Karena tingkat pengembalian modal ($R$) seluruh proyek otomatis naik ketika suku bunga turun.',
      'Karena perusahaan wajib meminjam dana di bank setiap kali suku bunga diturunkan oleh bank sentral.',
    ],
    correctIndex: 0,
    explanation:
      'Suatu proyek investasi layak dilaksanakan bila tingkat pengembalian modal yang diharapkan ($R$) melebihi tingkat suku bunga ($r$). Ketika $r$ turun, proyek-proyek baru dengan nilai $R$ yang sebelumnya di bawah suku bunga lama kini memenuhi syarat $R > r$, sehingga jumlah investasi agregat bertambah.',
  },
  {
    id: 'ekonomi-035',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Hitunglah Nilai Sekarang (Present Value) dari aliran pendapatan proyek investasi.',
    prompt:
      'Sebuah perusahaan mempertimbangkan membeli mesin seharga Rp 1.000 juta. Mesin tersebut diperkirakan menghasilkan pendapatan bersih sebesar $Y_1 = \\text{Rp } 660$ juta pada akhir tahun ke-1 dan $Y_2 = \\text{Rp } 605$ juta pada akhir tahun ke-2 (setelah itu tidak bernilai). Jika suku bunga berlaku $r = 10\\%$ per tahun, berapakah Nilai Sekarang ($NS$) dari seluruh pendapatan masa depan tersebut?',
    blanks: [
      {
        label: 'Nilai Sekarang (NS)',
        prefix: 'Rp',
        suffix: 'juta',
        acceptedAnswers: ['1100'],
        mode: 'number',
      },
    ],
    explanation:
      'Rumus Nilai Sekarang adalah $NS = \\frac{Y_1}{(1+r)^1} + \\frac{Y_2}{(1+r)^2}$. Dengan $r = 0{,}10$, diperoleh $NS = \\frac{660}{1{,}1} + \\frac{605}{(1{,}1)^2} = 600 + \\frac{605}{1{,}21} = 600 + 500 = 1.100$ juta rupiah. Karena $NS > \\text{biaya mesin } (1.000\\text{ juta})$, proyek ini menguntungkan.',
  },
  {
    id: 'ekonomi-036',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi perbedaan antara investasi otonomi dan investasi terpengaruh.',
    statement:
      'Investasi terpengaruh (induced investment) besarnya selalu konstan pada berbagai tingkat pendapatan nasional, sedangkan investasi otonomi (autonomous investment) berubah seiring perubahan pendapatan nasional.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut terbalik dan salah. Investasi otonomi besarnya tetap (tidak dipengaruhi oleh tinggi rendahnya pendapatan nasional $Y$), sedangkan investasi terpengaruh justru meningkat apabila pendapatan nasional bertambah.',
  },
  {
    id: 'ekonomi-037',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih perbedaan yang tepat antara investasi bruto dan investasi neto.',
    prompt:
      'Manakah pernyataan yang paling tepat menjelaskan hubungan antara investasi bruto dan investasi neto dalam perekonomian?',
    options: [
      'Investasi neto sama dengan investasi bruto dikurangi depresiasi (nilai barang modal yang rusak atau diganti).',
      'Investasi bruto sama dengan investasi neto dikurangi pajak keuntungan perusahaan.',
      'Investasi neto selalu lebih besar daripada investasi bruto karena sudah mencakup laba ditahan.',
      'Investasi bruto hanya mencakup pembangunan gedung, sedangkan investasi neto hanya mencakup persediaan.',
    ],
    correctIndex: 0,
    explanation:
      'Investasi bruto mencakup seluruh pengeluaran barang modal baru termasuk penggantian modal yang aus (depresiasi). Apabila depresiasi dikurangkan, diperoleh investasi neto yang menunjukkan penambahan riil stok barang modal dalam perekonomian.',
  },
  {
    id: 'ekonomi-038',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah pendapatan nasional dan konsumsi pada titik keseimbangan 2 sektor.',
    prompt:
      'Perhatikan diagram keseimbangan $Y = AE$ di atas untuk perekonomian 2 sektor. Jika fungsi konsumsi adalah $C = 120 + 0{,}75Y$ dan investasi otonomi $I = 180$, hitunglah pendapatan nasional keseimbangan ($Y_e$) dan besarnya konsumsi keseimbangan ($C_e$).',
    visual: {
      kind: 'econ-chart',
      title: 'Keseimbangan Pendapatan Nasional 2 Sektor (Y = C + I)',
      chartType: 'ae-y',
      annotations: { ae: 'AE = C + I', ye: 'Ye' },
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['1200'],
        mode: 'number',
      },
      {
        label: 'Konsumsi keseimbangan (Ce)',
        prefix: 'Ce =',
        acceptedAnswers: ['1020'],
        mode: 'number',
      },
    ],
    explanation:
      'Syarat keseimbangan adalah $Y = C + I \\Rightarrow Y = 120 + 0{,}75Y + 180 = 300 + 0{,}75Y$. Maka $0{,}25Y = 300 \\Rightarrow Y_e = 1.200$. Substitusi ke fungsi konsumsi menghasilkan $C_e = 120 + 0{,}75(1.200) = 120 + 900 = 1.020$.',
  },
  {
    id: 'ekonomi-039',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Tentukan pendapatan nasional keseimbangan menggunakan pendekatan suntikan-bocoran.',
    prompt:
      'Berdasarkan pendekatan suntikan dan bocoran ($I = S$) pada grafik di atas, diketahui fungsi tabungan rumah tangga adalah $S = -150 + 0{,}2Y$ dan investasi otonomi perusahaan $I = 250$. Hitunglah pendapatan nasional keseimbangan ($Y_e$).',
    visual: {
      kind: 'econ-chart',
      title: 'Pendekatan Suntikan - Bocoran 2 Sektor (I = S)',
      chartType: 'injection-leakage',
      annotations: { inj: 'I = 250', leak: 'S', ye: 'Ye' },
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['2000'],
        mode: 'number',
      },
    ],
    explanation:
      'Pada keseimbangan 2 sektor, suntikan sama dengan bocoran ($I = S$): $250 = -150 + 0{,}2Y \\Rightarrow 0{,}2Y = 400 \\Rightarrow Y_e = \\frac{400}{0{,}2} = 2.000$.',
  },
  {
    id: 'ekonomi-040',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Analisis mekanisme penyesuaian perekonomian ketika terjadi ketidakseimbangan.',
    prompt:
      'Dalam perekonomian 2 sektor, pada tingkat produksi $Y = 1.600$, pengeluaran agregat yang direncanakan ($AE = C + I$) ternyata sebesar $1.720$. Bagaimana mekanisme penyesuaian yang akan terjadi di sektor perusahaan?',
    options: [
      'Persediaan barang perusahaan menyusut tidak terencana sebesar 120, sehingga perusahaan akan menaikkan produksi (ekspansi) menuju keseimbangan.',
      'Persediaan barang perusahaan menumpuk sebesar 120, sehingga perusahaan mengurangi jumlah produksi dan tenaga kerja.',
      'Tabungan rumah tangga lebih besar daripada investasi perusahaan sebesar 120.',
      'Perekonomian sudah berada dalam keseimbangan jangka panjang dan tidak ada perubahan output.',
    ],
    correctIndex: 0,
    explanation:
      'Karena $AE > Y$ ($1.720 > 1.600$), permintaan agregat melebihi produksi saat ini sehingga stok persediaan perusahaan berkurang sebesar $120$. Hal ini memberi sinyal bagi perusahaan untuk memperluas produksi hingga tercapai $Y = AE$.',
  },
  {
    id: 'ekonomi-041',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi dampak ketidakseimbangan antara bocoran tabungan dan suntikan investasi.',
    statement:
      'Dalam perekonomian 2 sektor, apabila jumlah tabungan rumah tangga lebih besar daripada investasi yang direncanakan perusahaan ($S > I$), maka pengeluaran agregat lebih kecil daripada pendapatan nasional ($AE < Y$) dan perekonomian akan mengalami kontraksi.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Karena $Y = C + S$ dan $AE = C + I$, jika $S > I$ maka otomatis $Y > AE$. Barang yang diproduksi tidak terjual seluruhnya sehingga persediaan menumpuk dan perusahaan memangkas produksi (kontraksi).',
  },
  {
    id: 'ekonomi-042',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah nilai multiplier 2 sektor dan pertambahan pendapatan nasional.',
    prompt:
      'Dalam suatu perekonomian 2 sektor, diketahui kecenderungan mengonsumsi marjinal $MPC = 0{,}8$. Apabila investasi swasta bertambah sebesar $\\Delta I = \\text{Rp } 100$ miliar, berapakah angka pengganda (*multiplier*) dan pertambahan pendapatan nasional keseimbangan ($\\Delta Y$)?',
    blanks: [
      {
        label: 'Angka pengganda (multiplier) 2 sektor',
        prefix: 'k =',
        acceptedAnswers: ['5'],
        mode: 'number',
      },
      {
        label: 'Pertambahan pendapatan nasional (ΔY)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['500'],
        mode: 'number',
      },
    ],
    explanation:
      'Angka pengganda 2 sektor adalah $k = \\frac{1}{1 - MPC} = \\frac{1}{1 - 0{,}8} = \\frac{1}{0{,}2} = 5$. Dengan tambahan investasi $\\Delta I = 100$ miliar, pendapatan nasional bertambah sebesar $\\Delta Y = k \\times \\Delta I = 5 \\times 100 = 500$ miliar rupiah.',
  },
  {
    id: 'ekonomi-043',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua faktor penentu investasi yang benar (lebih dari satu jawaban).',
    prompt:
      'Menurut Sadono Sukirno, faktor-faktor utama apa saja yang menentukan tinggi rendahnya tingkat investasi perusahaan dalam suatu perekonomian?',
    options: [
      'Tingkat keuntungan yang diramalkan akan diperoleh (efisiensi modal marjinal)',
      'Tingkat suku bunga pinjaman yang berlaku di pasar',
      'Ramalan mengenai prospek keadaan perekonomian pada masa depan',
      'Kemajuan dan inovasi teknologi produksi',
      'Jumlah subsidi makanan pokok untuk konsumsi rumah tangga miskin',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Penentu utama investasi meliputi tingkat keuntungan yang diharapkan ($R$), tingkat suku bunga ($r$), ekspektasi/ramalan kondisi ekonomi masa depan, serta kemajuan teknologi dan tingkat pendapatan nasional (pada investasi terpengaruh).',
  },
  {
    id: 'ekonomi-044',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kondisi ekonomi 2 sektor di kiri dengan akibatnya di kanan.',
    prompt: 'Jodohkan setiap situasi perekonomian 2 sektor berikut dengan implikasinya:',
    pairs: [
      {
        left: '$AE > Y$ (atau $I > S$)',
        right: 'Stok barang menyusut sehingga perusahaan melakukan ekspansi produksi',
      },
      {
        left: '$AE < Y$ (atau $S > I$)',
        right: 'Stok barang menumpuk sehingga terjadi kontraksi pendapatan nasional',
      },
      {
        left: '$Y = C + I$ dan $S = I$',
        right: 'Perekonomian berada dalam keseimbangan tanpa dorongan berubah',
      },
      {
        left: '$Y_d = C$ dan $S = 0$',
        right: 'Rumah tangga berada pada titik impas konsumsi (break-even)',
      },
    ],
    explanation:
      'Ketidakseimbangan antara pengeluaran agregat ($AE$) dan produksi ($Y$) memicu penyesuaian persediaan yang menggerakkan output menuju titik potong $Y = AE$ atau $I = S$.',
  },
  {
    id: 'ekonomi-045',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilih penjelasan yang tepat mengenai fenomena Paradoks Berhemat (Paradox of Thrift).',
    prompt:
      'Apabila masyarakat secara serentak meningkatkan hasrat menabung pada setiap tingkat pendapatan (kurva tabungan bergeser ke atas) sementara investasi tetap bersifat otonomi ($I = I_0$), apa yang terjadi dalam fenomena *Paradox of Thrift*?',
    options: [
      'Pendapatan nasional keseimbangan ($Y_e$) justru turun, sedangkan jumlah tabungan keseimbangan tetap sama dengan $I_0$ (tidak meningkat).',
      'Pendapatan nasional keseimbangan meningkat pesat karena dana tabungan langsung menaikkan konsumsi.',
      'Investasi otonomi otomatis berlipat ganda sehingga tingkat pengangguran langsung hilang.',
      'Nilai konsumsi keseimbangan meningkat melebihi tingkat pendapatan nasional.',
    ],
    correctIndex: 0,
    explanation:
      'Keinginan menabung lebih banyak berarti mengurangi konsumsi ($C$ turun), sehingga $AE$ turun. Akibatnya $Y_e$ turun melalui efek multiplier sampai tabungan kembali sama dengan investasi otonomi ($S_e = I_0$). Usaha berhemat secara agregat justru menurunkan pendapatan tanpa menaikkan tabungan total (dan bahkan menurunkan tabungan bila investasi ikut terpengaruh turun).',
  },
  {
    id: 'ekonomi-046',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Buktikan secara numerik dampak Paradoks Berhemat pada keseimbangan 2 sektor.',
    prompt:
      'Awalnya suatu ekonomi 2 sektor memiliki $C = 200 + 0{,}75Y$ dan $I = 300$, sehingga keseimbangan awal $Y_1 = 2.000$ dan $S_1 = 300$. Kemudian rumah tangga menjadi lebih hemat sehingga fungsi konsumsi turun menjadi $C_2 = 140 + 0{,}75Y$ sementara $I$ tetap $300$. Hitunglah pendapatan keseimbangan baru ($Y_2$) dan jumlah tabungan keseimbangan baru ($S_2$).',
    blanks: [
      {
        label: 'Pendapatan keseimbangan baru (Y2)',
        prefix: 'Y2 =',
        acceptedAnswers: ['1760'],
        mode: 'number',
      },
      {
        label: 'Tabungan keseimbangan baru (S2)',
        prefix: 'S2 =',
        acceptedAnswers: ['300'],
        mode: 'number',
      },
    ],
    explanation:
      'Pada fungsi baru, $AE_2 = 140 + 0{,}75Y + 300 = 440 + 0{,}75Y$. Dari $Y_2 = AE_2$ diperoleh $0{,}25Y_2 = 440 \\Rightarrow Y_2 = 1.760$ (turun 240 dari $Y_1$). Sedangkan tabungan keseimbangan baru adalah $S_2 = -140 + 0{,}25(1.760) = -140 + 440 = 300 = I$, tidak bertambah sama sekali.',
  },
  {
    id: 'ekonomi-047',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan hasil evaluasi kelayakan proyek investasi di kiri dengan keputusannya di kanan.',
    prompt: 'Berdasarkan kriteria tingkat pengembalian modal ($R$) vs suku bunga ($r$) serta Nilai Sekarang ($NS$) vs biaya proyek, jodohkan setiap kasus berikut:',
    pairs: [
      {
        left: 'Proyek A: $R = 12\\%$ per tahun, suku bunga pasar $r = 9\\%$',
        right: 'Layak dijalankan karena $R > r$',
      },
      {
        left: 'Proyek B: $R = 8\\%$ per tahun, suku bunga pasar $r = 10\\%$',
        right: 'Ditolak karena $R < r$ (lebih untung menyimpan dana di bank)',
      },
      {
        left: 'Proyek C: Biaya investasi Rp 1.000 juta, $NS = \\text{Rp } 1.150$ juta',
        right: 'Layak dijalankan karena $NS > \\text{biaya modal}$',
      },
      {
        left: 'Proyek D: Biaya investasi Rp 1.000 juta, $NS = \\text{Rp } 940$ juta',
        right: 'Ditolak karena $NS < \\text{biaya modal}$',
      },
    ],
    explanation:
      'Investasi hanya menguntungkan jika $R > r$ atau Nilai Sekarang ($NS$) aliran pendapatan bersih masa depan lebih besar daripada harga/biaya perolehan barang modal.',
  },
  {
    id: 'ekonomi-048',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Analisis pengaruh besarnya MPS terhadap nilai angka pengganda (multiplier).',
    statement:
      'Dalam perekonomian 2 sektor, semakin besar nilai kecenderungan menabung marjinal ($MPS$), semakin besar pula nilai angka pengganda (*multiplier*) investasi terhadap pendapatan nasional.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Angka pengganda 2 sektor adalah $k = \\frac{1}{MPS} = \\frac{1}{1 - MPC}$. Karena $MPS$ merupakan bocoran, semakin besar $MPS$, semakin banyak bagian pendapatan tambahan yang tidak dibelanjakan kembali sehingga nilai *multiplier* justru semakin kecil.',
  },
  {
    id: 'ekonomi-049',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Analisis tabel ekonomi 2 sektor berikut dan pilih semua pernyataan yang benar.',
    prompt:
      'Perhatikan tabel kondisi perekonomian 2 sektor (dengan investasi otonomi tetap $I = 200$) di atas. Pernyataan manakah yang benar?',
    visual: {
      kind: 'table',
      title: 'Skedul Keseimbangan Ekonomi 2 Sektor (Rp miliar)',
      headers: ['Y', 'C', 'S', 'I', 'AE = C + I'],
      rows: [
        ['1.000', '900', '100', '200', '1.100'],
        ['1.400', '1.200', '200', '200', '1.400'],
        ['1.800', '1.500', '300', '200', '1.700'],
      ],
    },
    options: [
      'Pendapatan nasional keseimbangan terjadi pada $Y = 1.400$ karena $Y = AE$ dan $S = I = 200$.',
      'Nilai kecenderungan mengonsumsi marjinal ($MPC$) pada perekonomian tersebut adalah $0{,}75$.',
      'Pada tingkat $Y = 1.000$, perekonomian cenderung berekspansi karena $AE > Y$.',
      'Pada tingkat $Y = 1.800$, terjadi akumulasi persediaan tak terencana sebesar $100$ miliar.',
      'Angka pengganda (multiplier) investasi pada tabel tersebut adalah $2$.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Dari tabel: $MPC = \\frac{1.200 - 900}{1.400 - 1.000} = \\frac{300}{400} = 0{,}75$, sehingga multipliernya adalah $\\frac{1}{1 - 0{,}75} = 4$ (bukan 2). Keseimbangan tercapai di $Y = 1.400$ ($S = I = 200$). Pada $Y = 1.000$, $AE = 1.100 > Y$ (ekspansi), dan pada $Y = 1.800$, $Y - AE = 100$ (stok menumpuk 100).',
  },
  {
    id: 'ekonomi-050',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan konsep inti keseimbangan 2 sektor dengan penjelasannya.',
    prompt: 'Jodohkan istilah-istilah ekonomi 2 sektor di kiri dengan keterangan yang tepat di kanan:',
    pairs: [
      {
        left: 'Investasi Otonomi ($I_0$)',
        right: 'Pengeluaran investasi yang besarnya tidak tergantung pada tingkat pendapatan nasional',
      },
      {
        left: 'Tingkat Pengembalian Modal ($R$)',
        right: 'Tingkat diskonto yang menyamakan Nilai Sekarang pendapatan proyek dengan biayanya',
      },
      {
        left: 'Angka Pengganda ($k$)',
        right: 'Rasio perubahan pendapatan nasional keseimbangan terhadap perubahan pengeluaran otonomi',
      },
      {
        left: '*Paradox of Thrift*',
        right: 'Peningkatan hasrat menabung masyarakat secara bersama yang justru menurunkan $Y_e$',
      },
    ],
    explanation:
      'Keempat konsep ini merupakan pilar analisis Keynesian sederhana 2 sektor dalam menjelaskan penentuan pendapatan nasional dan fluktuasi investasi maupun tabungan.',
  },
];
