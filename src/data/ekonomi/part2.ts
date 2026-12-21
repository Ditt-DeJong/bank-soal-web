import type { Question } from '../../types/quiz';

export const ekonomiQuestionsPart2: Question[] = [
  // =========================================================================
  // BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal (ekonomi-051 .. ekonomi-075)
  // =========================================================================
  {
    id: 'ekonomi-051',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih syarat keseimbangan perekonomian 3 sektor yang paling tepat.',
    prompt:
      'Masuknya sektor pemerintah ke dalam perekonomian memunculkan aliran pengeluaran pemerintah ($G$) dan pemungutan pajak ($T$). Bagaimana bentuk syarat keseimbangan pendapatan nasional menurut pendekatan pengeluaran-pendapatan dan pendekatan suntikan-bocoran pada ekonomi 3 sektor?',
    options: [
      '$Y = C + I + G$ dan $I + G = S + T$',
      '$Y = C + I + T$ dan $I + T = S + G$',
      '$Y = C + S + G$ dan $S + I = T + G$',
      '$Y = C + I + G + T$ dan $I = S + T$',
    ],
    correctIndex: 0,
    explanation:
      'Dalam perekonomian 3 sektor, belanja pemerintah ($G$) merupakan suntikan ke dalam aliran pendapatan sedangkan pajak ($T$) merupakan bocoran. Karena $Y = C + S + T$ dan $AE = C + I + G$, keseimbangan $Y = AE$ menghasilkan $I + G = S + T$.',
  },
  {
    id: 'ekonomi-052',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Tentukan fungsi konsumsi terhadap Y setelah dikenakan pajak tetap.',
    prompt:
      'Diketahui fungsi konsumsi awal sebelum pajak adalah $C = 100 + 0{,}8Y_d$. Jika pemerintah memungut pajak tetap sebesar $T = 50$, tentukan nilai intersep baru fungsi konsumsi terhadap pendapatan nasional ($Y$) serta besarnya konsumsi ($C$) ketika $Y = 1.000$.',
    blanks: [
      {
        label: 'Intersep baru konsumsi terhadap Y',
        acceptedAnswers: ['60'],
        mode: 'number',
      },
      {
        label: 'Besarnya konsumsi (C) saat Y = 1.000',
        prefix: 'C =',
        acceptedAnswers: ['860'],
        mode: 'number',
      },
    ],
    explanation:
      'Substitusikan $Y_d = Y - T = Y - 50$ ke fungsi konsumsi: $C = 100 + 0{,}8(Y - 50) = 100 + 0{,}8Y - 40 = 60 + 0{,}8Y$. Intersep barunya menjadi $60$. Saat $Y = 1.000$, konsumsi $C = 60 + 0{,}8(1.000) = 860$.',
  },
  {
    id: 'ekonomi-053',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih perbedaan yang tepat antara pajak langsung dan pajak tak langsung.',
    prompt:
      'Manakah pernyataan yang paling tepat membedakan pajak langsung dengan pajak tak langsung dalam sistem perpajakan?',
    options: [
      'Pajak langsung dipungut langsung dari wajib pajak dan bebannya tidak dapat digeser kepada pihak lain (misalnya Pajak Penghasilan), sedangkan pajak tak langsung bebannya dapat digeserkan kepada pembeli (misalnya PPN).',
      'Pajak langsung hanya dipungut dari perusahaan manufaktur, sedangkan pajak tak langsung hanya dipungut dari pegawai negeri.',
      'Pajak langsung selalu bertarif regresif, sedangkan pajak tak langsung selalu bertarif progresif.',
      'Pajak langsung tidak mengurangi pendapatan disposebel rumah tangga, sedangkan pajak tak langsung mengurangi tabungan perusahaan.',
    ],
    correctIndex: 0,
    explanation:
      'Pajak langsung (seperti PPh) dikenakan langsung atas pendapatan atau kekayaan pihak yang menanggung bebannya. Sebaliknya, pajak tak langsung (seperti PPN dan cukai) disetorkan oleh produsen/penjual tetapi bebannya dapat digeserkan ke konsumen melalui harga jual.',
  },
  {
    id: 'ekonomi-054',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan struktur tarif pajak di sebelah kiri dengan karakteristiknya di sebelah kanan.',
    prompt: 'Jodohkan jenis-jenis pengenaan pajak berikut dengan definisi yang paling tepat:',
    pairs: [
      {
        left: 'Pajak Progresif',
        right: 'Persentase tarif pajak meningkat seiring bertambahnya tingkat pendapatan',
      },
      {
        left: 'Pajak Proporsional',
        right: 'Persentase tarif pajak tetap sama pada berbagai tingkat pendapatan ($T = tY$)',
      },
      {
        left: 'Pajak Regresif',
        right: 'Persentase beban pajak terhadap pendapatan justru menurun ketika pendapatan meningkat',
      },
      {
        left: 'Pajak Tetap (*Lump-sum Tax*)',
        right: 'Jumlah nominal pajak sama besar tanpa dipengaruhi besarnya pendapatan ($T = T_0$)',
      },
    ],
    explanation:
      'Struktur tarif pajak menentukan bagaimana rasio pajak terhadap pendapatan ($T/Y$) berubah ketika $Y$ naik: meningkat pada pajak progresif, konstan pada pajak proporsional, dan menurun pada pajak regresif maupun pajak tetap nominal.',
  },
  {
    id: 'ekonomi-055',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah pendapatan keseimbangan dan tabungan pada ekonomi 3 sektor dengan pajak tetap.',
    prompt:
      'Perhatikan diagram keseimbangan $Y = AE$ untuk perekonomian 3 sektor di atas. Diketahui $C = 150 + 0{,}75Y_d$, pajak tetap $T = 80$, investasi $I = 210$, dan belanja pemerintah $G = 200$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) dan tabungan rumah tangga pada keseimbangan ($S_e$).',
    visual: {
      kind: 'econ-chart',
      title: 'Keseimbangan Ekonomi 3 Sektor (Pajak Tetap)',
      chartType: 'ae-y',
      annotations: { ae: 'AE = C + I + G', ye: 'Ye' },
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['2000'],
        mode: 'number',
      },
      {
        label: 'Tabungan keseimbangan (Se)',
        prefix: 'Se =',
        acceptedAnswers: ['330'],
        mode: 'number',
      },
    ],
    explanation:
      'Fungsi konsumsi terhadap $Y$ adalah $C = 150 + 0{,}75(Y - 80) = 90 + 0{,}75Y$. Dari $Y = C + I + G$ diperoleh $Y = 90 + 0{,}75Y + 210 + 200 = 500 + 0{,}75Y \\Rightarrow 0{,}25Y = 500 \\Rightarrow Y_e = 2.000$. Pada $Y_e = 2.000$, $Y_d = 2.000 - 80 = 1.920$, sehingga $S_e = -150 + 0{,}25(1.920) = 330$ (memenuhi $S + T = 330 + 80 = 410 = I + G$).',
  },
  {
    id: 'ekonomi-056',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Bandingkan besarnya efek pengganda dari belanja pemerintah dan pajak tetap.',
    statement:
      'Penurunan pajak tetap sebesar $\\Delta T = -100$ miliar akan menghasilkan pertambahan pendapatan nasional keseimbangan yang lebih besar daripada kenaikan belanja pemerintah sebesar $\\Delta G = +100$ miliar.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Pada pajak tetap, $|k_T| = \\frac{b}{1-b}$ selalu lebih kecil daripada $k_G = \\frac{1}{1-b}$ (karena $0 < b < 1$). Sebagian dari pengurangan pajak akan ditabung oleh rumah tangga, sedangkan belanja pemerintah $G$ langsung masuk 100% ke pengeluaran agregat pada putaran pertama.',
  },
  {
    id: 'ekonomi-057',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah keseimbangan 3 sektor dengan pajak proporsional dan posisi anggaran pemerintah.',
    prompt:
      'Merujuk pada grafik suntikan-bocoran $I + G = S + T$ di atas, diketahui $C = 200 + 0{,}8Y_d$, pajak proporsional $T = 0{,}25Y$, investasi $I = 300$, dan pengeluaran pemerintah $G = 300$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) serta saldo anggaran pemerintah ($T - G$) pada posisi keseimbangan.',
    visual: {
      kind: 'econ-chart',
      title: 'Pendekatan Suntikan - Bocoran 3 Sektor (Pajak Proporsional)',
      chartType: 'injection-leakage',
      annotations: { inj: 'I + G', leak: 'S + T', ye: 'Ye' },
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['2000'],
        mode: 'number',
      },
      {
        label: 'Saldo anggaran pemerintah (T - G)',
        prefix: 'T - G =',
        acceptedAnswers: ['200'],
        mode: 'number',
      },
    ],
    explanation:
      'Karena $T = 0{,}25Y$, maka $Y_d = 0{,}75Y$ dan $C = 200 + 0{,}8(0{,}75Y) = 200 + 0{,}6Y$. Pada keseimbangan $Y = C + I + G \\Rightarrow Y = 200 + 0{,}6Y + 300 + 300 = 800 + 0{,}6Y \\Rightarrow 0{,}4Y = 800 \\Rightarrow Y_e = 2.000$. Pajak yang terkumpul $T = 0{,}25(2.000) = 500$, sehingga saldo anggaran $T - G = 500 - 300 = +200$ (surplus anggaran).',
  },
  {
    id: 'ekonomi-058',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua dampak penerapan pajak proporsional yang benar (lebih dari satu jawaban).',
    prompt:
      'Dibandingkan dengan sistem pajak tetap ($T = T_0$), apakah konsekuensi penerapan sistem pajak pendapatan proporsional ($T = tY$, dengan $0 < t < 1$) dalam analisis ekonomi 3 sektor?',
    options: [
      'Kemiringan (slope) fungsi konsumsi terhadap $Y$ menjadi lebih landai, turun dari $b$ menjadi $b(1 - t)$.',
      'Nilai angka pengganda (*multiplier*) belanja pemerintah menjadi lebih kecil karena tambahan pajak menjadi bocoran.',
      'Berperan sebagai penstabil otomatis (*built-in stabilizer*) yang meredam fluktuasi pendapatan nasional.',
      'Penerimaan pajak pemerintah ($T$) meningkat otomatis ketika pendapatan nasional ($Y$) mengalami ekspansi.',
      'Membuat nilai angka pengganda pengeluaran pemerintah menjadi lebih besar daripada sistem pajak tetap.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Pajak proporsional mengubah $C = a + b(1-t)Y$, sehingga slope berkurang dari $b$ menjadi $b(1-t)$ dan multiplier mengecil menjadi $\\frac{1}{1 - b(1-t)}$. Pajak yang ikut naik saat boom dan turun saat resesi menjadikannya *built-in stabilizer*.',
  },
  {
    id: 'ekonomi-059',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Hitung nilai multiplier belanja pemerintah pada ekonomi 3 sektor dengan pajak proporsional.',
    prompt:
      'Dalam perekonomian 3 sektor dengan pajak proporsional, diketahui kecenderungan mengonsumsi marjinal $MPC = 0{,}75$ dan tarif pajak proporsional $t = 0{,}20$. Berapakah besarnya angka pengganda (*multiplier*) pengeluaran pemerintah ($k_G$)?',
    options: ['2,5', '4,0', '3,0', '5,0'],
    correctIndex: 0,
    explanation:
      'Rumus multiplier belanja pemerintah dengan pajak proporsional adalah $k_G = \\frac{1}{1 - b + bt} = \\frac{1}{1 - b(1 - t)}$. Dengan $b = 0{,}75$ dan $t = 0{,}20$, diperoleh $k_G = \\frac{1}{1 - 0{,}75 + 0{,}75(0{,}20)} = \\frac{1}{0{,}25 + 0{,}15} = \\frac{1}{0{,}40} = 2{,}5$.',
  },
  {
    id: 'ekonomi-060',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung besarnya jurang deflasi (deflationary gap) dari grafik kesenjangan berikut.',
    prompt:
      'Grafik di atas menggambarkan kondisi perekonomian di bawah kapasitas kesempatan kerja penuh ($Y_0 < Y_f$). Diketahui keseimbangan saat ini $Y_0 = 2.400$, pendapatan nasional kesempatan kerja penuh $Y_f = 3.000$, $MPC = 0{,}8$, dan pajak bersifat tetap. Hitunglah besarnya jurang deflasi (*deflationary gap*), yang juga merupakan tambahan belanja pemerintah ($\\Delta G$) untuk mencapai $Y_f$.',
    visual: {
      kind: 'econ-chart',
      title: 'Jurang Deflasi pada Kesempatan Kerja Penuh (Yf)',
      chartType: 'gap',
    },
    blanks: [
      {
        label: 'Besarnya jurang deflasi / ΔG yang diperlukan',
        acceptedAnswers: ['120'],
        mode: 'number',
      },
    ],
    explanation:
      'Pada pajak tetap dengan $MPC = 0{,}8$, multiplier adalah $k_G = \\frac{1}{1 - 0{,}8} = 5$. Kekurangan output menuju kesempatan kerja penuh adalah $Y_f - Y_0 = 3.000 - 2.400 = 600$. Maka jurang deflasi (kekurangan pengeluaran agregat pada $Y_f$) sekaligus kebutuhan $\\Delta G$ adalah $\\frac{600}{5} = 120$.',
  },
  {
    id: 'ekonomi-061',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Hitung perubahan pajak tetap yang diperlukan untuk mendorong pendapatan nasional.',
    prompt:
      'Untuk mengatasi pengangguran dalam sistem pajak tetap dengan $MPC = 0{,}75$, pemerintah ingin menaikkan pendapatan nasional keseimbangan sebesar $\\Delta Y = 600$ miliar **hanya** melalui instrumen perubahan pajak ($\\Delta T$). Kebijakan pajak apakah yang harus ditempuh?',
    options: [
      'Menurunkan pajak tetap sebesar Rp 200 miliar ($\\Delta T = -200$)',
      'Menurunkan pajak tetap sebesar Rp 150 miliar ($\\Delta T = -150$)',
      'Menaikkan pajak tetap sebesar Rp 200 miliar ($\\Delta T = +200$)',
      'Menurunkan pajak tetap sebesar Rp 450 miliar ($\\Delta T = -450$)',
    ],
    correctIndex: 0,
    explanation:
      'Multiplier pajak tetap adalah $k_T = \\frac{-MPC}{1 - MPC} = \\frac{-0{,}75}{1 - 0{,}75} = -3$. Agar $\\Delta Y = +600$, diperlukan $\\Delta T = \\frac{\\Delta Y}{k_T} = \\frac{600}{-3} = -200$ miliar (pajak diturunkan sebesar Rp 200 miliar).',
  },
  {
    id: 'ekonomi-062',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi dampak kebijakan anggaran berimbang (*balanced budget multiplier*) pada sistem pajak tetap.',
    statement:
      'Jika dalam perekonomian 3 sektor dengan pajak tetap ($MPC = 0{,}8$), pemerintah menaikkan belanja pemerintah sebesar $\\Delta G = 100$ dan sekaligus menaikkan pajak tetap sebesar $\\Delta T = 100$, maka pendapatan nasional keseimbangan akan tetap bertambah sebesar $100$.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar (*Balanced Budget Multiplier* $= 1$). Dengan $MPC = 0{,}8$, $k_G = 5$ dan $k_T = -4$. Dampak gabungannya adalah $\\Delta Y = k_G \\Delta G + k_T \\Delta T = 5(100) + (-4)(100) = 500 - 400 = 100$.',
  },
  {
    id: 'ekonomi-063',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Hitung jurang inflasi dan kombinasi kebijakan fiskal kontraktif yang diperlukan.',
    prompt:
      'Suatu perekonomian mengalami tekanan inflasi dengan keseimbangan $Y_e = 4.500$, melampaui pendapatan nasional kesempatan kerja penuh $Y_f = 4.000$. Diketahui $MPC = 0{,}8$ dan sistem pajak adalah pajak tetap. Hitunglah besarnya jurang inflasi (*inflationary gap*), lalu jika pemerintah hanya memangkas belanja negara sebesar $\\Delta G = -60$, berapa kenaikan pajak ($\\Delta T$) yang masih dibutuhkan untuk tepat mencapai $Y_f$?',
    blanks: [
      {
        label: 'Besarnya jurang inflasi',
        acceptedAnswers: ['100'],
        mode: 'number',
      },
      {
        label: 'Kenaikan pajak tetap (ΔT) yang masih dibutuhkan',
        prefix: '+Rp',
        acceptedAnswers: ['50'],
        mode: 'number',
      },
    ],
    explanation:
      'Dengan $MPC = 0{,}8$, $k_G = 5$ dan $k_T = -4$. Kelebihan output adalah $4.500 - 4.000 = 500$, sehingga jurang inflasi $= \\frac{500}{5} = 100$. Pemangkasan $\\Delta G = -60$ menurunkan pendapatan sebesar $5 \\times (-60) = -300$. Sisa penurunan yang diperlukan adalah $-200$, yang dicapai melalui kenaikan pajak $\\Delta T = \\frac{-200}{-4} = +50$.',
  },
  {
    id: 'ekonomi-064',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua kebijakan fiskal diskresioner yang tepat untuk mengatasi jurang deflasi.',
    prompt:
      'Apabila perekonomian menghadapi resesi, pengangguran tinggi, dan jurang deflasi ($Y_e < Y_f$), instrumen kebijakan fiskal diskresioner manakah yang tepat ditempuh oleh pemerintah?',
    options: [
      'Menambah pengeluaran belanja pemerintah ($G$) untuk proyek infrastruktur dan layanan publik',
      'Menurunkan tarif pajak penghasilan atau menaikkan batas pendapatan tidak kena pajak guna meningkatkan $Y_d$',
      'Mengombinasikan kenaikan belanja pemerintah ($G$) dan penurunan pajak ($T$) melalui anggaran defisit',
      'Menambah pembayaran pindahan atau subsidi langsung untuk menggerakkan daya beli rumah tangga berpendapatan rendah',
      'Menaikkan tarif pajak secara tajam sekaligus memangkas belanja pemerintah untuk menciptakan surplus anggaran besar',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Untuk menutup jurang deflasi, pemerintah menjalankan kebijakan fiskal ekspansif guna menggeser kurva $AE$ ke atas: menaikkan $G$, menurunkan $T$, meningkatkan transfer/subsidi, atau kombinasi ketiganya. Opsi terakhir adalah kebijakan kontraktif yang justru memperparah pengangguran.',
  },
  {
    id: 'ekonomi-065',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kondisi makroekonomi di kiri dengan kebijakan fiskal yang sesuai di kanan.',
    prompt: 'Jodohkan situasi perekonomian dan anggaran berikut dengan respons kebijakan fiskal yang tepat:',
    pairs: [
      {
        left: 'Jurang deflasi dan pengangguran tinggi ($Y_e < Y_f$)',
        right: 'Kebijakan fiskal ekspansif (anggaran defisit: naikkan $G$ atau turunkan $T$)',
      },
      {
        left: 'Jurang inflasi dan permintaan berlebih ($Y_e > Y_f$)',
        right: 'Kebijakan fiskal kontraktif (anggaran surplus: turunkan $G$ atau naikkan $T$)',
      },
      {
        left: 'Anggaran Belanja Negara Surplus ($T > G$)',
        right: 'Penerimaan pajak melebihi pengeluaran pemerintah dalam satu tahun fiskal',
      },
      {
        left: 'Anggaran Belanja Negara Defisit ($T < G$)',
        right: 'Pengeluaran pemerintah melebihi penerimaan pajak sehingga perlu pembiayaan utang',
      },
    ],
    explanation:
      'Kebijakan fiskal bersifat *counter-cyclical*: saat resesi/deflasi ditempuh anggaran defisit untuk merangsang $AE$, sedangkan saat ekonomi terlalu panas (inflasi) ditempuh anggaran surplus untuk meredam $AE$.',
  },
  {
    id: 'ekonomi-066',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Tentukan bentuk fungsi tabungan terhadap Y setelah pengenaan pajak proporsional.',
    prompt:
      'Diketahui fungsi tabungan rumah tangga sebelum pajak adalah $S = -100 + 0{,}2Y_d$. Jika pemerintah menerapkan pajak proporsional sebesar $T = 0{,}25Y$, bagaimanakah bentuk fungsi tabungan terhadap pendapatan nasional ($Y$)?',
    options: [
      '$S = -100 + 0{,}15Y$',
      '$S = -100 + 0{,}25Y$',
      '$S = -125 + 0{,}20Y$',
      '$S = -75 + 0{,}15Y$',
    ],
    correctIndex: 0,
    explanation:
      'Dengan $T = 0{,}25Y$, pendapatan disposebel menjadi $Y_d = Y - 0{,}25Y = 0{,}75Y$. Substitusikan ke fungsi tabungan: $S = -100 + 0{,}2(0{,}75Y) = -100 + 0{,}15Y$.',
  },
  {
    id: 'ekonomi-067',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Analisis tabel ekonomi 3 sektor berikut untuk menentukan keseimbangan Ye dan pajak T.',
    prompt:
      'Diketahui perekonomian 3 sektor memiliki fungsi $C = 120 + 0{,}75Y_d$, pajak proporsional $T = 0{,}2Y$, investasi $I = 200$, dan belanja pemerintah $G = 280$. Berdasarkan skedul pada tabel di atas, tentukan pendapatan nasional keseimbangan ($Y_e$) dan besarnya penerimaan pajak ($T$) pada keseimbangan tersebut.',
    visual: {
      kind: 'table',
      title: 'Skedul Keseimbangan Ekonomi 3 Sektor (Rp miliar)',
      headers: ['Y', 'T = 0,2Y', 'Yd', 'C', 'S', 'I + G', 'AE = C + I + G'],
      rows: [
        ['1.000', '200', '800', '720', '80', '480', '1.200'],
        ['?', '?', '?', '?', '?', '480', '?'],
        ['2.000', '400', '1.600', '1.320', '280', '480', '1.800'],
      ],
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['1500'],
        mode: 'number',
      },
      {
        label: 'Penerimaan pajak (T) saat keseimbangan',
        prefix: 'T =',
        acceptedAnswers: ['300'],
        mode: 'number',
      },
    ],
    explanation:
      'Karena $T = 0{,}2Y$, maka $Y_d = 0{,}8Y$ dan $C = 120 + 0{,}75(0{,}8Y) = 120 + 0{,}6Y$. Pengeluaran agregat $AE = 120 + 0{,}6Y + 200 + 280 = 600 + 0{,}6Y$. Pada keseimbangan $Y = AE \\Rightarrow 0{,}4Y = 600 \\Rightarrow Y_e = 1.500$. Saat $Y_e = 1.500$, pajak $T = 0{,}2(1.500) = 300$, $C = 1.020$, $S = 180$, dan $S + T = 480 = I + G$.',
  },
  {
    id: 'ekonomi-068',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Bandingkan dampak ekspansi belanja pemerintah antara sistem pajak tetap dan pajak proporsional.',
    prompt:
      'Dalam suatu perekonomian dengan $MPC = 0{,}8$, pemerintah menaikkan belanja negara sebesar $\\Delta G = 200$ miliar. Berapakah selisih pertambahan pendapatan nasional ($\\Delta Y$) antara sistem pajak tetap dibandingkan sistem pajak proporsional dengan tarif $t = 0{,}25$?',
    options: [
      'Pada pajak tetap $\\Delta Y = 1.000$, sedangkan pada pajak proporsional $\\Delta Y = 500$ (lebih kecil 500 miliar).',
      'Pada pajak tetap $\\Delta Y = 800$, sedangkan pada pajak proporsional $\\Delta Y = 1.000$ (lebih besar 200 miliar).',
      'Keduanya menghasilkan pertambahan yang sama persis sebesar $\\Delta Y = 1.000$ miliar.',
      'Pada pajak tetap $\\Delta Y = 500$, sedangkan pada pajak proporsional $\\Delta Y = 400$ (lebih kecil 100 miliar).',
    ],
    correctIndex: 0,
    explanation:
      'Pada pajak tetap: $k_G = \\frac{1}{1 - 0{,}8} = 5$, sehingga $\\Delta Y = 5 \\times 200 = 1.000$. Pada pajak proporsional ($t = 0{,}25$): $k_G = \\frac{1}{1 - 0{,}8(1 - 0{,}25)} = \\frac{1}{1 - 0{,}6} = 2{,}5$, sehingga $\\Delta Y = 2{,}5 \\times 200 = 500$. Jadi dampak pada pajak proporsional lebih kecil 500 miliar karena sebagian pendapatan bocor ke pajak.',
  },
  {
    id: 'ekonomi-069',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasi mekanisme kerja penstabil otomatis (*built-in stabilizers*) dalam kebijakan fiskal.',
    statement:
      'Penstabil otomatis (*built-in stabilizers*) seperti pajak pendapatan progresif dan program jaminan pengangguran bekerja meredam gejolak siklus ekonomi secara otomatis tanpa menunggu pengesahan kebijakan atau undang-undang baru setiap kali terjadi resesi atau boom.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Saat resesi, pendapatan turun sehingga penerimaan pajak progresif otomatis turun dan klaim tunjangan pengangguran naik, menahan kejatuhan daya beli. Saat boom, pajak naik lebih cepat sehingga menahan pemanasan ekonomi secara otomatis.',
  },
  {
    id: 'ekonomi-070',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih semua analisis yang benar mengenai kombinasi kebijakan fiskal dan posisi anggaran.',
    prompt:
      'Misalkan pada kondisi awal anggaran pemerintah berimbang ($T = G = 400$) dengan $MPC = 0{,}75$ pada sistem pajak tetap ($k_G = 4$, $k_T = -3$). Jika perekonomian mengalami jurang deflasi sebesar $100$ (kekurangan $Y$ sebesar $400$), analisis manakah yang tepat?',
    options: [
      'Menambah $G$ sebesar $100$ ($\\Delta G = +100$) akan menutup jurang deflasi dan mengubah anggaran menjadi defisit sebesar $100$.',
      'Memotong pajak tetap sebesar $100$ ($\\Delta T = -100$) hanya menaikkan $Y$ sebesar $300$, belum cukup menutup jurang deflasi.',
      'Untuk menutup kekurangan $Y$ sebesar $400$ tanpa membuat anggaran defisit (anggaran tetap berimbang), pemerintah harus menaikkan $G$ sebesar $400$ dan menaikkan $T$ sebesar $400$.',
      'Kombinasi menaikkan $G$ sebesar $70$ dan menurunkan $T$ sebesar $40$ tepat menutup kekurangan $Y$ sebesar $400$.',
      'Menaikkan pajak sebesar $100$ tanpa mengubah $G$ akan memperkecil jurang deflasi.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Cek tiap opsi: (1) $\\Delta Y = 4(100) = 400$, anggaran defisit $100$; (2) $\\Delta Y = -3(-100) = 300 < 400$; (3) Balanced budget $\\Delta G = \\Delta T = 400 \\Rightarrow \\Delta Y = (4-3)(400) = 400$; (4) $4(70) + (-3)(-40) = 280 + 120 = 400$. Opsi ke-5 salah karena menaikkan pajak bersifat kontraktif.',
  },
  {
    id: 'ekonomi-071',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap jenis angka pengganda (multiplier) 3 sektor dengan rumusnya.',
    prompt: 'Dengan $b = MPC$ dan $t =$ tarif pajak proporsional, jodohkan setiap multiplier 3 sektor berikut dengan ekspresi matematisnya:',
    pairs: [
      {
        left: 'Multiplier belanja pemerintah ($k_G$) pada pajak tetap',
        right: '$\\frac{1}{1 - b}$',
      },
      {
        left: 'Multiplier pajak tetap ($k_T$)',
        right: '$\\frac{-b}{1 - b}$',
      },
      {
        left: 'Multiplier belanja pemerintah ($k_G$) pada pajak proporsional',
        right: '$\\frac{1}{1 - b + bt}$',
      },
      {
        left: 'Multiplier pajak tetap ($k_{T_0}$) pada sistem pajak $T = T_0 + tY$',
        right: '$\\frac{-b}{1 - b + bt}$',
      },
    ],
    explanation:
      'Pada sistem pajak proporsional $T = T_0 + tY$, terdapat tambahan kebocoran sebesar $bt$ pada penyebut setiap angka pengganda sehingga penyebutnya menjadi $1 - b + bt = 1 - b(1-t)$.',
  },
  {
    id: 'ekonomi-072',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilih pandangan kebijakan fiskal modern mengenai anggaran defisit dan surplus.',
    prompt:
      'Dalam kebijakan fiskal modern (fungsional) menurut analisis makroekonomi Keynesian, prinsip apakah yang diutamakan dalam menyusun Anggaran Pendapatan dan Belanja Negara?',
    options: [
      'Anggaran tidak harus selalu berimbang setiap tahun, melainkan disesuaikan dengan kondisi siklus ekonomi (defisit saat resesi, surplus saat inflasi).',
      'Anggaran negara wajib selalu surplus besar setiap tahun meskipun tingkat pengangguran tinggi.',
      'Pengeluaran pemerintah harus selalu dipangkas apabila sektor swasta mengurangi investasi.',
      'Pajak harus selalu dinaikkan ketika terjadi jurang deflasi agar belanja pemerintah tidak berutang.',
    ],
    correctIndex: 0,
    explanation:
      'Berbeda dengan pandangan klasik yang menuntut anggaran selalu berimbang, kebijakan fiskal modern menekankan peran stabilisasi: menggunakan defisit anggaran untuk memerangi resesi/pengangguran dan surplus anggaran untuk meredam inflasi.',
  },
  {
    id: 'ekonomi-073',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Hitung perubahan pendapatan nasional akibat penurunan komponen pajak tetap T0 pada pajak campuran.',
    prompt:
      'Suatu ekonomi 3 sektor menerapkan sistem pajak campuran $T = T_0 + 0{,}25Y$ dengan $MPC = 0{,}8$. Jika pemerintah menurunkan komponen pajak tetap $T_0$ sebesar $50$ miliar ($\\Delta T_0 = -50$), berapakah pertambahan pendapatan nasional keseimbangan ($\\Delta Y$)?',
    blanks: [
      {
        label: 'Pertambahan pendapatan nasional (ΔY)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['100'],
        mode: 'number',
      },
    ],
    explanation:
      'Multiplier terhadap perubahan $T_0$ pada pajak campuran adalah $k_{T_0} = \\frac{-b}{1 - b + bt} = \\frac{-0{,}8}{1 - 0{,}8 + 0{,}8(0{,}25)} = \\frac{-0{,}8}{0{,}4} = -2$. Jadi $\\Delta Y = -2 \\times (-50) = +100$ miliar rupiah.',
  },
  {
    id: 'ekonomi-074',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilih semua pernyataan yang tepat mengenai sistem pemungutan pajak.',
    prompt:
      'Pernyataan manakah yang tepat menggambarkan karakteristik pajak regresif, proporsional, dan progresif dalam perekonomian?',
    options: [
      'Pajak pendapatan berjenjang (tarif 5% untuk lapisan bawah hingga 30% untuk lapisan atas) adalah contoh pajak progresif.',
      'Pajak tetap nominal ($T = T_0$) bersifat regresif karena membebani persentase pendapatan lebih besar bagi kelompok berpendapatan rendah.',
      'Pada pajak proporsional, rasio pajak terhadap pendapatan ($T/Y$) konstan pada setiap tingkat pendapatan.',
      'Pajak Penjualan/PPN bertarif tunggal cenderung bersifat regresif terhadap pendapatan karena kelompok miskin membelanjakan proporsi pendapatan lebih besar.',
      'Pajak progresif berarti orang berpendapatan lebih tinggi membayar persentase pajak yang lebih kecil.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Tarif berjenjang yang naik mengikuti pendapatan adalah pajak progresif (sehingga opsi ke-5 salah). Sebaliknya, pajak tetap nominal maupun pajak konsumsi bertarif tunggal mengambil proporsi lebih besar dari pendapatan rumah tangga berpendapatan rendah sehingga bersifat regresif.',
  },
  {
    id: 'ekonomi-075',
    courseId: 'ekonomi',
    topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan instrumen kebijakan fiskal di kiri dengan contoh penerapannya di kanan.',
    prompt: 'Jodohkan jenis kebijakan pemerintah berikut dengan contoh tindakan yang sesuai:',
    pairs: [
      {
        left: 'Penstabil Otomatis (*Automatic Stabilizer*)',
        right: 'Penerimaan pajak pendapatan turun otomatis ketika ekonomi melambat tanpa perubahan UU',
      },
      {
        left: 'Kebijakan Fiskal Diskresioner Ekspansif',
        right: 'Pemerintah meluncurkan paket stimulus belanja infrastruktur baru saat resesi',
      },
      {
        left: 'Kebijakan Fiskal Diskresioner Kontraktif',
        right: 'Pemerintah menunda proyek belanja negara dan menaikkan tarif pajak saat inflasi tinggi',
      },
      {
        left: 'Pembiayaan Defisit Anggaran',
        right: 'Pemerintah menerbitkan surat utang negara untuk menutup selisih $G > T$',
      },
    ],
    explanation:
      'Kebijakan diskresioner memerlukan keputusan aktif pemerintah untuk mengubah $G$ atau tarif $T$, sedangkan penstabil otomatis bekerja melekat dalam struktur anggaran dan perpajakan.',
  },

  // =========================================================================
  // BAB 6: Keseimbangan Perekonomian Terbuka (ekonomi-076 .. ekonomi-100)
  // =========================================================================
  {
    id: 'ekonomi-076',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih alasan teoretis di balik rumus pengeluaran agregat ekonomi terbuka.',
    prompt:
      'Dalam analisis perekonomian terbuka (4 sektor), pengeluaran agregat ke atas produksi barang dalam negeri sering ditulis sebagai $AE = C + I + G + (X - M)$. Mengapa nilai impor ($M$) harus dikurangkan dalam persamaan tersebut?',
    options: [
      'Karena komponen konsumsi ($C$), investasi ($I$), dan belanja pemerintah ($G$) yang tercatat sudah mencakup pembelian barang impor, sehingga $M$ harus dikurangkan agar diperoleh pengeluaran atas barang domestik.',
      'Karena barang impor selalu dibeli secara kredit dan tidak pernah dibayar oleh rumah tangga.',
      'Karena ekspor suatu negara tidak dihitung sebagai bagian dari Produk Domestik Bruto.',
      'Karena impor merupakan sumber penerimaan pajak utama yang menambah pendapatan nasional.',
    ],
    correctIndex: 0,
    explanation:
      'Total konsumsi rumah tangga terdiri atas konsumsi produk dalam negeri dan produk impor ($C = C_{dn} + M$, atau secara agregat komponen impor melekat pada $C, I, G$). Agar $AE$ hanya mengukur permintaan terhadap barang yang diproduksi di dalam negeri ($C_{dn} + I + G + X$), maka nilai impor $M$ harus dikurangkan menjadi $AE = C + I + G + (X - M)$.',
  },
  {
    id: 'ekonomi-077',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Periksa syarat keseimbangan suntikan dan bocoran pada ekonomi 4 sektor.',
    statement:
      'Dalam perekonomian terbuka 4 sektor, keseimbangan pendapatan nasional menurut pendekatan suntikan-bocoran tercapai apabila jumlah investasi, pengeluaran pemerintah, dan ekspor sama dengan jumlah tabungan, pajak, dan impor ($I + G + X = S + T + M$).',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Pada ekonomi terbuka, ekspor ($X$) menambah suntikan di sisi permintaan agregat sedangkan impor ($M$) merupakan bocoran aliran pendapatan ke luar negeri, sehingga syarat suntikan $=$ bocoran menjadi $I + G + X = S + T + M$.',
  },
  {
    id: 'ekonomi-078',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah keseimbangan 4 sektor dan saldo neraca perdagangan.',
    prompt:
      'Perhatikan diagram keseimbangan $Y = AE$ untuk perekonomian terbuka di atas. Diketahui $C = 160 + 0{,}75Y_d$, pajak tetap $T = 80$, investasi $I = 200$, belanja pemerintah $G = 220$, ekspor $X = 180$, dan impor $M = 0{,}1Y$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) serta saldo neraca perdagangan ($X - M$) pada keseimbangan tersebut.',
    visual: {
      kind: 'econ-chart',
      title: 'Keseimbangan Perekonomian Terbuka 4 Sektor',
      chartType: 'ae-y',
      annotations: { ae: 'AE = C+I+G+(X-M)', ye: 'Ye' },
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['2000'],
        mode: 'number',
      },
      {
        label: 'Saldo neraca perdagangan (X - M)',
        prefix: 'X - M =',
        acceptedAnswers: ['-20'],
        mode: 'number',
      },
    ],
    explanation:
      'Fungsi konsumsi terhadap $Y$ adalah $C = 160 + 0{,}75(Y - 80) = 100 + 0{,}75Y$. Maka $AE = 100 + 0{,}75Y + 200 + 220 + 180 - 0{,}1Y = 700 + 0{,}65Y$. Dari $Y = AE$ diperoleh $0{,}35Y = 700 \\Rightarrow Y_e = 2.000$. Impor pada keseimbangan adalah $M = 0{,}1(2.000) = 200$, sehingga neraca perdagangan $X - M = 180 - 200 = -20$ (defisit perdagangan sebesar 20).',
  },
  {
    id: 'ekonomi-079',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilih alasan mengapa ekspor dimodelkan otonomi sedangkan impor terpengaruh pendapatan.',
    prompt:
      'Dalam model makroekonomi terbuka sederhana, mengapa ekspor ($X$) digambarkan sebagai fungsi otonomi ($X = X_0$, kurva datar terhadap $Y$) sedangkan impor ($M$) digambarkan meningkat seiring pendapatan nasional ($M = M_0 + mY$)?',
    options: [
      'Karena ekspor terutama ditentukan oleh pendapatan dan permintaan negara mitra dagang di luar negeri, sedangkan impor dibeli oleh penduduk domestik sesuai kemampuan pendapatan nasional ($Y$).',
      'Karena pemerintah selalu melarang kenaikan ekspor ketika pendapatan nasional dalam negeri tumbuh.',
      'Karena jumlah impor ditentukan sepenuhnya oleh bank sentral negara asing tanpa memandang pendapatan domestik.',
      'Karena nilai tukar mata uang asing selalu membuat harga barang ekspor tidak berubah sama sekali.',
    ],
    correctIndex: 0,
    explanation:
      'Permintaan terhadap barang ekspor kita bergantung pada daya beli masyarakat luar negeri (faktor eksternal terhadap $Y$ domestik), sehingga $X$ dianggap otonomi terhadap $Y$. Sebaliknya, ketika $Y$ domestik naik, konsumsi termasuk belanja barang impor ikut meningkat sesuai *Marginal Propensity to Import* ($m$).',
  },
  {
    id: 'ekonomi-080',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua faktor penentu ekspor yang benar (lebih dari satu jawaban).',
    prompt:
      'Menurut Sadono Sukirno, faktor-faktor utama apa saja yang menentukan kemampuan suatu negara untuk meningkatkan ekspor ($X$) ke pasar internasional?',
    options: [
      'Mutu dan keunikan barang yang dihasilkan dibandingkan produk negara pesaing',
      'Tingkat harga barang dalam negeri dan nilai tukar (kurs) valuta asing',
      'Cita rasa masyarakat luar negeri terhadap barang-barang produksi negara tersebut',
      'Tingkat pendapatan nasional dan pertumbuhan ekonomi negara-negara pengimpor',
      'Besarnya tingkat kecenderungan menabung marjinal ($MPS$) rumah tangga domestik secara langsung',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Ekspor ditentukan oleh daya saing mutu dan harga (termasuk pengaruh kurs), selera konsumen luar negeri, kemajuan teknologi, serta kondisi ekonomi negara tujuan ekspor. Tingkat $MPS$ rumah tangga domestik lebih menentukan besarnya tabungan dan multiplier domestik, bukan secara langsung permintaan ekspor.',
  },
  {
    id: 'ekonomi-081',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung keseimbangan 4 sektor dengan pajak proporsional dan impor berkonstanta.',
    prompt:
      'Perhatikan diagram suntikan-bocoran $I + G + X = S + T + M$ di atas. Diketahui $C = 200 + 0{,}8Y_d$, pajak proporsional $T = 0{,}25Y$, investasi $I = 250$, belanja pemerintah $G = 350$, ekspor $X = 300$, dan impor $M = 100 + 0{,}1Y$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) dan saldo anggaran pemerintah ($T - G$) pada posisi keseimbangan.',
    visual: {
      kind: 'econ-chart',
      title: 'Pendekatan Suntikan - Bocoran Ekonomi Terbuka',
      chartType: 'injection-leakage',
      annotations: { inj: 'I + G + X', leak: 'S + T + M', ye: 'Ye' },
    },
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['2000'],
        mode: 'number',
      },
      {
        label: 'Saldo anggaran pemerintah (T - G)',
        prefix: 'T - G =',
        acceptedAnswers: ['150'],
        mode: 'number',
      },
    ],
    explanation:
      'Dari $T = 0{,}25Y$, diperoleh $Y_d = 0{,}75Y$ dan $C = 200 + 0{,}8(0{,}75Y) = 200 + 0{,}6Y$. Maka $AE = 200 + 0{,}6Y + 250 + 350 + 300 - (100 + 0{,}1Y) = 1.000 + 0{,}5Y$. Pada keseimbangan $Y = AE \\Rightarrow 0{,}5Y = 1.000 \\Rightarrow Y_e = 2.000$. Pajak $T = 0{,}25(2.000) = 500$, sehingga saldo anggaran pemerintah $T - G = 500 - 350 = +150$ (surplus).',
  },
  {
    id: 'ekonomi-082',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan istilah perekonomian terbuka di kiri dengan penjelasan yang sesuai di kanan.',
    prompt: 'Jodohkan konsep-konsep dasar ekonomi terbuka 4 sektor berikut dengan definisinya:',
    pairs: [
      {
        left: 'Ekspor Otonomi ($X_0$)',
        right: 'Nilai ekspor yang besarnya tidak dipengaruhi oleh tingkat pendapatan nasional domestik',
      },
      {
        left: '*Marginal Propensity to Import* ($m$)',
        right: 'Rasio pertambahan impor akibat setiap satu satuan kenaikan pendapatan nasional ($\\Delta M / \\Delta Y$)',
      },
      {
        left: 'Bocoran Perekonomian Terbuka',
        right: 'Penjumlahan tabungan, pajak, dan impor ($S + T + M$)',
      },
      {
        left: 'Neraca Perdagangan ($X - M$)',
        right: 'Selisih antara nilai ekspor barang/jasa dengan nilai impor barang/jasa',
      },
    ],
    explanation:
      'Memahami peran $X$ sebagai suntikan dan $M$ sebagai bocoran (dengan kemiringan $m = MPM$) merupakan kunci analisis keseimbangan 4 sektor.',
  },
  {
    id: 'ekonomi-083',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah multiplier ekonomi terbuka dengan pajak tetap serta dampak kenaikan ekspor.',
    prompt:
      'Suatu perekonomian terbuka menerapkan sistem pajak tetap dengan $MPC = 0{,}8$ dan kecenderungan mengimpor marjinal $MPM = m = 0{,}2$. Hitunglah angka pengganda perekonomian terbuka ($k_4$) serta pertambahan pendapatan nasional ($\\Delta Y$) apabila ekspor meningkat sebesar $\\Delta X = 120$ miliar.',
    blanks: [
      {
        label: 'Angka pengganda ekonomi terbuka (k4)',
        prefix: 'k4 =',
        acceptedAnswers: ['2.5', '2,5'],
        mode: 'number',
      },
      {
        label: 'Pertambahan pendapatan nasional (ΔY)',
        prefix: 'Rp',
        suffix: 'miliar',
        acceptedAnswers: ['300'],
        mode: 'number',
      },
    ],
    explanation:
      'Pada pajak tetap dalam ekonomi terbuka, $k_4 = \\frac{1}{1 - MPC + m} = \\frac{1}{1 - 0{,}8 + 0{,}2} = \\frac{1}{0{,}4} = 2{,}5$. Ketika ekspor naik $\\Delta X = 120$ miliar, pendapatan nasional naik sebesar $\\Delta Y = 2{,}5 \\times 120 = 300$ miliar rupiah.',
  },
  {
    id: 'ekonomi-084',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Bandingkan nilai angka pengganda (multiplier) antara perekonomian tertutup dan perekonomian terbuka.',
    statement:
      'Nilai angka pengganda (*multiplier*) pada perekonomian terbuka selalu lebih besar daripada perekonomian tertutup karena terdapat tambahan suntikan dari kegiatan ekspor ke luar negeri.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Nilai angka pengganda pada perekonomian terbuka justru selalu **lebih kecil** daripada perekonomian tertutup (apabila $m > 0$), karena sebagian dari setiap tambahan pendapatan bocor untuk membeli barang impor ($m$) sehingga efek perputaran belanja domestik berkurang.',
  },
  {
    id: 'ekonomi-085',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Analisis dampak pergeseran fungsi impor terhadap pendapatan nasional keseimbangan.',
    prompt:
      'Apabila terjadi depresiasi kurs mata uang domestik atau kampanye penggunaan produk dalam negeri sehingga masyarakat mengurangi impor otonomi dan fungsi impor bergeser turun dari $M_1 = 100 + 0{,}15Y$ menjadi $M_2 = 40 + 0{,}15Y$, bagaimana dampaknya terhadap keseimbangan perekonomian terbuka?',
    options: [
      'Kurva bocoran ($S + T + M$) bergeser ke bawah (kurva $AE$ bergeser ke atas), sehingga pendapatan nasional keseimbangan ($Y_e$) meningkat.',
      'Kurva pengeluaran agregat ($AE$) bergeser ke bawah sehingga pendapatan nasional keseimbangan turun.',
      'Kurva suntikan ($I + G + X$) bergeser ke bawah sehingga terjadi jurang deflasi baru.',
      'Tidak ada perubahan pada $Y_e$ karena kemiringan fungsi impor ($0{,}15$) tidak berubah.',
    ],
    correctIndex: 0,
    explanation:
      'Penurunan konstanta impor ($M_0$ turun sebesar 60) mengurangi bocoran impor pada setiap tingkat pendapatan. Akibatnya ekspor neto $(X - M)$ naik sehingga kurva $AE$ bergeser ke atas (atau kurva $S + T + M$ bergeser ke bawah) dan mendorong $Y_e$ naik sebesar $k_4 \\times 60$.',
  },
  {
    id: 'ekonomi-086',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah multiplier ekonomi terbuka dengan pajak proporsional dan efek kenaikan belanja pemerintah.',
    prompt:
      'Diketahui perekonomian terbuka memiliki $MPC = 0{,}75$, tarif pajak proporsional $t = 0{,}2$, dan $MPM = m = 0{,}1$. Hitunglah angka pengganda perekonomian terbuka ($k_4$) dan kenaikan pendapatan nasional ($\\Delta Y$) jika pemerintah menambah belanja sebesar $\\Delta G = 150$.',
    blanks: [
      {
        label: 'Angka pengganda ekonomi terbuka (k4)',
        prefix: 'k4 =',
        acceptedAnswers: ['2'],
        mode: 'number',
      },
      {
        label: 'Pertambahan pendapatan nasional (ΔY)',
        prefix: 'ΔY =',
        acceptedAnswers: ['300'],
        mode: 'number',
      },
    ],
    explanation:
      'Rumus multiplier ekonomi terbuka dengan pajak proporsional adalah $k_4 = \\frac{1}{1 - b(1 - t) + m} = \\frac{1}{1 - 0{,}75(1 - 0{,}2) + 0{,}1} = \\frac{1}{1 - 0{,}6 + 0{,}1} = \\frac{1}{0{,}5} = 2$. Dengan $\\Delta G = 150$, maka $\\Delta Y = 2 \\times 150 = 300$.',
  },
  {
    id: 'ekonomi-087',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilih semua pernyataan yang benar mengenai 10 aliran pendapatan dalam ekonomi 4 sektor.',
    prompt:
      'Dalam diagram sirkulasi aliran pendapatan perekonomian terbuka (4 sektor), manakah pernyataan yang tepat mengenai aliran suntikan dan bocoran?',
    options: [
      'Pengeluaran perusahaan untuk membeli barang modal ($I$) merupakan suntikan ke dalam aliran pendapatan.',
      'Pengeluaran pemerintah untuk barang dan jasa ($G$) merupakan suntikan ke dalam aliran pendapatan.',
      'Penjualan barang dan jasa produksi dalam negeri ke luar negeri ($X$) merupakan suntikan.',
      'Tabungan rumah tangga ($S$), pembayaran pajak ($T$), dan pembelian barang impor ($M$) merupakan bocoran dari aliran pendapatan.',
      'Pembayaran gaji dan upah faktor produksi dari perusahaan ke rumah tangga merupakan bocoran utama perekonomian.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Aliran suntikan pada ekonomi 4 sektor adalah $I, G,$ dan $X$, sedangkan aliran bocoran adalah $S, T,$ dan $M$. Pembayaran balas jasa faktor produksi ($Y$) adalah aliran pendapatan utama antara perusahaan dan rumah tangga, bukan bocoran.',
  },
  {
    id: 'ekonomi-088',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Selesaikan analisis kebijakan fiskal menuju kesempatan kerja penuh (Yf) pada ekonomi 4 sektor.',
    prompt:
      'Berdasarkan data perekonomian terbuka pada tabel di atas, diketahui kapasitas kesempatan kerja penuh berada pada $Y_F = 2.200$. Hitunglah: (1) pendapatan nasional keseimbangan awal ($Y_e$), (2) tambahan belanja pemerintah ($\\Delta G$) yang diperlukan agar perekonomian tepat mencapai $Y_F$, dan (3) saldo anggaran pemerintah ($T - G_{\\text{baru}}$) setelah kebijakan tersebut diterapkan pada $Y_F$.',
    visual: {
      kind: 'table',
      title: 'Parameter Perekonomian Terbuka 4 Sektor',
      headers: ['Variabel / Fungsi', 'Persamaan / Nilai'],
      rows: [
        ['Fungsi Konsumsi ($C$)', '$140 + 0{,}8Y_d$'],
        ['Pajak Proporsional ($T$)', '$0{,}25Y$'],
        ['Investasi Otonomi ($I$)', '$260$'],
        ['Pengeluaran Pemerintah Awal ($G_0$)', '$300$'],
        ['Ekspor Otonomi ($X$)', '$250$'],
        ['Fungsi Impor ($M$)', '$50 + 0{,}1Y$'],
      ],
    },
    blanks: [
      {
        label: '1. Pendapatan keseimbangan awal (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['1800'],
        mode: 'number',
      },
      {
        label: '2. Tambahan belanja pemerintah (ΔG) ke YF = 2.200',
        prefix: 'ΔG =',
        acceptedAnswers: ['200'],
        mode: 'number',
      },
      {
        label: '3. Saldo anggaran pemerintah (T - G_baru) di YF',
        prefix: 'T - G =',
        acceptedAnswers: ['50'],
        mode: 'number',
      },
    ],
    explanation:
      '1) $C = 140 + 0{,}8(0{,}75Y) = 140 + 0{,}6Y$. Maka $AE = 140 + 0{,}6Y + 260 + 300 + 250 - (50 + 0{,}1Y) = 900 + 0{,}5Y$. Dari $Y = AE \\Rightarrow 0{,}5Y = 900 \\Rightarrow Y_e = 1.800$. 2) Multiplier $k_4 = \\frac{1}{1 - 0{,}6 + 0{,}1} = 2$. Untuk naik $400$ menuju $2.200$, diperlukan $\\Delta G = \\frac{400}{2} = 200$ (sehingga $G_{\\text{baru}} = 500$). 3) Pada $Y_F = 2.200$, pajak $T = 0{,}25(2.200) = 550$, sehingga anggaran pemerintah mengalami surplus $T - G_{\\text{baru}} = 550 - 500 = +50$.',
  },
  {
    id: 'ekonomi-089',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Analisis efek samping kebijakan fiskal ekspansif terhadap neraca perdagangan.',
    prompt:
      'Misalkan suatu perekonomian terbuka awalnya berada dalam kondisi neraca perdagangan seimbang ($X = M$), namun menghadapi pengangguran ($Y_e < Y_f$). Jika pemerintah melakukan ekspansi fiskal besar-besaran dengan menaikkan $G$ agar pendapatan nasional naik menuju $Y_f$, apa dampak sampingan yang paling mungkin terjadi pada neraca perdagangan?',
    options: [
      'Neraca perdagangan cenderung mengalami defisit ($M > X$), karena kenaikan pendapatan nasional ($Y$) memicu kenaikan impor ($M = M_0 + mY$) sementara ekspor ($X_0$) tidak berubah.',
      'Neraca perdagangan otomatis menjadi surplus besar karena belanja pemerintah langsung menaikkan ekspor.',
      'Nilai impor menurun drastis ke nol karena konsumen mengalihkan seluruh belanja ke barang pemerintah.',
      'Neraca perdagangan tetap seimbang karena pajak proporsional menghapus seluruh permintaan impor.',
    ],
    correctIndex: 0,
    explanation:
      'Ekspansi fiskal meningkatkan pendapatan nasional $Y$. Karena impor merupakan fungsi positif dari pendapatan ($M = M_0 + mY$), kenaikan $Y$ mendorong kenaikan impor ($\\Delta M = m \\Delta Y$), sementara $X$ tetap $X_0$. Akibatnya posisi $(X - M)$ memburuk menjadi defisit.',
  },
  {
    id: 'ekonomi-090',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Bandingkan efek pengganda penurunan pajak tetap dengan kenaikan ekspor pada ekonomi terbuka.',
    statement:
      'Pada perekonomian terbuka, pemotongan pajak tetap sebesar $\\text{Rp } 100$ miliar menghasilkan pertambahan pendapatan nasional yang lebih kecil dibandingkan kenaikan ekspor sebesar $\\text{Rp } 100$ miliar.',
    correctAnswer: true,
    explanation:
      'Pernyataan tersebut benar. Nilai absolut multiplier pajak tetap adalah $|k_{T_0}| = \\frac{b}{1 - b(1-t) + m}$, sedangkan multiplier ekspor adalah $k_X = \\frac{1}{1 - b(1-t) + m}$. Karena $b < 1$, maka $|k_{T_0}| < k_X$.',
  },
  {
    id: 'ekonomi-091',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan rumus keseimbangan dan multiplier ekonomi terbuka dengan keterangannya.',
    prompt: 'Dengan $C = a + bY_d$, $T = T_0 + tY$, $M = M_0 + mY$, jodohkan setiap persamaan berikut dengan artinya:',
    pairs: [
      {
        left: '$\\frac{1}{1 - b + m}$',
        right: 'Multiplier pengeluaran otonomi ($I, G, X$) pada ekonomi terbuka dengan pajak tetap',
      },
      {
        left: '$\\frac{1}{1 - b(1 - t) + m}$',
        right: 'Multiplier pengeluaran otonomi ($I, G, X$) pada ekonomi terbuka dengan pajak proporsional',
      },
      {
        left: '$\\frac{-b}{1 - b(1 - t) + m}$',
        right: 'Multiplier perubahan pajak tetap ($T_0$) pada ekonomi terbuka dengan pajak campuran',
      },
      {
        left: '$I + G + X = S + T + M$',
        right: 'Syarat keseimbangan pendapatan nasional pendekatan suntikan-bocoran 4 sektor',
      },
    ],
    explanation:
      'Setiap bocoran tambahan (baik tarif pajak $t$ maupun kecenderungan mengimpor $m$) memperbesar penyebut sehingga menurunkan nilai angka pengganda perekonomian terbuka.',
  },
  {
    id: 'ekonomi-092',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Hitunglah pendapatan keseimbangan 4 sektor dan saldo neraca perdagangan.',
    prompt:
      'Diketahui fungsi perekonomian 4 sektor: $C = 100 + 0{,}75Y_d$, pajak tetap $T = 120$, investasi $I = 220$, belanja pemerintah $G = 190$, ekspor $X = 210$, dan impor $M = 30 + 0{,}15Y$. Hitunglah pendapatan nasional keseimbangan ($Y_e$) dan posisi neraca perdagangan ($X - M$) pada keseimbangan tersebut.',
    blanks: [
      {
        label: 'Pendapatan nasional keseimbangan (Ye)',
        prefix: 'Ye =',
        acceptedAnswers: ['1500'],
        mode: 'number',
      },
      {
        label: 'Saldo neraca perdagangan (X - M)',
        prefix: 'X - M =',
        acceptedAnswers: ['-45'],
        mode: 'number',
      },
    ],
    explanation:
      'Konsumsi terhadap $Y$ adalah $C = 100 + 0{,}75(Y - 120) = 10 + 0{,}75Y$. Maka $AE = 10 + 0{,}75Y + 220 + 190 + 210 - (30 + 0{,}15Y) = 600 + 0{,}6Y$. Dari $Y = AE$ diperoleh $0{,}4Y = 600 \\Rightarrow Y_e = 1.500$. Nilai impor keseimbangan $M = 30 + 0{,}15(1.500) = 255$, sehingga neraca perdagangan $X - M = 210 - 255 = -45$ (defisit 45).',
  },
  {
    id: 'ekonomi-093',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Hitung dampak penurunan pajak tetap pada perekonomian terbuka dengan pajak campuran.',
    prompt:
      'Dalam perekonomian terbuka dengan $MPC = 0{,}8$, tarif pajak proporsional $t = 0{,}25$, dan $MPM = 0{,}1$, pemerintah menurunkan pajak tetap $T_0$ sebesar $50$ miliar ($\\Delta T_0 = -50$). Berapakah perubahan pendapatan nasional keseimbangan ($\\Delta Y$)?',
    options: [
      'Bertambah sebesar Rp 80 miliar',
      'Bertambah sebesar Rp 100 miliar',
      'Bertambah sebesar Rp 160 miliar',
      'Berkurang sebesar Rp 80 miliar',
    ],
    correctIndex: 0,
    explanation:
      'Multiplier terhadap $T_0$ adalah $k_{T_0} = \\frac{-b}{1 - b(1-t) + m} = \\frac{-0{,}8}{1 - 0{,}8(0{,}75) + 0{,}1} = \\frac{-0{,}8}{1 - 0{,}6 + 0{,}1} = \\frac{-0{,}8}{0{,}5} = -1{,}6$. Maka $\\Delta Y = -1{,}6 \\times (-50) = +80$ miliar rupiah.',
  },
  {
    id: 'ekonomi-094',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih semua langkah kebijakan yang tepat untuk memperbaiki defisit neraca perdagangan tanpa memicu resesi.',
    prompt:
      'Apabila suatu negara sudah mendekati kesempatan kerja penuh ($Y_F$) namun mengalami defisit neraca perdagangan ($X < M$) yang kronis, kombinasi langkah manakah yang tepat dilakukan untuk memperbaiki neraca perdagangan tanpa menjatuhkan output terlalu dalam?',
    options: [
      'Meningkatkan mutu, efisiensi, dan promosi produk ekspor agar kurva ekspor ($X_0$) bergeser naik',
      'Mengembangkan industri substitusi impor agar kecenderungan mengimpor ($m$) dan impor otonomi ($M_0$) menurun',
      'Menjaga kurs mata uang tetap kompetitif sehingga harga produk ekspor lebih murah di pasar dunia dan barang impor lebih mahal',
      'Mengendalikan inflasi domestik agar daya saing harga produk lokal terhadap produk impor meningkat',
      'Menaikkan pengeluaran konsumsi pemerintah secara masif sambil mempermudah impor barang konsumsi',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Memperbaiki defisit perdagangan sambil menjaga $Y_F$ dilakukan melalui kebijakan pengalihan pengeluaran (*expenditure switching*) dan peningkatan daya saing: mendorong $X_0$ (mutu, promosi, kurs kompetitif, kendalikan inflasi) dan menekan $M$ (substitusi impor). Sebaliknya, menaikkan $G$ dan mempermudah impor justru memperbesar defisit.',
  },
  {
    id: 'ekonomi-095',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah berdasarkan identitas keseimbangan 4 sektor.',
    prompt: 'Evaluasi keterkaitan antara saldo sektor swasta ($S-I$), anggaran pemerintah ($T-G$), dan neraca perdagangan ($X-M$).',
    statement:
      'Jika pada tingkat keseimbangan perekonomian terbuka, anggaran pemerintah mengalami defisit ($T < G$) dan sekaligus sektor swasta memiliki tabungan lebih kecil dari investasi ($S < I$), maka neraca perdagangan ($X - M$) negara tersebut pasti mengalami surplus.',
    correctAnswer: false,
    explanation:
      'Pernyataan tersebut salah. Dari syarat keseimbangan $I + G + X = S + T + M$, dapat disusun ulang menjadi $X - M = (S - I) + (T - G)$. Apabila $S - I < 0$ dan $T - G < 0$, maka $X - M$ pasti bernilai negatif (**defisit** neraca perdagangan, dikenal sebagai *twin deficits*).',
  },
  {
    id: 'ekonomi-096',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Gunakan identitas keseimbangan suntikan-bocoran 4 sektor untuk mencari nilai impor dan neraca perdagangan.',
    prompt:
      'Pada posisi keseimbangan suatu perekonomian terbuka, tercatat tabungan swasta $S = 420$, investasi $I = 350$, penerimaan pajak $T = 280$, pengeluaran pemerintah $G = 310$, dan nilai ekspor $X = 240$. Hitunglah besarnya nilai impor ($M$) dan saldo neraca perdagangan ($X - M$).',
    blanks: [
      {
        label: 'Nilai impor (M)',
        prefix: 'M =',
        acceptedAnswers: ['200'],
        mode: 'number',
      },
      {
        label: 'Saldo neraca perdagangan (X - M)',
        prefix: 'X - M =',
        acceptedAnswers: ['40'],
        mode: 'number',
      },
    ],
    explanation:
      'Gunakan syarat keseimbangan $I + G + X = S + T + M$: $350 + 310 + 240 = 420 + 280 + M \\Rightarrow 900 = 700 + M \\Rightarrow M = 200$. Maka saldo neraca perdagangan adalah $X - M = 240 - 200 = +40$ (surplus perdagangan sebesar 40).',
  },
  {
    id: 'ekonomi-097',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Analisis tabel kondisi keseimbangan ekonomi 4 sektor berikut.',
    prompt:
      'Berdasarkan tabel komponen ekonomi 4 sektor (dengan $I = 180, G = 220, X = 160$ tetap pada semua tingkat pendapatan) di atas, pada tingkat pendapatan nasional ($Y$) berapakah perekonomian berada dalam kondisi **keseimbangan** dan bagaimanakah posisi anggarannya?',
    visual: {
      kind: 'table',
      title: 'Skedul Pendapatan, Bocoran, dan Suntikan 4 Sektor (Rp miliar)',
      headers: ['Y', 'S', 'T', 'M', 'S + T + M', 'I + G + X'],
      rows: [
        ['1.000', '120', '200', '140', '460', '560'],
        ['1.250', '170', '250', '165', '585', '560'],
        ['1.200', '160', '240', '160', '560', '560'],
        ['1.500', '220', '300', '190', '710', '560'],
      ],
    },
    options: [
      'Keseimbangan terjadi pada $Y = 1.200$ dengan posisi anggaran pemerintah surplus sebesar $20$ miliar ($T - G = 240 - 220$).',
      'Keseimbangan terjadi pada $Y = 1.000$ dengan posisi anggaran pemerintah defisit sebesar $20$ miliar.',
      'Keseimbangan terjadi pada $Y = 1.250$ dengan posisi anggaran pemerintah surplus sebesar $30$ miliar.',
      'Keseimbangan terjadi pada $Y = 1.500$ dengan neraca perdagangan surplus sebesar $30$ miliar.',
    ],
    correctIndex: 0,
    explanation:
      'Keseimbangan suntikan-bocoran terjadi saat $S + T + M = I + G + X = 560$, yaitu pada baris $Y = 1.200$. Pada tingkat tersebut, pajak $T = 240$ dan belanja pemerintah $G = 220$, sehingga anggaran pemerintah mengalami surplus $T - G = 20$ miliar (sedangkan neraca perdagangan seimbang $X - M = 160 - 160 = 0$).',
  },
  {
    id: 'ekonomi-098',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan identitas makroekonomi 4 sektor di kiri dengan rumusnya di kanan.',
    prompt: 'Jodohkan setiap konsep keseimbangan perekonomian terbuka berikut dengan rumus matematisnya:',
    pairs: [
      {
        left: 'Keseimbangan Pendapatan-Pengeluaran 4 Sektor',
        right: '$Y = C + I + G + (X - M)$',
      },
      {
        left: 'Keseimbangan Suntikan-Bocoran 4 Sektor',
        right: '$I + G + X = S + T + M$',
      },
      {
        left: 'Kaitan Sektor Swasta, Pemerintah, dan Luar Negeri',
        right: '$(S - I) + (T - G) = X - M$',
      },
      {
        left: 'Posisi Anggaran Pemerintah (Surplus/Defisit)',
        right: '$T - G$',
      },
    ],
    explanation:
      'Keempat persamaan tersebut saling ekuivalen dan digunakan untuk menganalisis keseimbangan makroekonomi sekaligus kondisi anggaran negara serta neraca perdagangan.',
  },
  {
    id: 'ekonomi-099',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitunglah keseimbangan baru setelah terjadi peningkatan ekspor otonomi.',
    prompt:
      'Suatu perekonomian terbuka awalnya berada dalam keseimbangan pada $Y_1 = 2.400$, dengan $MPC = 0{,}8$, tarif pajak proporsional $t = 0{,}25$, dan $MPM = 0{,}1$. Apabila permintaan dunia terhadap produk negara tersebut meningkat sehingga ekspor naik sebesar $\\Delta X = 150$, berapakah pendapatan nasional keseimbangan yang baru ($Y_2$)?',
    blanks: [
      {
        label: 'Pendapatan keseimbangan baru (Y2)',
        prefix: 'Y2 =',
        acceptedAnswers: ['2700'],
        mode: 'number',
      },
    ],
    explanation:
      'Hitung multiplier 4 sektor: $k_4 = \\frac{1}{1 - 0{,}8(1 - 0{,}25) + 0{,}1} = \\frac{1}{1 - 0{,}6 + 0{,}1} = \\frac{1}{0{,}5} = 2$. Tambahan ekspor $\\Delta X = 150$ menghasilkan $\\Delta Y = 2 \\times 150 = 300$. Jadi keseimbangan baru adalah $Y_2 = 2.400 + 300 = 2.700$.',
  },
  {
    id: 'ekonomi-100',
    courseId: 'ekonomi',
    topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilih semua pernyataan perbandingan yang benar antara ekonomi 2, 3, dan 4 sektor.',
    prompt:
      'Dalam membandingkan model keseimbangan ekonomi 2 sektor, 3 sektor, dan 4 sektor (dengan asumsi $0 < MPC < 1$, $t > 0$, dan $m > 0$), pernyataan manakah yang tepat?',
    options: [
      'Angka pengganda cenderung makin kecil dari model 2 sektor ke 3 sektor (pajak proporsional) dan makin kecil lagi pada 4 sektor karena bertambahnya bocoran.',
      'Pada ekonomi 2 sektor berlaku $Y = Y_d$, sedangkan pada 3 dan 4 sektor $Y_d = Y - T$ (atau ditambah transfer jika ada).',
      'Komponen suntikan berkembang dari hanya $I$ (2 sektor) menjadi $I + G$ (3 sektor), lalu $I + G + X$ (4 sektor).',
      'Komponen bocoran berkembang dari hanya $S$ (2 sektor) menjadi $S + T$ (3 sektor), lalu $S + T + M$ (4 sektor).',
      'Pada ekonomi 4 sektor, defisit perdagangan ($X < M$) selalu membuat nilai $Y_e$ menjadi negatif.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Semakin terbuka dan kompleks perekonomian (dengan adanya pajak proporsional $t$ dan impor $m$), semakin banyak bocoran sehingga nilai *multiplier* mengecil. Sementara itu, defisit perdagangan ($X < M$) hanya mengurangi $AE$ sebesar $(M - X)$, bukan membuat $Y_e$ menjadi negatif selama suntikan domestik positif.',
  },
];
