import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const akuntansiEssayQuestions: EssayQuestion[] = [
  {
    id: 'akuntansi-e-01',
    courseId: 'akuntansi',
    topic: 'Akuntansi Dagang & Jurnal Khusus',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Uraikan perbandingan secara jelas, terstruktur, dan gunakan nama akun yang tepat.',
    prompt:
      'Jelaskan perbedaan mendasar antara sistem pencatatan persediaan perpetual dan sistem periodik dalam akuntansi perusahaan dagang. Fokuskan perbandingan Anda pada tiga aspek: (1) akun yang didebit saat membeli barang dagang dan membayar ongkos angkut pembelian (FOB Shipping Point), (2) cara mencatat transaksi penjualan barang dagang, serta (3) cara menentukan nilai Beban Pokok Penjualan (HPP) dan saldo persediaan akhir.',
    minWords: 25,
    placeholder: 'Bandingkan sistem perpetual dan periodik pada aspek pembelian, penjualan, dan penentuan HPP...',
    modelAnswer:
      '1. Pembelian dan ongkos angkut (FOB Shipping Point): pada sistem perpetual, setiap pembelian barang dagang dan biaya angkut pembelian langsung didebit ke akun Persediaan (serta retur dan potongan pembelian langsung dikredit ke Persediaan). Sebaliknya, pada sistem periodik digunakan akun terpisah yaitu Pembelian, Beban Angkut Pembelian, Retur Pembelian, dan Potongan Pembelian.\n\n2. Pencatatan penjualan: pada sistem perpetual, setiap transaksi penjualan dicatat melalui dua pasang jurnal, yaitu mencatat pendapatan sebesar harga jual (Debit Kas/Piutang Dagang, Kredit Penjualan) dan sekaligus mencatat keluarnya barang (Debit Beban Pokok Penjualan, Kredit Persediaan). Pada sistem periodik, penjualan hanya dicatat satu pasang jurnal sebesar harga jual tanpa menjurnal HPP saat itu.\n\n3. Penentuan HPP dan persediaan akhir: pada sistem perpetual, saldo Persediaan dan HPP selalu terbarui setiap saat di buku besar, dan penghitungan fisik (stock opname) akhir periode berfungsi untuk verifikasi/rekonsiliasi selisih fisik. Pada sistem periodik, HPP baru dapat dihitung di akhir periode setelah penghitungan fisik persediaan akhir dengan rumus $\\text{HPP} = \\text{Persediaan Awal} + \\text{Pembelian Bersih} - \\text{Persediaan Akhir}$.',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan akun pembelian dan ongkos angkut (Persediaan vs Pembelian & Beban Angkut)',
        weight: 35,
        keywords: ['persediaan', 'pembelian', 'beban angkut', 'retur pembelian', 'potongan pembelian', 'perpetual', 'periodik'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan pencatatan penjualan dua jurnal (perpetual) vs satu jurnal (periodik)',
        weight: 35,
        keywords: ['dua', 'satu', 'penjualan', 'beban pokok penjualan', 'hpp', 'piutang', 'kas'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan penentuan HPP dan fungsi stock opname pada kedua sistem',
        weight: 30,
        keywords: ['fisik', 'stock opname', 'persediaan akhir', 'pembelian bersih', 'persediaan awal', 'akhir periode'],
      },
    ],
    explanation:
      'Sistem perpetual memutakhirkan akun Persediaan dan HPP secara langsung pada setiap transaksi, sedangkan sistem periodik menampung transaksi di akun sementara dan menghitung HPP di akhir periode lewat penghitungan fisik.',
  },
  {
    id: 'akuntansi-e-02',
    courseId: 'akuntansi',
    topic: 'Akuntansi Dagang & Jurnal Khusus',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Sajikan langkah perhitungan laporan laba rugi perusahaan dagang secara berurutan.',
    prompt:
      'Berdasarkan data keuangan PD Sinar Gemilang (sistem periodik) untuk tahun 2025 pada tabel di atas, hitunglah secara bertahap: (1) Pembelian Bersih, (2) Barang Tersedia untuk Dijual dan Beban Pokok Penjualan (HPP), (3) Penjualan Bersih, serta (4) Laba Kotor dan Laba Bersih tahun berjalan.',
    visual: {
      kind: 'table',
      title: 'Data Akun PD Sinar Gemilang (Tahun 2025)',
      headers: ['Komponen Akun', 'Nominal (Rp)'],
      rows: [
        ['Persediaan Awal (1 Jan 2025)', '35.000.000'],
        ['Pembelian', '160.000.000'],
        ['Beban Angkut Pembelian', '8.000.000'],
        ['Retur Pembelian', '5.000.000'],
        ['Potongan Pembelian', '3.000.000'],
        ['Persediaan Akhir (31 Des 2025)', '45.000.000'],
        ['Penjualan Bruto', '240.000.000'],
        ['Retur Penjualan', '6.000.000'],
        ['Potongan Penjualan', '4.000.000'],
        ['Beban Operasi Total', '42.000.000'],
      ],
    },
    minWords: 25,
    placeholder: 'Tuliskan perhitungan Pembelian Bersih, HPP, Penjualan Bersih, Laba Kotor, dan Laba Bersih...',
    modelAnswer:
      '1. Pembelian Bersih $= \\text{Pembelian} + \\text{Beban Angkut Pembelian} - \\text{Retur Pembelian} - \\text{Potongan Pembelian} = 160.000.000 + 8.000.000 - 5.000.000 - 3.000.000 = \\text{Rp}160.000.000$.\n\n2. Barang Tersedia untuk Dijual $= \\text{Persediaan Awal} + \\text{Pembelian Bersih} = 35.000.000 + 160.000.000 = \\text{Rp}195.000.000$. Maka $\\text{HPP} = 195.000.000 - 45.000.000 = \\text{Rp}150.000.000$.\n\n3. Penjualan Bersih $= \\text{Penjualan Bruto} - \\text{Retur Penjualan} - \\text{Potongan Penjualan} = 240.000.000 - 6.000.000 - 4.000.000 = \\text{Rp}230.000.000$.\n\n4. Laba Kotor $= \\text{Penjualan Bersih} - \\text{HPP} = 230.000.000 - 150.000.000 = \\text{Rp}80.000.000$. Laba Bersih $= \\text{Laba Kotor} - \\text{Beban Operasi} = 80.000.000 - 42.000.000 = \\text{Rp}38.000.000$.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung Pembelian Bersih = Rp160.000.000 dengan tepat',
        weight: 25,
        keywords: ['160000000', '160.000.000', 'pembelian bersih', '8000000', '5000000', '3000000'],
      },
      {
        id: 'r2',
        label: 'Menghitung BTUD Rp195.000.000 dan HPP Rp150.000.000',
        weight: 25,
        keywords: ['195000000', '195.000.000', '150000000', '150.000.000', 'hpp', 'tersedia untuk dijual'],
      },
      {
        id: 'r3',
        label: 'Menghitung Penjualan Bersih = Rp230.000.000',
        weight: 25,
        keywords: ['230000000', '230.000.000', 'penjualan bersih', 'retur penjualan', 'potongan penjualan'],
      },
      {
        id: 'r4',
        label: 'Menghitung Laba Kotor Rp80.000.000 dan Laba Bersih Rp38.000.000',
        weight: 25,
        keywords: ['80000000', '80.000.000', '38000000', '38.000.000', 'laba kotor', 'laba bersih'],
      },
    ],
    explanation:
      'Dalam laporan laba rugi multiple-step, Penjualan Bersih (Rp230.000.000) dikurangi HPP (Rp150.000.000) menghasilkan Laba Kotor (Rp80.000.000), kemudian dikurangi Beban Operasi (Rp42.000.000) menghasilkan Laba Bersih (Rp38.000.000).',
  },
  {
    id: 'akuntansi-e-03',
    courseId: 'akuntansi',
    topic: 'Akuntansi Dagang & Jurnal Khusus',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Uraikan ayat jurnal beserta nominal Debit/Kredit yang seimbang dan alasan perlakuan akuntansinya.',
    prompt:
      'UD Nusantara menggunakan sistem persediaan PERPETUAL dan mencatat rangkaian transaksi berikut pada bulan Juni 2025:\n- 3 Juni: Membeli barang dagang secara kredit dari PT Barata senilai Rp20.000.000 dengan syarat 2/10, n/30, FOB Shipping Point.\n- 5 Juni: Membayar ongkos angkut pembelian secara tunai sebesar Rp800.000 kepada perusahaan ekspedisi.\n- 7 Juni: Mengembalikan barang dagang cacat senilai Rp2.000.000 kepada PT Barata.\n- 13 Juni: Melunasi seluruh sisa utang dagang kepada PT Barata.\nSusunlah penjelasan dan ayat jurnal (Debit dan Kredit) untuk keempat tanggal tersebut, lalu jelaskan berapa saldo kos neto persediaan yang diperoleh dari transaksi ini.',
    minWords: 25,
    placeholder: 'Tuliskan jurnal tanggal 3, 5, 7, dan 13 Juni beserta perhitungan diskon dan kos neto persediaan...',
    modelAnswer:
      '1. Tanggal 3 Juni (pembelian kredit sistem perpetual): Debit Persediaan Rp20.000.000, Kredit Utang Dagang Rp20.000.000.\n\n2. Tanggal 5 Juni (ongkos angkut FOB Shipping Point): Debit Persediaan Rp800.000, Kredit Kas Rp800.000. Karena sistem perpetual tidak memakai akun Beban Angkut Pembelian, ongkos kirim langsung dikapitalisasi ke Persediaan.\n\n3. Tanggal 7 Juni (retur pembelian kredit): Debit Utang Dagang Rp2.000.000, Kredit Persediaan Rp2.000.000.\n\n4. Tanggal 13 Juni (pelunasan dalam masa diskon 10 hari sejak 3 Juni): sisa utang kepada PT Barata adalah Rp20.000.000 - Rp2.000.000 = Rp18.000.000 (ongkos kirim Rp800.000 dibayar terpisah ke ekspedisi sehingga tidak masuk basis diskon). Potongan 2% x Rp18.000.000 = Rp360.000, sehingga kas dibayar Rp17.640.000. Jurnal: Debit Utang Dagang Rp18.000.000, Kredit Kas Rp17.640.000, Kredit Persediaan Rp360.000.\n\nSaldo kos neto persediaan yang masuk adalah Rp20.000.000 + Rp800.000 - Rp2.000.000 - Rp360.000 = Rp18.440.000.',
    rubric: [
      {
        id: 'r1',
        label: 'Jurnal 3 Juni benar (D Persediaan / K Utang Dagang Rp20.000.000)',
        weight: 20,
        keywords: ['20000000', '20.000.000', 'persediaan', 'utang dagang', '3 juni'],
      },
      {
        id: 'r2',
        label: 'Jurnal 5 Juni benar (D Persediaan / K Kas Rp800.000)',
        weight: 20,
        keywords: ['800000', '800.000', 'persediaan', 'kas', 'ongkos angkut', '5 juni'],
      },
      {
        id: 'r3',
        label: 'Jurnal 7 Juni benar (D Utang Dagang / K Persediaan Rp2.000.000)',
        weight: 25,
        keywords: ['2000000', '2.000.000', 'retur', 'utang dagang', 'persediaan', '7 juni'],
      },
      {
        id: 'r4',
        label: 'Jurnal 13 Juni (diskon Rp360.000, kas Rp17.640.000) dan kos neto Rp18.440.000',
        weight: 35,
        keywords: ['18000000', '18.000.000', '360000', '360.000', '17640000', '17.640.000', '18440000', '18.440.000'],
      },
    ],
    explanation:
      'Dalam sistem perpetual, seluruh transaksi yang memengaruhi harga perolehan persediaan (pembelian, ongkos angkut, retur, dan diskon tunai) langsung dicatat ke akun Persediaan. Ongkos kirim ke ekspedisi tidak termasuk basis diskon pemasok.',
  },
  {
    id: 'akuntansi-e-04',
    courseId: 'akuntansi',
    topic: 'Aset Tetap & Penyusutan',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jelaskan konsep akuntansi secara tepat dan berikan contoh pos pengeluaran.',
    prompt:
      'Dalam akuntansi aset tetap, jelaskan apa yang dimaksud dengan depresiasi (penyusutan) dan mengapa depresiasi bukanlah proses penilaian harga pasar maupun penyisihan dana tunai untuk membeli aset pengganti. Selanjutnya, bedakan perlakuan akuntansi antara Tanah dan Penyempurnaan Tanah (Land Improvements) beserta masing-masing dua contoh biaya yang termasuk di dalamnya.',
    minWords: 25,
    placeholder: 'Jelaskan konsep alokasi kos depresiasi dan bedakan Tanah dengan Penyempurnaan Tanah...',
    modelAnswer:
      'Depresiasi adalah proses alokasi kos perolehan aset tetap berwujud secara sistematis dan rasional menjadi beban selama masa manfaatnya, sesuai prinsip penandingan (matching principle). Depresiasi bukan proses penilaian (valuation) karena nilai buku aset tetap mencerminkan kos historis yang belum dialokasikan, bukan harga jual pasar wajar. Depresiasi juga bukan proses pengumpulan uang tunai (cash fund) karena jurnal depresiasi (Debit Beban Depresiasi, Kredit Akumulasi Depresiasi) tidak menyentuh akun Kas sama sekali.\n\nPerbedaan Tanah dan Penyempurnaan Tanah terletak pada masa manfaat dan penyusutannya. Tanah memiliki masa manfaat yang tidak terbatas sehingga tidak disusutkan; contoh biayanya meliputi harga beli tanah, biaya notaris/balik nama, komisi perantara, perataan lahan, dan biaya pembongkaran bangunan tua neto. Sebaliknya, Penyempurnaan Tanah adalah fasilitas tambahan di atas lahan yang memiliki umur ekonomis terbatas sehingga wajib disusutkan; contohnya meliputi pembuatan pagar keliling, pengaspalan area parkir, trotoar, dan lampu penerangan halaman.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan depresiasi sebagai alokasi kos sistematis dan bukan penilaian pasar',
        weight: 35,
        keywords: ['alokasi kos', 'cost allocation', 'sistematis', 'masa manfaat', 'bukan penilaian', 'harga pasar', 'nilai buku'],
      },
      {
        id: 'r2',
        label: 'Menjelaskan depresiasi bukan penyisihan kas (tidak memengaruhi akun Kas)',
        weight: 30,
        keywords: ['bukan', 'kas', 'dana tunai', 'akumulasi depresiasi', 'beban depresiasi', 'aset pengganti'],
      },
      {
        id: 'r3',
        label: 'Membedakan Tanah (tidak disusutkan) dan Penyempurnaan Tanah (disusutkan) beserta contoh',
        weight: 35,
        keywords: ['tanah', 'tidak disusutkan', 'penyempurnaan tanah', 'pagar', 'parkir', 'aspal', 'notaris', 'perataan'],
      },
    ],
    explanation:
      'Depresiasi adalah alokasi kos (bukan valuasi maupun tabungan kas). Di antara aset lahan, hanya Penyempurnaan Tanah yang disusutkan karena umurnya terbatas.',
  },
  {
    id: 'akuntansi-e-05',
    courseId: 'akuntansi',
    topic: 'Aset Tetap & Penyusutan',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Sajikan perbandingan tabel/uraian beban penyusutan tahun ke-1 sampai tahun ke-4 dan jelaskan aturan tahun terakhir.',
    prompt:
      'Pada 1 Januari 2024, PT Logam Nusantara membeli sebuah mesin produksi seharga Rp100.000.000 dengan taksiran nilai residu Rp10.000.000 dan masa manfaat 4 tahun. Hitunglah beban penyusutan tahun ke-1 hingga tahun ke-4 beserta nilai buku akhir tahun ke-4 menggunakan: (1) Metode Garis Lurus, dan (2) Metode Saldo Menurun Ganda (Double-Declining Balance). Jelaskan pula aturan pembatasan nilai residu pada tahun terakhir metode Saldo Menurun Ganda.',
    minWords: 25,
    placeholder: 'Hitung depresiasi tiap tahun untuk Garis Lurus dan Saldo Menurun Ganda serta jelaskan pembatasan tahun ke-4...',
    modelAnswer:
      '1. Metode Garis Lurus: beban per tahun $= \\frac{100.000.000 - 10.000.000}{4} = \\text{Rp}22.500.000$ konstan untuk Tahun 1, 2, 3, dan 4. Total akumulasi depresiasi $= \\text{Rp}90.000.000$, sehingga nilai buku akhir Tahun 4 tepat sebesar nilai residu Rp10.000.000.\n\n2. Metode Saldo Menurun Ganda: tarif garis lurus $= 1/4 = 25\\%$, sehingga tarif ganda $= 2 \\times 25\\% = 50\\%$. Dasar perhitungan adalah nilai buku awal tahun (nilai residu tidak dikurangkan di tahun awal):\n- Tahun 1 (2024): $50\\% \\times 100.000.000 = \\text{Rp}50.000.000$ (nilai buku akhir Rp50.000.000).\n- Tahun 2 (2025): $50\\% \\times 50.000.000 = \\text{Rp}25.000.000$ (nilai buku akhir Rp25.000.000).\n- Tahun 3 (2026): $50\\% \\times 25.000.000 = \\text{Rp}12.500.000$ (nilai buku akhir Rp12.500.000).\n- Tahun 4 (2027): jika dikalikan 50%, beban akan menjadi Rp6.250.000 yang menurunkan nilai buku ke Rp6.250.000 (di bawah residu Rp10.000.000). Karena aset tidak boleh disusutkan di bawah nilai residunya, beban Tahun 4 dibatasi (plug) sebesar $12.500.000 - 10.000.000 = \\text{Rp}2.500.000$, menyisakan nilai buku akhir Rp10.000.000.\n\nTotal penyusutan selama 4 tahun pada kedua metode sama persis yaitu Rp90.000.000.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung Garis Lurus Rp22.500.000 per tahun dan total Rp90.000.000',
        weight: 25,
        keywords: ['22500000', '22.500.000', 'garis lurus', '90000000', '90.000.000'],
      },
      {
        id: 'r2',
        label: 'Menghitung tarif ganda 50% serta Tahun 1 (Rp50 jt) dan Tahun 2 (Rp25 jt)',
        weight: 25,
        keywords: ['50%', '50000000', '50.000.000', '25000000', '25.000.000'],
      },
      {
        id: 'r3',
        label: 'Menghitung Tahun 3 (Rp12.500.000) dan Tahun 4 dibatasi (Rp2.500.000)',
        weight: 25,
        keywords: ['12500000', '12.500.000', '2500000', '2.500.000', '10000000', '10.000.000'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan aturan pembatasan nilai residu pada tahun terakhir SMG',
        weight: 25,
        keywords: ['nilai residu', 'di bawah', 'plug', 'dibatasi', 'tahun terakhir', '6250000', '6.250.000'],
      },
    ],
    explanation:
      'Kedua metode menghasilkan total depresiasi yang sama (Rp90.000.000). Saldo Menurun Ganda mempercepat beban di awal tahun dan membatasi beban tahun terakhir agar nilai buku akhir tepat berhenti di nilai residu Rp10.000.000.',
  },
  {
    id: 'akuntansi-e-06',
    courseId: 'akuntansi',
    topic: 'Aset Tetap & Penyusutan',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Hitung depresiasi tahun parsial untuk ketiga metode dan jelaskan perbedaannya.',
    prompt:
      'Pada tanggal 1 Oktober 2025, PT Trans Cepat membeli sebuah truk pengiriman seharga Rp130.000.000 dengan nilai residu Rp10.000.000, masa manfaat 5 tahun, dan estimasi total jarak tempuh 100.000 km. Selama periode 1 Oktober hingga 31 Desember 2025, truk tersebut telah menempuh jarak aktual 8.000 km. Hitunglah beban depresiasi tahun 2025 menggunakan: (1) Garis Lurus, (2) Unit Aktivitas, dan (3) Saldo Menurun Ganda (tarif ganda 40%). Jelaskan mengapa metode Unit Aktivitas tidak dikalikan pecahan waktu 3/12.',
    minWords: 25,
    placeholder: 'Hitung depresiasi 2025 untuk ketiga metode dan jelaskan perlakuan 3/12...',
    modelAnswer:
      'Dasar depresiasi $= 130.000.000 - 10.000.000 = \\text{Rp}120.000.000$, dan masa pemakaian tahun 2025 adalah 3 bulan (Oktober sampai Desember, yaitu 3/12 tahun).\n\n1. Metode Garis Lurus: beban setahun penuh $= 120.000.000 / 5 = \\text{Rp}24.000.000$. Karena hanya dipakai 3 bulan, beban tahun 2025 $= 24.000.000 \\times \\frac{3}{12} = \\text{Rp}6.000.000$.\n\n2. Metode Unit Aktivitas: tarif per km $= 120.000.000 / 100.000 = \\text{Rp}1.200$ per km. Beban tahun 2025 $= 8.000 \\text{ km} \\times \\text{Rp}1.200 = \\text{Rp}9.600.000$.\n\n3. Metode Saldo Menurun Ganda: tarif ganda $= 2 \\times (1/5) = 40\\%$ atas kos penuh Rp130.000.000. Beban tahun 2025 $= 40\\% \\times 130.000.000 \\times \\frac{3}{12} = \\text{Rp}13.000.000$.\n\nAlasan metode Unit Aktivitas tidak dikalikan 3/12: Garis Lurus dan Saldo Menurun Ganda berbasis waktu tahunan sehingga harus diproporsikan 3/12 untuk pembelian di tengah tahun. Sebaliknya, metode Unit Aktivitas berbasis pemakaian fisik aktual; angka 8.000 km sudah mencerminkan aktivitas nyata selama Oktober hingga Desember 2025 saja, sehingga tidak boleh dikalikan 3/12 lagi.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung depresiasi Garis Lurus tahun 2025 = Rp6.000.000',
        weight: 25,
        keywords: ['6000000', '6.000.000', '24000000', '24.000.000', '3/12', 'garis lurus'],
      },
      {
        id: 'r2',
        label: 'Menghitung tarif Rp1.200/km dan Unit Aktivitas 2025 = Rp9.600.000',
        weight: 25,
        keywords: ['1200', '1.200', '9600000', '9.600.000', '8000', 'unit aktivitas'],
      },
      {
        id: 'r3',
        label: 'Menghitung Saldo Menurun Ganda tahun 2025 = Rp13.000.000',
        weight: 25,
        keywords: ['13000000', '13.000.000', '40%', '52000000', 'saldo menurun'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan mengapa Unit Aktivitas tidak dikalikan 3/12',
        weight: 25,
        keywords: ['tidak dikalikan', 'aktual', 'pemakaian', 'berbasis waktu', 'aktivitas', 'oktober'],
      },
    ],
    explanation:
      'Garis Lurus (Rp6.000.000) dan SMG (Rp13.000.000) dikalikan 3/12 karena berbasis waktu tahunan, sedangkan Unit Aktivitas (Rp9.600.000) langsung memakai jarak tempuh aktual 8.000 km.',
  },
  {
    id: 'akuntansi-e-07',
    courseId: 'akuntansi',
    topic: 'Piutang & Kerugian Piutang',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Bandingkan jurnal dan dampak laporan keuangan kedua metode penghapusan piutang.',
    prompt:
      'Bandingkan Metode Penghapusan Langsung dan Metode Cadangan dalam akuntansi piutang tak tertagih pada tiga kejadian berikut: (1) penaksiran kerugian piutang di akhir tahun, (2) penghapusan piutang debitur pailit sebesar Rp2.000.000, dan (3) pembatalan penghapusan apabila debitur ternyata sanggup melunasi pada tahun buku berikutnya (setelah tutup buku). Jelaskan pula dampak penghapusan piutang pada Metode Cadangan terhadap Nilai Realisasi Bersih (Net Realizable Value) piutang.',
    minWords: 25,
    placeholder: 'Bandingkan jurnal penaksiran, penghapusan, pemulihan lintas tahun, dan dampak NRV...',
    modelAnswer:
      '1. Penaksiran akhir periode: Metode Langsung tidak membuat jurnal taksiran karena tidak membentuk rekening cadangan. Sebaliknya, Metode Cadangan menaksir kerugian di akhir periode dengan jurnal Debit Kerugian Piutang dan Kredit Cadangan Kerugian Piutang (CKP).\n\n2. Penghapusan piutang debitur pailit (Rp2.000.000): Metode Langsung mendebit Kerugian Piutang dan mengkredit Piutang Dagang Rp2.000.000. Metode Cadangan mendebit Cadangan Kerugian Piutang dan mengkredit Piutang Dagang Rp2.000.000.\n\n3. Pemulihan piutang pada tahun buku berikutnya: pada Metode Langsung, karena beban tahun lalu sudah ditutup, pembatalannya mendebit Piutang Dagang dan mengkredit Penerimaan Kembali Piutang (Penghasilan Lain-lain) Rp2.000.000. Pada Metode Cadangan, pembatalannya selalu membalik jurnal penghapusan yaitu Debit Piutang Dagang dan Kredit Cadangan Kerugian Piutang Rp2.000.000 (baik tahun sama maupun tahun berikutnya).\n\n4. Dampak terhadap Nilai Realisasi Bersih (NRV): pada Metode Cadangan, penghapusan piutang tidak mengubah NRV maupun beban laba rugi, karena baik Piutang Dagang maupun akun pengurangnya (CKP) sama-sama berkurang sebesar Rp2.000.000.',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan penaksiran akhir periode (tidak ada vs Debit Kerugian Piutang / Kredit CKP)',
        weight: 25,
        keywords: ['penaksiran', 'tidak membuat', 'kerugian piutang', 'cadangan kerugian piutang', 'ckp'],
      },
      {
        id: 'r2',
        label: 'Membedakan jurnal penghapusan Rp2.000.000 pada kedua metode',
        weight: 25,
        keywords: ['penghapusan', '2000000', '2.000.000', 'piutang dagang', 'kerugian piutang', 'ckp'],
      },
      {
        id: 'r3',
        label: 'Membedakan akun kredit saat pemulihan lintas tahun (Penerimaan Kembali Piutang vs CKP)',
        weight: 25,
        keywords: ['penerimaan kembali piutang', 'penghasilan lain-lain', 'tahun berikutnya', 'tutup buku', 'ckp'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan NRV tidak berubah saat penghapusan di Metode Cadangan',
        weight: 25,
        keywords: ['tidak berubah', 'nilai realisasi bersih', 'nrv', 'sama-sama berkurang', 'net realizable'],
      },
    ],
    explanation:
      'Metode Cadangan menjaga konsistensi penandingan beban dan menjaga NRV tetap sama saat penghapusan piutang. Pada pemulihan lintas tahun, hanya Metode Langsung yang mengkredit akun Penerimaan Kembali Piutang.',
  },
  {
    id: 'akuntansi-e-08',
    courseId: 'akuntansi',
    topic: 'Piutang & Kerugian Piutang',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Sajikan perhitungan, jurnal penyesuaian, saldo akhir CKP, dan Nilai Realisasi Bersih untuk ketiga skenario.',
    prompt:
      'Per 31 Desember 2025, saldo akhir Piutang Dagang PT Bintang Timur adalah Rp80.000.000. Berdasarkan hasil Analisa Umur Piutang, taksiran total saldo akhir Cadangan Kerugian Piutang (CKP) yang dibutuhkan adalah Rp3.200.000 (setara 4% dari saldo piutang). Buatlah perhitungan, ayat jurnal penyesuaian, saldo akhir CKP, dan Nilai Realisasi Bersih (NRV) untuk tiga skenario terpisah berikut:\n(a) Metode "dinaikkan menjadi" (Analisa Umur Piutang) bila saldo awal CKP bersaldo Kredit Rp900.000.\n(b) Metode "dinaikkan menjadi" (Analisa Umur Piutang) bila saldo awal CKP bersaldo Debit Rp500.000.\n(c) Metode "dinaikkan dengan" (4% saldo piutang) bila saldo awal CKP bersaldo Kredit Rp900.000.',
    minWords: 25,
    placeholder: 'Tuliskan perhitungan beban, jurnal penyesuaian, saldo akhir CKP, dan NRV untuk skenario a, b, dan c...',
    modelAnswer:
      'Skenario (a) Dinaikkan menjadi, CKP awal Kredit Rp900.000: target saldo akhir CKP adalah Kredit Rp3.200.000, sehingga penyesuaian yang dibutuhkan $= 3.200.000 - 900.000 = \\text{Rp}2.300.000$. Jurnal: Debit Kerugian Piutang Rp2.300.000, Kredit CKP Rp2.300.000. Saldo akhir CKP = Rp3.200.000 (Kredit), sehingga NRV $= 80.000.000 - 3.200.000 = \\text{Rp}76.800.000$.\n\nSkenario (b) Dinaikkan menjadi, CKP awal Debit Rp500.000: agar saldo akhir berubah dari Debit Rp500.000 menjadi Kredit Rp3.200.000, perusahaan harus menutup defisit debit sekaligus membentuk saldo kredit target, yaitu $3.200.000 + 500.000 = \\text{Rp}3.700.000$. Jurnal: Debit Kerugian Piutang Rp3.700.000, Kredit CKP Rp3.700.000. Saldo akhir CKP = Rp3.200.000 (Kredit), dan NRV $= \\text{Rp}76.800.000$.\n\nSkenario (c) Dinaikkan dengan (4%), CKP awal Kredit Rp900.000: metode ini mengabaikan saldo awal dan menjurnal penuh $4\\% \\times 80.000.000 = \\text{Rp}3.200.000$. Jurnal: Debit Kerugian Piutang Rp3.200.000, Kredit CKP Rp3.200.000. Saldo akhir CKP menjadi $900.000 + 3.200.000 = \\text{Rp}4.100.000$ (Kredit), sehingga NRV $= 80.000.000 - 4.100.000 = \\text{Rp}75.900.000$.',
    rubric: [
      {
        id: 'r1',
        label: 'Skenario (a): beban Rp2.300.000, CKP akhir Rp3.200.000, NRV Rp76.800.000',
        weight: 30,
        keywords: ['2300000', '2.300.000', '3200000', '3.200.000', '76800000', '76.800.000'],
      },
      {
        id: 'r2',
        label: 'Skenario (b): beban Rp3.700.000 (menutup saldo Debit Rp500.000), NRV Rp76.800.000',
        weight: 35,
        keywords: ['3700000', '3.700.000', '500000', 'debit', '76800000', '76.800.000'],
      },
      {
        id: 'r3',
        label: 'Skenario (c): beban Rp3.200.000 penuh, CKP akhir Rp4.100.000, NRV Rp75.900.000',
        weight: 35,
        keywords: ['3200000', '4100000', '4.100.000', '75900000', '75.900.000', 'dinaikkan dengan'],
      },
    ],
    explanation:
      'Metode "dinaikkan menjadi" selalu menghasilkan saldo akhir CKP tepat pada target (Rp3.200.000) dan NRV Rp76.800.000, sedangkan metode "dinaikkan dengan" menambahkan penuh hasil persentase ke saldo awal CKP.',
  },
  {
    id: 'akuntansi-e-09',
    courseId: 'akuntansi',
    topic: 'Kas, Pengendalian Internal & Rekonsiliasi Bank',
    type: 'essay',
    difficulty: 'mudah',
    instruction: 'Jelaskan konsep Fraud Triangle dan prinsip aktivitas pengendalian internal yang relevan.',
    prompt:
      'Dalam pengendalian kas dan aset perusahaan, jelaskan tiga elemen Segitiga Kecurangan (Fraud Triangle) yang mendorong karyawan melakukan kecurangan (fraud). Menurut Anda, elemen manakah yang paling dapat dikendalikan secara langsung oleh manajemen perusahaan, dan sebutkan minimal tiga prinsip aktivitas pengendalian internal beserta contoh penerapannya dalam pengelolaan kas.',
    minWords: 25,
    placeholder: 'Uraikan 3 elemen Fraud Triangle, elemen yang paling dapat dikendalikan, dan 3 contoh pengendalian...',
    modelAnswer:
      'Tiga elemen dalam Fraud Triangle adalah: (1) Kesempatan (Opportunity), yaitu celah akibat lemahnya pengawasan atau sistem pengendalian internal yang memungkinkan kecurangan terjadi tanpa terdeteksi; (2) Tekanan Keuangan (Financial Pressure), yaitu dorongan kebutuhan ekonomi pribadi atau target kerja yang berlebihan; dan (3) Rasionalisasi (Rationalization), yaitu pembenaran moral yang dibuat pelaku atas tindakannya.\n\nElemen yang paling dapat dikendalikan secara langsung oleh manajemen perusahaan adalah Kesempatan (Opportunity), karena tekanan keuangan pribadi dan sikap moral karyawan berada di luar jangkauan penuh perusahaan, sedangkan rancangan sistem pengendalian internal sepenuhnya dikelola perusahaan.\n\nContoh tiga prinsip aktivitas pengendalian internal untuk kas: (a) Pemisahan tugas, misalnya memisahkan staf pemegang fisik uang kas dengan staf pencatat buku besar; (b) Prosedur dokumentasi, yaitu menggunakan faktur, kuitansi, dan cek bernomor urut tercetak; (c) Kontrol sumber daya manusia, seperti mewajibkan cuti tahunan dan rotasi tugas agar kecurangan yang ditutupi segera terungkap; (atau verifikasi internal independen melalui rekonsiliasi bank oleh pihak yang tidak memegang kas).',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan ketiga elemen Fraud Triangle (Opportunity, Financial Pressure, Rationalization)',
        weight: 35,
        keywords: ['kesempatan', 'opportunity', 'tekanan', 'pressure', 'rasionalisasi', 'rationalization'],
      },
      {
        id: 'r2',
        label: 'Menyatakan bahwa Kesempatan (Opportunity) paling dapat dikendalikan perusahaan',
        weight: 30,
        keywords: ['kesempatan', 'opportunity', 'dikendalikan', 'sistem', 'pengawasan', 'manajemen'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan minimal tiga prinsip pengendalian internal beserta contoh pengelolaan kas',
        weight: 35,
        keywords: ['pemisahan tugas', 'dokumentasi', 'bernomor urut', 'cuti', 'rotasi', 'verifikasi', 'brankas'],
      },
    ],
    explanation:
      'Meminimalkan peluang (opportunity) melalui pemisahan tugas, dokumentasi bernomor urut, kontrol fisik, verifikasi independen, dan kewajiban cuti merupakan benteng utama pencegahan fraud atas kas.',
  },
  {
    id: 'akuntansi-e-10',
    courseId: 'akuntansi',
    topic: 'Kas, Pengendalian Internal & Rekonsiliasi Bank',
    type: 'essay',
    difficulty: 'sulit',
    instruction: 'Susun perhitungan rekonsiliasi dua sisi, ayat jurnal penyesuaian yang seimbang, dan jelaskan pos yang tidak dijurnal.',
    prompt:
      'Per 30 Juni 2025, PT Karya Mandiri mencatat data rekonsiliasi bank sebagai berikut:\n- Saldo kas menurut rekening koran bank: Rp75.000.000.\n- Saldo kas menurut buku perusahaan: Rp62.500.000.\n- Setoran dalam perjalanan (deposit in transit): Rp14.000.000.\n- Cek yang masih beredar (outstanding checks): Rp19.000.000.\n- Bank telah menagih wesel tagih pokok Rp10.000.000 ditambah bunga Rp600.000 dan memotong biaya penagihan Rp100.000 (rekening dikredit bersih Rp10.500.000).\n- Cek kosong (NSF) dari pelanggan dikembalikan bank: Rp2.750.000.\n- Biaya administrasi bulanan bank: Rp250.000.\nHitunglah saldo kas yang benar pada kedua sisi (Bank dan Buku), susunlah ayat jurnal penyesuaian yang wajib dibuat perusahaan, serta jelaskan mengapa setoran dalam perjalanan dan cek beredar tidak dibuatkan jurnal penyesuaian.',
    minWords: 25,
    placeholder: 'Susun rekonsiliasi sisi Bank dan sisi Buku, buat jurnal penyesuaian, dan jelaskan pos sisi Bank...',
    modelAnswer:
      '1. Rekonsiliasi Sisi Bank:\nSaldo menurut rekening koran Rp75.000.000 + Setoran dalam perjalanan Rp14.000.000 - Cek beredar Rp19.000.000 = Saldo kas benar Rp70.000.000.\n\n2. Rekonsiliasi Sisi Buku Perusahaan:\nSaldo menurut buku Rp62.500.000 + Penagihan wesel bersih Rp10.500.000 - Cek kosong (NSF) Rp2.750.000 - Biaya administrasi bank Rp250.000 = Saldo kas benar Rp70.000.000 (seimbang).\n\n3. Ayat jurnal penyesuaian (hanya untuk pos sisi Buku):\n- Penagihan wesel: Debit Kas Rp10.500.000, Debit Beban Administrasi Bank Rp100.000, Kredit Wesel Tagih Rp10.000.000, Kredit Pendapatan Bunga Rp600.000 (Total Debit = Total Kredit = Rp10.600.000).\n- Cek kosong (NSF): Debit Piutang Dagang Rp2.750.000, Kredit Kas Rp2.750.000.\n- Biaya administrasi bank: Debit Beban Administrasi Bank Rp250.000, Kredit Kas Rp250.000.\n\n4. Alasan setoran dalam perjalanan dan cek beredar tidak dijurnal: kedua transaksi tersebut sudah dicatat dengan benar dalam buku perusahaan; perbedaan timbul semata-mata karena jeda waktu kliring dan pencatatan di pihak bank, sehingga tidak memerlukan koreksi jurnal di pembukuan perusahaan.',
    rubric: [
      {
        id: 'r1',
        label: 'Menghitung rekonsiliasi sisi Bank = Rp70.000.000',
        weight: 25,
        keywords: ['75000000', '14000000', '19000000', '70000000', '70.000.000', 'deposit in transit', 'cek beredar'],
      },
      {
        id: 'r2',
        label: 'Menghitung rekonsiliasi sisi Buku = Rp70.000.000 (seimbang)',
        weight: 25,
        keywords: ['62500000', '10500000', '2750000', '250000', '70000000', '70.000.000', 'seimbang'],
      },
      {
        id: 'r3',
        label: 'Menyusun ketiga jurnal penyesuaian sisi Buku dengan Debit = Kredit',
        weight: 30,
        keywords: ['wesel tagih', 'pendapatan bunga', 'piutang dagang', 'beban administrasi bank', '10600000', '2750000', '250000'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan mengapa pos sisi Bank tidak dibuatkan jurnal penyesuaian',
        weight: 20,
        keywords: ['sudah dicatat', 'jeda waktu', 'kliring', 'sisi bank', 'tidak dijurnal'],
      },
    ],
    explanation:
      'Kedua sisi rekonsiliasi menghasilkan saldo kas benar Rp70.000.000. Perusahaan hanya menjurnal pos penyesuaian sisi Buku (wesel, NSF, dan biaya admin), bukan pos sisi Bank.',
  },
];

