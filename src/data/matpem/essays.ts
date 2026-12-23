import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const matpemEssayQuestions: EssayQuestion[] = [
  {
    id: 'matpem-e-01',
    courseId: 'matpem',
    topic: 'Proposisi, Kategorik & Penalaran',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Uraikan identifikasi unsur proposisi kategoris, unsur silogisme, serta perbandingan deduksi dan induksi.',
    prompt:
      'Perhatikan silogisme berikut:\n- Premis mayor: "Semua algoritma pengurutan berbasis perbandingan adalah algoritma dengan batas bawah kompleksitas kasus terburuk $\\Omega(n \\log n)$."\n- Premis minor: "Merge Sort adalah algoritma pengurutan berbasis perbandingan."\n- Konklusi: "Jadi, Merge Sort adalah algoritma dengan batas bawah kompleksitas kasus terburuk $\\Omega(n \\log n)$."\n\nTentukan (a) bentuk baku kategoris (A/E/I/O) serta empat unsur proposisi kategoris pada premis mayor, (b) identifikasi **Term Menengah ($M$)**, **Term Subjek ($S$)**, dan **Term Predikat ($P$)** pada silogisme tersebut, dan (c) jelaskan perbedaan sifat kepastian kesimpulan **penalaran deduktif** ini dibandingkan **generalisasi tidak sempurna**.',
    modelAnswer:
      '(a) Premis mayor berpola **"Semua S adalah P"**, sehingga termasuk bentuk baku **A (Universal Afirmatif)**. Empat unsurnya yaitu: **kuantifier** ("Semua", universal), **term subjek** ("algoritma pengurutan berbasis perbandingan"), **kopula** ("adalah", afirmatif), dan **term predikat** ("algoritma dengan batas bawah kompleksitas kasus terburuk $\\Omega(n \\log n)$").\n\n(b) Pada silogisme tersebut:\n- **Term Menengah ($M$)**: algoritma pengurutan berbasis perbandingan (muncul di kedua premis untuk menjembatani penalaran dan tidak muncul di konklusi).\n- **Term Subjek ($S$)**: Merge Sort (subjek pada konklusi dan premis minor).\n- **Term Predikat ($P$)**: algoritma dengan batas bawah kompleksitas kasus terburuk $\\Omega(n \\log n)$ (predikat pada konklusi dan premis mayor).\n\n(c) Silogisme ini adalah **penalaran deduktif** yang menarik kesimpulan khusus dari premis umum. Bila struktur valid dan premis-premisnya benar, kebenaran konklusinya bersifat **pasti (mutlak)**. Sebaliknya, **generalisasi tidak sempurna** merupakan penalaran induktif yang menyimpulkan keseluruhan populasi hanya dari sebagian sampel sehingga nilai kebenaran konklusinya bersifat **probabilistik** (mengandung peluang keliru).',
    rubric: [
      {
        id: 'r1',
        label: 'Mengidentifikasi bentuk baku A dan empat unsur proposisi kategoris',
        weight: 35,
        keywords: ['universal afirmatif', 'bentuk a', 'kuantifier', 'term subjek', 'kopula', 'term predikat', 'afirmatif'],
      },
      {
        id: 'r2',
        label: 'Menentukan Term Menengah (M), Subjek (S), dan Predikat (P) dengan benar',
        weight: 30,
        keywords: ['term menengah', 'middle term', 'merge sort', 'subjek', 'predikat', 'jembatan'],
      },
      {
        id: 'r3',
        label: 'Membedakan sifat kesimpulan deduktif (mutlak) vs generalisasi tidak sempurna (probabilistik)',
        weight: 35,
        keywords: ['deduktif', 'mutlak', 'pasti', 'induktif', 'generalisasi tidak sempurna', 'sampel', 'probabilistik'],
      },
    ],
    explanation:
      'Analisis silogisme kategoris memisahkan bentuk proposisi (A, E, I, O), empat unsur kalimat, serta posisi M, S, dan P. Hanya penalaran deduktif valid atau generalisasi sempurna yang memberi kesimpulan mutlak.',
  },
  {
    id: 'matpem-e-02',
    courseId: 'matpem',
    topic: 'Kalkulus Proposisi & Variansi Implikasi',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Tuliskan bentuk simbolik dan terjemahan kalimat untuk keempat variansi/negasi, lalu jelaskan ekuivalensi dan vacuous truth.',
    prompt:
      'Diberikan implikasi: **"Jika sebuah server kehabisan memori ($p$), maka layanan web berhenti merespons ($q$)."** (a) Tuliskan notasi simbolik beserta kalimat bahasa Indonesia untuk **konvers**, **invers**, **kontraposisi**, dan **negasi** dari implikasi tersebut. (b) Tunjukkan secara singkat bentuk mana yang selalu **ekuivalen secara logis** dengan implikasi asal. (c) Jelaskan konsep **vacuous truth** ketika $p$ bernilai Salah ($S$).',
    modelAnswer:
      '(a) Dari implikasi asal $p \\Rightarrow q$:\n- **Konvers** ($q \\Rightarrow p$): "Jika layanan web berhenti merespons, maka sebuah server kehabisan memori."\n- **Invers** ($\\sim p \\Rightarrow \\sim q$): "Jika sebuah server tidak kehabisan memori, maka layanan web tidak berhenti merespons."\n- **Kontraposisi** ($\\sim q \\Rightarrow \\sim p$): "Jika layanan web tidak berhenti merespons, maka sebuah server tidak kehabisan memori."\n- **Negasi** ($\\sim(p \\Rightarrow q) \\equiv p \\wedge \\sim q$): "Sebuah server kehabisan memori dan layanan web tidak berhenti merespons."\n\n(b) Bentuk yang selalu ekuivalen dengan implikasi asal $p \\Rightarrow q$ adalah **kontraposisinya** ($\\sim q \\Rightarrow \\sim p$). Buktinya menggunakan ekuivalensi disjungsi $A \\Rightarrow B \\equiv \\sim A \\vee B$:\n$$\\sim q \\Rightarrow \\sim p \\equiv \\sim(\\sim q) \\vee \\sim p \\equiv q \\vee \\sim p \\equiv \\sim p \\vee q \\equiv p \\Rightarrow q.$$\nSebaliknya, konvers dan invers tidak selalu ekuivalen dengan implikasi asal (misalnya saat $p = S$ dan $q = B$, implikasi bernilai $B$ tetapi konvers bernilai $S$).\n\n(c) **Vacuous truth** (kebenaran hampa) terjadi saat anteseden $p$ bernilai Salah ($S$). Karena $p \\Rightarrow q \\equiv \\sim p \\vee q$, ketika $p = S$ diperoleh $\\sim p = B$, sehingga $B \\vee q$ selalu bernilai **Benar ($B$)** apa pun nilai kebenaran $q$. Implikasi hanya bernilai Salah saat $p = B$ dan $q = S$.',
    rubric: [
      {
        id: 'r1',
        label: 'Menuliskan konvers, invers, kontraposisi, dan negasi dalam simbol dan kalimat',
        weight: 35,
        keywords: ['konvers', 'invers', 'kontraposisi', 'negasi', 'tidak berhenti', 'dan'],
      },
      {
        id: 'r2',
        label: 'Membuktikan kontraposisi ekuivalen dengan implikasi asal',
        weight: 25,
        keywords: ['ekuivalen', 'kontraposisi', 'disjungsi', 'involusi', 'komutatif'],
      },
      {
        id: 'r3',
        label: 'Menjelaskan mengapa konvers/invers tidak selalu ekuivalen',
        weight: 20,
        keywords: ['tidak ekuivalen', 'salah', 'benar', 'konvers', 'invers'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan konsep vacuous truth saat anteseden bernilai Salah',
        weight: 20,
        keywords: ['vacuous truth', 'anteseden', 'kebenaran hampa', 'salah', 'selalu benar'],
      },
    ],
    explanation:
      'Dalam logika proposisi, implikasi hanya ekuivalen dengan kontraposisinya. Negasi sebuah implikasi tidak berbentuk implikasi lagi, melainkan konjungsi $p \\wedge \\sim q$.',
  },
  {
    id: 'matpem-e-03',
    courseId: 'matpem',
    topic: 'Hukum Logika, Parse Tree & Keabsahan Argumen',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Buktikan ekuivalensi logika secara aljabar langkah demi langkah tanpa memakai tabel kebenaran. Sebutkan nama hukum pada tiap langkah.',
    prompt:
      'Gunakan **hukum-hukum aljabar proposisi (hukum logika)** untuk membuktikan bahwa pernyataan majemuk berikut dapat disederhanakan menjadi $p \\vee q$:\n$$(p \\wedge \\sim q) \\vee (p \\wedge q) \\vee (\\sim p \\wedge q) \\equiv p \\vee q$$\nSebutkan nama hukum logika yang digunakan pada setiap langkah pembuktian.',
    modelAnswer:
      'Pembuktian aljabar langkah demi langkah:\n1. $((p \\wedge \\sim q) \\vee (p \\wedge q)) \\vee (\\sim p \\wedge q)$ [Hukum **Asosiatif**]\n2. $\\equiv (p \\wedge (\\sim q \\vee q)) \\vee (\\sim p \\wedge q)$ [Hukum **Distributif** terhadap dua suku pertama]\n3. $\\equiv (p \\wedge T) \\vee (\\sim p \\wedge q)$ [Hukum **Negasi / Komplemen**: $\\sim q \\vee q \\equiv T$]\n4. $\\equiv p \\vee (\\sim p \\wedge q)$ [Hukum **Identitas**: $p \\wedge T \\equiv p$]\n5. $\\equiv (p \\vee \\sim p) \\wedge (p \\vee q)$ [Hukum **Distributif**]\n6. $\\equiv T \\wedge (p \\vee q)$ [Hukum **Negasi / Komplemen**: $p \\vee \\sim p \\equiv T$]\n7. $\\equiv p \\vee q$ [Hukum **Identitas**: $T \\wedge X \\equiv X$]\n\nDengan demikian terbukti secara aljabar bahwa $(p \\wedge \\sim q) \\vee (p \\wedge q) \\vee (\\sim p \\wedge q) \\equiv p \\vee q$.',
    rubric: [
      {
        id: 'r1',
        label: 'Mengelompokkan dan memfaktorkan dua suku pertama menjadi p',
        weight: 35,
        keywords: ['asosiatif', 'distributif', 'komplemen', 'negasi', 'identitas', 'tautologi'],
      },
      {
        id: 'r2',
        label: 'Menyederhanakan p v (~p ^ q) menjadi p v q secara sah',
        weight: 35,
        keywords: ['distributif', 'komplemen', 'negasi', 'identitas', 'p atau q', 'sederhana'],
      },
      {
        id: 'r3',
        label: 'Menyebutkan nama hukum logika secara akurat dan runtut',
        weight: 30,
        keywords: ['asosiatif', 'distributif', 'identitas', 'negasi', 'komplemen', 'terbukti'],
      },
    ],
    explanation:
      'Dua pola kunci yang sering muncul pada penyederhanaan logika adalah pemfaktoran distributif $(p \\wedge \\sim q) \\vee (p \\wedge q) \\equiv p$ serta eliminasi komplemen $p \\vee (\\sim p \\wedge q) \\equiv p \\vee q$.',
  },
  {
    id: 'matpem-e-04',
    courseId: 'matpem',
    topic: 'Hukum Logika, Parse Tree & Keabsahan Argumen',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Tuliskan simbolisasi premis, bukti keabsahan dengan kaidah inferensi, serta analisis presedens dan parse tree.',
    prompt:
      'Diberikan argumen berikut:\n- Jika mahasiswa rajin berlatih ($p$), maka ia memahami logika ($q$).\n- Jika ia memahami logika ($q$), maka ia lulus ujian ($r$).\n- Mahasiswa tersebut tidak lulus ujian.\n- Jadi, mahasiswa tersebut tidak rajin berlatih.\n\n(a) Tuliskan premis dan konklusinya dalam notasi simbolik. (b) Buktikan bahwa argumen tersebut **sahih (valid)** menggunakan kaidah inferensi (Silogisme Hipotetis dan/atau Modus Tolens). (c) Untuk ekspresi tanpa tanda kurung $\\sim p \\vee q \\wedge r \\Rightarrow s$, tentukan bentuk **tanda kurung penuhnya** dan operator yang menempati **simpul akar (root)** pada *parse tree*.',
    modelAnswer:
      '(a) Simbolisasi argumen:\n- $P_1: p \\Rightarrow q$\n- $P_2: q \\Rightarrow r$\n- $P_3: \\sim r$\n- Konklusi ($\\therefore$): $\\sim p$\n\n(b) Bukti keabsahan menggunakan kaidah inferensi:\n- Dari $P_1 (p \\Rightarrow q)$ dan $P_2 (q \\Rightarrow r)$, dengan **Silogisme Hipotetis** disimpulkan $P_4: p \\Rightarrow r$.\n- Dari $P_4 (p \\Rightarrow r)$ dan $P_3 (\\sim r)$, dengan **Modus Tolens** disimpulkan $\\sim p$.\n(Alternatif setara: Modus Tolens pada $P_2$ dan $P_3$ menghasilkan $\\sim q$, lalu Modus Tolens pada $P_1$ dan $\\sim q$ menghasilkan $\\sim p$.) Karena konklusi diturunkan secara sah dari premis-premisnya, argumen ini **valid (sahih)**.\n\n(c) Urutan presedens standar operator dari tertinggi ke terendah adalah $\\sim$, lalu $\\wedge$, lalu $\\vee$, lalu $\\Rightarrow$, lalu $\\Leftrightarrow$. Maka untuk $\\sim p \\vee q \\wedge r \\Rightarrow s$:\n1. Evaluasi negasi: $(\\sim p)$\n2. Evaluasi konjungsi: $(q \\wedge r)$\n3. Evaluasi disjungsi: $((\\sim p) \\vee (q \\wedge r))$\n4. Evaluasi implikasi paling akhir: $(((\\sim p) \\vee (q \\wedge r)) \\Rightarrow s)$\n\nKarena operator berprioritas paling rendah dievaluasi paling akhir, **simpul akar (root)** pada *parse tree* ditempati oleh operator **implikasi ($\\Rightarrow$)**.',
    rubric: [
      {
        id: 'r1',
        label: 'Menyusun simbolisasi premis dan konklusi dengan benar',
        weight: 25,
        keywords: ['p1', 'p2', 'p3', 'konklusi', 'premis', 'simbolik'],
      },
      {
        id: 'r2',
        label: 'Membuktikan keabsahan memakai Silogisme Hipotetis dan/atau Modus Tolens',
        weight: 30,
        keywords: ['silogisme hipotetis', 'modus tolens', 'valid', 'sahih', 'inferensi'],
      },
      {
        id: 'r3',
        label: 'Menentukan urutan presedens dan tanda kurung penuh secara tepat',
        weight: 25,
        keywords: ['presedens', 'negasi', 'konjungsi', 'disjungsi', 'kurung'],
      },
      {
        id: 'r4',
        label: 'Menetapkan operator implikasi sebagai simpul akar parse tree',
        weight: 20,
        keywords: ['akar', 'root', 'parse tree', 'implikasi', 'prioritas'],
      },
    ],
    explanation:
      'Kombinasi Silogisme Hipotetis dan Modus Tolens membuktikan validitas argumen berantai. Pada *parse tree*, operator berprioritas paling rendah selalu berada di simpul akar.',
  },
  {
    id: 'matpem-e-05',
    courseId: 'matpem',
    topic: 'Aljabar Boolean & Gerbang Logika',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Sederhanakan fungsi Boolean dengan langkah hukum aljabar yang jelas, lalu evaluasi nilai keluarannya.',
    prompt:
      'Diberikan fungsi Boolean tiga masukan:\n$$F(x, y, z) = \\overline{x + y} + \\overline{x} \\cdot y + x \\cdot y \\cdot \\overline{z}$$\n(a) Sederhanakan $F(x, y, z)$ menggunakan hukum-hukum **Aljabar Boolean** (De Morgan, Distributif, Komplemen, dan Identitas) hingga diperoleh bentuk paling sederhana. (b) Tunjukkan evaluasi nilai keluaran $F$ untuk masukan $(x, y, z) = (1, 1, 0)$ dan $(1, 0, 1)$, baik pada ekspresi awal maupun bentuk sederhananya.',
    modelAnswer:
      '(a) Langkah penyederhanaan Aljabar Boolean:\n1. $F = \\overline{x + y} + \\overline{x} \\cdot y + x \\cdot y \\cdot \\overline{z}$\n2. $\\equiv (\\overline{x} \\cdot \\overline{y}) + (\\overline{x} \\cdot y) + (x \\cdot y \\cdot \\overline{z})$ [Hukum **De Morgan**]\n3. $\\equiv \\overline{x} \\cdot (\\overline{y} + y) + (x \\cdot y \\cdot \\overline{z})$ [Hukum **Distributif**]\n4. $\\equiv (\\overline{x} \\cdot 1) + (x \\cdot y \\cdot \\overline{z})$ [Hukum **Komplemen**: $\\overline{y} + y = 1$]\n5. $\\equiv \\overline{x} + (x \\cdot y \\cdot \\overline{z})$ [Hukum **Identitas**: $\\overline{x} \\cdot 1 = \\overline{x}$]\n6. $\\equiv (\\overline{x} + x) \\cdot (\\overline{x} + y \\cdot \\overline{z})$ [Hukum **Distributif**]\n7. $\\equiv 1 \\cdot (\\overline{x} + y \\cdot \\overline{z})$ [Hukum **Komplemen**: $\\overline{x} + x = 1$]\n8. $\\equiv \\overline{x} + y \\cdot \\overline{z}$ [Hukum **Identitas**]\n\nJadi bentuk paling sederhananya adalah $F(x, y, z) = \\overline{x} + y \\cdot \\overline{z}$.\n\n(b) Verifikasi evaluasi biner:\n- Untuk $(1, 1, 0)$:\n  - Awal: $\\overline{1+1} + 0 \\cdot 1 + 1 \\cdot 1 \\cdot \\overline{0} = 0 + 0 + 1 = 1$.\n  - Sederhana: $\\overline{1} + 1 \\cdot \\overline{0} = 0 + 1 \\cdot 1 = 1$.\n- Untuk $(1, 0, 1)$:\n  - Awal: $\\overline{1+0} + 0 \\cdot 0 + 1 \\cdot 0 \\cdot \\overline{1} = 0 + 0 + 0 = 0$.\n  - Sederhana: $\\overline{1} + 0 \\cdot \\overline{1} = 0 + 0 = 0$.\nKedua metode memberikan hasil yang konsisten.',
    rubric: [
      {
        id: 'r1',
        label: 'Menerapkan Hukum De Morgan dan memfaktorkan menjadi x bar',
        weight: 30,
        keywords: ['de morgan', 'distributif', 'komplemen', 'identitas', 'sederhana'],
      },
      {
        id: 'r2',
        label: 'Mengeliminasi x pada x bar + x.y.z bar sehingga diperoleh hasil akhir benar',
        weight: 30,
        keywords: ['eliminasi', 'distributif', 'identitas', 'komplemen', 'akhir'],
      },
      {
        id: 'r3',
        label: 'Verifikasi keluaran (1,1,0) menghasilkan F = 1',
        weight: 20,
        keywords: ['(1,1,0)', '1, 1, 0', 'f = 1', 'hasil 1', 'awal', 'sederhana'],
      },
      {
        id: 'r4',
        label: 'Verifikasi keluaran (1,0,1) menghasilkan F = 0',
        weight: 20,
        keywords: ['(1,0,1)', '1, 0, 1', 'f = 0', 'hasil 0', 'konsisten'],
      },
    ],
    explanation:
      'Penyederhanaan Boolean memangkas jumlah gerbang logika pada rangkaian digital sehingga lebih hemat biaya dan lebih cepat, tanpa mengubah perilaku tabel kebenaran.',
  },
  {
    id: 'matpem-e-06',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Buktikan nilai kebenaran masing-masing pernyataan kuantor berganda dan terapkan Hukum De Morgan untuk kuantor.',
    prompt:
      'Pada semesta pembicaraan bilangan bulat $\\mathbb{Z}$, analisislah dua pernyataan kuantor berganda berikut:\n$$P_1: (\\forall x \\in \\mathbb{Z})(\\exists y \\in \\mathbb{Z})\\,(x + y = 5)$$\n$$P_2: (\\exists y \\in \\mathbb{Z})(\\forall x \\in \\mathbb{Z})\\,(x + y = 5)$$\n(a) Tentukan nilai kebenaran $P_1$ beserta pembuktiannya, dan nilai kebenaran $P_2$ beserta alasan dan *counterexample*-nya. (b) Tuliskan **negasi formal** dari $P_1$ beserta maknanya dalam bahasa Indonesia.',
    modelAnswer:
      '(a) Evaluasi nilai kebenaran:\n- **$P_1$ bernilai Benar ($B$)**: Urutan $(\\forall x)(\\exists y)$ memperbolehkan nilai $y$ bergantung pada pilihan $x$. Untuk sembarang bilangan bulat $x \\in \\mathbb{Z}$, kita selalu dapat memilih $y = 5 - x$. Karena operasi pengurangan pada $\\mathbb{Z}$ bersifat tertutup, $y \\in \\mathbb{Z}$ dan memenuhi $x + y = x + (5 - x) = 5$.\n- **$P_2$ bernilai Salah ($S$)**: Urutan $(\\exists y)(\\forall x)$ menuntut adanya **satu** konstanta bilangan bulat tetap $y_0 \\in \\mathbb{Z}$ yang berlaku untuk **seluruh** $x \\in \\mathbb{Z}$. Tidak ada satu nilai $y_0$ seperti itu karena $x + y_0 = 5$ hanya benar untuk $x = 5 - y_0$. Sebagai *counterexample*, bila seseorang mencoba $y_0 = 5$, cukup ambil $x = 1 \\in \\mathbb{Z}$ sehingga $1 + 5 = 6 \\ne 5$ (atau secara umum ambil $x = 6 - y_0 \\in \\mathbb{Z}$).\n\n(b) Negasi formal $P_1$ menggunakan **Hukum De Morgan untuk kuantor**:\n$$\\sim[(\\forall x \\in \\mathbb{Z})(\\exists y \\in \\mathbb{Z})\\,(x + y = 5)] \\equiv (\\exists x \\in \\mathbb{Z})(\\forall y \\in \\mathbb{Z})\\,(x + y \\ne 5).$$\nMakna dalam bahasa Indonesia: "Terdapat minimal satu bilangan bulat $x$ sedemikian sehingga untuk setiap bilangan bulat $y$, hasil penjumlahan $x + y$ tidak sama dengan $5$." Karena $P_1$ Benar, negasinya ini bernilai Salah.',
    rubric: [
      {
        id: 'r1',
        label: 'Membuktikan P1 bernilai Benar dengan konstruksi y = 5 - x',
        weight: 35,
        keywords: ['benar', '5 - x', 'bergantung', 'tertutup', 'sembarang'],
      },
      {
        id: 'r2',
        label: 'Membuktikan P2 bernilai Salah dengan alasan konstanta tunggal dan counterexample',
        weight: 35,
        keywords: ['salah', 'counterexample', 'konstanta', 'tetap', 'penyangkal', 'tidak ada'],
      },
      {
        id: 'r3',
        label: 'Menuliskan negasi formal P1 dan artinya dengan tepat',
        weight: 30,
        keywords: ['de morgan', 'negasi', 'terdapat', 'untuk setiap', 'tidak sama', 'kuantor'],
      },
    ],
    explanation:
      'Penukaran urutan kuantor berbeda jenis ($\\forall$ dan $\\exists$) mengubah ketergantungan variabel dan sering kali mengubah nilai kebenaran pernyataan secara drastis.',
  },
  {
    id: 'matpem-e-07',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Gunakan rumus Prinsip Inklusi-Eksklusi 3 himpunan, hitung seluruh wilayah diagram Venn, dan lakukan verifikasi jumlah total.',
    prompt:
      'Sebanyak $120$ mahasiswa tingkat pertama memilih minimal satu mata kuliah pilihan: Pemrograman Web ($W$), Mobile ($M$), atau Data ($D$). Diketahui $|W| = 65$, $|M| = 58$, $|D| = 52$, $|W \\cap M| = 24$, $|W \\cap D| = 20$, dan $|M \\cap D| = 18$.\n(a) Hitung banyaknya mahasiswa yang memilih **ketiga** mata kuliah ($|W \\cap M \\cap D|$) memakai Prinsip Inklusi-Eksklusi. (b) Hitung banyak mahasiswa yang memilih **tepat dua** mata kuliah (masing-masing pasangan) dan **hanya satu** mata kuliah ($W$ saja, $M$ saja, $D$ saja). (c) Verifikasi jumlah ketujuh wilayah diagram Venn agar tepat sama dengan $120$.',
    modelAnswer:
      '(a) Misalkan $x = |W \\cap M \\cap D|$. Dengan **Prinsip Inklusi-Eksklusi** 3 himpunan:\n$$|W \\cup M \\cup D| = |W| + |M| + |D| - |W \\cap M| - |W \\cap D| - |M \\cap D| + |W \\cap M \\cap D|$$\n$$120 = (65 + 58 + 52) - (24 + 20 + 18) + x = 175 - 62 + x = 113 + x$$\n$$x = 120 - 113 = 7\\text{ mahasiswa}.$$\n\n(b) Menghitung tiap wilayah saling lepas pada diagram Venn:\n- Tepat ketiga mata kuliah: $7$ mahasiswa.\n- Tepat $W$ dan $M$ saja: $24 - 7 = 17$ mahasiswa.\n- Tepat $W$ dan $D$ saja: $20 - 7 = 13$ mahasiswa.\n- Tepat $M$ dan $D$ saja: $18 - 7 = 11$ mahasiswa.\n- Hanya $W$: $65 - (17 + 13 + 7) = 65 - 37 = 28$ mahasiswa.\n- Hanya $M$: $58 - (17 + 11 + 7) = 58 - 35 = 23$ mahasiswa.\n- Hanya $D$: $52 - (13 + 11 + 7) = 52 - 31 = 21$ mahasiswa.\n\n(c) Verifikasi jumlah ketujuh wilayah saling lepas:\n$$28 + 23 + 21 + 17 + 13 + 11 + 7 = 72 + 41 + 7 = 120\\text{ mahasiswa}.$$\nJumlah seluruh wilayah tepat sama dengan semesta $120$, sehingga perhitungan terverifikasi benar.',
    rubric: [
      {
        id: 'r1',
        label: 'Menemukan |W ∩ M ∩ D| = 7 memakai rumus Inklusi-Eksklusi 3 himpunan',
        weight: 40,
        keywords: ['inklusi-eksklusi', '175', '62', '113', '7', 'ketiga'],
      },
      {
        id: 'r2',
        label: 'Menghitung wilayah tepat dua (17, 13, 11) dan tepat satu (28, 23, 21)',
        weight: 35,
        keywords: ['17', '13', '11', '28', '23', '21', 'hanya'],
      },
      {
        id: 'r3',
        label: 'Melakukan verifikasi penjumlahan tujuh wilayah diagram Venn = 120',
        weight: 25,
        keywords: ['verifikasi', '120', '72', '41', 'diagram venn', 'jumlah'],
      },
    ],
    explanation:
      'Setiap irisan dua himpunan pada soal Inklusi-Eksklusi tetap memuat irisan ketiga himpunan, sehingga untuk mencari wilayah "tepat dua" nilai $x$ harus dikurangkan terlebih dahulu.',
  },
  {
    id: 'matpem-e-08',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Tunjukkan pengecekan frekuensi tiap elemen untuk beda setangkup terampatkan lalu terapkan aturan Prinsip Dualitas.',
    prompt:
      'Diberikan tiga buah himpunan: $A_1 = \\{1, 2, 3, 5\\}$, $A_2 = \\{2, 3, 4, 6\\}$, dan $A_3 = \\{3, 5, 6, 7\\}$.\n(a) Tentukan himpunan hasil **beda setangkup terampatkan** $\\bigoplus_{i=1}^3 A_i = A_1 \\oplus A_2 \\oplus A_3$ beserta kardinalitasnya dengan menjelaskan frekuensi kemunculan tiap elemen (aturan ganjil/genap). (b) Terapkan **Prinsip Dualitas** himpunan untuk menuliskan bentuk dual $E^*$ dari identitas $E: (A \\cap B^c) \\cup (A \\cap \\emptyset) = A \\cap B^c$, lalu tunjukkan secara singkat bahwa $E^*$ tetap benar.',
    modelAnswer:
      '(a) Pada **beda setangkup terampatkan** $\\bigoplus_{i=1}^3 A_i$, suatu elemen masuk ke himpunan hasil jika dan hanya jika muncul pada **sejumlah ganjil** himpunan $A_i$. Cek frekuensi dari gabungan seluruh elemen $\\{1, 2, 3, 4, 5, 6, 7\\}$:\n- $1$: muncul $1$ kali (di $A_1$, **ganjil**, masuk)\n- $2$: muncul $2$ kali (di $A_1, A_2$, genap, tidak masuk)\n- $3$: muncul $3$ kali (di $A_1, A_2, A_3$, **ganjil**, masuk)\n- $4$: muncul $1$ kali (di $A_2$, **ganjil**, masuk)\n- $5$: muncul $2$ kali (di $A_1, A_3$, genap, tidak masuk)\n- $6$: muncul $2$ kali (di $A_2, A_3$, genap, tidak masuk)\n- $7$: muncul $1$ kali (di $A_3$, **ganjil**, masuk)\n\nJadi $\\bigoplus_{i=1}^3 A_i = \\{1, 3, 4, 7\\}$ dengan kardinalitas $|\\bigoplus_{i=1}^3 A_i| = 4$. (Verifikasi bertahap: $A_1 \\oplus A_2 = \\{1, 4, 5, 6\\}$, lalu $\\{1, 4, 5, 6\\} \\oplus \\{3, 5, 6, 7\\} = \\{1, 3, 4, 7\\}$.)\n\n(b) Menurut **Prinsip Dualitas** himpunan, tukar secara simultan $\\cup \\leftrightarrow \\cap$ dan $\\emptyset \\leftrightarrow U$, tanpa mengubah himpunan maupun tanda komplemen. Bentuk dual dari $E$ adalah:\n$$E^*: (A \\cup B^c) \\cap (A \\cup U) = A \\cup B^c.$$\nPembuktian singkat kebenaran $E^*$: dengan Hukum Dominasi $A \\cup U = U$, diperoleh $(A \\cup B^c) \\cap U$, yang menurut Hukum Identitas sama dengan $A \\cup B^c$. Jadi $E^*$ juga bernilai benar.',
    rubric: [
      {
        id: 'r1',
        label: 'Menjelaskan aturan frekuensi ganjil dan mengecek ketujuh elemen secara tepat',
        weight: 45,
        keywords: ['ganjil', 'genap', 'frekuensi', '1', '3', '4', '7'],
      },
      {
        id: 'r2',
        label: 'Menetapkan himpunan hasil {1, 3, 4, 7} dan kardinalitas 4',
        weight: 20,
        keywords: ['kardinalitas', '4', '1, 3, 4, 7', '1,3,4,7', 'beda setangkup'],
      },
      {
        id: 'r3',
        label: 'Menuliskan bentuk dual E* dengan benar dan memverifikasi kebenarannya',
        weight: 35,
        keywords: ['dualitas', 'dual', 'dominasi', 'identitas', 'semesta', 'tukar'],
      },
    ],
    explanation:
      'Aturan frekuensi ganjil mempermudah perhitungan beda setangkup terampatkan tanpa risiko salah coret. Sementara Prinsip Dualitas menjamin bahwa jika suatu identitas himpunan benar, bentuk dualnya pasti benar juga.',
  },
  {
    id: 'matpem-e-09',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 25,
    instruction:
      'Uji setiap sifat satu per satu beserta bukti atau contoh penyangkalnya, lalu analisis penambahan pasangan minimal.',
    prompt:
      'Diberikan himpunan $A = \\{1, 2, 3, 4\\}$ dan relasi pada $A$:\n$$R = \\{(1,1), (2,2), (3,3), (4,4), (1,2), (2,3), (3,2)\\}$$\n(a) Uji apakah $R$ bersifat **refleksif**, **irrefleksif**, **simetris**, **antisimetris**, dan **transitif** disertai alasan atau pasangan penyangkal untuk masing-masing sifat. (b) Tentukan apakah $R$ merupakan **relasi ekuivalen**. (c) Tuliskan pasangan terurut minimal yang perlu ditambahkan agar $R$ menjadi **transitif**, lalu jelaskan apakah relasi baru tersebut sudah menjadi relasi ekuivalen.',
    modelAnswer:
      '(a) Pengujian lima sifat relasi $R$ pada $A = \\{1, 2, 3, 4\\}$:\n1. **Refleksif**: **Ya**, karena setiap simpul memiliki gelang (loop), yaitu $(1,1), (2,2), (3,3), (4,4) \\in R$.\n2. **Irrefleksif**: **Tidak**, karena terdapat loop, misalnya $(1,1) \\in R$.\n3. **Simetris**: **Tidak**, karena $(1,2) \\in R$ tetapi pasangan baliknya $(2,1) \\notin R$.\n4. **Antisimetris**: **Tidak**, karena terdapat $(2,3) \\in R$ sekaligus $(3,2) \\in R$, padahal $2 \\ne 3$.\n5. **Transitif**: **Tidak**, karena terdapat rantai $(1,2) \\in R$ dan $(2,3) \\in R$, tetapi busur langsung $(1,3) \\notin R$.\n\n(b) **$R$ bukan relasi ekuivalen**, karena syarat relasi ekuivalen menuntut ketiga sifat refleksif, simetris, dan transitif terpenuhi sekaligus, sementara $R$ gagal pada sifat simetris dan transitif.\n\n(c) Pasangan terurut minimal yang harus ditambahkan agar $R$ menjadi transitif adalah **$(1,3)$**. Pada relasi baru $R\' = R \\cup \\{(1,3)\\}$, periksa rantai yang mungkin: $(1,2)$ dan $(2,3)$ terhubung oleh $(1,3)$; $(1,3)$ dan $(3,2)$ terhubung oleh $(1,2)$; $(2,3)$ dan $(3,2)$ terhubung oleh $(2,2)$; $(3,2)$ dan $(2,3)$ terhubung oleh $(3,3)$. Jadi $R\'$ sudah transitif. Namun $R\'$ **belum menjadi relasi ekuivalen**, karena masih **tidak simetris** (masih tidak ada pasangan balik $(2,1)$ dan $(3,1)$).',
    rubric: [
      {
        id: 'r1',
        label: 'Menguji kelima sifat relasi beserta alasan/pasangan penyangkal',
        weight: 40,
        keywords: ['refleksif', 'irrefleksif', 'simetris', 'antisimetris', 'transitif', '(2,1)', '(1,3)'],
      },
      {
        id: 'r2',
        label: 'Menyimpulkan R bukan relasi ekuivalen karena tidak simetris dan tidak transitif',
        weight: 20,
        keywords: ['ekuivalen', 'bukan', 'simetris', 'transitif', 'refleksif'],
      },
      {
        id: 'r3',
        label: 'Menemukan pasangan minimal (1,3) dan memverifikasi transitivitas R\'',
        weight: 20,
        keywords: ['(1,3)', '(1, 3)', 'penutup', 'rantai', 'minimal'],
      },
      {
        id: 'r4',
        label: 'Menjelaskan bahwa R\' tetap belum ekuivalen karena belum simetris',
        weight: 20,
        keywords: ['belum', 'simetris', '(2,1)', '(3,1)', 'ekuivalen'],
      },
    ],
    explanation:
      'Untuk menyangkal sifat relasi seperti simetris, antisimetris, atau transitif cukup ditunjukkan satu pasangan atau rantai penyangkal spesifik. Menambahkan $(1,3)$ menutup kekurangan transitif tetapi tidak otomatis menciptakan simetri.',
  },
  {
    id: 'matpem-e-10',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 25,
    instruction:
      'Buktikan sifat bijektif, hitung kedua komposisi fungsi, lalu cari dan buktikan kesamaan rumus invers komposisi.',
    prompt:
      'Didefinisikan dua fungsi pada bilangan real $\\mathbb{R}$: $f(x) = 2x - 3$ dan $g(x) = \\frac{x + 1}{2}$.\n(a) Buktikan bahwa $f$ dan $g$ keduanya bersifat **bijektif** (uji injektif dan surjektif) sehingga masing-masing memiliki fungsi invers. (b) Tentukan rumus **$(f \\circ g)(x)$** dan **$(g \\circ f)(x)$** beserta nilainya saat $x = 5$. (c) Tentukan rumus invers komposisi **$(f \\circ g)^{-1}(x)$** dan buktikan nilainya sama dengan **$(g^{-1} \\circ f^{-1})(x)$**.',
    modelAnswer:
      '(a) Pembuktian sifat bijektif pada $\\mathbb{R}$:\n- Untuk **$f(x) = 2x - 3$**:\n  - *Injektif*: andaikan $f(x_1) = f(x_2)$, maka $2x_1 - 3 = 2x_2 - 3 \\implies 2x_1 = 2x_2 \\implies x_1 = x_2$.\n  - *Surjektif*: untuk sembarang $y \\in \\mathbb{R}$, pilih $x = \\frac{y + 3}{2} \\in \\mathbb{R}$, sehingga $f(x) = 2\\left(\\frac{y + 3}{2}\\right) - 3 = y$.\n  Jadi $f$ bijektif dengan invers $f^{-1}(x) = \\frac{x + 3}{2}$.\n- Untuk **$g(x) = \\frac{x + 1}{2}$**:\n  - *Injektif*: andaikan $g(x_1) = g(x_2)$, maka $\\frac{x_1 + 1}{2} = \\frac{x_2 + 1}{2} \\implies x_1 = x_2$.\n  - *Surjektif*: untuk sembarang $y \\in \\mathbb{R}$, pilih $x = 2y - 1 \\in \\mathbb{R}$, sehingga $g(x) = \\frac{(2y - 1) + 1}{2} = y$.\n  Jadi $g$ bijektif dengan invers $g^{-1}(x) = 2x - 1$.\n\n(b) Komposisi fungsi (fungsi di kanan dikerjakan lebih dahulu):\n- $(f \\circ g)(x) = f(g(x)) = 2\\left(\\frac{x + 1}{2}\\right) - 3 = (x + 1) - 3 = x - 2$. Saat $x = 5$: $(f \\circ g)(5) = 5 - 2 = 3$.\n- $(g \\circ f)(x) = g(f(x)) = \\frac{(2x - 3) + 1}{2} = \\frac{2x - 2}{2} = x - 1$. Saat $x = 5$: $(g \\circ f)(5) = 5 - 1 = 4$.\n\n(c) Invers komposisi:\n- Dari $y = (f \\circ g)(x) = x - 2$, diperoleh $x = y + 2$, sehingga **$(f \\circ g)^{-1}(x) = x + 2$**.\n- Hitung $(g^{-1} \\circ f^{-1})(x) = g^{-1}(f^{-1}(x)) = 2\\left(\\frac{x + 3}{2}\\right) - 1 = (x + 3) - 1 = x + 2$.\nTerbukti $(f \\circ g)^{-1}(x) = (g^{-1} \\circ f^{-1})(x) = x + 2$.',
    rubric: [
      {
        id: 'r1',
        label: 'Membuktikan f dan g injektif dan surjektif (bijektif) serta menemukan inversnya',
        weight: 35,
        keywords: ['injektif', 'surjektif', 'bijektif', '2x - 1', 'x + 3', 'invers'],
      },
      {
        id: 'r2',
        label: 'Menentukan (f o g)(x) = x - 2 dan (g o f)(x) = x - 1 serta evaluasi di x = 5',
        weight: 35,
        keywords: ['x - 2', 'x - 1', '3', '4', 'komposisi'],
      },
      {
        id: 'r3',
        label: 'Membuktikan (f o g)^{-1}(x) = (g^{-1} o f^{-1})(x) = x + 2',
        weight: 30,
        keywords: ['x + 2', 'terbukti', 'sama', 'invers komposisi', 'invers', 'y + 2'],
      },
    ],
    explanation:
      'Syarat mutlak adanya fungsi invers adalah sifat bijektif. Selain itu, invers dari komposisi dua fungsi bijektif selalu membalik urutan pengerjaannya: $(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$.',
  },
];

export const matpemEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Contoh Esai Uraian: Membuktikan penyederhanaan ekspresi logika secara aljabar menggunakan hukum-hukum logika.',
  question: {
    id: 'matpem-ex-07',
    courseId: 'matpem',
    topic: 'Hukum Logika, Parse Tree & Keabsahan Argumen',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 25,
    instruction:
      'Buktikan ekuivalensi logika berikut secara aljabar dan sebutkan hukum yang dipakai pada setiap langkah.',
    prompt:
      'Buktikan secara aljabar bahwa ekspresi $\\sim(p \\vee \\sim q) \\vee p$ ekuivalen secara logis dengan $p \\vee q$ menggunakan hukum-hukum logika.',
    modelAnswer:
      'Langkah pembuktian aljabar:\n1. $\\sim(p \\vee \\sim q) \\vee p \\equiv (\\sim p \\wedge \\sim(\\sim q)) \\vee p$ [Hukum **De Morgan**]\n2. $\\equiv (\\sim p \\wedge q) \\vee p$ [Hukum **Involusi**: $\\sim(\\sim q) \\equiv q$]\n3. $\\equiv (\\sim p \\vee p) \\wedge (q \\vee p)$ [Hukum **Distributif**]\n4. $\\equiv T \\wedge (p \\vee q)$ [Hukum **Negasi / Komplemen** dan **Komutatif**]\n5. $\\equiv p \\vee q$ [Hukum **Identitas**]\n\nJadi terbukti bahwa $\\sim(p \\vee \\sim q) \\vee p \\equiv p \\vee q$.',
    rubric: [
      {
        id: 'r1',
        label: 'Menerapkan Hukum De Morgan dan Involusi dengan tepat',
        weight: 35,
        keywords: ['de morgan', 'involusi', 'negasi', 'ganda'],
      },
      {
        id: 'r2',
        label: 'Menerapkan Hukum Distributif terhadap disjungsi dan konjungsi',
        weight: 35,
        keywords: ['distributif', 'faktor', 'kurung', 'kelompok'],
      },
      {
        id: 'r3',
        label: 'Menyelesaikan dengan Hukum Komplemen, Komutatif, dan Identitas',
        weight: 30,
        keywords: ['komplemen', 'identitas', 'komutatif', 'terbukti', 'p atau q'],
      },
    ],
    explanation:
      'Penyederhanaan aljabar mempermudah pembuktian ekuivalensi tanpa menyusun seluruh baris tabel kebenaran, selama setiap transformasi mengutip hukum logika yang valid.',
  },
};
