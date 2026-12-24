import type { CourseId } from '../types/quiz';

export interface FormulaEntry {
  id: string;
  title: string;
  formula: string;
  note: string;
  sourceFile: string;
}

export interface TopicFormulaGroup {
  topic: string;
  summary: string;
  sourceFiles: string[];
  entries: FormulaEntry[];
}

export interface CourseFormulaSheet {
  courseId: CourseId;
  sheetTitle: string;
  sheetSubtitle: string;
  groups: TopicFormulaGroup[];
}

export const COURSE_FORMULAS: Record<CourseId, CourseFormulaSheet> = {
  matpem: {
    courseId: 'matpem',
    sheetTitle: 'Lembar Rumus & Hukum Logika',
    sheetSubtitle:
      'Kumpulan hukum proposisi, inferensi, Aljabar Boolean, kuantor, himpunan, relasi, dan fungsi sesuai slide kuliah Matematika Pemrograman.',
    groups: [
      {
        topic: 'Proposisi, Kategorik & Penalaran',
        summary: 'Syarat kalimat proposisi, rumus pendukung perhitungan nilai kebenaran, empat bentuk kategorik, serta penalaran langsung dan tidak langsung.',
        sourceFiles: ['Minggu-2_Proposisi (1).pdf', 'Minggu 3-Penalaran.pdf'],
        entries: [
          {
            id: 'matpem-prop-1',
            title: 'Definisi Proposisi & Kalimat Terbuka',
            formula: '$\\text{Proposisi} \\in \\{B, S\\} \\quad (\\text{tunggal, tidak sekaligus keduanya})$',
            note: 'Kalimat deklaratif yang bernilai pasti Benar ($B$) atau Salah ($S$). Kalimat tanya, perintah, harapan, atau kalimat terbuka (memuat peubah bebas $x$) bukan proposisi kecuali diikat kuantor atau peubahnya diberi nilai.',
            sourceFile: 'Minggu-2_Proposisi (1).pdf',
          },
          {
            id: 'matpem-prop-2',
            title: 'Rumus Matematika Pendukung Uji Kebenaran',
            formula: '$D = b^2 - 4ac \\qquad a^m \\cdot a^n = a^{m+n} \\qquad {}^a\\log(bc) = {}^a\\log b + {}^a\\log c$',
            note: 'Pada persamaan kuadrat $ax^2+bx+c=0$: akar real jika $D \\ge 0$. Gradien garis tegak lurus memenuhi $m_1 m_2 = -1$. Panjang total rusuk balok adalah $4(p + l + t)$.',
            sourceFile: 'Minggu-2_Proposisi (1).pdf',
          },
          {
            id: 'matpem-prop-3',
            title: 'Empat Bentuk Proposisi Kategorik (A, E, I, O)',
            formula: '**A**: Semua $S$ adalah $P$  |  **E**: Tidak ada $S$ yang $P$  |  **I**: Beberapa $S$ adalah $P$  |  **O**: Beberapa $S$ bukan $P$',
            note: 'Bentuk **A** & **E** berkuantitas universal (seluruh anggota $S$), sedangkan **I** & **O** berkuantitas partikular (sebagian $S$).',
            sourceFile: 'Minggu-2_Proposisi (1).pdf',
          },
          {
            id: 'matpem-prop-4',
            title: 'Penalaran Langsung vs Tidak Langsung',
            formula: '$\\text{Langsung: Oposisi \\& Eduksi} \\qquad \\text{Deduktif Silogisme: Premis } \\xrightarrow{\\text{Term } M} \\text{ Simpulan}$',
            note: 'Silogisme kategorik memakai tepat tiga term (Subjek $S$, Predikat $P$, dan Term Menengah $M$). Penalaran induktif terbagi menjadi Generalisasi Sempurna (seluruh sampel diamati) dan Generalisasi Tidak Sempurna.',
            sourceFile: 'Minggu 3-Penalaran.pdf',
          },
        ],
      },
      {
        topic: 'Kalkulus Proposisi & Variansi Implikasi',
        summary: 'Tabel kebenaran operator logika dasar, Panah Peirce, konvers-invers-kontraposisi, ekuivalensi, dan klasifikasi nilai kebenaran.',
        sourceFiles: ['Minggu 4 (Kalkulus Proposisi).pdf', 'Minggu 6 (Ekuivalensi & Inferensi).pdf'],
        entries: [
          {
            id: 'matpem-kalk-1',
            title: 'Operator Dasar, XOR, dan Panah Peirce (NOR)',
            formula: '$p \\oplus q : B \\text{ jika tepat satu } B \\qquad p \\downarrow q \\equiv \\sim(p \\vee q) \\equiv \\sim p \\wedge \\sim q$',
            note: 'Negasi $\\sim p$ membalik nilai kebenaran; konjungsi $p \\wedge q$ bernilai $B$ hanya saat kedua komponen $B$; disjungsi $p \\vee q$ bernilai $S$ hanya saat keduanya $S$; Panah Peirce $p \\downarrow q$ bernilai $B$ hanya saat $(S, S)$.',
            sourceFile: 'Minggu 4 (Kalkulus Proposisi).pdf',
          },
          {
            id: 'matpem-kalk-2',
            title: 'Implikasi & Variansi Implikasi',
            formula: '$\\text{Asal: } p \\Rightarrow q \\quad | \\quad \\text{Konvers: } q \\Rightarrow p \\quad | \\quad \\text{Invers: } \\sim p \\Rightarrow \\sim q \\quad | \\quad \\text{Kontraposisi: } \\sim q \\Rightarrow \\sim p$',
            note: 'Implikasi $p \\Rightarrow q$ hanya bernilai $S$ saat anteseden $p = B$ dan konsekuen $q = S$. Kontraposisi selalu ekuivalen dengan implikasi asal ($\\sim q \\Rightarrow \\sim p \\equiv p \\Rightarrow q$), dan Konvers ekuivalen dengan Invers.',
            sourceFile: 'Minggu 4 (Kalkulus Proposisi).pdf',
          },
          {
            id: 'matpem-kalk-3',
            title: 'Ekuivalensi & Negasi Implikasi',
            formula: '$p \\Rightarrow q \\equiv \\sim p \\vee q \\equiv \\sim(p \\wedge \\sim q) \\qquad \\sim(p \\Rightarrow q) \\equiv p \\wedge \\sim q$',
            note: 'Untuk menegasi pernyataan "Jika $p$, maka $q$", jangan menggunakan "Jika ... maka ...", melainkan ubah menjadi "$p$ terjadi dan $q$ tidak terjadi".',
            sourceFile: 'Minggu 6 (Ekuivalensi & Inferensi).pdf',
          },
          {
            id: 'matpem-kalk-4',
            title: 'Klasifikasi Ekspresi Logika',
            formula: '$\\text{Tautologi } (T): \\text{ selalu } B \\quad | \\quad \\text{Kontradiksi } (F): \\text{ selalu } S \\quad | \\quad \\text{Kontingensi}: \\text{ campuran } B \\& S$',
            note: 'Jumlah baris pada tabel kebenaran dengan $n$ proposisi atomik adalah $2^n$.',
            sourceFile: 'Minggu 4 (Kalkulus Proposisi).pdf',
          },
        ],
      },
      {
        topic: 'Hukum Logika, Parse Tree & Keabsahan Argumen',
        summary: 'Hukum penyederhanaan logika, presedens operator pada Parse Tree, jumlah baris tabel kebenaran, serta aturan inferensi dan sesat pikir.',
        sourceFiles: ['Minggu 6 (Hukum Logika).pdf', 'Minggu 7 (Inferensi & Parse Tree).pdf'],
        entries: [
          {
            id: 'matpem-hkm-1',
            title: 'Hukum Identitas, Dominasi, Absorpsi, Involusi & Komplemen',
            formula: '$$\\begin{aligned} p \\vee F &\\equiv p, & p \\wedge T &\\equiv p \\quad (\\text{Identitas}) \\\\ p \\wedge F &\\equiv F, & p \\vee T &\\equiv T \\quad (\\text{Dominasi}) \\\\ p \\vee (p \\wedge q) &\\equiv p, & p \\wedge (p \\vee q) &\\equiv p \\quad (\\text{Absorpsi}) \\\\ \\sim(\\sim p) &\\equiv p \\quad (\\text{Involusi}), & p \\vee \\sim p \\equiv T,\\; p \\wedge \\sim p &\\equiv F \\quad (\\text{Komplemen}) \\end{aligned}$$',
            note: 'Gunakan hukum Absorpsi dan Dominasi lebih dulu saat menyederhanakan ekspresi logika majemuk.',
            sourceFile: 'Minggu 6 (Hukum Logika).pdf',
          },
          {
            id: 'matpem-hkm-2',
            title: 'Hukum De Morgan, Distributif, Eksportasi & Biimplikasi',
            formula: '$$\\begin{aligned} \\sim(p \\wedge q) &\\equiv \\sim p \\vee \\sim q, & \\sim(p \\vee q) &\\equiv \\sim p \\wedge \\sim q \\\\ (p \\wedge q) \\Rightarrow r &\\equiv p \\Rightarrow (q \\Rightarrow r), & p \\Rightarrow (q \\wedge r) &\\equiv (p \\Rightarrow q) \\wedge (p \\Rightarrow r) \\\\ p \\Leftrightarrow q &\\equiv (p \\wedge q) \\vee (\\sim p \\wedge \\sim q) & & \\end{aligned}$$',
            note: 'Hukum Distributif berlaku dua arah: $p \\wedge (q \\vee r) \\equiv (p \\wedge q) \\vee (p \\wedge r)$ dan $p \\vee (q \\wedge r) \\equiv (p \\vee q) \\wedge (p \\vee r)$.',
            sourceFile: 'Minggu 6 (Hukum Logika).pdf',
          },
          {
            id: 'matpem-hkm-3',
            title: 'Presedens Operator & Parse Tree',
            formula: '$\\sim \\; > \\; \\wedge \\; > \\; \\vee \\; > \\; \\Rightarrow \\; > \\; \\Leftrightarrow \\qquad \\text{Baris tabel } f: \\{B,S\\}^n \\to \\{B,S\\} = 2^n$',
            note: 'Pada Parse Tree tanpa tanda kurung, simpul akar (root) selalu ditempati operator dengan prioritas paling rendah yang berada di luar kurung.',
            sourceFile: 'Minggu 7 (Inferensi & Parse Tree).pdf',
          },
          {
            id: 'matpem-hkm-4',
            title: 'Aturan Inferensi Sah & Sesat Pikir (Fallacy)',
            formula: '$$\\begin{aligned} \\text{Modus Ponens: } & p \\Rightarrow q,\\; p \\therefore q \\quad | \\quad \\text{Modus Tolens: } p \\Rightarrow q,\\; \\sim q \\therefore \\sim p \\\\ \\text{Silogisme Hipotetis: } & p \\Rightarrow q,\\; q \\Rightarrow r \\therefore p \\Rightarrow r \\quad | \\quad \\text{Silogisme Disjungtif: } p \\vee q,\\; \\sim p \\therefore q \\end{aligned}$$',
            note: 'Waspadai **Fallacy** (tidak sah): Penegasan Konsekuen ($p \\Rightarrow q, q \\therefore p$) dan Pengingkaran Anteseden ($p \\Rightarrow q, \\sim p \\therefore \\sim q$).',
            sourceFile: 'Minggu 7 (Inferensi & Parse Tree).pdf',
          },
        ],
      },
      {
        topic: 'Aljabar Boolean & Gerbang Logika',
        summary: 'Struktur Aljabar Boolean biner, hubungan rangkaian saklar seri/paralel, identitas Boolean, serta 7 gerbang logika digital.',
        sourceFiles: ['Minggu 8_Aljabar Boolean.pdf'],
        entries: [
          {
            id: 'matpem-bool-1',
            title: 'Struktur Aljabar Boolean & Rangkaian Saklar',
            formula: '$\\langle B, +, \\cdot, \', 0, 1 \\rangle \\qquad \\text{Seri} = p \\cdot q \\text{ (AND)} \\qquad \\text{Paralel} = p + q \\text{ (OR)}$',
            note: 'Nilai $0$ melambangkan saklar terbuka (arus mati) dan $1$ melambangkan saklar tertutup (arus mengalir).',
            sourceFile: 'Minggu 8_Aljabar Boolean.pdf',
          },
          {
            id: 'matpem-bool-2',
            title: 'Hukum Identitas, Komplemen, Dominasi & De Morgan Boolean',
            formula: '$$\\begin{aligned} a + 0 &= a, & a \\cdot 1 &= a, & a + a\' &= 1, & a \\cdot a\' &= 0 \\\\ x \\cdot 0 &= 0, & \\overline{\\overline{y}} &= y, & \\overline{p \\cdot q} &= \\overline{p} + \\overline{q}, & \\overline{p + q} &= \\overline{p} \\cdot \\overline{q} \\end{aligned}$$',
            note: 'Bentuk dasar ekspresi penting: $p \\oplus q \\equiv p\\overline{q} + \\overline{p}q$, $\\overline{p \\Rightarrow q} \\equiv p\\overline{q}$, dan $p \\Leftrightarrow q \\equiv pq + \\overline{p}\\overline{q}$.',
            sourceFile: 'Minggu 8_Aljabar Boolean.pdf',
          },
          {
            id: 'matpem-bool-3',
            title: 'Persamaan 7 Gerbang Logika',
            formula: '$$\\begin{aligned} \\text{AND}:\\; ab &\\quad \\text{OR}:\\; a+b &\\quad \\text{NOT}:\\; \\overline{a} &\\quad \\text{NAND}:\\; \\overline{ab} \\\\ \\text{NOR}:\\; \\overline{a+b} &\\quad \\text{XOR}:\\; a \\oplus b &\\quad \\text{XNOR}:\\; \\overline{a \\oplus b} & \\end{aligned}$$',
            note: 'Gelembung kecil di keluaran gerbang menandakan komplemen (NOT). Gerbang NAND menghasilkan $0$ hanya jika semua masukan $1$; NOR menghasilkan $1$ hanya jika semua masukan $0$.',
            sourceFile: 'Minggu 8_Aljabar Boolean.pdf',
          },
        ],
      },
      {
        topic: 'Logika Predikat & Kuantor Berganda',
        summary: 'Domain semesta pembicaraan, translasi kalimat ke predikat berkuantor, urutan kuantor berganda, dan negasi De Morgan untuk kuantor.',
        sourceFiles: ['Minggu 10_Pernyataan Berkuantor.pdf'],
        entries: [
          {
            id: 'matpem-pred-1',
            title: 'Semesta Pembicaraan & Implikasi Terkuantifikasi',
            formula: '$\\mathbb{N} = \\{1, 2, 3, \\dots\\} \\qquad \\text{"Setiap } x \\text{ yang } V(x) \\text{ pasti } S(x)\\text{"} \\equiv \\forall x\\,(V(x) \\Rightarrow S(x))$',
            note: 'Semesta $\\mathbb{Z}$ mencakup seluruh bilangan bulat dan $\\mathbb{R}$ mencakup bilangan real. Perhatikan: kuantor universal $\\forall$ hampir selalu dipasangkan dengan $\\Rightarrow$, sedangkan $\\exists$ dengan $\\wedge$.',
            sourceFile: 'Minggu 10_Pernyataan Berkuantor.pdf',
          },
          {
            id: 'matpem-pred-2',
            title: 'Aturan Urutan Kuantor Berganda',
            formula: '$(\\forall x)(\\forall y)P \\equiv (\\forall y)(\\forall x)P \\qquad (\\exists x)(\\exists y)P \\equiv (\\exists y)(\\exists x)P \\qquad \\forall x \\exists y\\,P(x,y) \\not\\equiv \\exists y \\forall x\\,P(x,y)$',
            note: 'Dua kuantor sejenis boleh ditukar urutannya, tetapi $\\forall\\exists$ tidak sama dengan $\\exists\\forall$ karena pada $\\forall x \\exists y$, pilihan $y$ boleh bergantung pada $x$.',
            sourceFile: 'Minggu 10_Pernyataan Berkuantor.pdf',
          },
          {
            id: 'matpem-pred-3',
            title: 'De Morgan Kuantor (Negasi Pernyataan Berkuantor)',
            formula: '$$\\begin{aligned} \\sim[(\\forall x)\\,p(x)] &\\equiv (\\exists x)\\,\\sim p(x) \\\\ \\sim[(\\exists x)\\,q(x)] &\\equiv (\\forall x)\\,\\sim q(x) \\\\ \\sim[(\\forall x)(\\exists y)\\,P(x,y)] &\\equiv (\\exists x)(\\forall y)\\,\\neg P(x,y) \\end{aligned}$$',
            note: 'Saat menegasikan kuantor berganda, balik setiap kuantor ($\\forall \\leftrightarrow \\exists$) lalu negasikan predikat di bagian paling dalam.',
            sourceFile: 'Minggu 10_Pernyataan Berkuantor.pdf',
          },
        ],
      },
      {
        topic: 'Himpunan, Perampatan, Dualitas & Inklusi-Eksklusi',
        summary: 'Kardinalitas himpunan kuasa, perkalian Kartesius, beda setangkup terampatkan, prinsip inklusi-eksklusi 2 & 3 himpunan, serta dualitas.',
        sourceFiles: ['Minggu 9 (Himpunan).pdf', 'Minggu 11 (Hukum Himpunan).pdf', 'Minggu 12 (Inklusi-Eksklusi).pdf'],
        entries: [
          {
            id: 'matpem-himp-1',
            title: 'Himpunan Kuasa & Perkalian Kartesius',
            formula: '$|P(A)| = 2^{|A|} \\quad (|P(\\emptyset)| = 1) \\qquad |M \\times N| = |M|\\cdot|N| \\qquad \\left|\\prod D_i\\right| = \\prod |D_i|$',
            note: 'Setiap elemen pada himpunan $A$ punya 2 pilihan (masuk atau tidak masuk himpunan bagian), sehingga banyaknya himpunan bagian adalah $2^{|A|}$.',
            sourceFile: 'Minggu 9 (Himpunan).pdf',
          },
          {
            id: 'matpem-himp-2',
            title: 'Beda Setangkup & Perampatan Beda Setangkup',
            formula: '$K \\oplus L = (K - L) \\cup (L - K) \\qquad x \\in \\bigoplus_{i=1}^n A_i \\iff x \\text{ muncul ganjil kali}$',
            note: 'Pada perampatan beda setangkup beberapa himpunan, elemen hasil adalah anggota yang kemunculannya di seluruh himpunan $A_i$ berjumlah ganjil (1, 3, 5, ... kali).',
            sourceFile: 'Minggu 11 (Hukum Himpunan).pdf',
          },
          {
            id: 'matpem-himp-3',
            title: 'Prinsip Inklusi-Eksklusi (2 & 3 Himpunan)',
            formula: '$$\\begin{aligned} |A \\cup B| &= |A| + |B| - |A \\cap B|, \\qquad |(A \\cup B)^c| = |U| - |A \\cup B| \\\\ |A \\cup B \\cup C| &= |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C| \\end{aligned}$$',
            note: 'Pada diagram Venn 3 himpunan, irisan rangkap dua dikurangkan agar tidak terhitung ganda, lalu irisan rangkap tiga ditambahkan kembali.',
            sourceFile: 'Minggu 12 (Inklusi-Eksklusi).pdf',
          },
          {
            id: 'matpem-himp-4',
            title: 'Prinsip Dualitas, De Morgan & Selisih Himpunan',
            formula: '$$\\begin{aligned} \\text{Dualitas}:\\; &\\cup \\leftrightarrow \\cap,\\; \\emptyset \\leftrightarrow U \\qquad (A - B) - C = A - (B \\cup C) \\\\ (A \\cup B)^c &= A^c \\cap B^c, \\qquad (A \\cap B)^c = A^c \\cup B^c \\end{aligned}$$',
            note: 'Untuk memperoleh bentuk dual suatu kesamaan himpunan, pertahankan tanda komplemen dan ganti $\\cup \\leftrightarrow \\cap$ serta $\\emptyset \\leftrightarrow U$.',
            sourceFile: 'Minggu 11 (Hukum Himpunan).pdf',
          },
        ],
      },
      {
        topic: 'Relasi, Operasi, Komposisi & Graf Berarah',
        summary: 'Domain-kodomain-range relasi, urutan komposisi relasi kiri-ke-kanan, lima sifat relasi pada graf berarah, dan relasi ekuivalen.',
        sourceFiles: ['Minggu 12 Relasi.pdf', 'Minggu 13 Relasi.pdf', 'Minggu 15 (Graf & Fungsi).pdf'],
        entries: [
          {
            id: 'matpem-rel-1',
            title: 'Domain, Kodomain, Range & Komposisi Relasi',
            formula: '$D_R = A, \\; K_R = B, \\; R_R \\subseteq B \\qquad R_1 \\circ R_2 = \\{(a,c) \\mid \\exists b,\\; (a,b) \\in R_1 \\wedge (b,c) \\in R_2\\}$',
            note: 'Perhatikan perbedaan konvensi dengan fungsi: komposisi relasi $R_1 \\circ R_2$ dibaca dan ditelusuri dari **kiri ke kanan** ($R_1$ dulu, baru $R_2$).',
            sourceFile: 'Minggu 12 Relasi.pdf',
          },
          {
            id: 'matpem-rel-2',
            title: 'Sifat Relasi & Ciri Graf Berarah',
            formula: '$$\\begin{aligned} \\text{Refleksif}:\\; &\\forall a,\\,(a,a)\\in R \\;(\\text{semua simpul ber-loop}) \\qquad \\text{Irrefleksif}:\\; \\text{tanpa loop} \\\\ \\text{Simetris}:\\; &(a,b)\\in R \\Rightarrow (b,a)\\in R \\qquad \\text{Antisimetris}:\\; (a,b)\\in R \\wedge (b,a)\\in R \\Rightarrow a=b \\\\ \\text{Transitif}:\\; &(a,b)\\in R \\wedge (b,c)\\in R \\Rightarrow (a,c)\\in R \\end{aligned}$$',
            note: 'Pada graf berarah, sifat simetris berarti setiap panah berarah satu sisi memiliki panah balik, sedangkan antisimetris melarang panah dua arah antara dua simpul berbeda.',
            sourceFile: 'Minggu 13 Relasi.pdf',
          },
          {
            id: 'matpem-rel-3',
            title: 'Relasi Ekuivalen',
            formula: '$\\text{Ekuivalen} \\iff \\text{Refleksif} \\wedge \\text{Simetris} \\wedge \\text{Transitif}$',
            note: 'Jika salah satu dari tiga syarat (Refleksif, Simetris, Transitif) tidak terpenuhi, relasi tersebut bukan relasi ekuivalen.',
            sourceFile: 'Minggu 15 (Graf & Fungsi).pdf',
          },
        ],
      },
      {
        topic: 'Fungsi, Invers & Komposisi Fungsi',
        summary: 'Syarat pemetaan fungsi, klasifikasi injektif-surjektif-bijektif, komposisi fungsi kanan-ke-kiri, dan syarat fungsi invers.',
        sourceFiles: ['Minggu 14 Definisi Fungsi.pdf', 'Minggu 14 Invers & Komposisi.pdf', 'Minggu 15 (Graf & Fungsi).pdf'],
        entries: [
          {
            id: 'matpem-fng-1',
            title: 'Definisi Fungsi & Tiga Sifat Pemetaan',
            formula: '$\\forall a \\in A\\; \\exists!\\, b \\in B,\\; f(a)=b \\qquad \\text{Bijektif} \\iff \\text{Injektif} \\wedge \\text{Surjektif}$',
            note: '**Injektif** (satu-satu): $a_1 \\ne a_2 \\Rightarrow f(a_1) \\ne f(a_2)$. **Surjektif** (onto): $\\text{Range}(f) = B$. **Bijektif** merupakan syarat perlu dan cukup agar $f$ memiliki fungsi invers $f^{-1}$.',
            sourceFile: 'Minggu 14 Definisi Fungsi.pdf',
          },
          {
            id: 'matpem-fng-2',
            title: 'Komposisi Fungsi & Fungsi Invers',
            formula: '$(f \\circ g)(x) = f(g(x)) \\quad (\\text{syarat: } \\text{Range}(g) \\subseteq \\text{Domain}(f)) \\qquad (a,b) \\in f \\iff (b,a) \\in f^{-1}$',
            note: 'Komposisi fungsi $(f \\circ g)(x)$ dikerjakan dari **kanan ke kiri** ($g$ terlebih dahulu, lalu hasilnya dimasukkan ke $f$).',
            sourceFile: 'Minggu 14 Invers & Komposisi.pdf',
          },
        ],
      },
    ],
  },

  akuntansi: {
    courseId: 'akuntansi',
    sheetTitle: 'Rumus & Pola Jurnal Akuntansi',
    sheetSubtitle:
      'Persamaan HPP dagang, syarat pengiriman dan diskon, metode penyusutan aset tetap, analisis piutang, dan rekonsiliasi bank sesuai modul Akuntansi Dasar.',
    groups: [
      {
        topic: 'Akuntansi Dagang & Jurnal Khusus',
        summary: 'Rumus Penjualan Bersih, HPP, Laba Kotor, syarat kredit dan FOB, serta 5 Jurnal Khusus pada sistem Periodik dan Perpetual.',
        sourceFiles: ['8. Akuntansi Perusahaan Dagang.pptx', '9. Jurnal Khusus.pptx', 'ch05.pptx'],
        entries: [
          {
            id: 'akt-dag-1',
            title: 'Penjualan Bersih, Pembelian Bersih, BTUD, HPP & Laba',
            formula: '$$\\begin{aligned} \\text{Penjualan Bersih} &= \\text{Penjualan} - \\text{Retur Penjualan} - \\text{Potongan Penjualan} \\\\ \\text{Pembelian Bersih} &= \\text{Pembelian} + \\text{Beban Angkut Pembelian} - \\text{Retur} - \\text{Potongan} \\\\ \\text{BTUD} &= \\text{Persediaan Awal} + \\text{Pembelian Bersih}, \\qquad \\text{HPP} = \\text{BTUD} - \\text{Persediaan Akhir} \\\\ \\text{Laba Kotor} &= \\text{Penjualan Bersih} - \\text{HPP}, \\qquad \\text{Laba Bersih} = \\text{Laba Kotor} - \\text{Beban Operasi} \\end{aligned}$$',
            note: 'BTUD adalah Barang Tersedia untuk Dijual. Pastikan Beban Angkut Penjualan (Freight-Out) masuk ke Beban Operasi, bukan penambah HPP.',
            sourceFile: '8. Akuntansi Perusahaan Dagang.pptx',
          },
          {
            id: 'akt-dag-2',
            title: 'Syarat Pembayaran Kredit & Syarat Penyerahan (FOB)',
            formula: '$2/10, n/30 \\; (\\text{diskon } 2\\% \\le 10 \\text{ hari, jatuh tempo } 30 \\text{ hari}) \\qquad 1/10\\text{ EOM} \\; (1\\% \\le 10 \\text{ hari bulan berikut})$',
            note: '**FOB Shipping Point**: kepemilikan berpindah saat barang berangkat, ongkos kirim dan persediaan dalam perjalanan menjadi hak **pembeli**. **FOB Destination**: menjadi tanggungan **penjual** sampai barang tiba.',
            sourceFile: 'ch05.pptx',
          },
          {
            id: 'akt-dag-3',
            title: 'Lima Jurnal Khusus & Perbedaan Periodik vs Perpetual',
            formula: '`JPb` (Pembelian kredit) | `JPj` (Penjualan kredit) | `JKM` (Kas masuk) | `JKK` (Kas keluar) | `JU` (Retur/Penyesuaian)',
            note: 'Pada sistem **Perpetual**, setiap penjualan mencatat 2 pasang jurnal sekaligus: `(D) Piutang/Kas, (K) Penjualan` dan `(D) HPP, (K) Persediaan`. Pada **Periodik**, pembelian dicatat di akun `Pembelian` tanpa jurnal HPP saat penjualan.',
            sourceFile: '9. Jurnal Khusus.pptx',
          },
        ],
      },
      {
        topic: 'Aset Tetap & Penyusutan',
        summary: 'Komponen harga perolehan (kos) aset tetap, tiga metode perhitungan penyusutan beserta aturan tahun parsial, dan jurnal penyusutan.',
        sourceFiles: ['Aset Tetap.pptx'],
        entries: [
          {
            id: 'akt-ast-1',
            title: 'Kapitalisasi Kos Perolehan Aset Tetap',
            formula: '$\\text{Kos Tanah} = \\text{Harga Beli} + \\text{Balik Nama/Komisi/Notaris} + \\text{Perataan} + \\text{Bongkar Neto}$',
            note: '**Tanah** tidak disusutkan karena umurnya tidak terbatas. **Land Improvements** (pagar, jalan aspal, parkir) disusutkan. Kos Bangunan & Peralatan meliputi faktur, ongkos angkut, asuransi perjalanan, instalasi, dan uji coba (tidak termasuk denda/kecelakaan).',
            sourceFile: 'Aset Tetap.pptx',
          },
          {
            id: 'akt-ast-2',
            title: 'Garis Lurus (Straight-Line) & Unit Aktivitas',
            formula: '$$\\begin{aligned} \\text{Dasar Depresiasi} &= \\text{Kos} - \\text{Nilai Residu} \\\\ \\text{Garis Lurus} &= \\frac{\\text{Kos} - \\text{Nilai Residu}}{\\text{Umur Ekonomis}} \\times \\frac{\\text{Bulan Terpakai}}{12} \\\\ \\text{Unit Aktivitas} &= \\frac{\\text{Kos} - \\text{Nilai Residu}}{\\text{Total Kapasitas Unit}} \\times \\text{Unit Aktual} \\end{aligned}$$',
            note: 'Metode Unit Aktivitas langsung mengalikan tarif per unit dengan pemakaian aktual sehingga tidak memerlukan pecahan bulan $(\\text{bulan}/12)$.',
            sourceFile: 'Aset Tetap.pptx',
          },
          {
            id: 'akt-ast-3',
            title: 'Saldo Menurun Ganda (Double-Declining) & Nilai Buku',
            formula: '$$\\begin{aligned} \\text{Tarif SMG} &= 2 \\times \\frac{1}{n}, \\qquad \\text{Depresiasi}_t = \\text{Tarif SMG} \\times \\text{Nilai Buku Awal}_t \\\\ \\text{Nilai Buku} &= \\text{Kos} - \\text{Akumulasi Depresiasi} \\end{aligned}$$',
            note: 'Pada Saldo Menurun Ganda, Nilai Residu tidak dikurangkan di awal, tetapi Nilai Buku tahun terakhir tidak boleh turun di bawah Nilai Residu ($\\text{Depresiasi terakhir} = \\text{Nilai Buku Awal} - \\text{Nilai Residu}$). Jurnal penyesuaiannya: `(D) Beban Depresiasi / (K) Akumulasi Depresiasi`.',
            sourceFile: 'Aset Tetap.pptx',
          },
        ],
      },
      {
        topic: 'Piutang & Kerugian Piutang',
        summary: 'Pendekatan persentase penjualan kredit vs piutang akhir, aturan CKP "dinaikkan menjadi" vs "dinaikkan dengan", NRV, dan jurnal penghapusan.',
        sourceFiles: ['Materi Piutang.pdf'],
        entries: [
          {
            id: 'akt-piu-1',
            title: 'Pendekatan Persentase Penjualan Kredit',
            formula: '$\\text{Beban Kerugian Piutang} = \\% \\times \\text{Penjualan Kredit Neto}$',
            note: 'Menekankan penandingan laba rugi sehingga langsung menjurnal hasil perkalian persentase tanpa memperhitungkan saldo awal CKP (Cadangan Kerugian Piutang).',
            sourceFile: 'Materi Piutang.pdf',
          },
          {
            id: 'akt-piu-2',
            title: 'Persentase Piutang Akhir, Analisa Umur & NRV',
            formula: '$$\\begin{aligned} \\text{Dinaikkan Menjadi}:\\; &\\text{Beban} = \\text{Target CKP} - \\text{Saldo Kredit CKP} \\;(+ \\text{Saldo Debit CKP}) \\\\ \\text{Dinaikkan Dengan}:\\; &\\text{Beban} = \\% \\times \\text{Saldo Piutang Akhir} \\\\ \\text{Nilai Realisasi Bersih (NRV)} &= \\text{Piutang Dagang} - \\text{CKP Akhir} \\end{aligned}$$',
            note: 'Perhatikan kalimat soal dengan cermat: kata **"dinaikkan menjadi"** menyesuaikan target saldo akhir CKP di neraca, sedangkan **"dinaikkan dengan"** langsung menambah CKP sebesar nilai penuh.',
            sourceFile: 'Materi Piutang.pdf',
          },
          {
            id: 'akt-piu-3',
            title: 'Jurnal Penghapusan & Pemulihan Piutang',
            formula: 'Metode Cadangan Hapus: `(D) CKP / (K) Piutang Dagang`  |  Langsung Hapus: `(D) Beban Kerugian Piutang / (K) Piutang Dagang`',
            note: 'Pemulihan Metode Cadangan membalik jurnal hapus (`(D) Piutang / (K) CKP`) lalu mencatat kas (`(D) Kas / (K) Piutang`). Pada Metode Langsung, jika pulih pada tahun berikutnya, kredit dicatat ke akun `Penerimaan Kembali Piutang`.',
            sourceFile: 'Materi Piutang.pdf',
          },
        ],
      },
      {
        topic: 'Kas, Pengendalian Internal & Rekonsiliasi Bank',
        summary: 'Segitiga kecurangan, sistem kas kecil Imprest vs Fluktuasi, dan rumus rekonsiliasi bank sisi bank maupun sisi buku.',
        sourceFiles: ['ch08.pptx', 'Kas dan Bank.pptx'],
        entries: [
          {
            id: 'akt-kas-1',
            title: 'Fraud Triangle & Sistem Kas Kecil (Petty Cash)',
            formula: '$\\text{Fraud Triangle} = \\{\\text{Opportunity},\\; \\text{Financial Pressure},\\; \\text{Rationalization}\\}$',
            note: 'Pada sistem **Imprest** (dana tetap), pengeluaran hanya dicatat saat pengisian kembali: `(D) Beban-beban / (K) Kas` sebesar $\\text{Pagu} - \\text{Sisa Tunai}$. Pada sistem **Fluktuasi**, setiap pengeluaran langsung mendebit beban dan mengkredit `Kas Kecil`.',
            sourceFile: 'ch08.pptx',
          },
          {
            id: 'akt-kas-2',
            title: 'Rekonsiliasi Bank: Sisi Bank (Per Bank)',
            formula: '$\\text{Saldo Benar} = \\text{Saldo Bank} + \\text{Deposit in Transit} - \\text{Outstanding Checks} \\pm \\text{Koreksi Bank}$',
            note: 'Setoran dalam perjalanan (*Deposit in Transit*) menambah saldo bank, sedangkan cek beredar (*Outstanding Checks*) mengurangi saldo bank. Penyesuaian sisi bank **tidak** dibuat jurnal di buku perusahaan.',
            sourceFile: 'Kas dan Bank.pptx',
          },
          {
            id: 'akt-kas-3',
            title: 'Rekonsiliasi Bank: Sisi Buku Perusahaan (Per Books)',
            formula: '$\\text{Saldo Benar} = \\text{Saldo Buku} + \\text{Tagihan Wesel \\& Bunga} + \\text{Jasa Giro} - \\text{Cek NSF} - \\text{Biaya Admin} \\pm \\text{Koreksi Buku}$',
            note: 'Seluruh item penyesuaian pada sisi buku perusahaan (termasuk Cek Kosong/NSF dan kesalahan catat perusahaan) **wajib dibuatkan jurnal penyesuaian** agar saldo akun Kas di buku besar sesuai dengan saldo benar.',
            sourceFile: 'Kas dan Bank.pptx',
          },
        ],
      },
    ],
  },

  ekonomi: {
    courseId: 'ekonomi',
    sheetTitle: 'Rumus & Keseimbangan Makroekonomi',
    sheetSubtitle:
      'Pendapatan nasional 3 pendekatan, konversi PDB ke Pendapatan Disposabel, keseimbangan 2 sektor, kebijakan fiskal 3 sektor, dan perekonomian terbuka 4 sektor.',
    groups: [
      {
        topic: 'BAB 2: Penghitungan Pendapatan Nasional',
        summary: 'Tiga pendekatan penghitungan PDB, tangga konversi PDB hingga Pendapatan Disposabel, serta PDB riil dan pertumbuhan ekonomi.',
        sourceFiles: ['bab 2.pdf'],
        entries: [
          {
            id: 'eko-b2-1',
            title: 'Tiga Pendekatan Penghitungan PDB',
            formula: '$$\\begin{aligned} \\text{Pengeluaran}:\\; PDB &= C + I + G + (X - M) \\\\ \\text{Produksi (Nilai Tambah)}:\\; NT &= \\text{Nilai Output} - \\text{Bahan Antara} \\\\ \\text{Pendapatan}:\\; NI &= \\text{Upah/Gaji} + \\text{Sewa} + \\text{Bunga Neto} + \\text{Laba} \\end{aligned}$$',
            note: 'Pendekatan produksi hanya menjumlahkan Nilai Tambah (*Value Added*) pada setiap tahap agar tidak terjadi penghitungan ganda (*double counting*).',
            sourceFile: 'bab 2.pdf',
          },
          {
            id: 'eko-b2-2',
            title: 'Konversi PDB ke PNB, PNN, NI, PI, dan Pendapatan Disposabel',
            formula: '$$\\begin{aligned} PFNLN &= \\text{Faktor WNI di LN} - \\text{Faktor WNA di DN}, \\qquad PNB = PDB + PFNLN \\\\ PNN &= PNB - \\text{Depresiasi}, \\qquad NI = PNN - \\text{Pajak Tak Langsung} + \\text{Subsidi} \\\\ PI &= NI - (\\text{Pajak Laba} + \\text{Laba Ditahan} + \\text{Iuran Pensiun}) + (\\text{Bunga Pem./Kons.} + \\text{Transfer}) \\\\ Y_d &= PI - \\text{Pajak Perseorangan} \\end{aligned}$$',
            note: 'Pembayaran pindahan (*transfer payment*) seperti dana pensiun/bantuan sosial menambah $PI$, sedangkan iuran jaminan sosial dan laba ditahan menguranginya.',
            sourceFile: 'bab 2.pdf',
          },
          {
            id: 'eko-b2-3',
            title: 'PDB Riil, Laju Pertumbuhan & PDB per Kapita',
            formula: '$$PDB_{\\text{riil}} = \\frac{100}{\\text{Deflator}} \\times PDB_{\\text{berlaku}} \\qquad g = \\frac{PDB_{\\text{riil},t} - PDB_{\\text{riil},t-1}}{PDB_{\\text{riil},t-1}} \\times 100\\% \\qquad \\text{PDB/Kapita} = \\frac{PDB}{\\text{Penduduk}}$$',
            note: 'Gunakan $PDB_{\\text{riil}}$ (harga konstan) saat menghitung tingkat pertumbuhan ekonomi $g$ agar pengaruh inflasi tidak mendistorsi pertumbuhan output.',
            sourceFile: 'bab 2.pdf',
          },
        ],
      },
      {
        topic: 'BAB 4: Keseimbangan Ekonomi 2 Sektor',
        summary: 'Fungsi konsumsi dan tabungan, kecondongan marginal/rata-rata, titik impas, Nilai Sekarang investasi, dan angka pengganda 2 sektor.',
        sourceFiles: ['bab3.pdf', 'Bab4.pdf'],
        entries: [
          {
            id: 'eko-b4-1',
            title: 'Fungsi Konsumsi, Fungsi Tabungan & Titik Impas',
            formula: '$$C = a + bY_d \\qquad S = -a + (1 - b)Y_d \\qquad Y_{d,\\text{impas}} = \\frac{a}{1 - b}$$',
            note: 'Pada titik impas (*Break-Even Income*), seluruh pendapatan habis dikonsumsi ($C = Y_d$) dan tabungan bernilai nol ($S = 0$).',
            sourceFile: 'bab3.pdf',
          },
          {
            id: 'eko-b4-2',
            title: 'MPC, MPS, APC, APS & Hubungannya',
            formula: '$$MPC = b = \\frac{\\Delta C}{\\Delta Y_d}, \\quad MPS = 1 - b = \\frac{\\Delta S}{\\Delta Y_d}, \\quad APC = \\frac{C}{Y_d}, \\quad APS = \\frac{S}{Y_d} \\qquad MPC+MPS=1, \\; APC+APS=1$$',
            note: 'Karena dalam ekonomi 2 sektor seluruh pendapatan disposabel digunakan untuk konsumsi atau ditabung ($Y_d = C + S$), maka baik jumlah kecenderungan marginal maupun rata-ratanya selalu bernilai $1$.',
            sourceFile: 'bab3.pdf',
          },
          {
            id: 'eko-b4-3',
            title: 'Kelayakan Investasi (Nilai Sekarang) & Keseimbangan 2 Sektor',
            formula: '$$NS = \\sum \\frac{Y_t}{(1+r)^t} \\qquad \\text{Keseimbangan: } Y = C + I \\iff S = I \\qquad k = \\frac{1}{1 - b} = \\frac{1}{MPS}, \\quad \\Delta Y = k \\cdot \\Delta I$$',
            note: 'Proyek investasi layak dijalankan jika Nilai Sekarang ($NS$) lebih besar daripada biaya modal atau tingkat pengembalian modal ($R$) melebihi suku bunga ($r$).',
            sourceFile: 'Bab4.pdf',
          },
        ],
      },
      {
        topic: 'BAB 5: Ekonomi 3 Sektor & Kebijakan Fiskal',
        summary: 'Fungsi konsumsi dengan pajak tetap dan pajak proporsional, syarat keseimbangan 3 sektor, angka pengganda fiskal, serta jurang deflasi/inflasi.',
        sourceFiles: ['bab5_compressed.pdf'],
        entries: [
          {
            id: 'eko-b5-1',
            title: 'Fungsi Konsumsi & Tabungan dengan Pajak',
            formula: '$$\\begin{aligned} \\text{Pajak Tetap } (T_0):\\; &Y_d = Y - T_0 \\Rightarrow C = (a - bT_0) + bY \\\\ \\text{Pajak Proporsional } (T = tY):\\; &Y_d = (1 - t)Y \\Rightarrow C = a + b(1 - t)Y, \\quad S = -a + (1 - b)(1 - t)Y \\end{aligned}$$',
            note: 'Pajak tetap menggeser intercept konsumsi ke bawah sebesar $bT_0$, sedangkan pajak proporsional memperlandai kemiringan konsumsi menjadi $b(1-t)$.',
            sourceFile: 'bab5_compressed.pdf',
          },
          {
            id: 'eko-b5-2',
            title: 'Keseimbangan 3 Sektor & Saldo Anggaran Pemerintah',
            formula: '$Y = C + I + G \\iff I + G = S + T \\qquad \\text{Saldo Anggaran} = T - G$',
            note: 'Anggaran surplus terjadi jika $T > G$, berimbang jika $T = G$, dan defisit jika $T < G$.',
            sourceFile: 'bab5_compressed.pdf',
          },
          {
            id: 'eko-b5-3',
            title: 'Angka Pengganda (Multiplier) Fiskal & Jurang Output',
            formula: '$$\\begin{aligned} \\text{Pajak Tetap}:\\; k_G &= \\frac{1}{1 - b}, & k_T &= \\frac{-b}{1 - b}, & k_{BB} &= 1 \\\\ \\text{Pajak Proporsional/Campuran}:\\; k_G &= \\frac{1}{1 - b(1 - t)}, & k_{T_0} &= \\frac{-b}{1 - b(1 - t)} \\\\ \\text{Jurang Deflasi/Inflasi} &= \\frac{|Y_f - Y_e|}{k_G} & & \\end{aligned}$$',
            note: 'Jika $Y_e < Y_f$ terjadi **Jurang Deflasi** (perlu kenaikan $G$ atau penurunan pajak). Jika $Y_e > Y_f$ terjadi **Jurang Inflasi** (perlu penurunan $G$ atau kenaikan pajak).',
            sourceFile: 'bab5_compressed.pdf',
          },
        ],
      },
      {
        topic: 'BAB 6: Keseimbangan Perekonomian Terbuka',
        summary: 'Fungsi impor dengan MPM, syarat keseimbangan 4 sektor, identitas Twin Deficits, dan multiplier perekonomian terbuka.',
        sourceFiles: ['bab5_compressed.pdf'],
        entries: [
          {
            id: 'eko-b6-1',
            title: 'Fungsi Impor & Keseimbangan 4 Sektor',
            formula: '$$M = M_0 + mY \\quad \\left(m = MPM = \\frac{\\Delta M}{\\Delta Y}\\right) \\qquad Y = C + I + G + (X - M) \\iff I + G + X = S + T + M$$',
            note: 'Suntikan ekonomi terbuka adalah $I + G + X$ sedangkan bocorannya adalah $S + T + M$. Neraca perdagangan bernilai surplus bila $X - M > 0$.',
            sourceFile: 'bab5_compressed.pdf',
          },
          {
            id: 'eko-b6-2',
            title: 'Identitas Twin Deficits & Angka Pengganda 4 Sektor',
            formula: '$$\\begin{aligned} (S - I) + (T - G) &= X - M \\\\ \\text{Pajak Tetap}:\\; k_4 &= \\frac{1}{1 - b + m} \\\\ \\text{Pajak Proporsional/Campuran}:\\; k_4 &= \\frac{1}{1 - b(1 - t) + m}, \\qquad k_{T_0} = \\frac{-b}{1 - b(1 - t) + m} \\end{aligned}$$',
            note: 'Adanya kecondongan mengimpor ($m > 0$) menambah kebocoran pendapatan sehingga nilai multiplier ekonomi terbuka lebih kecil dibanding ekonomi tertutup.',
            sourceFile: 'bab5_compressed.pdf',
          },
        ],
      },
    ],
  },

  english: {
    courseId: 'english',
    sheetTitle: 'Pola Grammar & Ekspresi (Empower B1)',
    sheetSubtitle:
      'Ringkasan pola tense, kata kerja tak beraturan, kolokasi, modal kewajiban, probabilitas, dan ungkapan percakapan dari Empower B1 Unit 3 sampai 5.',
    groups: [
      {
        topic: 'Unit 3: Money',
        summary: 'Present Perfect vs Past Simple, perbedaan been dan gone, irregular verbs, kolokasi uang, penggunaan just, dan dialog toko.',
        sourceFiles: ["Empower_B1_Student's Book.pdf (Unit 3)"],
        entries: [
          {
            id: 'eng-u3-1',
            title: 'Present Perfect vs Past Simple',
            formula: '**Present Perfect:** `S + have/has + (just/already) + V3` | `S + haven\'t/hasn\'t + V3 + yet` | `Have/Has + S + ever + V3?`\n**Past Simple:** `S + V2` (dengan keterangan waktu spesifik)',
            note: 'Gunakan **Present Perfect** untuk pengalaman hidup (*ever/never*, *once*, *twice*) atau kejadian baru dengan hasil sekarang (*just*, *already*, *yet*). Gunakan **Past Simple** saat waktu lampau disebutkan spesifik (*yesterday*, *last week*, *in 2020*, *two days ago*).',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 3A-3B)",
          },
          {
            id: 'eng-u3-2',
            title: 'Perbedaan been vs gone & Irregular Verbs',
            formula: '`has been to ...` (pernah berkunjung & sudah kembali)  |  `has gone to ...` (pergi & masih berada di sana)',
            note: 'Hafalkan bentuk V1-V2-V3 utama di Unit 3: `lend-lent-lent`, `ride-rode-ridden`, `take-took-taken`, `give-gave-given`, `drive-drove-driven`, `spend-spent-spent`, `pay-paid-paid`, `buy-bought-bought`.',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 3A-3B)",
          },
          {
            id: 'eng-u3-3',
            title: 'Collocations, Wordpower "just" & Dialog Kasir (3C)',
            formula: '`borrow [sth] from [sb]` | `lend [sth] to [sb]` | `do volunteer work` | `make a joke` | `give [sb] a lift`\n**just:** `be just + V-ing` (baru saja sedang) | `just like` (mirip) | `just over/under/about` (sedikit di atas/bawah/sekitar)',
            note: 'Alur percakapan kasir Unit 3C: menanyakan harga -> meminta bantuan / izin mencoba (*Can I try it on?*) -> konfirmasi pembayaran/kembalian (*Can I have a receipt?*).',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 3B-3D)",
          },
        ],
      },
      {
        topic: 'Unit 4: Social Life',
        summary: 'Empat pola future (Present Continuous, going to, will, shall), Wordpower look, dan ekspresi janji temu sosial (4C).',
        sourceFiles: ["Empower_B1_Student's Book.pdf (Unit 4)"],
        entries: [
          {
            id: 'eng-u4-1',
            title: 'Pola Future: Arrangement, Plan, Spontaneous & Shall',
            formula: '**Fixed Arrangement:** `S + am/is/are + V-ing` | **Personal Plan:** `S + am/is/are + going to + V1`\n**Spontaneous / Offer / Promise:** `S + will / \'ll / won\'t + V1` | **Offer/Suggestion:** `Shall I + V1?` / `Shall we + V1?`',
            note: 'Gunakan `be + V-ing` untuk rencana pasti yang melibatkan orang lain atau jadwal tetap (*We\'re meeting at 7*). Gunakan `going to` untuk niat pribadi. Gunakan `will` saat keputusan dibuat spontan saat berbicara. Untuk kalimat tanya `I/we` menawarkan atau mengajak, pakai `Shall I` atau `Shall we`.',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 4A-4B)",
          },
          {
            id: 'eng-u4-2',
            title: 'Wordpower "look" & Everyday English 4C',
            formula: '`look forward to + V-ing/noun` (menantikan) | `look after` (merawat) | `look up` (mencari arti/info) | `look for` (mencari) | `look around` (melihat-lihat)',
            note: 'Perhatikan `look forward to` diikuti **V-ing** atau **noun** (*I look forward to seeing you*), bukan V1. Untuk mengatur jadwal di Unit 4C, gunakan: `Are you free on [day]?` dan `I can/can\'t do [day]`.',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 4C-4D)",
          },
        ],
      },
      {
        topic: 'Unit 5: Work',
        summary: 'Modal kewajiban dan larangan, ungkapan probabilitas masa depan, kosakata kerja (job vs work), serta pola memberi saran.',
        sourceFiles: ["Empower_B1_Student's Book.pdf (Unit 5)"],
        entries: [
          {
            id: 'eng-u5-1',
            title: 'Modals of Obligation & Permission',
            formula: '**Wajib:** `must / have to + V1` (`Do/Does + S + have to + V1?`)\n**Dilarang Keras:** `mustn\'t + V1` | **Tidak Wajib:** `don\'t/doesn\'t have to + V1` | **Diperbolehkan:** `can + V1`',
            note: 'Jangan tertukar: `mustn\'t` berarti dilarang melakukan sesuatu, sedangkan `don\'t have to` berarti tidak wajib (boleh dilakukan, boleh tidak).',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 5A)",
          },
          {
            id: 'eng-u5-2',
            title: 'Future Probability (will vs might) & Word Usage',
            formula: '**Pasti:** `will (definitely) / won\'t + V1` | **Mungkin:** `might / might not + V1` (tanpa `to`)\n**Opini Negatif:** `I don\'t think I\'ll + V1` (bukan `I think I won\'t`)',
            note: 'Setelah `might` langsung diikuti `V1` tanpa `to`. Perbedaan kata benda: `job` bersifat *countable* (*a good job*, *two jobs*), sedangkan `work` bersifat *uncountable* (*a lot of work*, `work in IT`). Untuk memberi saran: `How about + V-ing?` atau `Why don\'t you + V1?`.',
            sourceFile: "Empower_B1_Student's Book.pdf (Unit 5B-5D)",
          },
        ],
      },
    ],
  },

  agama: {
    courseId: 'agama',
    sheetTitle: 'Kaidah, Konsep & Dalil PAI',
    sheetSubtitle:
      'Ringkasan pokok materi BAB I sampai IV Pendidikan Agama Islam meliputi konsep ketuhanan, IMTAQ, hakikat manusia dan HAM, serta hierarki hukum Islam.',
    groups: [
      {
        topic: 'BAB I: Mengenal Tuhan',
        summary: 'Definisi ilaahun, perkembangan konsep ketuhanan, 3 dalil akal wujud Tuhan, 4 keterbatasan manusia, dan kriteria kitab suci.',
        sourceFiles: ['BAB I.ppt'],
        entries: [
          {
            id: 'pai-b1-1',
            title: 'Definisi Ilaahun & Konsep Ketuhanan',
            formula: '*Ilaahun*: sesuatu yang dipuja, dicintai, ditaati, dan diharapkan penuh oleh hati manusia.',
            note: 'Akal manusia memiliki keterbatasan dalam menjangkau hakikat Tuhan secara mutlak; karena itu pengetahuan yang sahih mengenai sifat dan perintah Tuhan harus merujuk kepada wahyu.',
            sourceFile: 'BAB I.ppt',
          },
          {
            id: 'pai-b1-2',
            title: 'Evolusi Konsep Tuhan & 3 Dalil Akal Wujud Tuhan',
            formula: '**Evolusi:** `Kebendaan` -> `Akal` -> `Simbol Kekuasaan` -> `Ideologi` -> `Uang`\n**3 Dalil Akal:** `Dalil Kejadian` | `Dalil Gerak` | `Dalil Keteraturan`',
            note: 'Manusia menyadari perlunya bertuhan karena **4 keterbatasan manusia**: bisa gagal, bisa sakit, bisa miskin, dan pasti mati.',
            sourceFile: 'BAB I.ppt',
          },
          {
            id: 'pai-b1-3',
            title: '2 Kriteria Kitab Suci & Dalil Utama Ketuhanan',
            formula: '**Kriteria Kitab Suci:** (1) Bersumber dari wahyu ilahi & (2) Terjaga keaslian teksnya sepanjang zaman.\n**Dalil Utama:** `QS Al-Ikhlas` | `QS Al-An\'am: 101-103` | `QS Al-Baqarah: 115 & 186`',
            note: 'QS Al-Ikhlas menegaskan keesaan mutlak Allah, QS Al-An\'am 101-103 menegaskan penciptaan tanpa bandingan, dan QS Al-Baqarah 115 & 186 menegaskan kedekatan dan keluasan sifat Allah.',
            sourceFile: 'BAB I.ppt',
          },
        ],
      },
      {
        topic: 'BAB II: Peranan IMTAQ',
        summary: 'Tiga unsur iman, makna taqwa, daftar ciri mukmin dan dalil Al-Qur\'an, serta 5 problem modern dan 4 peranan IMTAQ.',
        sourceFiles: ['BAB II.ppt'],
        entries: [
          {
            id: 'pai-b2-1',
            title: '3 Unsur Iman & Makna Taqwa',
            formula: '**Iman** = *Aqdun bil qolbi* (diyakini hati) + *Iqrorun bil lisaani* (diikrarkan lisan) + *A\'malun bil arkaani* (diamalkan perbuatan)\n**Taqwa** (akar *waqo-yaqi-wiqoyah*): memelihara diri dengan menjalankan perintah dan menjauhi larangan Allah.',
            note: 'Keimanan tidak cukup hanya pengakuan lisan atau keyakinan batin semata, tetapi wajib dibuktikan dalam amal perbuatan.',
            sourceFile: 'BAB II.ppt',
          },
          {
            id: 'pai-b2-2',
            title: 'Ciri Mukmin & Peta Dalil Al-Qur\'an',
            formula: '`QS Al-Baqarah: 165` (Cinta Allah) | `172` (Rezeki halal) | `177` (Kebajikan utuh)\n`QS Al-Anfal: 2` (Bergetar hati) | `As-Sajdah: 15-17` (Sujud) | `Al-Mu\'minun: 2-11` (Khusyuk)\n`QS Al-Hujurat: 11-12` (Jauhi olok/ghibah) | `Al-Maidah: 90-91` (Jauhi khamr/judi)',
            note: 'Cocokkan ciri mukmin dalam soal dengan pokok isi ayat di atas (misalnya menjaga shalat khusyuk dan menjauhi ghibah serta khamr).',
            sourceFile: 'BAB II.ppt',
          },
          {
            id: 'pai-b2-3',
            title: '5 Problem Modern & 4 Peranan IMTAQ',
            formula: '**4 Peranan IMTAQ:** Pedoman hidup, Pengarah perkembangan IPTEK, Pengendali hawa nafsu, Penjaga akhlak & ketenteraman batin.',
            note: 'IMTAQ menjawab **5 problem manusia modern**: krisis makna hidup, keterasingan diri, kehampaan spiritual, kegelisahan batin, dan dekadensi moral.',
            sourceFile: 'BAB II.ppt',
          },
        ],
      },
      {
        topic: 'BAB III: Hakikat Manusia',
        summary: 'Penciptaan 2 unsur & 7 tahapan, 2 prinsip ibadah, Tauhid vs Syirik, peran Khalifah, serta HAM Teosentris.',
        sourceFiles: ['BAB III.ppt'],
        entries: [
          {
            id: 'pai-b3-1',
            title: 'Unsur & 7 Tahapan Penciptaan Manusia',
            formula: '**2 Unsur (`QS As-Sajdah: 9`):** unsur tanah (jasmani) + tiupan ruh (rohani)\n**7 Tahapan (`QS Al-Mu\'minun: 12-14`):** saripati tanah -> *nuthfah* -> *alaqah* -> *mudhghah* -> tulang -> daging -> makhluk berbentuk lain',
            note: 'Dalam Islam, manusia bukan semata makhluk biologis atau fisik, melainkan kesatuan utuh antara dimensi jasmani dan rohani.',
            sourceFile: 'BAB III.ppt',
          },
          {
            id: 'pai-b3-2',
            title: 'Ibadah, Tauhid vs Syirik & Peran Khalifah',
            formula: '**Ibadah (`QS Adz-Dzariyat: 56`):** keikhlasan niat + kesesuaian syariat\n**Tauhid:** *Rububiyah* (Pencipta/Pengatur) & *Uluhiyah* (Satu-satunya yang disembah)  |  **Khalifah (`QS Al-Baqarah: 30`)**',
            note: 'Lawan Tauhid adalah **Syirik** (menyekutukan Allah dalam penciptaan atau penyembahan). Tugas kekhalifahan dijalankan melalui **4 bidang usaha**: memakmurkan bumi, mengelola sumber daya, menegakkan keadilan, dan mengembangkan ilmu bermanfaat.',
            sourceFile: 'BAB III.ppt',
          },
          {
            id: 'pai-b3-3',
            title: 'HAM Teosentris vs Antroposentris + 6 HAM Islam',
            formula: '**Teosentris (Islam):** hak bersumber dari Allah (*huququllah* & *huququl ibad*)  |  **Antroposentris:** berpusat mutlak pada kehendak manusia',
            note: 'Enam HAM pokok dalam Islam (*al-Kulliyat al-Khams* plus kesetaraan): hak hidup, hak kebebasan beragama, hak perlindungan akal & berpendapat, hak kepemilikan harta yang halal, hak kehormatan diri & keluarga, serta persamaan derajat.',
            sourceFile: 'BAB III.ppt',
          },
        ],
      },
      {
        topic: 'BAB IV: Hukum Islam',
        summary: 'Perbedaan Syariat dan Fiqih, hierarki 3 sumber hukum Islam, klasifikasi Al-Qur\'an, istilah dan pembagian Hadits, serta kaidah Ijtihad.',
        sourceFiles: ['BAB IV.ppt'],
        entries: [
          {
            id: 'pai-b4-1',
            title: 'Syariat vs Fiqih & Hierarki 3 Sumber Hukum',
            formula: '**Hierarki (`QS An-Nisa: 59`):** `1. Al-Qur\'an` -> `2. Sunnah / Hadits` -> `3. Ijtihad`\n**Bidang:** *Ibadah* (ketentuan dasar mutlak) & *Muamalah* (hubungan antarmanusia)',
            note: '**Syariat** adalah hukum ketetapan Allah yang bersifat tetap, universal, dan tidak berubah; sedangkan **Fiqih** adalah hasil pemahaman/ijtihad ulama yang bersifat kontekstual dan dapat berkembang.',
            sourceFile: 'BAB IV.ppt',
          },
          {
            id: 'pai-b4-2',
            title: 'Al-Qur\'an: Makiyah-Madaniyah & Qoth\'i-Dhonni',
            formula: '**Wahyu Pertama:** `QS Al-\'Alaq: 1-5` | **Wahyu Terakhir:** `QS Al-Maidah: 3`\n**Sifat Dalil:** *Qoth\'i* (pasti maknanya, tanpa tafsir ganda) vs *Dhonni* (terbuka peluang penafsiran)',
            note: 'Ayat **Makiyah** umumnya pendek dan bertema akidah/tauhid; ayat **Madaniyah** umumnya panjang dan mengatur syariat sosial, hukum, dan kenegaraan.',
            sourceFile: 'BAB IV.ppt',
          },
          {
            id: 'pai-b4-3',
            title: 'Ilmu Hadits: Unsur, Kuantitas, Kualitas & Fungsi terhadap Al-Qur\'an',
            formula: '**Unsur:** *Sanad* (rantai perawi) | *Rowi* (orang yang meriwayatkan) | *Matan* (isi/teks hadits)\n**Kuantitas:** *Mutawatir* vs *Ahad* (*Masyhur, Azis, Ghorib*)  |  **Kualitas:** *Shahih, Hasan, Dhoif*',
            note: 'Tiga fungsi hadits (*bayan*) terhadap Al-Qur\'an: *Bayan Ta\'kid* (menguatkan), *Bayan Tafsir* (merinci/menjelaskan ayat global), dan *Bayan Tasyri\'* (menetapkan hukum baru yang belum dirinci).',
            sourceFile: 'BAB IV.ppt',
          },
          {
            id: 'pai-b4-4',
            title: 'Ijtihad: 6 Syarat, 2 Objek & 3 Metode Utama',
            formula: '**2 Objek Ijtihad:** masalah *Dhonni* dan masalah *Furuiyah* (cabang, bukan pokok akidah)\n**3 Metode:** *Ijma\'* (kesepakatan ulama) | *Qiyas* (analogi *illat* hukum) | *Maslahah Mursalah* (kemaslahatan umum)',
            note: 'Seorang mujtahid wajib memenuhi **6 syarat**: menguasai Al-Qur\'an, menguasai Hadits, menguasai bahasa Arab, memahami *Ijma\'*, menguasai *Ushul Fiqih* (*Qiyas*), serta jujur/amanah memahami tujuan syariat.',
            sourceFile: 'BAB IV.ppt',
          },
        ],
      },
    ],
  },

  dti: {
    courseId: 'dti',
    sheetTitle: 'Rumus & Kaidah Dasar TI',
    sheetSubtitle:
      'Ringkasan sistem bilangan, konversi basis, pengkodean karakter, arsitektur komputer, keamanan CIA & Zero Trust, serta Big Data & Data Mining sesuai materi kuliah DTI.',
    groups: [
      {
        topic: 'Konsep Dasar TI, Komunikasi & SI',
        summary: 'Hierarki Data-Informasi-Pengetahuan, 6 karakteristik informasi, 5 komponen SI, 6 fungsi TI, dan alur komunikasi.',
        sourceFiles: ['sesi1.ppt', 'Pengertian-Teknologi-Informasi-dan-Komunikasi.pptx'],
        entries: [
          {
            id: 'dti-k1-1',
            title: 'Hierarki Data, Informasi & Pengetahuan (DIK)',
            formula: '`Data` (fakta mentah) -> `Informasi` (data terolah bermakna) -> `Pengetahuan` (pengalaman & pemahaman terakumulasi)',
            note: 'Enam karakteristik informasi berkualitas: **Makna**, **Relevansi**, **Akurat**, **Terstruktur**, **Komprehensif**, dan **Tepat Waktu**.',
            sourceFile: 'sesi1.ppt',
          },
          {
            id: 'dti-k1-2',
            title: '5 Komponen SI & 6 Fungsi Utama TI',
            formula: '**5 Komponen SI:** `Hardware` | `Software` | `Database` | `Network` | `People` (paling penting)\n**6 Fungsi TI:** `Capture` | `Processing` | `Generating` | `Storage` | `Retrieval` | `Transmission`',
            note: 'Prinsip **High-Tech-High-Touch**: semakin tinggi ketergantungan pada teknologi canggih, semakin penting memperhatikan aspek manusia. Empat keuntungan TI: *Speed, Consistency, Precision, Reliability*.',
            sourceFile: 'sesi1.ppt',
          },
          {
            id: 'dti-k1-3',
            title: 'Model Proses Komunikasi',
            formula: '`Sender` -> `Encoding` -> `Message` -> `Channel` -> `Decoding & Receiver` -> `Feedback` *(dipengaruhi Noise & Konteks)*',
            note: 'Informasi adalah **konten** yang disampaikan, sedangkan komunikasi adalah **sarana penyampaian** untuk membangun pemahaman bersama.',
            sourceFile: 'Pengertian-Teknologi-Informasi-dan-Komunikasi.pptx',
          },
        ],
      },
      {
        topic: 'Arsitektur Komputer, Hardware & Storage',
        summary: 'CPU (CU/ALU), siklus mesin 4 tahap, register, faktor kecepatan prosesor, pemrosesan paralel, serta primary vs secondary storage.',
        sourceFiles: ['Hardware-sesi 2.ppt', 'HARDWARE (Lanjutan).ppt', 'Media Penyimpanan.ppt', 'Media penyimpanan-Secondary Storage.ppt'],
        entries: [
          {
            id: 'dti-k2-1',
            title: 'Siklus Mesin CPU & Jenis Register',
            formula: '`1. Fetch` (ambil instruksi) -> `2. Decode` (terjemahkan) -> `3. Execute` (jalankan) -> `4. Store` (simpan hasil)',
            note: 'CPU terdiri dari **Control Unit (CU)** dan **ALU**. Register berkecepatan tinggi: *Storage Register*, *Address Register*, *Accumulator* (hasil aritmatika), dan *General Purpose Register*.',
            sourceFile: 'HARDWARE (Lanjutan).ppt',
          },
          {
            id: 'dti-k2-2',
            title: 'Kinerja Prosesor & Pemrosesan Paralel',
            formula: '$1\\text{ MHz} = 10^6\\text{ pulsa/detik} \\qquad \\text{Faktor: System Clock, Bus Width, Word Size}$',
            note: '**SIMD** (*Single Instruction Multiple Data*): satu instruksi sama dijalankan serentak pada banyak data. **MIMD** (*Multiple Instruction Multiple Data*): instruksi berbeda dijalankan serentak pada data berbeda. **RISC** menaruh lebih banyak data eksekusi di register agar cepat.',
            sourceFile: 'HARDWARE (Lanjutan).ppt',
          },
          {
            id: 'dti-k2-3',
            title: 'Primary Storage (RAM/ROM) vs Secondary Storage',
            formula: '**RAM** (*volatile*): `DRAM, SRAM, EDORAM, SDRAM`  |  **ROM** (*non-volatile*): `PROM, EPROM (UV), EEPROM (listrik)`',
            note: '**SIMM** (72-pin, 7-16 bit) vs **DIMM** (168-pin, 32-72 bit). Metode akses: **Serial** (*Magnetic Tape*), **Random** (*Hard Disk*), **Parallel** (*RAM*). Secondary storage (*Hard Disk, CD-ROM, Magnetic Tape*) bersifat permanen (*non-volatile*).',
            sourceFile: 'Media Penyimpanan.ppt',
          },
        ],
      },
      {
        topic: 'Sistem Bilangan, Pengkodean & Kapasitas',
        summary: 'Rumus konversi antar basis bilangan (2, 8, 10, 16), aritmatika biner dasar, lebar bit ASCII/EBCDIC/Unicode, dan tangga satuan kapasitas SI.',
        sourceFiles: ['Sistem Bilangan.pptx', 'Media penyimpanan-Secondary Storage.ppt', '1-2 PENGANTAR  BIG DATA.pptx'],
        entries: [
          {
            id: 'dti-k3-1',
            title: 'Rumus Nilai Bilangan Basis-b ke Desimal',
            formula: '$$\\text{Nilai}_{10} = \\sum_{i=-k}^{n-1} d_i \\times b^i$$',
            note: 'Digit $d_i$ (*Absolute Value*) dikalikan bobot posisi $b^i$ (*Position Value*). Untuk **Heksadesimal** ($b=16$): $\\text{A}=10, \\text{B}=11, \\text{C}=12, \\text{D}=13, \\text{E}=14, \\text{F}=15$. Contoh: $1001_2 = 9_{10}$, $1024_8 = 532_{10}$, $\\text{F3D4}_{16} = 62420_{10}$.',
            sourceFile: 'Sistem Bilangan.pptx',
          },
          {
            id: 'dti-k3-2',
            title: 'Kaidah Konversi Cepat Antar Basis & Aritmatika Biner',
            formula: '$\\text{Biner} \\leftrightarrow \\text{Oktal}: \\text{kelompok } 3\\text{ bit} \\qquad \\text{Biner} \\leftrightarrow \\text{Hex}: \\text{kelompok } 4\\text{ bit}$',
            note: 'Desimal ke basis-$b$ dilakukan dengan pembagian berulang dan mencatat sisa dari bawah ke atas. Penjumlahan biner: $0+0=0$, $0+1=1$, $1+1=10_2$ (tulis 0, *carry* 1), $1+1+1=11_2$.',
            sourceFile: 'Sistem Bilangan.pptx',
          },
          {
            id: 'dti-k3-3',
            title: 'Pengkodean Karakter & Satuan Kapasitas SI',
            formula: '$$1\\text{ Byte} = 8\\text{ bit} \\qquad \\text{kB}(10^3) \\to \\text{MB}(10^6) \\to \\text{GB}(10^9) \\to \\text{TB}(10^{12}) \\to \\text{PB}(10^{15}) \\to \\text{EB}(10^{18}) \\to \\text{ZB}(10^{21}) \\to \\text{YB}(10^{24})$$',
            note: 'Lebar kode karakter: **ASCII** = **7 bit**, **EBCDIC** = **8 bit**, **Unicode** = **16 bit**.',
            sourceFile: 'Media penyimpanan-Secondary Storage.ppt',
          },
        ],
      },
      {
        topic: 'Perangkat Lunak, OS & Jaringan',
        summary: 'Kategori System Software vs Application Software, 5 layanan OS, NOS, fungsi protokol jaringan, dan standar komunikasi.',
        sourceFiles: ['Perangkat Lunak.ppt', 'Perangkat Lunak-aplikasi software.ppt', 'SISTEM OPERASI JARINGAN.ppt'],
        entries: [
          {
            id: 'dti-k4-1',
            title: '5 Layanan Sistem Operasi (OS)',
            formula: '`Proses Manajemen` | `Virtual Memori` | `Manajemen File & Security` | `Fault Tolerance` | `GUI`',
            note: '**System Software** terbagi menjadi *System Control Program* (OS) dan *System Support Program* (*Utility*, *Performance Monitor*, *Security Monitor*).',
            sourceFile: 'Perangkat Lunak.ppt',
          },
          {
            id: 'dti-k4-2',
            title: 'Application Software & Isu Lisensi',
            formula: '`Proprietary` (in-house/pesanan) vs `Off-the-shelf` (paket standar vendor)  |  `Open System` & `Open Source`',
            note: 'Isu utama pemilihan software: *licensing*, *upgrades*, kompatibilitas *open system*, serta biaya awal dan pemeliharaan berkelanjutan. Contoh *open source*: GNU, Linux, Apache.',
            sourceFile: 'Perangkat Lunak-aplikasi software.ppt',
          },
          {
            id: 'dti-k4-3',
            title: 'NOS, Protokol Jaringan & Standardisasi',
            formula: '**2 Fungsi Protokol:** `Line Access` & `Collision Avoidance`  |  **Standar:** `Ethernet (10 Base-T / Gigabit)` & `TCP/IP`',
            note: 'Organisasi standar protokol internasional (**EIA**, **CCITT**, **ISO**) membangun antarmuka protokol agar perangkat dari vendor berbeda dapat saling berkomunikasi.',
            sourceFile: 'SISTEM OPERASI JARINGAN.ppt',
          },
        ],
      },
      {
        topic: 'Keamanan Sistem Informasi',
        summary: 'Pilar CIA Triad, model risiko, Defense in Depth 5 lapis, kontrol Preventif/Detektif/Korektif, kriptografi, dan Zero Trust.',
        sourceFiles: ['Keamanan Sistem_ Konsep hingga Implementasi.pptx'],
        entries: [
          {
            id: 'dti-k5-1',
            title: 'CIA Triad & Model Risiko Keamanan',
            formula: '$\\text{Threat} + \\text{Vulnerability} \\rightarrow \\text{Risk} \\qquad \\text{CIA: Confidentiality, Integrity, Availability}$',
            note: '**Kontrol Keamanan** menutup kerentanan (*Vulnerability*). Kepatuhan regulasi di Indonesia mengacu pada **UU PDP** (Perlindungan Data Pribadi) dan tata kelola **ISO 27001**.',
            sourceFile: 'Keamanan Sistem_ Konsep hingga Implementasi.pptx',
          },
          {
            id: 'dti-k5-2',
            title: 'Defense in Depth & 3 Klasifikasi Kontrol',
            formula: '**5 Lapis:** `Fisik` -> `Jaringan (Firewall/IDS/DMZ)` -> `Host (EDR)` -> `Aplikasi (WAF)` -> `Inti Data (Enkripsi & Backup)`',
            note: '**Preventif** mencegah (Firewall, MFA, Enkripsi); **Detektif** mendeteksi (SIEM, IDS, Audit Log); **Korektif** memulihkan (Restore Backup 3-2-1, Patching).',
            sourceFile: 'Keamanan Sistem_ Konsep hingga Implementasi.pptx',
          },
          {
            id: 'dti-k5-3',
            title: 'Kriptografi, IAM & Arsitektur Zero Trust',
            formula: '**At Rest:** `AES-256` | **In Transit:** `TLS 1.3` | **Integritas:** `SHA-256` | **Backup:** `3-2-1`',
            note: '**IAM** mencakup *MFA*, *RBAC*, *Least Privilege*, dan audit kredensial. **Zero Trust** menerapkan prinsip *"Never trust, always verify"* (berbeda dari perimeter klasik yang otomatis mempercayai perangkat internal).',
            sourceFile: 'Keamanan Sistem_ Konsep hingga Implementasi.pptx',
          },
        ],
      },
      {
        topic: 'Big Data, Data Mining & Machine Learning',
        summary: 'Karakteristik 5V/7V Big Data, 4 level analitik, 4 skala data, peran Data Mining, rumus Support/Confidence, dan evaluasi model ML.',
        sourceFiles: ['1-2 PENGANTAR  BIG DATA.pptx', 'Pengantar Big Data analitik.pptx', 'Pengantar Data Mining.pptx', 'data science dan ML.pptx'],
        entries: [
          {
            id: 'dti-k6-1',
            title: 'Karakteristik Big Data (5V/7V) & 4 Level Analitik',
            formula: '**5V:** `Volume, Velocity, Variety, Value, Veracity` *(+ Variability, Visualization)*\n**4 Level:** `Deskriptif` -> `Diagnostik` -> `Prediktif` -> `Preskriptif`',
            note: 'Paradigma Big Data memindahkan komputasi ke lokasi data (*In-Situ*). Pipeline streaming contoh: **Apache NiFi -> Spark -> Hive -> Zeppelin**.',
            sourceFile: 'Pengantar Big Data analitik.pptx',
          },
          {
            id: 'dti-k6-2',
            title: '4 Skala Tipe Data & Kategori Pembelajaran',
            formula: '$\\text{Nominal } (=, \\neq) \\subset \\text{Ordinal } (<, >) \\subset \\text{Interval } (+, -, \\text{tanpa } 0\\text{ mutlak}) \\subset \\text{Ratio } (\\times, /, \\text{ada } 0\\text{ mutlak})$',
            note: '**Supervised Learning** memiliki label target (Estimasi, Forecasting, Klasifikasi). **Unsupervised Learning** tanpa label (Klastering: K-Means, SOM). **Semi-Supervised** menggabungkan keduanya.',
            sourceFile: 'Pengantar Data Mining.pptx',
          },
          {
            id: 'dti-k6-3',
            title: 'Rumus Aturan Asosiasi (Support & Confidence)',
            formula: '$$\\text{Support}(A \\to B) = \\frac{n(A \\cap B)}{N} \\qquad \\text{Confidence}(A \\to B) = \\frac{n(A \\cap B)}{n(A)}$$',
            note: 'Contoh: dari $N=1000$ transaksi, beli $A=200$, beli $A$ dan $B=50$, maka $\\text{Support}(A) = 20\\%$, $\\text{Support}(A \\to B) = 5\\%$, dan $\\text{Confidence}(A \\to B) = 50/200 = 25\\%$. Metrik evaluasi: **RMSE/MSE/MAPE** (regresi), **Confusion Matrix/ROC-AUC** (klasifikasi), **DBI/Dunn** (klastering).',
            sourceFile: 'Pengantar Data Mining.pptx',
          },
        ],
      },
    ],
  },

  pancasila: {
    courseId: 'pancasila',
    sheetTitle: 'Kaidah & Konsep Pancasila dan UUD 1945',
    sheetSubtitle:
      'Ringkasan landasan, etika & filsafat Pancasila, hukum dasar & hierarki UUD 1945, Pembukaan, sistem pemerintahan & lembaga negara, HAM, lambang negara, serta amandemen.',
    groups: [
      {
        topic: 'Landasan & Tujuan Pendidikan Pancasila',
        summary: 'Empat landasan penyelenggaraan Pendidikan Pancasila dan hierarki penurunan tujuan dari tingkat nasional hingga peserta didik.',
        sourceFiles: ['LANDASAN PENDIDIKAN PANCASILA.pptx'],
        entries: [
          {
            id: 'pan-b1-1',
            title: 'Empat Landasan Pendidikan Pancasila',
            formula: '`Historis` (*kausa materialis*) | `Yuridis` (dasar hukum MKPK) | `Kultural` (refleksi kolektif bangsa) | `Filosofis` (dasar negara & masyarakat)',
            note: 'Nilai Pancasila **bukan karya perseorangan**, melainkan digali dari budaya dan keyakinan bangsa Indonesia sendiri melalui refleksi filosofis kolektif para pendiri bangsa.',
            sourceFile: 'LANDASAN PENDIDIKAN PANCASILA.pptx',
          },
          {
            id: 'pan-b1-2',
            title: 'Hierarki Tujuan Pendidikan Pancasila',
            formula: '`Tujuan Nasional` (4 pilar UUD 1945) -> `Tujuan Pendidikan Nasional` -> `Tujuan Pendidikan Pancasila`',
            note: 'Tujuan Pendidikan Pancasila membentuk peserta didik berimtaq dengan 4 kemampuan: (1) bersikap sesuai hati nurani, (2) mengenali masalah kesejahteraan & solusinya, (3) mengenali perkembangan iptek & seni, (4) memaknai sejarah/budaya untuk persatuan.',
            sourceFile: 'LANDASAN PENDIDIKAN PANCASILA.pptx',
          },
        ],
      },
      {
        topic: 'Pancasila sebagai Sistem Etika & Politik',
        summary: 'Penjabaran nilai ke norma, perbedaan etika-moral-etiket-nilai-norma, etika pemerintahan TAP MPR VI/2001, dan akar kemunduran etika.',
        sourceFiles: ['PANCASILA SEBAGAI SISTEM ETIKA.pptx'],
        entries: [
          {
            id: 'pan-b2-1',
            title: 'Alur Penjabaran Nilai & Klasifikasi Etika',
            formula: '`Nilai Pancasila` -> *(dijabarkan praksis)* -> `Norma Moral` & `Norma Hukum`\n**Etika:** `Etika Umum` | `Etika Khusus` (`Individual` = diri sendiri, `Sosial` = sesama)',
            note: 'Sila-sila Pancasila bukan aturan teknis langsung, melainkan **sistem nilai etika** yang harus dijabarkan menjadi 4 macam norma: Agama, Kesusilaan, Kemasyarakatan, dan Hukum.',
            sourceFile: 'PANCASILA SEBAGAI SISTEM ETIKA.pptx',
          },
          {
            id: 'pan-b2-2',
            title: 'Pembeda Etika, Moral, Etiket, Nilai & Norma',
            formula: '**Moral** (batin/keyakinan internal) vs **Etika** (perilaku dalam interaksi lingkungan) vs **Etiket** (tata cara lahiriah)',
            note: '**Nilai** (*value/valere*) adalah kualitas keberhargaan suatu hal bagi manusia, sedangkan **Norma** adalah aturan pengikat yang mengendalikan tingkah laku masyarakat.',
            sourceFile: 'PANCASILA SEBAGAI SISTEM ETIKA.pptx',
          },
          {
            id: 'pan-b2-3',
            title: 'Etika Politik, Pemerintahan & Kemunduran Etika',
            formula: '**6 Nilai Pokok (TAP MPR VI/2001):** `Jujur` | `Amanah` | `Keteladanan` | `Toleransi` | `Rasa Malu` | `Tanggung Jawab`',
            note: 'Dua amanat penyelenggara negara: **pelayanan publik yang baik** dan **siap mundur** jika melanggar kaidah/gagal memenuhi amanat. Lima faktor kemunduran domestik: pemahaman agama sempit, sentralisasi/fanatisme daerah, minimnya kesadaran kebhinekaan, ketidakadilan ekonomi, dan krisis keteladanan pemimpin.',
            sourceFile: 'PANCASILA SEBAGAI SISTEM ETIKA.pptx',
          },
        ],
      },
      {
        topic: 'Pancasila sebagai Sistem Filsafat',
        summary: 'Pengelompokan dan 6 cabang filsafat, ciri sistem organis & hierarkis-piramidal, serta 3 dasar kesatuan filsafati.',
        sourceFiles: ['PANCASILKA SBG FILSAFAT.pptx'],
        entries: [
          {
            id: 'pan-b3-1',
            title: 'Pengertian, Produk vs Proses & 6 Cabang Filsafat',
            formula: '*Philein/philos* + *sophos/sophia* = **cinta kebijaksanaan**  |  **6 Cabang:** `Metafisika, Epistemologi, Metodologi, Logika, Etika, Estetika`',
            note: 'Filsafat sebagai **produk** berupa sistem pemikiran/hasil olah akal, sedangkan sebagai **proses** berupa aktivitas berfilsafat untuk memecahkan persoalan secara mendalam.',
            sourceFile: 'PANCASILKA SBG FILSAFAT.pptx',
          },
          {
            id: 'pan-b3-2',
            title: 'Susunan Organis & Hierarkis-Piramidal',
            formula: '`Sila 1` (dasar) -> `Sila 2` -> `Sila 3` -> `Sila 4` -> `Sila 5` (puncak)',
            note: '**Organis (majemuk tunggal)**: tiap sila tidak dapat berdiri sendiri terlepas dari sila lain dan tidak boleh saling bertentangan. **Hierarkis-piramidal**: sila di bawah *menjiwai* sila di atasnya, dan sila di atas *dijiwai* sila di bawahnya.',
            sourceFile: 'PANCASILKA SBG FILSAFAT.pptx',
          },
          {
            id: 'pan-b3-3',
            title: '3 Pilar Kesatuan Filsafati: Ontologis, Epistemologis, Aksiologis',
            formula: '**Ontologis:** manusia *monopluralis* (jasmani-rohani, individu-sosial, pribadi-makhluk Tuhan)\n**Aksiologis:** nilai `Material` (jasmani) | `Vital` (aktivitas) | `Kerohanian` (kebenaran, keindahan, kebaikan)',
            note: 'Secara **Epistemologis**, Pancasila berfungsi sebagai sumber, objek, dan susunan pengetahuan yang berlandaskan dua kerangka: **moralitas kodrat manusia** dan **moralitas religius**.',
            sourceFile: 'PANCASILKA SBG FILSAFAT.pptx',
          },
        ],
      },
      {
        topic: 'Hukum Dasar & Kedudukan UUD 1945',
        summary: 'Bentuk hukum dasar tertulis dan konvensi ketatanegaraan, 5 sifat UUD 1945, puncak hierarki UU No. 12/2011, serta 4 tujuan dan 3 fungsi konstitusi.',
        sourceFiles: ['Hukum Dasar_20261118_072058_0000.pdf', 'Makalah Kelompok 1.docx'],
        entries: [
          {
            id: 'pan-b4-1',
            title: 'Hukum Dasar Tertulis vs Konvensi Ketatanegaraan',
            formula: '**Tertulis:** `UUD NRI 1945`  |  **Tidak Tertulis:** `Konvensi Ketatanegaraan` *(kebiasaan berulang, tidak bertentangan UUD)*',
            note: 'Hukum dasar mengatur pokok penyelenggaraan negara (bentuk negara, sistem pemerintahan, pembagian kekuasaan, hak & kewajiban warga). Contoh konvensi: **Pidato Kenegaraan Presiden 16 Agustus** dan keterangan pemerintah mengenai RAPBN ke DPR.',
            sourceFile: 'Hukum Dasar_20261118_072058_0000.pdf',
          },
          {
            id: 'pan-b4-2',
            title: 'Lima Sifat & Empat Kedudukan UUD 1945',
            formula: '**5 Sifat:** `Tertulis` | `Singkat` | `Supel/Fleksibel` | `Kaku (Rigid)` | `Suprematif`',
            note: 'UUD 1945 **singkat** (*concise*) sehingga rinciannya diatur UU, **supel** (*living constitution*) mengikuti zaman, namun **kaku** karena hanya dapat diubah lewat prosedur khusus Pasal 37. Empat kedudukannya: hukum dasar tertulis, puncak hierarki peraturan, kontrak sosial bangsa, serta identitas & jati diri bangsa.',
            sourceFile: 'Makalah Kelompok 1.docx',
          },
          {
            id: 'pan-b4-3',
            title: 'Hierarki Peraturan (UU No. 12/2011 Pasal 7) & 3 Fungsi UUD',
            formula: '`UUD 1945` -> `TAP MPR` -> `UU/Perppu` -> `PP` -> `Perpres` -> `Perda Provinsi` -> `Perda Kab/Kota`',
            note: 'Asas *lex superior derogat legi inferiori*: aturan lebih rendah tidak boleh bertentangan dengan aturan lebih tinggi. Tiga fungsi UUD 1945: (1) **alat kontrol/batu uji** hukum (pengujian UU ke MK), (2) **pengatur & pembatas kekuasaan** (Presiden maks 2 periode @ 5 tahun), (3) **penjamin HAM** dan kewajiban warga negara.',
            sourceFile: 'Hukum Dasar_20261118_072058_0000.pdf',
          },
        ],
      },
      {
        topic: 'Pembukaan UUD 1945 & Pokok Pikiran',
        summary: 'Makna empat alinea Pembukaan UUD 1945, hubungan empat pokok pikiran dengan pasal Batang Tubuh, serta sifat tetap Pembukaan.',
        sourceFiles: ['MAKALAH PANCASILA KEL 2.pdf'],
        entries: [
          {
            id: 'pan-b5-1',
            title: 'Makna 4 Alinea Pembukaan UUD 1945',
            formula: '**I:** Kemanusiaan & anti-penjajahan | **II:** Persatuan & hasil perjuangan | **III:** Ketuhanan (rahmat Allah) | **IV:** Tujuan, UUD & 5 sila Pancasila',
            note: 'Pembukaan memiliki 3 makna utama: kemerdekaan hak segala bangsa, cita-cita & tujuan negara, serta kaidah fundamental negara (sumber nilai hukum). Alinea II menegaskan kemerdekaan bukan pemberian, melainkan pintu gerbang negara merdeka, bersatu, berdaulat, adil, dan makmur.',
            sourceFile: 'MAKALAH PANCASILA KEL 2.pdf',
          },
          {
            id: 'pan-b5-2',
            title: 'Empat Pokok Pikiran & Pasal Batang Tubuh',
            formula: '`Persatuan` (Ps. 1(1), 25A) | `Keadilan Sosial` (Ps. 27(2), 31, 33, 34) | `Kedaulatan Rakyat` (Ps. 1(2), 2, 22E) | `Ketuhanan & Kemanusiaan` (Ps. 29, 28A-28J)',
            note: 'Secara fundamental Pembukaan **lebih tinggi** dari Batang Tubuh serta bersifat **tetap dan tidak dapat diubah**. Batang Tubuh merupakan penjabaran operasional dalam pasal-pasal yang telah diamandemen 4 kali (1999, 2000, 2001, 2002).',
            sourceFile: 'MAKALAH PANCASILA KEL 2.pdf',
          },
        ],
      },
      {
        topic: 'Sistem Pemerintahan, Lembaga Negara & HAM',
        summary: 'Negara hukum dan checks and balances pasca-amandemen, kewenangan lembaga negara, hak dan kewajiban warga, serta rincian Bab XA HAM.',
        sourceFiles: ['MAKALAH KONSTITUALISME DALAM BATANG TUBUH UUD TERAKHIR (1).pdf'],
        entries: [
          {
            id: 'pan-b6-1',
            title: 'Asas Negara & Prinsip Checks and Balances',
            formula: '`Ps. 1(1)` NKRI | `Ps. 1(2)` Kedaulatan Rakyat | `Ps. 1(3)` Negara Hukum (*law supremacy* & *equality before law*)',
            note: 'Pasca-amandemen tidak ada lagi lembaga tertinggi negara; seluruh lembaga sejajar dan saling mengimbangi (**checks and balances**). Kedaulatan rakyat diwujudkan melalui Pemilu berkala 5 tahunan oleh **KPU** (Ps. 22E(5)), sedangkan bank sentral diatur pada **Bank Indonesia** (Ps. 23D).',
            sourceFile: 'MAKALAH KONSTITUALISME DALAM BATANG TUBUH UUD TERAKHIR (1).pdf',
          },
          {
            id: 'pan-b6-2',
            title: 'Peta Kewenangan Lembaga Negara Utama',
            formula: '`MPR` (732 = 580 DPR + 152 DPD) | `MK` (9 hakim: 3 MA, 3 DPR, 3 Presiden) | `KY` (7 anggota) | `BPK` (9 anggota)',
            note: '**MPR** (Ps. 2-3): ubah UUD, lantik/berhentikan Presiden. **DPR** (Ps. 19-22B): legislasi, anggaran, pengawasan (hak interpelasi, angket, menyatakan pendapat). **DPD** (Ps. 22C-22D): 4 x 38 provinsi, RUU otonomi/SDA & pertimbangan APBN/pajak/pendidikan/agama. **Presiden** (Ps. 4-15): grasi/rehabilitasi (MA), amnesti/abolisi (DPR). **MA** (Ps. 24A): puncak 4 peradilan, kasasi & uji di bawah UU. **MK** (Ps. 24C): *judicial review* UU thd UUD, sengketa lembaga/pemilu, parpol, pemakzulan (final & mengikat).',
            sourceFile: 'MAKALAH KONSTITUALISME DALAM BATANG TUBUH UUD TERAKHIR (1).pdf',
          },
          {
            id: 'pan-b6-3',
            title: 'Hak, Kewajiban & Bab XA HAM (Pasal 28A-28J)',
            formula: '**Tonggak HAM:** `Komnas HAM 1993` -> `TAP MPR XVII/1998` -> `UU 39/1999` -> `Bab XA UUD 1945 (2000)`',
            note: '**28A** hidup | **28B** keluarga & anak | **28C** pengembangan diri | **28D** kepastian hukum & persamaan | **28E** agama/pendapat/berserikat | **28F** komunikasi & informasi | **28G** perlindungan diri | **28H** kesejahteraan/kesehatan/lingkungan | **28I** *non-derogable rights* & anti-diskriminasi | **28J** kewajiban hormati HAM orang lain & pembatasan UU. Kewajiban lain: taat hukum (27(1)), bela negara (27(3)), pajak (23A), hankam (30(1)), pendidikan dasar (31(2)).',
            sourceFile: 'MAKALAH KONSTITUALISME DALAM BATANG TUBUH UUD TERAKHIR (1).pdf',
          },
        ],
      },
      {
        topic: 'Lambang Negara, Amandemen & Aturan Peralihan',
        summary: 'Identitas nasional Bab XV & UU No. 24/2009, prosedur Pasal 37, 5 kesepakatan dasar MPR, kronologi 4 perubahan, dan fungsi aturan peralihan/tambahan.',
        sourceFiles: ['Merah dan Putih Modern Pancasila Presentasi_20261202_070816_0000.pdf'],
        entries: [
          {
            id: 'pan-b7-1',
            title: 'Lambang Persatuan (Bab XV UUD 1945 & UU No. 24/2009)',
            formula: '`Ps. 35` Merah Putih (rasio 2:3) | `Ps. 36` Bahasa Indonesia | `Ps. 36A` Garuda (17-8-19-45) | `Ps. 36B` Indonesia Raya',
            note: 'Merah berarti berani/jasmani, putih suci/rohani. Garuda Pancasila memuat semboyan *Bhinneka Tunggal Ika* (kakawin Sutasoma). Pidana merusak/menghina bendera atau lambang maks 5 th / Rp500 jt (Ps. 66); iklan/coret bendera, logo rusak, atau ubah nada/komersial lagu kebangsaan maks 1 th / Rp100 jt (Ps. 67, 69, 70). Pasal 36C mengatur ketentuan lanjut lewat UU.',
            sourceFile: 'Merah dan Putih Modern Pancasila Presentasi_20261202_070816_0000.pdf',
          },
          {
            id: 'pan-b7-2',
            title: 'Pasal 37, 4 Amandemen (1999-2002) & Aturan Peralihan/Tambahan',
            formula: '**Pasal 37:** `Usul >= 1/3 MPR` -> `Tertulis + alasan` -> `Kuorum >= 2/3 MPR` -> `Setuju > 50% + 1 seluruh MPR` *(NKRI tidak dapat diubah)*',
            note: '**5 Kesepakatan Dasar:** tidak ubah Pembukaan, pertahankan NKRI, pertegas presidensial, lebur Penjelasan normatif ke pasal, sistem adendum. **Kronologi:** I (Okt 1999: batasi Presiden, 2 periode), II (18 Agt 2000: Pemda, wilayah 25A, HAM 28A-J, lambang 36A-C), III (9 Nov 2001: negara hukum, Pemilu Presiden, DPD, KPU, BPK, MA/KY/MK), IV (10 Agt 2002: MPR=DPR+DPD, hapus DPA, BI, pendidikan 20%, Ps. 37 & tenggat MK 17 Agt 2003). **Aturan Peralihan** mencegah kekosongan hukum (*rechtsvacuum*); **Aturan Tambahan** menindaklanjuti perubahan & status naskah UUD 1945.',
            sourceFile: 'Merah dan Putih Modern Pancasila Presentasi_20261202_070816_0000.pdf',
          },
        ],
      },
    ],
  },

  sim: {
    courseId: 'sim',
    sheetTitle: 'Ringkasan Konsep & Kerangka SIM',
    sheetSubtitle:
      'Kerangka strategis sistem informasi global, etika digital & privasi, infrastruktur TI modern, basis data & BI, serta e-commerce dan pasar digital.',
    groups: [
      {
        topic: 'Bab 1: Sistem Informasi dalam Bisnis Global',
        summary: 'Peran digital firm, 6 tujuan bisnis strategis SI, 3 dimensi SI, aset pelengkap, dan perspektif sosioteknis.',
        sourceFiles: ['MIS10_ch01_indo.pdf'],
        entries: [
          {
            id: 'sim-b1-1',
            title: '6 Tujuan Bisnis Strategis & Aktivitas SI',
            formula: '**Aktivitas:** `Input` -> `Processing` -> `Output` -> `Feedback` *(dalam lingkungan eksternal)*',
            note: 'Enam tujuan strategis investasi SI: (1) *Operational excellence*, (2) *New products, services & business models*, (3) *Customer & supplier intimacy*, (4) *Improved decision making*, (5) *Competitive advantage*, dan (6) *Survival*.',
            sourceFile: 'MIS10_ch01_indo.pdf',
          },
          {
            id: 'sim-b1-2',
            title: '3 Dimensi SI & Aset Pelengkap (Complementary Assets)',
            formula: '**3 Dimensi SI:** `Organisasi` + `Manajemen` + `Teknologi`  |  **Aset Pelengkap:** `Organisasional` + `Manajerial` + `Sosial`',
            note: '**Perspektif Sosioteknis** mengoptimalkan sistem sosial dan teknis secara bersamaan. *IS literacy* memadukan aspek organisasi, manajemen, dan teknologi, bukan sekadar *computer literacy*.',
            sourceFile: 'MIS10_ch01_indo.pdf',
          },
        ],
      },
      {
        topic: 'Bab 4: Isu Etika & Sosial Sistem Informasi',
        summary: '5 dimensi moral era informasi, analisis etika 5 langkah, 6 prinsip etika, prinsip FIP privasi, HKI, dan kualitas sistem.',
        sourceFiles: ['Laudon_MIS13_ch04.pdf'],
        entries: [
          {
            id: 'sim-b4-1',
            title: '5 Dimensi Moral & 4 Konsep Dasar Etika',
            formula: '**Konsep Dasar:** `Responsibility` -> `Accountability` -> `Liability` -> `Due Process`',
            note: 'Lima dimensi moral: hak informasi/privasi, hak properti/HKI, akuntabilitas & kontrol, kualitas sistem, dan kualitas hidup (*digital divide*, RSI, CVS, *technostress*).',
            sourceFile: 'Laudon_MIS13_ch04.pdf',
          },
          {
            id: 'sim-b4-2',
            title: '6 Prinsip Etika, FIP & Perlindungan HKI',
            formula: '**HKI:** `Trade Secret` (rahasia) | `Copyright` (hidup + 70 th) | `Patent` (20 th)\n**Regulasi Privasi:** UE (`Opt-in`, persetujuan ketat) vs AS (`Opt-out`, sektoral)',
            note: 'Enam prinsip etika: *Golden Rule*, *Universalizability*, *Slippery Slope*, *Utilitarian*, *Risk Aversion*, dan *No Free Lunch*. Sumber kegagalan sistem paling umum adalah **kualitas data input yang buruk**.',
            sourceFile: 'Laudon_MIS13_ch04.pdf',
          },
        ],
      },
      {
        topic: 'Bab 5: Infrastruktur TI & Teknologi Baru',
        summary: '7 komponen ekosistem infrastruktur TI, 5 era evolusi, platform cloud/virtualisasi/SOA, model TCO, dan Competitive Forces.',
        sourceFiles: ['Laudon_MIS13_ch05.pdf'],
        entries: [
          {
            id: 'sim-b5-1',
            title: '7 Komponen Ekosistem & 5 Era Evolusi Infrastruktur TI',
            formula: '`Mainframe (1959)` -> `PC (1981)` -> `Client/Server N-tier (1983)` -> `Enterprise (1992)` -> `Cloud & Mobile (2000)`',
            note: 'Tujuh komponen ekosistem: hardware, OS, aplikasi enterprise/middleware, manajemen data & SAN, jaringan/telekomunikasi, platform Internet, serta jasa konsultasi/integrasi.',
            sourceFile: 'Laudon_MIS13_ch05.pdf',
          },
          {
            id: 'sim-b5-2',
            title: 'Cloud, Virtualisasi, SOA & Proporsi Biaya TCO',
            formula: '$TCO \\approx 20\\%\\text{ Hardware/Software} + 80\\%\\text{ Operasional/Dukungan/Downtime}$',
            note: 'Model **Cloud**: *IaaS, PaaS, SaaS* (*public, private, hybrid*) dengan kontrak **SLA**. **SOA** (*Service-Oriented Architecture*) merakit aplikasi bisnis dari layanan *web services* & XML yang dapat dipakai ulang (*reusable*).',
            sourceFile: 'Laudon_MIS13_ch05.pdf',
          },
        ],
      },
      {
        topic: 'Bab 6: Basis Data & Kecerdasan Bisnis (BI)',
        summary: 'Hierarki data, RDBMS & operasi SELECT/JOIN/PROJECT, normalisasi, NoSQL, 5 pilar infrastruktur BI, alat analitik, dan kualitas data.',
        sourceFiles: ['Laudon_MIS13_ch06.pdf'],
        entries: [
          {
            id: 'sim-b6-1',
            title: 'Hierarki Data, RDBMS & 3 Operasi Relasional',
            formula: '`Bit` -> `Byte` -> `Field` -> `Record` -> `File` -> `Database`  |  **Operasi:** `SELECT` | `JOIN` | `PROJECT`',
            note: 'DBMS memisahkan *logical view* dan *physical view*. **Normalisasi** menghilangkan redundansi dan relasi *many-to-many*, sedangkan **Referential Integrity** menjaga konsistensi *foreign key* antartabel.',
            sourceFile: 'Laudon_MIS13_ch06.pdf',
          },
          {
            id: 'sim-b6-2',
            title: '5 Pilar Infrastruktur BI & 4 Alat Analitik',
            formula: '**BI:** `Data Warehouse (ETL)` | `Data Mart` | `Hadoop (HDFS, MapReduce, HBase)` | `In-Memory` | `Analytic Platforms`',
            note: 'Empat alat analitik: **OLAP** (multidimensi *ad hoc*), **Data Mining** (pola tersembunyi), **Text Mining & Sentiment Analysis**, serta **Web Mining** (*content, structure, usage*). Kualitas data dijaga dengan **Data Quality Audit** & **Data Cleansing**.',
            sourceFile: 'Laudon_MIS13_ch06.pdf',
          },
        ],
      },
      {
        topic: 'Bab 10: E-Commerce, Pasar & Barang Digital',
        summary: '8 fitur unik teknologi Internet, dampak pasar & barang digital, model bisnis/pendapatan, mekanisme B2B, m-commerce, dan desain situs.',
        sourceFiles: ['Laudon_MIS13_ch10.ppt'],
        entries: [
          {
            id: 'sim-b10-1',
            title: '8 Fitur Unik & Ekonomi Pasar/Barang Digital',
            formula: '**8 Fitur:** `Ubiquity, Global Reach, Universal Standards, Richness, Interactivity, Information Density, Personalization, Social Tech`',
            note: 'Pasar digital menekan *information asymmetry*, *search cost*, *transaction cost*, dan *menu cost*, serta memicu *disintermediation*. Pada **barang digital**, biaya unit pertama tinggi namun biaya marjinal replikasi mendekati nol.',
            sourceFile: 'Laudon_MIS13_ch10.ppt',
          },
          {
            id: 'sim-b10-2',
            title: '4 Mekanisme B2B, M-Commerce & Alur Desain Situs',
            formula: '**Desain 3 Lapis:** `Business Objectives` -> `System Functionality` -> `Information Requirements`',
            note: 'Mekanisme B2B: **EDI**, **Private Industrial Networks**, **Net Marketplaces** (*direct/indirect, vertical/horizontal*), dan **Exchanges**. Layanan lokasi M-Commerce: *geosocial, geoadvertising, geoinformation*. Sekitar 50% anggaran situs habis untuk pemeliharaan & konten.',
            sourceFile: 'Laudon_MIS13_ch10.ppt',
          },
        ],
      },
    ],
  },
  manajemen: {
    courseId: 'manajemen',
    sheetTitle: 'Kerangka & Konsep Dasar Manajemen',
    sheetSubtitle:
      'Ringkasan kepemimpinan organisasi, teori dan langkah motivasi kerja, serta fungsi dan perencanaan manajemen personalia sesuai materi kuliah.',
    groups: [
      {
        topic: 'Kepemimpinan dalam Organisasi',
        summary: 'Perbedaan kepemimpinan dan manajemen, 6 fungsi serta karakteristik pemimpin efektif, 5 gaya kepemimpinan, dan komunikasi efektif.',
        sourceFiles: ['Kepemimpinan_dalam_Organisasi_Dasar_Manajemen 7.pptx'],
        entries: [
          {
            id: 'man-b1-1',
            title: 'Konsep Kepemimpinan vs Manajemen',
            formula: '**Kepemimpinan:** `Pengaruh` + `Tujuan Bersama` + `Kerja Sama`  |  **Manajemen:** `Rencana` + `Sumber Daya` + `Prosedur` + `Kendali`',
            note: 'Kepemimpinan berfokus pada **arah, visi, motivasi, komitmen, dan perubahan**, sedangkan manajemen berfokus pada **keteraturan dan pencapaian rencana**. Keduanya saling melengkapi dalam organisasi.',
            sourceFile: 'Kepemimpinan_dalam_Organisasi_Dasar_Manajemen 7.pptx',
          },
          {
            id: 'man-b1-2',
            title: '6 Fungsi Peran & 6 Karakteristik Pemimpin Efektif',
            formula: '**Karakteristik:** `Integritas` | `Komunikatif` | `Bertanggung Jawab` | `Percaya Diri` | `Empati` | `Adaptif`',
            note: 'Enam peran pemimpin: memberikan arahan, mengorganisasi tugas sesuai kemampuan, memotivasi, mengambil keputusan berbasis informasi, menyelesaikan konflik, dan menjadi teladan disiplin serta integritas.',
            sourceFile: 'Kepemimpinan_dalam_Organisasi_Dasar_Manajemen 7.pptx',
          },
          {
            id: 'man-b1-3',
            title: '5 Gaya Kepemimpinan & Pendekatan Situasional',
            formula: '`Otoriter` | `Demokratis` | `Laissez-faire` | `Transformasional` | `Transaksional`',
            note: 'Tidak ada satu gaya selalu terbaik: kondisi **mendesak/keselamatan** memakai gaya direktif, **tim berpengalaman** memakai pendelegasian, dan **pencarian ide baru** memakai pendekatan demokratis. Komunikasi efektif selalu dua arah dengan umpan balik spesifik.',
            sourceFile: 'Kepemimpinan_dalam_Organisasi_Dasar_Manajemen 7.pptx',
          },
        ],
      },
      {
        topic: 'Motivasi dalam Manajemen',
        summary: 'Etimologi dan sumber motivasi, jenis positif vs negatif, tiga teori landasan, bentuk penerapan, serta langkah meningkatkan motivasi.',
        sourceFiles: ['Motivasi_dalam_Manajemen_8.pptx'],
        entries: [
          {
            id: 'man-b2-1',
            title: 'Sumber & Jenis Motivasi Kerja',
            formula: '**Etimologi:** *movere* (dorongan -> tindakan)  |  **Sumber:** `Intrinsik` vs `Ekstrinsik`  |  **Jenis:** `Positif` vs `Negatif`',
            note: '**Intrinsik** lahir dari kesadaran diri akan manfaat pekerjaan; **ekstrinsik** berasal dari kondisi luar. **Positif** memberi harapan menyenangkan (gaji, tunjangan, fasilitas, karier, kesehatan, keselamatan); **negatif** mendorong lewat rasa takut (ancaman, tekanan, intimidasi).',
            sourceFile: 'Motivasi_dalam_Manajemen_8.pptx',
          },
          {
            id: 'man-b2-2',
            title: 'Tiga Landasan Teori Motivasi',
            formula: '`Teori Dua Faktor` (ketidakpuasan vs motivator) | `Teori Harapan` (*expectancy*) | `Teori Keadilan` (*equity*)',
            note: 'Faktor pemuas/motivator meliputi **prestasi, pengakuan, tanggung jawab, kemajuan, dan pekerjaan itu sendiri**. Teori Harapan menekankan kekuatan harapan terhadap kinerja baik; Teori Keadilan menekankan dorongan dari perlakuan adil.',
            sourceFile: 'Motivasi_dalam_Manajemen_8.pptx',
          },
          {
            id: 'man-b2-3',
            title: '4 Bentuk Penerapan & 4 Langkah Peningkatan Motivasi',
            formula: '**Bentuk:** `Kompensasi Uang` | `Pengarahan & Pengendalian` | `Pola Kerja Aktif` | `Kebajikan`',
            note: 'Empat langkah meningkatkan motivasi: (1) **training** untuk membekali kerja, (2) **reward** bagi yang berprestasi, (3) **pendekatan** untuk kinerja optimal, dan (4) **kegiatan bersama** guna membangun rasa kekeluargaan. Empat fungsi motivasi: efektivitas manajer, semangat kerja, kepuasan & efisiensi produksi, serta pelaksanaan kegiatan perusahaan.',
            sourceFile: 'Motivasi_dalam_Manajemen_8.pptx',
          },
        ],
      },
      {
        topic: 'Manajemen Personalia: Definisi, Fungsi & Aktivitas',
        summary: 'Tujuan ganda personalia, 4 fungsi manajemen vs 5 fungsi operasional, syarat dan tahapan perencanaan SDM, serta 8 aktivitas personalia.',
        sourceFiles: ['pdf-manajemen-personalia-definisi-dan-fungsi.pptx'],
        entries: [
          {
            id: 'man-b3-1',
            title: 'Definisi & Dua Tujuan Manajemen Personalia',
            formula: '**Sasaran:** `Individu` + `Organisasi` + `Masyarakat`  |  **Tujuan:** `Production Minded` (efisiensi) & `People Minded` (kerja sama)',
            note: 'SDM adalah sumber daya terpenting organisasi (tenaga, bakat, pikiran, kreativitas, usaha). Manajemen personalia mencakup pengadaan, pengembangan, kompensasi, pengintegrasian, pemeliharaan, dan pemutusan hubungan kerja (*separation*).',
            sourceFile: 'pdf-manajemen-personalia-definisi-dan-fungsi.pptx',
          },
          {
            id: 'man-b3-2',
            title: '4 Fungsi Manajemen vs 5 Fungsi Operasional',
            formula: '**Manajemen:** `Planning` -> `Organizing` -> `Directing` -> `Controlling`',
            note: 'Lima **fungsi operasional**: (1) pengadaan (*procurement*), (2) pengembangan (*training development*), (3) kompensasi (*compensation*), (4) pengintegrasian (*integration*), dan (5) pemeliharaan (*maintenance*).',
            sourceFile: 'pdf-manajemen-personalia-definisi-dan-fungsi.pptx',
          },
          {
            id: 'man-b3-3',
            title: '6 Tahapan Perencanaan SDM & 8 Aktivitas Personalia',
            formula: '`Kualitas/Kuantitas` -> `Data SDM` -> `Analisis` -> `Alternatif` -> `Pilih Terbaik` -> `Sosialisasi`',
            note: 'Enam syarat perencanaan SDM: masalah jelas, data SDM lengkap, detail *job analysis*/kondisi/persediaan, proyeksi SDM kini & nanti, proyeksi teknologi, serta paham aturan ketenagakerjaan. Delapan aktivitas: perencanaan SDM, analisis & desain pekerjaan, rekrutmen, seleksi, orientasi & pelatihan/pengembangan, penilaian kinerja, kompensasi, dan pemeliharaan tenaga kerja.',
            sourceFile: 'pdf-manajemen-personalia-definisi-dan-fungsi.pptx',
          },
        ],
      },
    ],
  },
};

export function getCourseFormulaSheet(courseId: CourseId): CourseFormulaSheet {
  return COURSE_FORMULAS[courseId];
}

export function getTotalFormulaCount(): number {
  return Object.values(COURSE_FORMULAS).reduce(
    (sum, sheet) => sum + sheet.groups.reduce((gs, group) => gs + group.entries.length, 0),
    0,
  );
}