export const akuntansiEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Contoh Esai Uraian: Perbedaan sistem Dana Tetap (Imprest) dan Fluktuasi beserta jurnal pengisian kembali kas kecil dengan selisih kas.',
  question: {
    id: 'akuntansi-ex-06',
    courseId: 'akuntansi',
    topic: 'Kas, Pengendalian Internal & Rekonsiliasi Bank',
    type: 'essay',
    difficulty: 'sedang',
    instruction: 'Uraikan perbedaan kedua metode kas kecil dan susunlah jurnal pengisian kembali yang seimbang.',
    prompt:
      'Jelaskan perbedaan utama antara pengelolaan kas kecil sistem Dana Tetap (Imprest) dan sistem Fluktuasi. Selanjutnya, sebuah perusahaan membentuk kas kecil sistem Imprest sebesar Rp3.000.000. Pada akhir minggu terdapat bukti pengeluaran berupa beban prangko Rp1.100.000, perlengkapan Rp900.000, dan beban angkut penjualan Rp450.000, sementara sisa uang fisik di kotak kas kecil hanya Rp520.000. Hitunglah besarnya selisih kas dan kas pengisian kembali, lalu tuliskan jurnal pengisian kembalinya!',
    minWords: 25,
    placeholder: 'Bandingkan Imprest vs Fluktuasi, hitung selisih kas, dan buat jurnal pengisian kembali...',
    modelAnswer:
      'Perbedaan utama: pada sistem Dana Tetap (Imprest), pengeluaran kas kecil tidak langsung dijurnal saat terjadi (hanya dikumpulkan buktinya) dan beban baru dijurnal saat pengisian kembali sehingga saldo akun Kas Kecil tetap konstan sebesar Rp3.000.000. Sebaliknya, pada sistem Fluktuasi setiap pengeluaran langsung dicatat dengan mengkredit akun Kas Kecil sehingga saldonya berubah-ubah.\n\nPerhitungan pengisian kembali:\nTotal bukti pengeluaran $= 1.100.000 + 900.000 + 450.000 = \\text{Rp}2.450.000$. Sisa uang yang seharusnya ada $= 3.000.000 - 2.450.000 = \\text{Rp}550.000$. Karena sisa fisik hanya Rp520.000, terjadi kekurangan kas (Cash Over and Short) sebesar Rp30.000. Dana cek yang dicairkan untuk mengembalikan saldo ke Rp3.000.000 adalah $3.000.000 - 520.000 = \\text{Rp}2.480.000$.\n\nJurnal pengisian kembali:\nDebit Beban Prangko Rp1.100.000, Debit Perlengkapan Rp900.000, Debit Beban Angkut Penjualan Rp450.000, Debit Selisih Kas (Cash Over and Short) Rp30.000, dan Kredit Kas Rp2.480.000 (bukan Kas Kecil).',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan waktu pencatatan beban dan stabilitas saldo Kas Kecil (Imprest vs Fluktuasi)',
        weight: 35,
        keywords: ['imprest', 'fluktuasi', 'tetap', 'konstan', 'pengisian kembali', 'langsung'],
      },
      {
        id: 'r2',
        label: 'Menghitung kekurangan kas Rp30.000 dan pengisian kembali Rp2.480.000',
        weight: 35,
        keywords: ['2450000', '550000', '30000', '30.000', '2480000', '2.480.000'],
      },
      {
        id: 'r3',
        label: 'Menyusun jurnal pengisian kembali dengan Debit Selisih Kas dan Kredit Kas',
        weight: 30,
        keywords: ['selisih kas', 'cash over and short', 'beban prangko', 'perlengkapan', 'kredit kas'],
      },
    ],
    explanation:
      'Pada sistem Imprest, akun yang dikredit saat pengisian kembali adalah Kas (bukan Kas Kecil). Kekurangan fisik Rp30.000 didebit ke akun Selisih Kas (Cash Over and Short) agar total Debit sama dengan Kredit Kas Rp2.480.000.',
  },
};
