import type { Question } from '../../types/quiz';

export const matpemQuestionsPart2: Question[] = [
  // =========================================================================
  // TOPIK 5: Logika Predikat & Kuantor Berganda (12 soal: matpem-051 .. matpem-062)
  // =========================================================================
  {
    id: 'matpem-051',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diketahui fungsi predikat $p(x)$: "$x$ habis dibagi $5$". Manakah pernyataan mengenai **variabel bebas** dan **variabel terikat** yang paling tepat?',
    options: [
      'Pada $p(x)$, $x$ adalah variabel bebas; pada $(\\forall x)\\, p(x)$, $x$ menjadi variabel terikat karena telah diikat oleh kuantor.',
      'Pada $p(x)$, $x$ sudah bernilai Benar atau Salah tanpa perlu substitusi atau kuantor.',
      'Pada $(\\exists x)\\, p(x)$, nilai kebenarannya bergantung pada satu nilai $x$ secara acak yang belum ditentukan.',
      'Kuantor universal $(\\forall x)$ selalu mengubah $p(x)$ menjadi bernilai Benar apa pun semestanya.',
      'Substitusi $x = 35$ pada $p(x)$ menghasilkan kalimat terbuka yang tidak memiliki nilai kebenaran.',
    ],
    correctIndex: 0,
    explanation:
      'Variabel $x$ dalam $p(x)$ disebut variabel bebas karena nilai kebenaran $p(x)$ bergantung pada objek yang disubstitusikan (mis. $p(35)$ Benar, $p(12)$ Salah). Ketika ditambahkan kuantor ($\\forall$ atau $\\exists$) di depan predikat, $x$ menjadi variabel terikat yang nilai kebenarannya ditentukan oleh semesta pembicaraannya.',
  },
  {
    id: 'matpem-052',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Tentukan **negasi** dari pernyataan berkuantor berikut: $$\\forall x \\in \\mathbb{R},\\; (x^2 - 1 \\ge 0 \\wedge x < 10)$$',
    options: [
      '$\\exists x \\in \\mathbb{R},\\; (x^2 - 1 < 0 \\vee x \\ge 10)$',
      '$\\exists x \\in \\mathbb{R},\\; (x^2 - 1 < 0 \\wedge x \\ge 10)$',
      '$\\forall x \\in \\mathbb{R},\\; (x^2 - 1 < 0 \\vee x \\ge 10)$',
      '$\\exists x \\in \\mathbb{R},\\; (x^2 - 1 \\le 0 \\vee x > 10)$',
      '$\\forall x \\in \\mathbb{R},\\; (x^2 - 1 < 0 \\wedge x \\ge 10)$',
    ],
    correctIndex: 0,
    explanation:
      'Dengan Hukum De Morgan untuk Kuantor: $\\sim[\\forall x \\in \\mathbb{R},\\, P(x)] \\equiv \\exists x \\in \\mathbb{R},\\, \\sim P(x)$. Lalu dengan De Morgan untuk konjungsi: $\\sim(x^2 - 1 \\ge 0 \\wedge x < 10) \\equiv (x^2 - 1 < 0 \\vee x \\ge 10)$.',
  },
  {
    id: 'matpem-053',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt: 'Tentukan pernyataan berkuantor tunggal manakah yang bernilai **Benar** (ingat: $\\mathbb{N} = \\{1, 2, 3, \\dots\\}$)!',
    options: [
      '$(\\forall x \\in \\mathbb{R})\\; x^2 \\ge 0$',
      '$(\\forall x \\in \\mathbb{R})\\; x^2 \\ne -1$',
      '$(\\exists m \\in \\mathbb{Z})\\; m^2 = m$',
      '$(\\forall x \\in \\mathbb{Z})\\; x^2 - 2 \\ge 0$',
      '$(\\exists x \\in \\mathbb{N})\\; x < 0$',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Kuadrat bilangan riil tidak pernah negatif sehingga $x^2 \\ge 0$ dan $x^2 \\ne -1$ benar untuk semua $x \\in \\mathbb{R}$. Untuk $(\\exists m \\in \\mathbb{Z})\\, m^2 = m$, cukup ambil $m = 0$ atau $m = 1$ (Benar). Sementara $(\\forall x \\in \\mathbb{Z})\\, x^2 - 2 \\ge 0$ salah karena counterexample $x = 1$ menghasilkan $-1 < 0$, dan $(\\exists x \\in \\mathbb{N})\\, x < 0$ salah karena seluruh bilangan asli bernilai $\\ge 1$.',
  },
  {
    id: 'matpem-054',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasilah nilai kebenaran pernyataan kuantor berganda pada semesta bilangan bulat $\\mathbb{Z}$.',
    statement:
      'Untuk setiap bilangan bulat $x$, terdapat suatu bilangan bulat $y$ sehingga hasil perkalian $x \\cdot y = 1$, yaitu $(\\forall x \\in \\mathbb{Z})(\\exists y \\in \\mathbb{Z})\\, (x \\cdot y = 1)$, bernilai Benar.',
    correctAnswer: false,
    explanation:
      'Salah. Jika diambil contoh penyangkal $x = 2 \\in \\mathbb{Z}$, maka $2 \\cdot y = 1 \\implies y = \\frac{1}{2} \\notin \\mathbb{Z}$ (atau untuk $x = 0$, $0 \\cdot y = 0 \\ne 1$). Jadi tidak setiap $x \\in \\mathbb{Z}$ memiliki pasangan $y \\in \\mathbb{Z}$ yang hasil kalinya $1$.',
  },
  {
    id: 'matpem-055',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Pada semesta pembicaraan bilangan real ($\\mathbb{R}$), manakah kesimpulan yang tepat mengenai dua pernyataan kuantor berganda berikut? $$P_1: (\\forall x)(\\exists y)\\, (x + y = 0) \\qquad\\text{dan}\\qquad P_2: (\\exists y)(\\forall x)\\, (x + y = 0)$$',
    options: [
      '$P_1$ bernilai Benar, sedangkan $P_2$ bernilai Salah.',
      '$P_1$ bernilai Salah, sedangkan $P_2$ bernilai Benar.',
      'Keduanya ($P_1$ dan $P_2$) bernilai Benar karena kuantor dapat ditukar urutannya.',
      'Keduanya ($P_1$ dan $P_2$) bernilai Salah.',
      '$P_1$ hanya benar untuk $x = 0$, sedangkan $P_2$ benar untuk $y = -1$.',
    ],
    correctIndex: 0,
    explanation:
      '$P_1: (\\forall x)(\\exists y)(x + y = 0)$ bernilai **Benar** karena untuk setiap $x \\in \\mathbb{R}$ kita dapat memilih $y = -x \\in \\mathbb{R}$ (nilai $y$ boleh bergantung pada $x$). Sebaliknya, $P_2: (\\exists y)(\\forall x)(x + y = 0)$ menuntut ada SATU konstanta $y$ yang cocok untuk seluruh $x \\in \\mathbb{R}$, yang jelas **Salah** (misal jika $y = 0$, maka untuk $x = 1$ diperoleh $1 + 0 \\ne 0$).',
  },
  {
    id: 'matpem-056',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kombinasi kuantor berganda di kolom kiri dengan syarat kebenarannya di kolom kanan.',
    prompt: 'Cocokkan empat kombinasi dasar kuantor berganda pada predikat $P(x, y)$.',
    pairs: [
      { left: '$(\\forall x)(\\forall y)\\, P(x, y)$', right: '$P(x, y)$ harus benar untuk seluruh pasangan $(x, y)$ dalam semesta.' },
      { left: '$(\\forall x)(\\exists y)\\, P(x, y)$', right: 'Untuk setiap pilihan $x$, terdapat minimal satu $y$ yang cocok (boleh bergantung pada $x$).' },
      { left: '$(\\exists x)(\\forall y)\\, P(x, y)$', right: 'Ada minimal satu $x$ khusus yang sama yang cocok untuk seluruh $y$.' },
      { left: '$(\\exists x)(\\exists y)\\, P(x, y)$', right: 'Cukup ditemukan minimal satu pasangan $(x, y)$ yang membuat $P(x, y)$ benar.' },
    ],
    explanation:
      'Urutan kuantor $(\\forall x)(\\exists y)$ berbeda makna dengan $(\\exists x)(\\forall y)$: pada $(\\forall x)(\\exists y)$, $y$ dapat dipilih menyesuaikan $x$, sedangkan pada $(\\exists x)(\\forall y)$ satu $x$ tetap harus berlaku bagi seluruh $y$.',
  },
  {
    id: 'matpem-057',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Misalkan semesta $x$ adalah seluruh berkas pengadaan logistik, $V(x)$: "$x$ telah diverifikasi oleh manajer keuangan", dan $S(x)$: "$x$ disetujui untuk pencairan dana". Bentuk logika simbolis berkuantor yang paling tepat untuk: **"Setiap berkas pengadaan logistik yang telah diverifikasi oleh manajer keuangan pasti disetujui untuk pencairan dana"** adalah ...',
    options: [
      '$\\forall x\\, (V(x) \\Rightarrow S(x))$',
      '$\\exists x\\, (V(x) \\wedge S(x))$',
      '$\\forall x\\, (V(x) \\wedge S(x))$',
      '$\\forall x\\, (S(x) \\Rightarrow V(x))$',
      '$\\exists x\\, (V(x) \\Rightarrow S(x))$',
    ],
    correctIndex: 0,
    explanation:
      'Pola kalimat universal bersyarat "Setiap $x$ yang memenuhi $V(x)$ pasti $S(x)$" diterjemahkan sebagai implikasi di bawah kuantor universal: $\\forall x\\, (V(x) \\Rightarrow S(x))$. Menggunakan $\\wedge$ pada $\\forall x\\,(V(x) \\wedge S(x))$ salah karena bermakna semua berkas sudah diverifikasi sekaligus disetujui.',
  },
  {
    id: 'matpem-058',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt: 'Manakah pernyataan berkuantor berganda berikut yang bernilai **Benar**?',
    options: [
      '$(\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R})\\, (x + y = 0)$',
      '$(\\exists x \\in \\mathbb{Z})(\\forall y \\in \\mathbb{Z})\\, (x \\cdot y = 0)$',
      '$(\\forall x \\in \\mathbb{R})(\\forall y \\in \\mathbb{R})\\, (x + y = y + x)$',
      '$(\\exists x \\in \\mathbb{R})(\\forall y \\in \\mathbb{R})\\, (x + y = 0)$',
      '$(\\forall x \\in \\mathbb{N})(\\exists y \\in \\mathbb{N})\\, (y < x)$',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Pernyataan 1 benar ($y = -x$). Pernyataan 2 benar karena cukup ambil $x = 0 \\in \\mathbb{Z}$ sehingga $0 \\cdot y = 0$ untuk semua $y \\in \\mathbb{Z}$. Pernyataan 3 benar (sifat komutatif penjumlahan). Pernyataan 4 salah (tidak ada konstanta $x$ yang selalu memenuhi $x+y=0$ untuk semua $y$). Pernyataan 5 salah karena untuk $x = 1 \\in \\mathbb{N}$, tidak ada $y \\in \\mathbb{N} = \\{1,2,3,\\dots\\}$ yang lebih kecil dari $1$.',
  },
  {
    id: 'matpem-059',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah dengan bilangan yang menjadi contoh penyangkal (*counterexample*).',
    prompt:
      'Pernyataan $(\\forall x \\in \\mathbb{R})\\, (x^2 > 0)$ bernilai **Salah** karena terdapat tepat satu bilangan real $x$ yang membuat $x^2 > 0$ gagal terpenuhi. Nilai $x$ tersebut adalah ...',
    blanks: [
      {
        label: 'Nilai counterexample x',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['0'],
        mode: 'number',
      },
    ],
    explanation:
      'Untuk $x = 0 \\in \\mathbb{R}$, berlaku $0^2 = 0$, yang tidak lebih besar dari $0$ ($0 > 0$ salah). Oleh karena itu, $x = 0$ adalah *counterexample* yang membatalkan pernyataan universal $(\\forall x \\in \\mathbb{R})\\,(x^2 > 0)$.',
  },
  {
    id: 'matpem-060',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah dengan bilangan bulat yang memenuhi persamaan.',
    prompt:
      'Pernyataan eksistensial $(\\exists x \\in \\mathbb{Z})\\, (x^2 - 10x + 21 = 0)$ bernilai Benar. Nilai bilangan bulat $x$ **terkecil** yang memenuhi persamaan tersebut adalah ...',
    blanks: [
      {
        label: 'Nilai x terkecil',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['3'],
        mode: 'number',
      },
    ],
    explanation:
      'Faktorkan persamaan: $x^2 - 10x + 21 = (x - 3)(x - 7) = 0$, sehingga akarnya adalah $x = 3$ dan $x = 7$ (keduanya anggota $\\mathbb{Z}$). Nilai $x$ terkecilnya adalah $3$.',
  },
  {
    id: 'matpem-061',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap pernyataan berkuantor di kolom kiri dengan negasinya yang ekuivalen di kolom kanan.',
    prompt: 'Terapkan Hukum De Morgan untuk Kuantor Tunggal dan Kuantor Berganda.',
    pairs: [
      { left: '$\\sim[(\\forall x)\\, p(x)]$', right: '$(\\exists x)\\, \\sim p(x)$' },
      { left: '$\\sim[(\\exists x)\\, q(x)]$', right: '$(\\forall x)\\, \\sim q(x)$' },
      { left: '$\\sim[(\\forall x)(\\exists y)\\, P(x, y)]$', right: '$(\\exists x)(\\forall y)\\, \\neg P(x, y)$' },
      { left: '$\\sim[(\\exists x \\in \\mathbb{R})\\, (x^2 < 0)]$', right: '$(\\forall x \\in \\mathbb{R})\\, (x^2 \\ge 0)$' },
    ],
    explanation:
      'Negasi pernyataan berkuantor membalik setiap jenis kuantor ($\\forall \\leftrightarrow \\exists$) dan menegasikan predikat paling dalam.',
  },
  {
    id: 'matpem-062',
    courseId: 'matpem',
    topic: 'Logika Predikat & Kuantor Berganda',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasilah sifat pertukaran urutan pada kuantor berganda.',
    statement:
      'Pada kuantor berganda sejenis berlaku $(\\forall x)(\\forall y)\\, P(x, y) \\equiv (\\forall y)(\\forall x)\\, P(x, y)$ dan $(\\exists x)(\\exists y)\\, P(x, y) \\equiv (\\exists y)(\\exists x)\\, P(x, y)$, sedangkan pada kuantor berbeda jenis $(\\forall x)(\\exists y)\\, P(x, y)$ tidak selalu ekuivalen dengan $(\\exists y)(\\forall x)\\, P(x, y)$.',
    correctAnswer: true,
    explanation:
      'Benar. Kuantor yang sama jenisnya bersifat komutatif, sedangkan penukaran urutan kuantor yang berbeda jenis ($\\forall$ dan $\\exists$) dapat mengubah makna dan nilai kebenarannya.',
  },

  // =========================================================================
  // TOPIK 6: Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi (14 soal: matpem-063 .. matpem-076)
  // =========================================================================
  {
    id: 'matpem-063',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Berdasarkan **Skema Bilangan Real**, manakah pernyataan penggolongan himpunan bilangan berikut yang **tepat**?',
    options: [
      '$\\mathbb{N} = \\{1, 2, 3, \\dots\\}$, $\\mathbb{W} = \\{0, 1, 2, 3, \\dots\\}$, dan $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$.',
      '$\\mathbb{N} = \\{0, 1, 2, 3, \\dots\\}$ dan $\\mathbb{W} = \\{1, 2, 3, \\dots\\}$.',
      'Bilangan irasional ($\\mathbb{I}$) dapat dinyatakan sebagai pecahan $\\frac{a}{b}$ dengan $a, b \\in \\mathbb{Z}, b \\ne 0$.',
      'Bilangan desimal berulang seperti $0{,}333\\dots$ termasuk himpunan bilangan irasional ($\\mathbb{I}$).',
      '$\\mathbb{Z} \\subset \\mathbb{W} \\subset \\mathbb{N}$.',
    ],
    correctIndex: 0,
    explanation:
      'Dalam skema bilangan real kuliah MatPem: $\\mathbb{N}$ adalah bilangan asli ($\\{1,2,3,\\dots\\}$), $\\mathbb{W}$ adalah bilangan cacah ($\\{0,1,2,3,\\dots\\}$), $\\mathbb{Z}$ bilangan bulat, $\\mathbb{Q}$ bilangan rasional (termasuk desimal berulang seperti $0{,}333\\dots = 1/3$), $\\mathbb{I}$ bilangan irasional (desimal tak terbatas & tak berulang seperti $\\pi, \\sqrt{2}, e$), dan $\\mathbb{R} = \\mathbb{Q} \\cup \\mathbb{I}$.',
  },
  {
    id: 'matpem-064',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah dengan bilangan bulat yang tepat.',
    prompt:
      'Diketahui himpunan $A = \\{a, b, c, d\\}$. Banyaknya anggota pada himpunan kuasa (**Power Set**) $P(A)$, yaitu $n(P(A))$, adalah ...',
    blanks: [
      {
        label: 'Kardinalitas |P(A)|',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['16'],
        mode: 'number',
      },
    ],
    explanation:
      'Jika himpunan $A$ memiliki $n(A) = 4$ anggota, maka jumlah seluruh himpunan bagian (kardinalitas himpunan kuasa) adalah $n(P(A)) = 2^4 = 16$.',
  },
  {
    id: 'matpem-065',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diberikan tiga buah himpunan: $A_1 = \\{-4, -2, 0, 2\\}$, $A_2 = \\{-2, -1, 0, 1, 3\\}$, dan $A_3 = \\{-4, -2, 1\\}$. Hasil dari **beda setangkup terampatkan** $\\bigoplus_{i=1}^3 A_i = A_1 \\oplus A_2 \\oplus A_3$ adalah ...',
    options: [
      '$\\{-2, -1, 2, 3\\}$',
      '$\\{-4, -2, -1, 0, 1, 2, 3\\}$',
      '$\\{-2\\}$',
      '$\\{-1, 2, 3\\}$',
      '$\\{-4, 0, 1\\}$',
    ],
    correctIndex: 0,
    explanation:
      'Syarat keanggotaan $\\bigoplus_{i=1}^n A_i$ adalah elemen muncul pada **sejumlah ganjil** himpunan $A_i$: $-4$ muncul 2 kali (genap, tidak masuk); $-2$ muncul 3 kali (ganjil, **masuk**); $-1$ muncul 1 kali (ganjil, **masuk**); $0$ muncul 2 kali (genap); $1$ muncul 2 kali (genap); $2$ muncul 1 kali (ganjil, **masuk**); $3$ muncul 1 kali (ganjil, **masuk**). Jadi hasilnya $\\{-2, -1, 2, 3\\}$.',
  },
  {
    id: 'matpem-066',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Gunakan prinsip Inklusi-Eksklusi dan diagram Venn berikut untuk menghitung jawabannya.',
    prompt:
      'Diketahui $50$ orang menyukai basket ($B$) dan $35$ orang menyukai volley ($V$). Jika seluruh anggota yang terdaftar berjumlah $63$ orang (masing-masing menyukai minimal satu cabang olahraga), berapakah banyak anggota yang menyukai **keduanya** ($|B \\cap V|$)?',
    visual: {
      kind: 'venn',
      title: 'Diagram Venn Hobi Olahraga (Total U = 63)',
      sets: 2,
      labels: ['Basket (50)', 'Volley (35)'],
      regions: {
        onlyA: '50 - x',
        both: 'x = ?',
        onlyB: '35 - x',
        outside: '0',
      },
    },
    blanks: [
      {
        label: 'Banyak anggota yang menyukai keduanya',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['22'],
        mode: 'number',
      },
    ],
    explanation:
      'Dengan Prinsip Inklusi-Eksklusi 2 himpunan: $|B \\cup V| = |B| + |V| - |B \\cap V| \\implies 63 = 50 + 35 - x \\implies x = 85 - 63 = 22$ orang.',
  },
  {
    id: 'matpem-067',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Gunakan prinsip Inklusi-Eksklusi 3 himpunan dan diagram Venn berikut untuk menghitung jawabannya.',
    prompt:
      'Dari $100$ mahasiswa yang disurvei mengenai bahasa pemrograman (semuanya menguasai minimal satu bahasa), diketahui $55$ menguasai Python ($P$), $48$ menguasai Java ($J$), dan $42$ menguasai C++ ($C$). Selain itu, $20$ menguasai Python & Java, $18$ menguasai Python & C++, serta $15$ menguasai Java & C++. Berapa banyak mahasiswa yang menguasai **ketiga bahasa** tersebut ($|P \\cap J \\cap C|$)?',
    visual: {
      kind: 'venn',
      title: 'Diagram Venn Penguasaan Bahasa Pemrograman (Total = 100)',
      sets: 3,
      labels: ['Python (55)', 'Java (48)', 'C++ (42)'],
      regions: {
        A: 'P',
        B: 'J',
        C: 'C++',
        AB: '20-x',
        AC: '18-x',
        BC: '15-x',
        ABC: 'x = ?',
      },
    },
    blanks: [
      {
        label: 'Mahasiswa yang menguasai ketiga bahasa',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['8'],
        mode: 'number',
      },
    ],
    explanation:
      'Dengan Prinsip Inklusi-Eksklusi 3 himpunan: $|P \\cup J \\cup C| = |P| + |J| + |C| - |P \\cap J| - |P \\cap C| - |J \\cap C| + |P \\cap J \\cap C|$. Substitusi nilai: $100 = 55 + 48 + 42 - 20 - 18 - 15 + x = 145 - 53 + x = 92 + x \\implies x = 8$ mahasiswa.',
  },
  {
    id: 'matpem-068',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Perhatikan diagram Venn kasus mahasiswa berikut dan hitung jumlah yang diminta.',
    prompt:
      'Sebanyak $50$ mahasiswa mengambil Matematika Diskrit sebagai semesta $U$. Himpunan $A$ terdiri dari $30$ mahasiswa pria (sisanya wanita), dan himpunan $B$ terdiri dari $35$ mahasiswa TT (sisanya mahasiswa AK). Jika diketahui mahasiswa TT yang pria berjumlah $20$ orang, berapakah jumlah mahasiswa **AK yang berjenis kelamin wanita**?',
    visual: {
      kind: 'venn',
      title: 'Diagram Venn Mahasiswa Pria (A) dan TT (B), |U| = 50',
      sets: 2,
      labels: ['Pria (A=30)', 'TT (B=35)'],
      regions: {
        onlyA: '10',
        both: '20',
        onlyB: '15',
        outside: '?',
      },
    },
    blanks: [
      {
        label: 'Jumlah mahasiswa AK wanita',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['5'],
        mode: 'number',
      },
    ],
    explanation:
      'Mahasiswa TT pria ($A \\cap B$) = $20$. Maka AK pria ($A - B$) = $30 - 20 = 10$, dan TT wanita ($B - A$) = $35 - 20 = 15$. Total $|A \\cup B| = 20 + 10 + 15 = 45$. Jadi mahasiswa AK wanita ($(A \\cup B)^c = A^c \\cap B^c$) berjumlah $50 - 45 = 5$ orang.',
  },
  {
    id: 'matpem-069',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Menurut **Prinsip Dualitas** pada aljabar himpunan (tukar $\\cup \\leftrightarrow \\cap$ dan $\\emptyset \\leftrightarrow U$ secara simultan), bentuk dual $H^*$ dari ekspresi $H = (A \\cup B^c) \\cap (A^c \\cup \\emptyset)$ adalah ...',
    options: [
      '$H^* = (A \\cap B^c) \\cup (A^c \\cap U)$',
      '$H^* = (A^c \\cap B) \\cup (A \\cap U)$',
      '$H^* = (A \\cap B^c) \\cup (A^c \\cap \\emptyset)$',
      '$H^* = (A \\cup B^c) \\cap (A^c \\cup U)$',
      '$H^* = (A^c \\cup B) \\cap (A \\cup U)$',
    ],
    correctIndex: 0,
    explanation:
      'Pada Prinsip Dualitas himpunan, operator $\\cup$ ditukar dengan $\\cap$ dan $\\emptyset$ ditukar dengan $U$, sedangkan himpunan beserta komplemennya ($A, B^c, A^c$) tetap tidak berubah. Jadi $(A \\cup B^c) \\cap (A^c \\cup \\emptyset)$ menjadi $(A \\cap B^c) \\cup (A^c \\cap U)$.',
  },
  {
    id: 'matpem-070',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan nama hukum aljabar himpunan di kolom kiri dengan pasangan identitas dualnya di kolom kanan.',
    prompt: 'Cocokkan hukum-hukum aljabar himpunan berikut.',
    pairs: [
      { left: 'Hukum Identitas', right: '$A \\cup \\emptyset = A$ dan $A \\cap U = A$' },
      { left: 'Hukum Dominasi (Null)', right: '$A \\cup U = U$ dan $A \\cap \\emptyset = \\emptyset$' },
      { left: 'Hukum Komplemen', right: '$A \\cup A^c = U$ dan $A \\cap A^c = \\emptyset$' },
      { left: 'Hukum De Morgan', right: '$(A \\cup B)^c = A^c \\cap B^c$ dan $(A \\cap B)^c = A^c \\cup B^c$' },
      { left: 'Hukum Penyerapan', right: '$A \\cup (A \\cap B) = A$ dan $A \\cap (A \\cup B) = A$' },
    ],
    explanation:
      'Setiap pasangan (i) dan (ii) pada hukum aljabar himpunan merupakan bentuk dual satu sama lain dengan menukar $\\cup \\leftrightarrow \\cap$ serta $\\emptyset \\leftrightarrow U$.',
  },
  {
    id: 'matpem-071',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt:
      'Misalkan himpunan semesta $A = \\mathbb{N} = \\{1, 2, 3, \\dots\\}$, $G = \\{2x \\mid x \\in \\mathbb{N}\\}$, $T = \\{3x \\mid x \\in \\mathbb{N}\\}$, dan $E = \\{4x \\mid x \\in \\mathbb{N}\\}$. Manakah kesamaan himpunan berikut yang **benar**?',
    options: [
      '$G \\cap T = \\{6x \\mid x \\in \\mathbb{N}\\}$',
      '$T \\cap E = \\{12x \\mid x \\in \\mathbb{N}\\}$',
      '$G \\cap E = E$',
      '$G \\cup E = G$',
      '$G - E = \\emptyset$',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Karena setiap kelipatan $4$ pasti kelipatan $2$, maka $E \\subset G$, sehingga $G \\cap E = E$ dan $G \\cup E = G$. Irisan kelipatan $2$ dan $3$ adalah kelipatan $\\text{KPK}(2,3) = 6$, sedangkan irisan kelipatan $3$ dan $4$ adalah kelipatan $12$. Pilihan E salah karena $G - E = \\{2, 6, 10, 14, \\dots\\} \\ne \\emptyset$.',
  },
  {
    id: 'matpem-072',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt: 'Manakah hasil operasi himpunan berikut yang **benar**?',
    options: [
      'Jika $U = \\{x \\in \\mathbb{Z} \\mid -4 \\le x \\le 4\\}$ dan $S = \\{-3, -1, 0, 2, 4\\}$, maka $S^c = \\{-4, -2, 1, 3\\}$.',
      'Jika $K = \\{-3, -2, 0, 1, 4\\}$ dan $L = \\{-2, 0, 2, 3, 4\\}$, maka $K \\oplus L = \\{-3, 1, 2, 3\\}$.',
      'Jika $M = \\{-2, 0, 1\\}$ dan $N = \\{-1, 3\\}$, maka $n(M \\times N) = 6$.',
      'Jika $A = \\{-3, -1, 0, 2\\}$ dan $B = \\{-1, 0, 1, 4\\}$, maka $A \\cap B = \\{-3, -1, 0, 1, 2, 4\\}$.',
      'Jika $X = \\{-4, -2, -1, 0, 3, 5\\}$ dan $Y = \\{-2, 0, 1, 2, 5\\}$, maka $X - Y = \\{-4, -1, 3\\}$.',
    ],
    correctIndices: [0, 1, 2, 4],
    explanation:
      'Semua perhitungan pada opsi A, B, C, dan E tepat ($S^c = U - S$; $K \\oplus L$ memuat elemen yang ada di tepat satu himpunan; $n(M \\times N) = 3 \\times 2 = 6$; $X - Y$ memuat elemen $X$ yang bukan anggota $Y$). Opsi D salah karena $\\{-3,-1,0,1,2,4\\}$ adalah $A \\cup B$, bukan $A \\cap B = \\{-1, 0\\}$.',
  },
  {
    id: 'matpem-073',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diberikan himpunan $D_1 = \\{-1, 0\\}$, $D_2 = \\{-2, 1\\}$, dan $D_3 = \\{0, 3\\}$. Berapakah kardinalitas dari perkalian Kartesius terampatkan $\\prod_{i=1}^3 D_i = D_1 \\times D_2 \\times D_3$, dan manakah pasangan tupel-3 yang **bukan** anggotanya?',
    options: [
      'Kardinalitas $8$; yang bukan anggota adalah $(0, 3, 1)$',
      'Kardinalitas $6$; yang bukan anggota adalah $(-1, -2, 0)$',
      'Kardinalitas $8$; yang bukan anggota adalah $(0, 1, 3)$',
      'Kardinalitas $6$; yang bukan anggota adalah $(0, -2, 3)$',
      'Kardinalitas $8$; yang bukan anggota adalah $(-1, 1, 0)$',
    ],
    correctIndex: 0,
    explanation:
      '$|\\prod_{i=1}^3 D_i| = |D_1| \\times |D_2| \\times |D_3| = 2 \\times 2 \\times 2 = 8$. Setiap tupel $(a_1, a_2, a_3)$ harus memenuhi $a_1 \\in D_1, a_2 \\in D_2, a_3 \\in D_3$. Pada $(0, 3, 1)$, elemen kedua bernilai $3 \\notin D_2 = \\{-2, 1\\}$ dan elemen ketiga $1 \\notin D_3 = \\{0, 3\\}$.',
  },
  {
    id: 'matpem-074',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'multi-select',
    difficulty: 'sulit',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt: 'Manakah identitas aljabar himpunan berikut yang selalu **benar** untuk sembarang himpunan $A, B, C, D$?',
    options: [
      '$(A - B) \\cup (A \\cap B) = A$',
      '$[(A \\cup B) \\cap (A \\cup B^c)]^c = A^c$',
      '$(A - B) - C = A - (B \\cup C)$',
      '$(A \\cap B) \\times (C \\cap D) = (A \\times C) \\cap (B \\times D)$',
      'Jika $A \\oplus C = B \\oplus C$, maka belum tentu $A = B$.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Keempat identitas A–D benar: $(A-B)\\cup(A\\cap B) = A\\cap(B^c\\cup B) = A$; $(A\\cup B)\\cap(A\\cup B^c) = A\\cup(B\\cap B^c) = A$ sehingga komplemennya $A^c$; $(A-B)-C = A\\cap B^c\\cap C^c = A\\cap(B\\cup C)^c = A-(B\\cup C)$; dan $(A\\cap B)\\times(C\\cap D) = (A\\times C)\\cap(B\\times D)$. Opsi E salah karena jika $A \\oplus C = B \\oplus C$, dengan sifat asosiatif $(A \\oplus C) \\oplus C = (B \\oplus C) \\oplus C$ menghasilkan $A \\oplus \\emptyset = B \\oplus \\emptyset$, sehingga **harus** $A = B$.',
  },
  {
    id: 'matpem-075',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan deskripsi kelompok mahasiswa di kolom kiri dengan notasi himpunannya di kolom kanan.',
    prompt: 'Dalam semesta $U$ mahasiswa Matematika Diskrit, $A$ = mahasiswa pria dan $B$ = mahasiswa TT (sisanya AK). Cocokkan notasi himpunannya.',
    pairs: [
      { left: '$\\{x \\mid x = \\text{mahasiswa TT yang pria}\\}$', right: '$A \\cap B$' },
      { left: '$\\{x \\mid x = \\text{mahasiswa AK}\\}$', right: '$B^c$' },
      { left: '$\\{x \\mid x = \\text{mahasiswa wanita}\\}$', right: '$A^c$' },
      { left: '$\\{x \\mid x = \\text{mahasiswa AK yang wanita}\\}$', right: '$A^c \\cap B^c$' },
      { left: '$\\{x \\mid x = \\text{mahasiswa AK atau wanita}\\}$', right: '$A^c \\cup B^c$' },
    ],
    explanation:
      'Karena $A$ adalah pria maka wanita adalah $A^c$, dan karena $B$ adalah mahasiswa TT maka mahasiswa AK adalah $B^c$. Kata "dan/yang" berkorespondensi dengan irisan ($\\cap$), sedangkan "atau" berkorespondensi dengan gabungan ($\\cup$).',
  },
  {
    id: 'matpem-076',
    courseId: 'matpem',
    topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasilah sifat himpunan kuasa dari himpunan kosong.',
    statement:
      'Jika $C = \\emptyset$, maka $n(C) = 0$, himpunan kuasanya adalah $P(C) = \\{\\emptyset\\}$, dan kardinalitas himpunan kuasanya adalah $|P(C)| = 1$.',
    correctAnswer: true,
    explanation:
      'Benar. Himpunan kosong memiliki $n(\\emptyset) = 0$ anggota, sehingga banyaknya himpunan bagian adalah $2^0 = 1$, yaitu himpunan kosong itu sendiri sehingga $P(\\emptyset) = \\{\\emptyset\\}$ dan $|P(\\emptyset)| = 1$.',
  },

  // =========================================================================
  // TOPIK 7: Relasi, Operasi, Komposisi & Graf Berarah (12 soal: matpem-077 .. matpem-088)
  // =========================================================================
  {
    id: 'matpem-077',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diberikan himpunan $A = \\{1, 3, 5\\}$ dan $B = \\{2, 4, 6, 8\\}$ dengan relasi $R = \\{(1, 2), (1, 4), (3, 6)\\}$ dari $A$ ke $B$. Manakah pernyataan mengenai **Domain ($D_R$)**, **Kodomain ($K_R$)**, dan **Range ($R_R$)** yang benar?',
    options: [
      '$D_R = \\{1, 3, 5\\}$, $K_R = \\{2, 4, 6, 8\\}$, dan $R_R = \\{2, 4, 6\\}$',
      '$D_R = \\{1, 3\\}$, $K_R = \\{2, 4, 6\\}$, dan $R_R = \\{2, 4, 6, 8\\}$',
      '$D_R = \\{1, 3\\}$, $K_R = \\{2, 4, 6, 8\\}$, dan $R_R = \\{2, 4, 6\\}$',
      '$D_R = \\{1, 3, 5\\}$, $K_R = \\{2, 4, 6\\}$, dan $R_R = \\{2, 4, 6, 8\\}$',
      '$D_R = \\{1, 3, 5\\}$, $K_R = \\{2, 4, 6, 8\\}$, dan $R_R = \\{2, 4, 6, 8\\}$',
    ],
    correctIndex: 0,
    explanation:
      'Pada relasi $R: A \\to B$, Domain ($D_R$) adalah **seluruh** himpunan asal $A = \\{1, 3, 5\\}$ meskipun $5$ tidak memiliki pasangan. Kodomain ($K_R$) adalah seluruh himpunan tujuan $B = \\{2, 4, 6, 8\\}$. Range ($R_R$) hanya berisi anggota $B$ yang memiliki pasangan di $A$, yaitu $\\{2, 4, 6\\}$.',
  },
  {
    id: 'matpem-078',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung jumlah pasangan terurut dalam relasi berikut.',
    prompt:
      'Diketahui $A = \\{n \\in \\mathbb{N} \\mid 1 \\le n \\le 20\\}$ dan $B = \\{n \\in \\mathbb{N} \\mid 1 \\le n \\le 10\\}$. Didefinisikan relasi $R$ dari $A$ ke $B$ dengan aturan $a \\,R\\, b \\iff \\sqrt{a} = b$. Banyaknya pasangan terurut $(a, b) \\in R$ adalah ...',
    blanks: [
      {
        label: 'Banyaknya anggota relasi |R|',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['4'],
        mode: 'number',
      },
    ],
    explanation:
      'Pasangan $(a, b) \\in A \\times B$ yang memenuhi $\\sqrt{a} = b$ (atau $a = b^2$ dengan $1 \\le a \\le 20$) adalah $(1, 1), (4, 2), (9, 3),$ dan $(16, 4)$. Karena $5^2 = 25 > 20$, hanya terdapat $4$ pasangan terurut.',
  },
  {
    id: 'matpem-079',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diketahui $A = \\{a, b, c\\}$ dan $B = \\{a, b, c, d\\}$ dengan relasi $R_1 = \\{(a, a), (b, b), (c, c)\\}$ dan $R_2 = \\{(a, a), (a, b), (a, d)\\}$. Hasil dari **beda setangkup** $R_1 \\oplus R_2$ adalah ...',
    options: [
      '$\\{(b, b), (c, c), (a, b), (a, d)\\}$',
      '$\\{(a, a)\\}$',
      '$\\{(a, a), (b, b), (c, c), (a, b), (a, d)\\}$',
      '$\\{(b, b), (c, c)\\}$',
      '$\\{(a, b), (a, d)\\}$',
    ],
    correctIndex: 0,
    explanation:
      '$R_1 \\oplus R_2 = (R_1 - R_2) \\cup (R_2 - R_1)$. Karena $R_1 \\cap R_2 = \\{(a, a)\\}$, maka pasangan $(a, a)$ dihilangkan dan yang tersisa adalah $\\{(b, b), (c, c), (a, b), (a, d)\\}$.',
  },
  {
    id: 'matpem-080',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung jumlah pasangan terurut dari hasil komposisi relasi berikut.',
    prompt:
      'Dalam kuliah Matematika Pemrograman, komposisi relasi $R_1 \\circ R_2$ bermakna **$R_1$ dilanjutkan dengan $R_2$**: $\\{(a, c) \\mid \\exists b,\\, (a, b) \\in R_1 \\wedge (b, c) \\in R_2\\}$. Jika $R_1 = \\{(1, 4), (2, 5), (3, 6)\\}$ dan $R_2 = \\{(4, 8), (5, 7), (5, 10), (6, 8)\\}$, berapakah banyaknya pasangan terurut dalam $R_1 \\circ R_2$?',
    blanks: [
      {
        label: 'Banyaknya anggota R1 o R2',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['4'],
        mode: 'number',
      },
    ],
    explanation:
      'Menelusuri jalur dari $R_1$ ke $R_2$: $1 \\to 4 \\to 8 \\implies (1, 8)$; $2 \\to 5 \\to 7 \\implies (2, 7)$; $2 \\to 5 \\to 10 \\implies (2, 10)$; dan $3 \\to 6 \\to 8 \\implies (3, 8)$. Total ada $4$ pasangan terurut.',
  },
  {
    id: 'matpem-081',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap sifat relasi pada himpunan $A$ di kolom kiri dengan syarat formalnya di kolom kanan.',
    prompt: 'Cocokkan lima sifat dasar relasi $R \\subseteq A \\times A$.',
    pairs: [
      { left: 'Refleksif', right: '$\\forall a \\in A,\\; (a, a) \\in R$ (setiap simpul memiliki loop)' },
      { left: 'Irrefleksif', right: '$\\forall a \\in A,\\; (a, a) \\notin R$ (tidak ada loop sama sekali)' },
      { left: 'Simetris', right: '$\\forall a, b \\in A,\\; (a, b) \\in R \\Rightarrow (b, a) \\in R$ (semua panah dua arah)' },
      { left: 'Antisimetris', right: 'Jika $(a, b) \\in R$ dan $(b, a) \\in R$, maka $a = b$ (tidak ada dua arah jika $a \\ne b$)' },
      { left: 'Transitif', right: 'Jika $(a, b) \\in R$ dan $(b, c) \\in R$, maka $(a, c) \\in R$' },
    ],
    explanation:
      'Kelima sifat ini menjadi dasar untuk mengklasifikasikan relasi pada himpunan yang sama, termasuk menentukan apakah suatu relasi merupakan relasi ekuivalen (refleksif, simetris, transitif).',
  },
  {
    id: 'matpem-082',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Amati graf berarah berikut dengan saksama, lalu pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diberikan relasi $R$ pada $A = \\{1, 2, 3, 4, 5\\}$: $$R = \\{(1,1), (1,2), (2,2), (2,4), (1,4), (4,4), (3,3), (3,5), (5,2), (5,5)\\}$$ Manakah analisis sifat relasi $R$ yang **paling tepat**?',
    visual: {
      kind: 'digraph',
      title: 'Graf Berarah Relasi R pada A = {1, 2, 3, 4, 5}',
      nodes: ['1', '2', '3', '4', '5'],
      edges: [
        ['1', '1'],
        ['1', '2'],
        ['2', '2'],
        ['2', '4'],
        ['1', '4'],
        ['4', '4'],
        ['3', '3'],
        ['3', '5'],
        ['5', '2'],
        ['5', '5'],
      ],
    },
    options: [
      '$R$ bersifat **refleksif** dan **antisimetris**, tidak simetris, tidak transitif, sehingga **bukan** relasi ekuivalen.',
      '$R$ bersifat **refleksif**, **simetris**, dan **transitif**, sehingga merupakan relasi ekuivalen.',
      '$R$ bersifat **refleksif**, **antisimetris**, dan **transitif**, sehingga bukan relasi ekuivalen.',
      '$R$ bersifat **tidak refleksif**, **simetris**, dan **transitif**.',
      '$R$ bersifat **irrefleksif** dan **antisimetris**.',
    ],
    correctIndex: 0,
    explanation:
      'Analisis lengkap: (1) **Refleksif**: seluruh anggota $\{1,2,3,4,5\}$ memiliki loop $(1,1),(2,2),(3,3),(4,4),(5,5)$. (2) **Tidak simetris**: ada $(1,2)$ namun tidak ada $(2,1)$. (3) **Antisimetris**: tidak ada satu pun pasangan dua arah untuk $a \\ne b$. (4) **Tidak transitif**: ada $(3,5)$ dan $(5,2)$, tetapi $(3,2) \\notin R$ (juga $(5,2)$ dan $(2,4)$ tanpa $(5,4)$). Karena tidak simetris dan tidak transitif, $R$ **bukan** relasi ekuivalen.',
  },
  {
    id: 'matpem-083',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Perhatikan graf berarah relasi $R$ pada $A = \\{1, 2, 3, 4, 5\\}$ berikut, lalu pilihlah semua sifat yang BENAR.',
    prompt: 'Manakah sifat-sifat berikut yang **dimiliki** oleh relasi $R$ pada graf berarah di bawah ini?',
    visual: {
      kind: 'digraph',
      title: 'Graf Berarah Relasi R (Soal Latihan UAS)',
      nodes: ['1', '2', '3', '4', '5'],
      edges: [
        ['1', '1'],
        ['1', '2'],
        ['2', '2'],
        ['2', '4'],
        ['1', '4'],
        ['4', '4'],
        ['3', '3'],
        ['3', '5'],
        ['5', '2'],
        ['5', '5'],
      ],
    },
    options: [
      'Refleksif',
      'Antisimetris',
      'Tidak simetris',
      'Transitif',
      'Relasi ekuivalen',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Semua simpul $1\\text{--}5$ memiliki loop (Refleksif), tidak ada panah bolak-balik antar simpul berbeda (Antisimetris dan Tidak Simetris). Namun $R$ tidak transitif karena terdapat jalur $3 \\to 5 \\to 2$ tanpa busur langsung $3 \\to 2$ (serta $5 \\to 2 \\to 4$ tanpa $5 \\to 4$), sehingga bukan relasi ekuivalen.',
  },
  {
    id: 'matpem-084',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Amati graf berarah relasi pada $B = \\{a, b, c, d\\}$ berikut, lalu pilihlah semua pernyataan yang BENAR.',
    prompt: 'Berdasarkan graf berarah di bawah ini, manakah sifat yang **terpenuhi** oleh relasi pada himpunan $B = \\{a, b, c, d\\}$?',
    visual: {
      kind: 'digraph',
      title: 'Graf Berarah pada B = {a, b, c, d}',
      nodes: ['a', 'b', 'c', 'd'],
      edges: [
        ['a', 'a'],
        ['a', 'b'],
        ['b', 'a'],
        ['b', 'b'],
        ['a', 'c'],
        ['c', 'a'],
        ['b', 'c'],
        ['c', 'b'],
        ['c', 'c'],
        ['d', 'd'],
      ],
    },
    options: [
      'Refleksif (setiap simpul $a, b, c, d$ memiliki loop)',
      'Simetris (setiap busur antar simpul berbeda memiliki busur balik)',
      'Transitif (setiap jalur berantai memiliki busur langsung)',
      'Merupakan Relasi Ekuivalen',
      'Antisimetris',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Pada graf tersebut, $\{a, b, c\}$ saling terhubung lengkap dua arah beserta loop-nya, sedangkan $d$ hanya memiliki loop $(d, d)$. Relasi ini bersifat **refleksif**, **simetris**, dan **transitif**, sehingga merupakan **relasi ekuivalen** (terpecah menjadi dua kelas ekuivalensi: $\{a, b, c\}$ dan $\{d\}$). Relasi ini tidak antisimetris karena ada $(a,b)$ dan $(b,a)$ dengan $a \\ne b$.',
  },
  {
    id: 'matpem-085',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Amati graf berarah berikut dan tentukan satu pasangan terurut yang kurang.',
    prompt:
      'Diketahui himpunan $A = \\{1, 2, 3\\}$ dengan relasi $R = \\{(1,1), (1,2), (2,3), (1,3), (2,1)\\}$. Relasi ini belum bersifat **transitif** karena ada satu pasangan terurut yang hilang untuk melengkapi rantai $(2, 1)$ dan $(1, 2)$. Tuliskan pasangan terurut yang hilang tersebut dalam format $(a,b)$!',
    visual: {
      kind: 'digraph',
      title: 'Graf Berarah R pada A = {1, 2, 3}',
      nodes: ['1', '2', '3'],
      edges: [
        ['1', '1'],
        ['1', '2'],
        ['2', '3'],
        ['1', '3'],
        ['2', '1'],
      ],
    },
    blanks: [
      {
        label: 'Pasangan terurut yang hilang',
        placeholder: 'Contoh: (1,1)',
        acceptedAnswers: ['(2,2)', '(2, 2)'],
        mode: 'text',
      },
    ],
    explanation:
      'Karena $(2, 1) \\in R$ dan $(1, 2) \\in R$, sifat transitif menuntut $(2, 2) \\in R$. Pasangan $(2, 1)$ dan $(1, 3)$ sudah terpenuhi oleh $(2, 3) \\in R$. Jadi satu-satunya pasangan yang masih kurang agar $R$ transitif adalah $(2,2)$.',
  },
  {
    id: 'matpem-086',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung banyaknya gelang (loop) pada graf berarah berikut.',
    prompt: 'Pada graf berarah relasi $R_2 = \\{(1, 2), (2, 3), (1, 1)\\}$ di atas himpunan $A = \\{1, 2, 3\\}$, berapa banyak **gelang (loop)** yang terdapat pada graf tersebut?',
    visual: {
      kind: 'digraph',
      title: 'Graf Berarah R2 = {(1,2), (2,3), (1,1)}',
      nodes: ['1', '2', '3'],
      edges: [
        ['1', '2'],
        ['2', '3'],
        ['1', '1'],
      ],
    },
    blanks: [
      {
        label: 'Banyaknya loop',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['1'],
        mode: 'number',
      },
    ],
    explanation:
      'Gelang (loop) adalah busur berarah yang berawal dan berakhir pada simpul yang sama, berbentuk $(a, a)$. Pada graf $R_2$ hanya terdapat $1$ loop, yaitu $(1, 1)$. Karena terdapat minimal satu loop, $R_2$ bersifat *tidak irrefleksif* (sekaligus *tidak refleksif* karena $2$ dan $3$ tidak memiliki loop).',
  },
  {
    id: 'matpem-087',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap relasi di kolom kiri dengan klasifikasi sifatnya yang tepat di kolom kanan.',
    prompt: 'Analisis sifat relasi pada himpunan $A = \\{1, 2, 3\\}$ atau $B = \\{a, b, c\\}$.',
    pairs: [
      { left: '$R = \\{(1,1), (2,2), (3,3), (1,2)\\}$ pada $\\{1,2,3\\}$', right: 'Refleksif dan Antisimetris' },
      { left: '$R = \\{(1,2), (2,3), (3,2)\\}$ pada $\\{1,2,3\\}$', right: 'Irrefleksif (tidak ada loop sama sekali)' },
      { left: '$R = \\{(a,a), (b,b)\\}$ pada $\\{a,b,c\\}$', right: 'Simetris sekaligus Antisimetris (bukan refleksif)' },
      { left: '$R = \\{(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2),(1,3),(3,1)\\}$', right: 'Relasi Ekuivalen (Refleksif, Simetris, Transitif)' },
    ],
    explanation:
      'Relasi dengan loop saja pada sebagian elemen ($\\{(a,a),(b,b)\\}$) bersifat simetris sekaligus antisimetris; relasi yang lengkap pada ketiga sifat refleksif, simetris, dan transitif adalah relasi ekuivalen.',
  },
  {
    id: 'matpem-088',
    courseId: 'matpem',
    topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Evaluasilah kemungkinan hubungan antara sifat simetris dan antisimetris pada suatu relasi.',
    statement:
      'Suatu relasi $R$ pada himpunan $A$ dapat bersifat **simetris sekaligus antisimetris** secara bersamaan, misalnya apabila seluruh pasangan terurutnya hanya berupa gelang (loop) berbentuk $(a, a)$.',
    correctAnswer: true,
    explanation:
      'Benar. Jika $R$ hanya berisi pasangan $(a, a)$, maka untuk setiap $(x, y) \\in R$ berlaku $(y, x) \\in R$ (simetris), sekaligus tidak pernah ada $x \\ne y$ dengan $(x, y) \\in R$ dan $(y, x) \\in R$ (antisimetris).',
  },

  // =========================================================================
  // TOPIK 8: Fungsi, Invers & Komposisi Fungsi (12 soal: matpem-089 .. matpem-100)
  // =========================================================================
  {
    id: 'matpem-089',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Diketahui $A = \\{1, 2, 3\\}$ dan $B = \\{u, v, w\\}$. Manakah di antara relasi berikut yang merupakan sebuah **fungsi** dari $A$ ke $B$?',
    options: [
      '$f = \\{(1, u), (2, u), (3, v)\\}$',
      '$f = \\{(1, u), (1, v), (2, v), (3, w)\\}$',
      '$f = \\{(1, u), (2, v)\\}$',
      '$f = \\{(1, u), (2, v), (3, w), (3, u)\\}$',
      '$f = \\{(2, u), (3, v)\\}$',
    ],
    correctIndex: 0,
    explanation:
      'Syarat fungsi $f: A \\to B$ adalah $\\forall a \\in A\\, \\exists! b \\in B,\\, f(a) = b$: setiap anggota $A$ wajib memiliki pasangan dan tepat satu pasangan (tidak boleh kosong dan tidak boleh bercabang). Pada $f = \\{(1, u), (2, u), (3, v)\\}$, seluruh elemen $1, 2, 3$ memiliki tepat satu bayangan (boleh menunjuk ke elemen $u$ yang sama di $B$).',
  },
  {
    id: 'matpem-090',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'multi-select',
    difficulty: 'mudah',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt:
      'Misalkan $A$ adalah himpunan mahasiswa aktif di Polines. Pemetaan manakah yang mendefinisikan sebuah **fungsi** pada himpunan $A$?',
    options: [
      'Setiap mahasiswa dipetakan ke NIM (Nomor Induk Mahasiswa)-nya.',
      'Setiap mahasiswa dipetakan ke dosen walinya.',
      'Setiap mahasiswa dipetakan ke nomor *handphone*-nya.',
      'Setiap mahasiswa dipetakan ke anaknya.',
    ],
    correctIndices: [0, 1],
    explanation:
      'Setiap mahasiswa aktif pasti memiliki tepat satu NIM dan tepat satu dosen wali (tidak ada yang kosong dan tidak bercabang), sehingga keduanya merupakan fungsi. Sebaliknya, nomor *handphone* bisa lebih dari satu atau tidak punya (melanggar ketunggalan/kelengkapan), dan mahasiswa belum tentu memiliki anak.',
  },
  {
    id: 'matpem-091',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan jenis pemetaan di kolom kiri dengan definisi formal dan ciri visualnya di kolom kanan.',
    prompt: 'Cocokkan jenis-jenis fungsi berdasarkan sifat bayangan (*image*) pada diagram panah.',
    pairs: [
      { left: 'Injektif (Satu-ke-satu)', right: 'Jika $a_1 \\ne a_2$, maka $f(a_1) \\ne f(a_2)$; boleh ada sisa di kodomain $B$.' },
      { left: 'Surjektif (Pada / Onto)', right: 'Range = Kodomain; seluruh elemen di $B$ terkena panah (tidak ada sisa di $B$).' },
      { left: 'Bijektif (Korespondensi 1-1)', right: 'Sekaligus injektif dan surjektif ($|A| = |B|$ untuk himpunan berhingga).' },
      { left: 'Bukan Fungsi', right: 'Ada elemen di domain $A$ yang tidak berpasangan atau bercabang ke dua nilai di $B$.' },
    ],
    explanation:
      'Fungsi injektif melarang dua elemen domain menunjuk ke target sama; surjektif mewajibkan seluruh elemen kodomain tercapai; dan bijektif memenuhi keduanya sekaligus (sehingga memiliki invers).',
  },
  {
    id: 'matpem-092',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Didefinisikan dua fungsi pada bilangan bulat: $f: \\mathbb{Z} \\to \\mathbb{Z}$ dengan $f(x) = x^2 - 2$, dan $g: \\mathbb{Z} \\to \\mathbb{Z}$ dengan $g(x) = x + 4$. Sifat fungsi $f$ dan $g$ secara berurutan adalah ...',
    options: [
      '$f$ bukan injektif maupun surjektif; $g$ bersifat **bijektif**.',
      '$f$ bersifat injektif tetapi tidak surjektif; $g$ bersifat surjektif tetapi tidak injektif.',
      '$f$ bersifat bijektif; $g$ bukan injektif.',
      '$f$ bersifat surjektif; $g$ bersifat bijektif.',
      'Keduanya ($f$ dan $g$) tidak injektif maupun surjektif.',
    ],
    correctIndex: 0,
    explanation:
      'Untuk $f(x) = x^2 - 2$: $f(1) = -1 = f(-1)$ sehingga tidak injektif, dan tidak ada $x \\in \\mathbb{Z}$ dengan $x^2 - 2 = 0$ (sebab $x^2 = 2$) sehingga tidak surjektif. Untuk $g(x) = x + 4$: jika $x_1 + 4 = x_2 + 4$ maka $x_1 = x_2$ (injektif), dan untuk setiap $y \\in \\mathbb{Z}$ ada $x = y - 4 \\in \\mathbb{Z}$ (surjektif), jadi $g$ **bijektif**.',
  },
  {
    id: 'matpem-093',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Hitung nilai komposisi fungsi berikut.',
    prompt:
      'Diketahui $f: \\mathbb{Z} \\to \\mathbb{Z}$ dengan $f(x) = x^2 - 2$ dan $g: \\mathbb{Z} \\to \\mathbb{Z}$ dengan $g(x) = x + 4$. Berapakah nilai dari komposisi fungsi $(f \\circ g)(3)$?',
    blanks: [
      {
        label: 'Nilai (f o g)(3)',
        placeholder: 'Masukkan angka',
        acceptedAnswers: ['47'],
        mode: 'number',
      },
    ],
    explanation:
      'Pada komposisi fungsi $(f \\circ g)(x) = f(g(x))$, fungsi $g$ dikerjakan terlebih dahulu: $g(3) = 3 + 4 = 7$, kemudian $f(7) = 7^2 - 2 = 49 - 2 = 47$.',
  },
  {
    id: 'matpem-094',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'Jika fungsi pertama $g: A \\to B$ bersifat **surjektif (tetapi tidak injektif)** dan fungsi kedua $f: B \\to C$ bersifat **injektif**, maka sifat hasil komposisi fungsi $f \\circ g: A \\to C$ adalah ...',
    options: [
      'Tidak injektif, dan belum tentu surjektif',
      'Pasti bijektif',
      'Pasti injektif, tetapi tidak surjektif',
      'Pasti surjektif, dan bisa injektif',
      'Pasti tidak surjektif, tetapi injektif',
    ],
    correctIndex: 0,
    explanation:
      'Karena $g$ tidak injektif, ada $a_1 \\ne a_2$ dengan $g(a_1) = g(a_2)$, sehingga $f(g(a_1)) = f(g(a_2))$ yang membuat $f \\circ g$ pasti **tidak injektif**. Sementara $f$ hanya injektif (bisa ada elemen di $C$ di luar range $f$), sehingga $f \\circ g$ **belum tentu surjektif**.',
  },
  {
    id: 'matpem-095',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Tentukan nilai evaluasi fungsi invers berikut.',
    prompt:
      'Misalkan $A = \\{a, b, c, d\\}$ dan $B = \\{1, 2, 3, 4\\}$ dengan fungsi bijektif $f = \\{(a, 3), (b, 1), (c, 4), (d, 2)\\}$. Tentukan nilai dari $f^{-1}(4)$!',
    blanks: [
      {
        label: 'Nilai f⁻¹(4)',
        placeholder: 'Ketik satu huruf (a, b, c, atau d)',
        acceptedAnswers: ['c'],
        mode: 'text',
      },
    ],
    explanation:
      'Fungsi invers $f^{-1}$ membalik setiap pasangan $(a, b) \\in f$ menjadi $(b, a) \\in f^{-1}$, yaitu $f^{-1} = \\{(3, a), (1, b), (4, c), (2, d)\\}$. Karena $f(c) = 4$, maka $f^{-1}(4) = c$.',
  },
  {
    id: 'matpem-096',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah satu jawaban yang paling tepat.',
    prompt:
      'PT Logistik Cepat Nusantara memetakan berat paket melalui fungsi $f$ ($\\ge 20\\text{ kg} = \\text{Kargo}$, $10\\text{--}19\\text{ kg} = \\text{Besar}$, $3\\text{--}9\\text{ kg} = \\text{Sedang}$, $<3\\text{ kg} = \\text{Kecil}$), lalu $g$ memetakan Kategori Berat ke Biaya ($\\text{Kargo} = \\text{Rp}150.000$, $\\text{Besar} = \\text{Rp}90.000$, $\\text{Sedang} = \\text{Rp}45.000$, $\\text{Kecil} = \\text{Rp}20.000$). Berapakah $(g \\circ f)(14)$ untuk paket Tari ($14\\text{ kg}$) serta sifat komposisi $(g \\circ f)$?',
    options: [
      'Rp90.000; $(g \\circ f)$ bersifat **surjektif (tidak injektif)** karena $f$ surjektif tidak injektif dan $g$ bijektif.',
      'Rp45.000; $(g \\circ f)$ bersifat **bijektif** karena semua biaya berbeda.',
      'Rp90.000; $(g \\circ f)$ bersifat **injektif** karena tiap kategori memiliki satu tarif.',
      'Rp150.000; $(g \\circ f)$ bersifat **surjektif** dan **injektif**.',
      'Rp90.000; $(g \\circ f)$ tidak surjektif maupun tidak injektif.',
    ],
    correctIndex: 0,
    explanation:
      'Untuk paket $14\\text{ kg}$: $f(14) = \\text{Besar}$, lalu $g(\\text{Besar}) = \\text{Rp}90.000$. Fungsi $f$ bersifat surjektif (semua 4 kategori terjangkau oleh domain berat) tetapi tidak injektif (misal $22\\text{ kg}$ dan $28\\text{ kg}$ sama-sama masuk Kargo). Fungsi $g$ bijektif (4 kategori ke 4 biaya secara 1-1). Maka komposisi $(g \\circ f)$ bersifat **surjektif dan tidak injektif**.',
  },
  {
    id: 'matpem-097',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap pengirim paket di kolom kiri dengan biaya pengiriman $(g \\circ f)(x)$ di kolom kanan.',
    prompt:
      'Pada sistem tarif PT Logistik ($\\ge 20\\text{ kg} = \\text{Kargo } (\\text{Rp}150.000)$; $10\\text{--}19\\text{ kg} = \\text{Besar } (\\text{Rp}90.000)$; $3\\text{--}9\\text{ kg} = \\text{Sedang } (\\text{Rp}45.000)$; $<3\\text{ kg} = \\text{Kecil } (\\text{Rp}20.000)$), tentukan biaya untuk keempat pengirim berikut.',
    pairs: [
      { left: 'Fajar ($2\\text{ kg}$)', right: 'Rp20.000 (Kategori Kecil)' },
      { left: 'Rina ($5\\text{ kg}$)', right: 'Rp45.000 (Kategori Sedang)' },
      { left: 'Tari ($14\\text{ kg}$)', right: 'Rp90.000 (Kategori Besar)' },
      { left: 'Dimas ($22\\text{ kg}$)', right: 'Rp150.000 (Kategori Kargo)' },
    ],
    explanation:
      'Masing-masing berat dipetakan oleh $f$ terlebih dahulu ke kategori beratnya, lalu dipetakan oleh $g$ ke tarif pengiriman: $2\\text{ kg} \\to \\text{Kecil} \\to \\text{Rp}20.000$; $5\\text{ kg} \\to \\text{Sedang} \\to \\text{Rp}45.000$; $14\\text{ kg} \\to \\text{Besar} \\to \\text{Rp}90.000$; $22\\text{ kg} \\to \\text{Kargo} \\to \\text{Rp}150.000$.',
  },
  {
    id: 'matpem-098',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Tentukan hasil invers komposisi fungsi berikut.',
    prompt:
      'Diberikan $A = \\{a, b, c\\}$, $B = \\{10, 20, 30\\}$, $C = \\{x, y, z\\}$ dengan fungsi bijektif $g = \\{(a, 20), (b, 30), (c, 10)\\}$ dari $A \\to B$ dan $f = \\{(10, z), (20, x), (30, y)\\}$ dari $B \\to C$. Tentukan nilai dari $(f \\circ g)^{-1}(y)$!',
    blanks: [
      {
        label: 'Nilai (f o g)⁻¹(y)',
        placeholder: 'Ketik satu huruf (a, b, atau c)',
        acceptedAnswers: ['b'],
        mode: 'text',
      },
    ],
    explanation:
      'Komposisi $(f \\circ g)$ memetakan: $(f \\circ g)(a) = f(20) = x$, $(f \\circ g)(b) = f(30) = y$, dan $(f \\circ g)(c) = f(10) = z$. Karena $(f \\circ g) = \\{(a, x), (b, y), (c, z)\\}$ bijektif, inversnya adalah $(f \\circ g)^{-1} = \\{(x, a), (y, b), (z, c)\\}$, sehingga $(f \\circ g)^{-1}(y) = b$.',
  },
  {
    id: 'matpem-099',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'multi-select',
    difficulty: 'sedang',
    instruction: 'Pilihlah semua jawaban yang benar (dapat lebih dari satu).',
    prompt: 'Manakah pernyataan yang **benar** mengenai syarat invers fungsi dan komposisi fungsi?',
    options: [
      'Suatu fungsi $f: A \\to B$ memiliki fungsi invers $f^{-1}: B \\to A$ jika dan hanya jika $f$ bersifat bijektif.',
      'Komposisi fungsi $(f \\circ g)$ hanya terdefinisi apabila $\\text{Range}(g) \\subseteq \\text{Domain}(f)$.',
      'Pada notasi $(f \\circ g)(a) = f(g(a))$, fungsi yang dikerjakan pertama kali adalah $g$ (di sebelah kanan), baru dilanjutkan oleh $f$.',
      'Jika $f$ dan $g$ keduanya bijektif, maka komposisi $(f \\circ g)$ pasti bijektif.',
      'Jika $f$ hanya injektif (tetapi tidak surjektif), maka $f$ tetap selalu memiliki fungsi invers $f^{-1}: B \\to A$.',
    ],
    correctIndices: [0, 1, 2, 3],
    explanation:
      'Agar $f^{-1}: B \\to A$ memenuhi definisi fungsi (semua elemen $B$ berpasangan dan tunggal), $f$ wajib bijektif (injektif dan surjektif sekaligus). Pilihan 1, 2, 3, dan 4 sesuai dengan definisi dan teorema pada materi Invers & Komposisi Fungsi.',
  },
  {
    id: 'matpem-100',
    courseId: 'matpem',
    topic: 'Fungsi, Invers & Komposisi Fungsi',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah pernyataan berikut Benar atau Salah.',
    prompt: 'Bandingkan urutan pengerjaan pada komposisi fungsi dan komposisi relasi.',
    statement:
      'Pada komposisi fungsi $(f \\circ g)(x) = f(g(x))$, fungsi $g$ diterapkan terlebih dahulu sebelum $f$; sedangkan dalam konvensi komposisi relasi $R_1 \\circ R_2$ pada kuliah Matematika Pemrograman, relasi $R_1$ diterapkan terlebih dahulu sebelum $R_2$.',
    correctAnswer: true,
    explanation:
      'Benar. Penting untuk membedakan konvensi urutan keduanya: pada relasi $R_1 \\circ R_2$ dikerjakan $R_1$ lalu $R_2$ ($a \\xrightarrow{R_1} b \\xrightarrow{R_2} c$), sedangkan pada fungsi $(f \\circ g)(a) = f(g(a))$ dikerjakan dari kanan ke kiri, yakni $g$ terlebih dahulu lalu $f$.',
  },
];
