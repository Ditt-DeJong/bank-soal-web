import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const ekonomiEssayQuestions: EssayQuestion[] = [
  {
    id: 'ekonomi-e-01',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan jawaban Anda secara runtut, jelas, dan berbasis konsep makroekonomi.',
    prompt:
      'Dalam penghitungan pendapatan nasional, jelaskan mengapa nilai bahan mentah atau barang antara tidak boleh dijumlahkan secara utuh pada pendekatan produksi. Selanjutnya, bandingkan perbedaan cakupan Produk Domestik Bruto (PDB) dan Produk Nasional Bruto (PNB), serta jelaskan bagaimana hubungan nilai keduanya apabila pendapatan faktor produksi warga negara asing di dalam negeri lebih besar daripada pendapatan warga negara sendiri di luar negeri.',
    minWords: 25,
    placeholder: 'Jelaskan konsep penghitungan ganda, nilai tambah, serta perbandingan PDB dan PNB...',
    modelAnswer:
      'Pada pendekatan produksi, nilai barang antara atau bahan mentah sudah melekat di dalam harga jual barang pada tahap produksi berikutnya hingga menjadi barang akhir. Apabila seluruh nilai jual di setiap tahap dijumlahkan secara utuh, akan terjadi penghitungan ganda (double counting) yang membuat angka PDB tercatat terlalu besar. Untuk mencegahnya, digunakan metode nilai tambah (value added), yaitu selisih antara nilai output dan nilai bahan antara pada setiap tahap produksi.\n\nPerbedaan utama PDB dan PNB terletak pada dasar cakupannya. PDB berorientasi pada batas wilayah geografis (domestik), sehingga mencakup seluruh produksi barang dan jasa akhir di dalam suatu negara tanpa memandang kewarganegaraan pemilik faktor produksi. Sebaliknya, PNB berorientasi pada kewarganegaraan, yaitu $PNB = PDB + \\text{Pendapatan Faktor Neto dari Luar Negeri}$. Apabila pendapatan faktor produksi warga negara asing di dalam negeri lebih besar daripada pendapatan warga negara sendiri di luar negeri, maka pendapatan faktor neto bernilai negatif sehingga nilai PNB menjadi lebih kecil daripada PDB ($PNB < PDB$).',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan penghitungan ganda dan metode nilai tambah',
        weight: 35,
        keywords: ['penghitungan ganda', 'double counting', 'nilai tambah', 'value added', 'barang antara', 'barang akhir'],
      },
      {
        id: 'r2',
        label: 'Membedakan dasar cakupan PDB (wilayah) dan PNB (kewarganegaraan)',
        weight: 35,
        keywords: ['wilayah', 'domestik', 'kewarganegaraan', 'warga negara', 'luar negeri', 'pdb', 'pnb'],
      },
      {
        id: 'r3',
        label: 'Menyimpulkan hubungan PNB lebih kecil dari PDB saat faktor neto negatif',
        weight: 30,
        keywords: ['faktor neto', 'negatif', 'lebih kecil', 'asing', 'di dalam negeri', 'di luar negeri'],
      },
    ],
    explanation:
      'Pendekatan produksi hanya menjumlahkan nilai tambah tiap sektor untuk mencegah double counting. Sementara itu, $PNB = PDB + (\\text{Pendapatan WNI di LN} - \\text{Pendapatan WNA di DN})$, sehingga arus faktor asing keluar yang lebih besar menyebabkan $PNB < PDB$.',
  },
  {
    id: 'ekonomi-e-02',
    courseId: 'ekonomi',
    topic: 'BAB 2: Penghitungan Pendapatan Nasional',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Tunjukkan setiap langkah perhitungan konversi agregat pendapatan nasional secara sistematis.',
    prompt:
      'Berdasarkan data makroekonomi Negara Mandiri pada tabel di atas, hitunglah secara bertahap: (1) Produk Nasional Bruto (PNB), (2) Produk Nasional Neto (PNN) atas dasar harga pasar, (3) Pendapatan Nasional (NI / PNN atas dasar biaya faktor), (4) Pendapatan Pribadi (PI), dan (5) Pendapatan Disposebel ($Y_d$).',
    visual: {
      kind: 'table',
      title: 'Data Agregat Pendapatan Nasional Negara Mandiri (Rp triliun)',
      headers: ['Komponen', 'Nilai (Rp triliun)'],
      rows: [
        ['Produk Domestik Bruto (PDB)', '8.500'],
        ['Pendapatan faktor produksi WNI di luar negeri', '260'],
        ['Pendapatan faktor produksi WNA di dalam negeri', '410'],
        ['Depresiasi (penyusutan) barang modal', '550'],
        ['Pajak tak langsung', '620'],
        ['Subsidi pemerintah', '170'],
        ['Pajak keuntungan perusahaan', '240'],
        ['Laba ditahan (keuntungan tak dibagi)', '190'],
        ['Iuran dana pensiun', '120'],
        ['Pembayaran pindahan (transfer payment)', '180'],
        ['Bunga pinjaman pemerintah', '90'],
        ['Pajak pendapatan perseorangan', '340'],
      ],
    },
    minWords: 25,
    placeholder: 'Tuliskan rumus dan hasil perhitungan PNB, PNN, NI, PI, dan Yd secara berurutan...',
    modelAnswer:
      'Langkah 1: Hitung Pendapatan Faktor Neto dari Luar Negeri $= 260 - 410 = -150$ triliun. Maka $PNB = PDB + (-150) = 8.500 - 150 = 8.350$ triliun rupiah.\n\nLangkah 2: Hitung $PNN_{\\text{harga pasar}} = PNB - \\text{Depresiasi} = 8.350 - 550 = 7.800$ triliun rupiah.\n\nLangkah 3: Hitung Pendapatan Nasional ($NI$) $= PNN_{\\text{harga pasar}} - \\text{Pajak Tak Langsung} + \\text{Subsidi} = 7.800 - 620 + 170 = 7.350$ triliun rupiah.\n\nLangkah 4: Hitung Pendapatan Pribadi ($PI$). Total pengurang adalah pajak keuntungan perusahaan + laba ditahan + iuran dana pensiun $= 240 + 190 + 120 = 550$ triliun. Total penambah adalah transfer payment + bunga pinjaman pemerintah $= 180 + 90 = 270$ triliun. Jadi $PI = 7.350 - 550 + 270 = 7.070$ triliun rupiah.\n\nLangkah 5: Hitung Pendapatan Disposebel ($Y_d$) $= PI - \\text{Pajak Pendapatan Perseorangan} = 7.070 - 340 = 6.730$ triliun rupiah.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung PNB (8.350) dan PNN harga pasar (7.800) dengan tepat',
        weight: 25,
        keywords: ['8350', '8.350', '7800', '7.800', 'depresiasi', 'penyusutan', '-150'],
      },
      {
        id: 'r2',
        label: 'Menghitung Pendapatan Nasional / NI biaya faktor (7.350)',
        weight: 25,
        keywords: ['7350', '7.350', 'pajak tak langsung', 'subsidi', '620', '170'],
      },
      {
        id: 'r3',
        label: 'Menghitung Pendapatan Pribadi / PI (7.070) dengan penambah dan pengurang benar',
        weight: 25,
        keywords: ['7070', '7.070', '550', '270', 'laba ditahan', 'transfer payment'],
      },
      {
        id: 'r4',
        label: 'Menghitung Pendapatan Disposebel / Yd (6.730)',
        weight: 25,
        keywords: ['6730', '6.730', 'disposebel', 'perseorangan', '340'],
      },
    ],
    explanation:
      'Urutan konversi standar adalah PDB (8.500) $\\rightarrow$ PNB (8.350) $\\rightarrow$ PNN harga pasar (7.800) $\\rightarrow$ NI (7.350) $\\rightarrow$ PI (7.070) $\\rightarrow$ $Y_d$ (6.730) dalam triliun rupiah.',
  },
  {
    id: 'ekonomi-e-03',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Sajikan langkah aljabar dan penjelasan mekanisme penyesuaian ekonomi 2 sektor.',
    prompt:
      'Dalam suatu perekonomian 2 sektor, diketahui fungsi konsumsi rumah tangga $C = 180 + 0{,}8Y_d$ dan investasi otonomi perusahaan $I = 220$ (dalam Rp triliun). Tentukanlah: (1) persamaan fungsi tabungan ($S$), (2) tingkat pendapatan impas (break-even income saat $S = 0$), (3) pendapatan nasional keseimbangan ($Y_e$) beserta konsumsi ($C_e$) dan tabungan keseimbangan ($S_e$), serta (4) jelaskan mekanisme penyesuaian yang terjadi apabila output aktual saat ini berada pada $Y = 1.600$.',
    minWords: 25,
    placeholder: 'Tulis fungsi S, titik impas, perhitungan Ye, Ce, Se, dan analisis kondisi Y = 1.600...',
    modelAnswer:
      'Pada ekonomi 2 sektor tidak ada pajak maupun transfer sehingga $Y = Y_d$.\n\n1. Fungsi tabungan: $S = Y - C = Y - (180 + 0{,}8Y) = -180 + 0{,}2Y$.\n\n2. Titik impas ($S = 0$ atau $C = Y$): $-180 + 0{,}2Y = 0 \\Rightarrow 0{,}2Y = 180 \\Rightarrow Y = 900$ triliun (saat itu $C = 900$ triliun).\n\n3. Keseimbangan pendapatan nasional ($Y = C + I$): $Y = 180 + 0{,}8Y + 220 = 400 + 0{,}8Y \\Rightarrow 0{,}2Y = 400 \\Rightarrow Y_e = 2.000$ triliun. Pembuktian dengan suntikan-bocoran ($I = S$): $220 = -180 + 0{,}2Y \\Rightarrow Y_e = 2.000$. Pada keseimbangan, $C_e = 180 + 0{,}8(2.000) = 1.780$ triliun dan $S_e = 2.000 - 1.780 = 220$ triliun ($S_e = I$).\n\n4. Analisis saat $Y = 1.600$: pengeluaran agregat $AE = 400 + 0{,}8(1.600) = 1.680$ triliun. Karena $AE > Y$ (selisih 80 triliun), permintaan melebihi produksi sehingga persediaan barang perusahaan menyusut tidak terencana sebesar 80 triliun (dan $S = 140 < I = 220$). Kondisi ini mendorong perusahaan memperluas produksi (ekspansi) hingga tercapai keseimbangan di $Y_e = 2.000$.',
    rubric: [
      {
        id: 'r1',
        label: 'Menurunkan fungsi tabungan S = -180 + 0,2Y dengan benar',
        weight: 25,
        keywords: ['-180', '0,2', '0.2', 'fungsi tabungan', 'yd', 's = y - c'],
      },
      {
        id: 'r2',
        label: 'Menghitung titik impas pendapatan (Y = 900)',
        weight: 25,
        keywords: ['900', 'impas', 'break-even', 's = 0', 'c = y'],
      },
      {
        id: 'r3',
        label: 'Menghitung Ye = 2.000, Ce = 1.780, dan Se = 220',
        weight: 25,
        keywords: ['2000', '2.000', '1780', '1.780', '220', 'keseimbangan'],
      },
      {
        id: 'r4',
        label: 'Menganalisis kondisi Y = 1.600 (AE = 1.680 > Y, stok turun 80, ekspansi)',
        weight: 25,
        keywords: ['1680', '1.680', '80', 'persediaan', 'stok', 'ekspansi', 'menyusut'],
      },
    ],
    explanation:
      'Keseimbangan 2 sektor tercapai saat $Y = C + I$ maupun $I = S$, menghasilkan $Y_e = 2.000$. Di bawah $Y_e$ (seperti $Y = 1.600$), $AE > Y$ menyebabkan penurunan stok tak terencana sehingga output berekspansi.',
  },
  {
    id: 'ekonomi-e-04',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Buktikan secara numerik dan jelaskan secara konseptual fenomena Paradoks Berhemat.',
    prompt:
      'Sebuah perekonomian 2 sektor awalnya memiliki fungsi konsumsi $C_1 = 240 + 0{,}75Y$ dan investasi otonomi tetap $I = 260$. Karena kekhawatiran masa depan, masyarakat secara serentak menjadi lebih hemat sehingga fungsi konsumsi turun menjadi $C_2 = 180 + 0{,}75Y$ sementara investasi tetap $I = 260$. Buktikan dan jelaskan fenomena Paradoks Berhemat (Paradox of Thrift) dengan menghitung keseimbangan awal ($Y_1, S_1$), keseimbangan baru ($Y_2, S_2$), serta apa dampaknya terhadap tabungan total apabila investasi juga terpengaruh oleh penurunan pendapatan nasional.',
    minWords: 25,
    placeholder: 'Hitung Y1, S1, Y2, S2, lalu jelaskan inti fenomena Paradox of Thrift...',
    modelAnswer:
      '1. Keseimbangan awal: $Y_1 = 240 + 0{,}75Y_1 + 260 = 500 + 0{,}75Y_1 \\Rightarrow 0{,}25Y_1 = 500 \\Rightarrow Y_1 = 2.000$. Tabungan keseimbangan awal $S_1 = -240 + 0{,}25(2.000) = 260$ (sama dengan $I = 260$).\n\n2. Keseimbangan baru setelah hasrat menabung meningkat ($a$ turun dari 240 ke 180, atau penurunan konsumsi otonomi sebesar 60): $Y_2 = 180 + 0{,}75Y_2 + 260 = 440 + 0{,}75Y_2 \\Rightarrow 0{,}25Y_2 = 440 \\Rightarrow Y_2 = 1.760$. Pendapatan nasional turun sebesar 240 (karena angka pengganda $k = \\frac{1}{0{,}25} = 4$, sehingga $\\Delta Y = 4 \\times (-60) = -240$). Tabungan keseimbangan baru adalah $S_2 = -180 + 0{,}25(1.760) = -180 + 440 = 260$.\n\n3. Penjelasan Paradox of Thrift: usaha masyarakat secara kolektif untuk memperbesar tabungan justru menurunkan konsumsi dan pengeluaran agregat ($AE$), sehingga pendapatan nasional berkontraksi dari 2.000 menjadi 1.760 tanpa meningkatkan tabungan total ($S_2 = S_1 = 260$). Apabila investasi bersifat terpengaruh (induced investment) yang ikut turun saat $Y$ menurun, maka jumlah tabungan keseimbangan akhir justru akan menjadi lebih kecil dari 260.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung keseimbangan awal Y1 = 2.000 dan S1 = 260',
        weight: 35,
        keywords: ['2000', '2.000', '260', '500', '0,25', '0.25', 'awal'],
      },
      {
        id: 'r2',
        label: 'Menghitung keseimbangan baru Y2 = 1.760, penurunan 240, dan S2 = 260',
        weight: 35,
        keywords: ['1760', '1.760', '240', '440', '260', 'multiplier', 'pengganda'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan logika Paradox of Thrift dan dampak bila investasi terpengaruh turun',
        weight: 30,
        keywords: ['paradoks', 'paradox', 'konsumsi', 'turun', 'tidak bertambah', 'investasi terpengaruh', 'lebih kecil'],
      },
    ],
    explanation:
      'Kenaikan hasrat menabung menggeser kurva $AE$ ke bawah sebesar 60 dan melalui multiplier $k = 4$ menurunkan $Y_e$ sebesar 240 menjadi 1.760, sementara $S_e$ tetap 260 karena investasi otonomi tidak berubah.',
  },
  {
    id: 'ekonomi-e-05',
    courseId: 'ekonomi',
    topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Hitung Nilai Sekarang (Present Value) dan jelaskan kaitannya dengan kurva MEI.',
    prompt:
      'Sebuah perusahaan mempertimbangkan pembelian mesin produksi seharga Rp 1.500 juta dengan umur ekonomis 2 tahun dan tanpa nilai sisa. Mesin tersebut diperkirakan menghasilkan pendapatan bersih Rp 880 juta pada akhir tahun ke-1 dan Rp 968 juta pada akhir tahun ke-2. Apabila tingkat suku bunga pasar adalah $r = 10\\%$ per tahun, hitunglah Nilai Sekarang (Present Value) dari aliran pendapatan tersebut dan tentukan apakah proyek layak dijalankan. Jelaskan pula mengapa kurva Efisiensi Investasi Marjinal (MEI) menurun dari kiri atas ke kanan bawah.',
    minWords: 25,
    placeholder: 'Tulis perhitungan Nilai Sekarang, keputusan kelayakan, dan penjelasan kemiringan kurva MEI...',
    modelAnswer:
      '1. Perhitungan Nilai Sekarang ($NS$):\n$$NS = \\frac{Y_1}{(1 + r)^1} + \\frac{Y_2}{(1 + r)^2} = \\frac{880}{1{,}1} + \\frac{968}{(1{,}1)^2} = 800 + \\frac{968}{1{,}21} = 800 + 800 = \\text{Rp } 1.600\\text{ juta}.$$\n\n2. Keputusan kelayakan: karena Nilai Sekarang aliran pendapatan bersih masa depan (Rp 1.600 juta) lebih besar daripada biaya pembelian mesin (Rp 1.500 juta), terdapat selisih positif sebesar Rp 100 juta. Dengan demikian, proyek investasi tersebut layak dilaksanakan (tingkat pengembalian modal $R > 10\\%$).\n\n3. Kemiringan kurva MEI: kurva MEI menggambarkan hubungan negatif antara tingkat suku bunga ($r$) dan jumlah investasi agregat ($I$) yang menguntungkan. Suatu proyek hanya dijalankan jika tingkat pengembalian modal yang diharapkan ($R$) melebihi biaya bunga ($r$). Ketika suku bunga turun, semakin banyak proyek dengan tingkat pengembalian lebih rendah menjadi memenuhi syarat $R > r$, sehingga volume investasi meningkat dan kurva MEI menurun dari kiri atas ke kanan bawah.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan rumus Nilai Sekarang dan mendiskontokan arus tahun 1 & 2 (800 dan 800)',
        weight: 30,
        keywords: ['800', '1,1', '1.1', '1,21', '1.21', 'nilai sekarang', 'present value'],
      },
      {
        id: 'r2',
        label: 'Menyimpulkan total NS = 1.600 juta dan proyek layak (selisih +100 juta)',
        weight: 40,
        keywords: ['1600', '1.600', '1500', '1.500', '100', 'layak', 'menguntungkan'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan alasan kurva MEI menurun (hubungan negatif suku bunga dan investasi)',
        weight: 30,
        keywords: ['mei', 'suku bunga', 'turun', 'meningkat', 'negatif', 'pengembalian', 'r > r'],
      },
    ],
    explanation:
      'Dengan diskonto 10%, $NS = 800 + 800 = 1.600$ juta > biaya 1.500 juta, sehingga proyek layak. Secara agregat, penurunan suku bunga menambah jumlah proyek yang memenuhi $R > r$, sehingga kurva MEI berslope negatif.',
  },
  {
    id: 'ekonomi-e-06',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Selesaikan seluruh perhitungan keseimbangan 3 sektor pajak proporsional dan kebijakan fiskalnya.',
    prompt:
      'Suatu perekonomian 3 sektor memiliki fungsi konsumsi $C = 160 + 0{,}8Y_d$, pajak proporsional $T = 0{,}25Y$, investasi $I = 240$, dan pengeluaran pemerintah awal $G = 320$ (dalam Rp miliar). Pendapatan nasional pada kesempatan kerja penuh adalah $Y_f = 2.000$. Hitunglah: (1) pendapatan nasional keseimbangan awal ($Y_e$) dan saldo anggaran pemerintah awal ($T - G$), (2) besarnya angka pengganda belanja pemerintah ($k_G$), (3) besarnya jurang deflasi sekaligus tambahan belanja pemerintah ($\\Delta G$) yang diperlukan agar mencapai $Y_f$, serta (4) posisi anggaran pemerintah setelah kebijakan ekspansi tersebut dijalankan.',
    minWords: 25,
    placeholder: 'Hitung Ye, saldo anggaran awal, kG, jurang deflasi / delta G, dan anggaran baru...',
    modelAnswer:
      '1. Keseimbangan awal: karena $T = 0{,}25Y$, maka $Y_d = 0{,}75Y$ dan $C = 160 + 0{,}8(0{,}75Y) = 160 + 0{,}6Y$. Pengeluaran agregat $AE = 160 + 0{,}6Y + 240 + 320 = 720 + 0{,}6Y$. Dari $Y = AE$ diperoleh $0{,}4Y = 720 \\Rightarrow Y_e = 1.800$ miliar. Pada $Y_e = 1.800$, penerimaan pajak $T = 0{,}25(1.800) = 450$ miliar, sehingga saldo anggaran awal $T - G = 450 - 320 = +130$ miliar (surplus 130).\n\n2. Angka pengganda belanja pemerintah: $k_G = \\frac{1}{1 - b(1 - t)} = \\frac{1}{1 - 0{,}8(1 - 0{,}25)} = \\frac{1}{1 - 0{,}6} = \\frac{1}{0{,}4} = 2{,}5$.\n\n3. Jurang deflasi dan kebutuhan $\\Delta G$: kekurangan output adalah $Y_f - Y_e = 2.000 - 1.800 = 200$ miliar. Maka jurang deflasi sekaligus tambahan belanja pemerintah yang dibutuhkan adalah $\\Delta G = \\frac{200}{2{,}5} = 80$ miliar (sehingga $G_{\\text{baru}} = 320 + 80 = 400$ miliar).\n\n4. Saldo anggaran setelah ekspansi pada $Y_f = 2.000$: pajak otomatis meningkat menjadi $T_{\\text{baru}} = 0{,}25(2.000) = 500$ miliar. Dengan $G_{\\text{baru}} = 400$ miliar, anggaran pemerintah tetap surplus sebesar $T_{\\text{baru}} - G_{\\text{baru}} = 500 - 400 = +100$ miliar.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung Ye = 1.800, T = 450, dan surplus awal 130',
        weight: 25,
        keywords: ['1800', '1.800', '450', '130', 'surplus', '720'],
      },
      {
        id: 'r2',
        label: 'Menghitung multiplier belanja pemerintah kG = 2,5',
        weight: 25,
        keywords: ['2,5', '2.5', '0,4', '0.4', 'multiplier', 'pengganda', 'belanja pemerintah'],
      },
      {
        id: 'r3',
        label: 'Menghitung kekurangan output 200 dan jurang deflasi / delta G = 80',
        weight: 25,
        keywords: ['200', '80', 'jurang deflasi', '400', 'delta g'],
      },
      {
        id: 'r4',
        label: 'Menghitung pajak baru 500 dan surplus anggaran akhir 100',
        weight: 25,
        keywords: ['500', '400', '100', 'surplus', 'anggaran'],
      },
    ],
    explanation:
      'Kenaikan $G$ sebesar 80 mendorong $Y$ naik $2{,}5 \\times 80 = 200$ ke $Y_f = 2.000$. Karena pajak bersifat proporsional, penerimaan pajak ikut naik 50 (dari 450 ke 500), sehingga surplus anggaran hanya turun 30 (dari 130 menjadi 100).',
  },
  {
    id: 'ekonomi-e-07',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Bandingkan efek pengganda belanja pemerintah, pajak tetap, dan anggaran berimbang.',
    prompt:
      'Dalam perekonomian 3 sektor dengan sistem pajak tetap dan $MPC = 0{,}75$, pemerintah sedang mempertimbangkan tiga opsi kebijakan: (A) menaikkan belanja pemerintah sebesar $\\Delta G = +120$ miliar, (B) menurunkan pajak tetap sebesar $\\Delta T = -120$ miliar, atau (C) menaikkan belanja sekaligus pajak secara berimbang sebesar $\\Delta G = +120$ miliar dan $\\Delta T = +120$ miliar. Hitung perubahan pendapatan nasional ($\\Delta Y$) pada ketiga opsi tersebut dan jelaskan secara intuitif mengapa opsi A berdampak lebih besar daripada opsi B.',
    minWords: 25,
    placeholder: 'Hitung kG, kT, dampak opsi A, B, C, lalu jelaskan intuisi ekonomi perbedaan A dan B...',
    modelAnswer:
      'Dengan $MPC = b = 0{,}75$, angka pengganda belanja pemerintah adalah $k_G = \\frac{1}{1 - b} = \\frac{1}{0{,}25} = 4$, sedangkan angka pengganda pajak tetap adalah $k_T = \\frac{-b}{1 - b} = \\frac{-0{,}75}{0{,}25} = -3$.\n\n1. Opsi A ($\\Delta G = +120$): $\\Delta Y = 4 \\times 120 = +480$ miliar.\n\n2. Opsi B ($\\Delta T = -120$): $\\Delta Y = (-3) \\times (-120) = +360$ miliar.\n\n3. Opsi C (anggaran berimbang $\\Delta G = +120$ dan $\\Delta T = +120$): $\\Delta Y = 4(120) + (-3)(120) = 480 - 360 = +120$ miliar. Ini membuktikan prinsip Balanced Budget Multiplier bernilai 1.\n\n4. Alasan intuitif: setiap tambahan belanja pemerintah ($G$) sebesar 120 miliar langsung masuk 100% ke dalam pengeluaran agregat ($AE$) pada putaran pertama. Sebaliknya, ketika pajak dipotong 120 miliar, rumah tangga tidak membelanjakan seluruhnya; sebesar $MPC \\times 120 = 90$ miliar digunakan untuk konsumsi, sedangkan sisanya $MPS \\times 120 = 30$ miliar bocor menjadi tabungan pada putaran pertama sehingga efek penggandanya lebih kecil.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung kG = 4, kT = -3, Opsi A = +480, dan Opsi B = +360',
        weight: 35,
        keywords: ['480', '360', '-3', '4', 'kg', 'kt'],
      },
      {
        id: 'r2',
        label: 'Menghitung Opsi C (anggaran berimbang) = +120 dan balanced budget multiplier = 1',
        weight: 35,
        keywords: ['120', 'anggaran berimbang', 'balanced budget', 'multiplier', '1'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan intuisi putaran pertama (90 dikonsumsi, 30 ditabung vs 120 langsung ke AE)',
        weight: 30,
        keywords: ['putaran pertama', '90', '30', 'tabungan', 'ditabung', 'langsung', '100%'],
      },
    ],
    explanation:
      'Karena $|k_T| < k_G$, kenaikan $G$ lebih ekspansif dibandingkan pemotongan $T$ bernilai sama. Selisihnya tepat sebesar 120 pada opsi anggaran berimbang sehingga $k_G + k_T = 1$.',
  },
  {
    id: 'ekonomi-e-08',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Uraikan perbedaan konseptual dan contoh penerapan kedua jenis kebijakan fiskal.',
    prompt:
      'Jelaskan perbedaan antara kebijakan fiskal diskresioner dan penstabil otomatis (built-in stabilizers) dalam menjaga stabilitas perekonomian. Sertakan contoh instrumen dan arah kebijakan yang tepat ketika perekonomian menghadapi (a) jurang deflasi disertai pengangguran tinggi, serta (b) jurang inflasi akibat permintaan berlebih.',
    minWords: 25,
    placeholder: 'Bandingkan kebijakan diskresioner dan penstabil otomatis serta berikan contoh untuk resesi dan inflasi...',
    modelAnswer:
      'Kebijakan fiskal diskresioner adalah langkah aktif pemerintah yang secara sengaja mengubah besarnya pengeluaran pemerintah ($G$), pembayaran pindahan, atau tarif pajak ($T$) melalui keputusan dan pengesahan peraturan baru untuk merespons siklus ekonomi. Sebaliknya, penstabil otomatis (built-in stabilizers) adalah mekanisme yang sudah melekat dalam struktur perpajakan dan anggaran sehingga meredam fluktuasi ekonomi secara otomatis tanpa perlu menunggu undang-undang baru, contohnya pajak pendapatan progresif dan jaminan pengangguran.\n\n(a) Saat terjadi jurang deflasi dan pengangguran tinggi ($Y_e < Y_f$): pemerintah menempuh kebijakan fiskal diskresioner ekspansif dengan anggaran defisit, yaitu menambah belanja infrastruktur/layanan publik ($G$ naik), menurunkan tarif pajak ($T$ turun), atau menambah bantuan sosial. Secara otomatis, penerimaan pajak progresif akan turun dan klaim tunjangan pengangguran naik sehingga menahan kejatuhan daya beli.\n\n(b) Saat terjadi jurang inflasi ($Y_e > Y_f$): pemerintah menempuh kebijakan fiskal diskresioner kontraktif dengan anggaran surplus, yaitu memangkas atau menunda belanja negara ($G$ turun) dan menaikkan tarif pajak ($T$ naik). Secara otomatis, kenaikan pendapatan masyarakat menyebabkan pajak progresif terpotong lebih besar sehingga meredam pemanasan ekonomi.',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan kebijakan diskresioner dan penstabil otomatis dengan tepat',
        weight: 35,
        keywords: ['diskresioner', 'penstabil otomatis', 'built-in', 'otomatis', 'pajak progresif', 'undang-undang'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan kebijakan ekspansif dan anggaran defisit saat jurang deflasi',
        weight: 35,
        keywords: ['deflasi', 'ekspansif', 'defisit', 'pengangguran', 'menaikkan belanja', 'menurunkan pajak'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan kebijakan kontraktif dan anggaran surplus saat jurang inflasi',
        weight: 30,
        keywords: ['inflasi', 'kontraktif', 'surplus', 'memangkas', 'menurunkan belanja', 'menaikkan pajak'],
      },
    ],
    explanation:
      'Kebijakan fiskal modern bersifat counter-cyclical: defisit/ekspansif saat resesi dan surplus/kontraktif saat inflasi, baik melalui keputusan diskresioner maupun penstabil otomatis.',
  },
  {
    id: 'ekonomi-e-09',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Sajikan perhitungan keseimbangan 4 sektor, saldo anggaran, neraca perdagangan, dan dampak ekspor.',
    prompt:
      'Diketahui parameter perekonomian terbuka (4 sektor) dalam Rp triliun sebagai berikut: $C = 180 + 0{,}8Y_d$, pajak proporsional $T = 0{,}25Y$, investasi $I = 250$, belanja pemerintah $G = 320$, ekspor $X = 350$, dan impor $M = 100 + 0{,}1Y$. Hitunglah: (1) pendapatan nasional keseimbangan ($Y_e$), (2) saldo anggaran pemerintah ($T - G$) dan neraca perdagangan ($X - M$) pada posisi keseimbangan, (3) angka pengganda perekonomian terbuka ($k_4$), serta (4) pendapatan keseimbangan baru ($Y_2$) dan saldo neraca perdagangan baru apabila ekspor meningkat sebesar $\\Delta X = +100$ triliun.',
    minWords: 25,
    placeholder: 'Hitung Ye, T-G, X-M, k4, Y2, dan saldo neraca perdagangan baru...',
    modelAnswer:
      '1. Keseimbangan awal: dari $T = 0{,}25Y$ diperoleh $Y_d = 0{,}75Y$, sehingga $C = 180 + 0{,}8(0{,}75Y) = 180 + 0{,}6Y$. Maka $AE = 180 + 0{,}6Y + 250 + 320 + 350 - (100 + 0{,}1Y) = 1.000 + 0{,}5Y$. Syarat $Y = AE$ memberikan $0{,}5Y = 1.000 \\Rightarrow Y_e = 2.000$ triliun.\n\n2. Posisi anggaran dan perdagangan pada $Y_e = 2.000$: pajak $T = 0{,}25(2.000) = 500$ triliun, sehingga anggaran pemerintah surplus $T - G = 500 - 320 = +180$ triliun. Nilai impor $M = 100 + 0{,}1(2.000) = 300$ triliun, sehingga neraca perdagangan surplus $X - M = 350 - 300 = +50$ triliun. (Bukti identitas: $S = 120$, sehingga $(S - I) + (T - G) = (120 - 250) + 180 = +50 = X - M$.)\n\n3. Angka pengganda 4 sektor: $k_4 = \\frac{1}{1 - b(1 - t) + m} = \\frac{1}{1 - 0{,}8(0{,}75) + 0{,}1} = \\frac{1}{1 - 0{,}6 + 0{,}1} = \\frac{1}{0{,}5} = 2$.\n\n4. Dampak kenaikan ekspor $\\Delta X = +100$ triliun: $\\Delta Y = k_4 \\times \\Delta X = 2 \\times 100 = +200$ triliun, sehingga $Y_2 = 2.000 + 200 = 2.200$ triliun. Pada $Y_2 = 2.200$, ekspor menjadi $X_2 = 450$ triliun dan impor naik menjadi $M_2 = 100 + 0{,}1(2.200) = 320$ triliun. Neraca perdagangan baru mengalami surplus sebesar $450 - 320 = +130$ triliun (bertambah 80 triliun, bukan 100 triliun, karena impor naik 20 triliun).',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung Ye = 2.000 triliun dengan persamaan AE yang benar',
        weight: 25,
        keywords: ['2000', '2.000', '1000', '1.000', '0,5', '0.5', '0,6', '0.6'],
      },
      {
        id: 'r2',
        label: 'Menghitung surplus anggaran +180 dan surplus perdagangan +50',
        weight: 25,
        keywords: ['500', '180', '300', '50', 'surplus'],
      },
      {
        id: 'r3',
        label: 'Menghitung multiplier k4 = 2 dan keseimbangan baru Y2 = 2.200',
        weight: 25,
        keywords: ['2200', '2.200', '200', 'k4', 'multiplier', 'pengganda'],
      },
      {
        id: 'r4',
        label: 'Menghitung impor baru 320 dan surplus perdagangan baru +130',
        weight: 25,
        keywords: ['450', '320', '130', '80', '20', 'neraca perdagangan'],
      },
    ],
    explanation:
      'Kenaikan ekspor sebesar 100 menaikkan pendapatan sebesar 200 karena $k_4 = 2$. Namun karena $MPM = 0{,}1$, impor ikut naik 20 sehingga perbaikan neto neraca perdagangan hanya $+80$ (dari $+50$ menjadi $+130$).',
  },
  {
    id: 'ekonomi-e-10',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Analisis keterkaitan antara bocoran impor, identitas sektoral, dan kebijakan perdagangan.',
    prompt:
      'Mengapa nilai angka pengganda (multiplier) pada perekonomian terbuka selalu lebih kecil dibandingkan perekonomian tertutup apabila kecenderungan mengimpor marjinal ($m$) positif? Selain itu, gunakan identitas keseimbangan $(S - I) + (T - G) = X - M$ untuk menjelaskan fenomena defisit kembar (twin deficits), serta sebutkan minimal tiga langkah kebijakan untuk memperbaiki defisit neraca perdagangan tanpa menimbulkan resesi tajam.',
    minWords: 25,
    placeholder: 'Jelaskan peran bocoran impor m, fenomena twin deficits, dan solusi kebijakan...',
    modelAnswer:
      '1. Alasan multiplier ekonomi terbuka lebih kecil: pada perekonomian terbuka terdapat bocoran tambahan berupa impor ($M = M_0 + mY$ dengan $m > 0$). Setiap kali pendapatan nasional bertambah, sebagian dana tersebut mengalir ke luar negeri untuk membeli barang impor sehingga tidak kembali memicu perputaran belanja domestik. Secara matematis, penyebut angka pengganda bertambah menjadi $1 - b(1 - t) + m$, yang membuat nilainya lebih kecil dibandingkan ekonomi tertutup.\n\n2. Fenomena defisit kembar (twin deficits): dari syarat keseimbangan suntikan dan bocoran $I + G + X = S + T + M$, diperoleh identitas $(S - I) + (T - G) = X - M$. Apabila anggaran pemerintah mengalami defisit besar ($T - G < 0$) sementara tabungan swasta tidak mencukupi investasi swasta ($S - I \\le 0$), maka neraca perdagangan ($X - M$) otomatis ikut mengalami defisit. Inilah kondisi yang disebut defisit kembar (defisit fiskal bersamaan dengan defisit perdagangan).\n\n3. Kebijakan memperbaiki defisit perdagangan tanpa memicu resesi: (a) meningkatkan mutu, inovasi, dan promosi ekspor agar $X_0$ bergeser naik, (b) mengembangkan industri substitusi impor guna menekan ketergantungan impor ($M_0$ dan $m$), serta (c) menjaga nilai tukar (kurs) mata uang tetap kompetitif dan mengendalikan inflasi domestik agar harga produk lokal lebih bersaing di pasar internasional.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan bocoran impor m membuat penyebut multiplier membesar dan nilainya mengecil',
        weight: 35,
        keywords: ['bocoran', 'impor', 'penyebut', 'lebih kecil', 'm', 'mpm', 'perputaran'],
      },
      {
        id: 'r2',
        label: 'Menurunkan atau memakai identitas (S-I)+(T-G)=X-M untuk menjelaskan twin deficits',
        weight: 35,
        keywords: ['twin deficits', 'defisit kembar', 'defisit', 'anggaran', 'perdagangan', 'tabungan', 'investasi'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan minimal tiga langkah kebijakan tanpa resesi (ekspor, substitusi impor, kurs/inflasi)',
        weight: 30,
        keywords: ['mutu', 'promosi ekspor', 'substitusi impor', 'kurs', 'nilai tukar', 'inflasi', 'daya saing'],
      },
    ],
    explanation:
      'Bocoran impor memperkecil efek pengganda domestik, dan identitas $(S - I) + (T - G) = X - M$ menunjukkan bahwa defisit fiskal cenderung mendorong defisit perdagangan bila tabungan swasta tidak meningkat.',
  },
];

export const ekonomiEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Contoh Esai Uraian: Analisis perhitungan jurang inflasi serta pemilihan instrumen kebijakan fiskal kontraktif pada sistem pajak tetap.',
  question: {
    id: 'ekonomi-ex-06',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Sajikan langkah perhitungan jurang inflasi dan jelaskan opsi kebijakan fiskal kontraktif yang tepat.',
    prompt:
      'Suatu perekonomian 3 sektor dengan sistem pajak tetap dan $MPC = 0{,}75$ saat ini berada pada keseimbangan $Y_e = 3.600$ miliar, padahal pendapatan nasional kesempatan kerja penuh adalah $Y_f = 3.200$ miliar. Hitunglah besarnya jurang inflasi (inflationary gap) dan jelaskan dua alternatif kebijakan fiskal kontraktif tunggal (melalui perubahan $G$ saja atau perubahan $T$ saja) untuk mengembalikan perekonomian ke $Y_f$.',
    minWords: 25,
    placeholder: 'Tuliskan perhitungan multiplier, jurang inflasi, serta opsi perubahan G dan T...',
    modelAnswer:
      '1. Angka pengganda: dengan $MPC = 0{,}75$ pada sistem pajak tetap, $k_G = \\frac{1}{1 - 0{,}75} = 4$ dan $k_T = \\frac{-0{,}75}{1 - 0{,}75} = -3$.\n\n2. Jurang inflasi: kelebihan output di atas kapasitas penuh adalah $Y_e - Y_f = 3.600 - 3.200 = 400$ miliar. Maka besarnya jurang inflasi adalah $\\frac{400}{k_G} = \\frac{400}{4} = 100$ miliar (kelebihan pengeluaran agregat pada tingkat $Y_f$).\n\n3. Alternatif kebijakan fiskal kontraktif: pertama, pemerintah dapat memangkas belanja negara sebesar $\\Delta G = -100$ miliar agar $\\Delta Y = 4 \\times (-100) = -400$ miliar. Kedua, apabila hanya menggunakan instrumen pajak tetap, pemerintah harus menaikkan pajak sebesar $\\Delta T = \\frac{-400}{-3} = 133{,}33$ miliar rupiah. Nominal kenaikan pajak lebih besar daripada pemangkasan belanja karena sebagian penurunan daya beli dari pajak ditanggung oleh penurunan tabungan rumah tangga.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung multiplier kG = 4 dan kT = -3',
        weight: 35,
        keywords: ['4', '-3', 'kg', 'kt', 'multiplier', 'pengganda'],
      },
      {
        id: 'r2',
        label: 'Menghitung kelebihan output 400 dan jurang inflasi 100 miliar',
        weight: 35,
        keywords: ['400', '100', 'jurang inflasi', 'inflationary gap', '3200', '3.200'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan alternatif delta G = -100 atau delta T = +133,33 miliar',
        weight: 30,
        keywords: ['-100', '133,33', '133.33', 'memangkas', 'menaikkan pajak', 'kontraktif'],
      },
    ],
    explanation:
      'Kelebihan output sebesar 400 dengan multiplier $k_G = 4$ berarti terdapat jurang inflasi sebesar 100. Untuk menutupnya, pemerintah dapat memilih $\\Delta G = -100$ atau $\\Delta T \\approx +133{,}33$.',
  },
};
