import type { Question } from '../../types/quiz';

export const englishQuestionsPart1: Question[] = [
  // =========================================================================
  // UNIT 3: MONEY (34 soal: english-001 .. english-034)
  // Distribusi: 10 mcq, 9 fill-blank, 7 matching, 5 ordering, 3 true-false
  // =========================================================================

  // --- MCQ (10 soal) ---
  {
    id: 'english-001',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah jawaban yang paling tepat untuk melengkapi percakapan tentang pengalaman hidup.',
    prompt: 'A: "Have you ever ___ money to a friend and never got it back?"\nB: "Yes, once, about three years ago."',
    options: ['lend', 'lended', 'lent', 'borrowing'],
    correctIndex: 2,
    explanation:
      'Dalam Present Perfect (Have you ever + V3), kata kerja tak beraturan "lend" memiliki bentuk past participle (V3) "lent", bukan "lended".',
  },
  {
    id: 'english-002',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah kalimat yang menggunakan Present Perfect dan Past Simple secara tepat.',
    prompt: 'Manakah lanjutan yang paling tepat untuk pertanyaan berikut?\nA: "Have you ever been to London?"\nB: "Yes, I have. I ___ there two years ago."',
    options: ['have gone', 'have been', 'went', 'was going'],
    correctIndex: 2,
    explanation:
      'Setelah menyatakan pengalaman secara umum dengan Present Perfect ("Yes, I have"), ketika menyebutkan waktu lampau yang spesifik ("two years ago"), kita wajib beralih ke Past Simple ("went").',
  },
  {
    id: 'english-003',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah kata kerja yang tepat untuk membedakan "been" dan "gone" dalam Present Perfect.',
    prompt: 'Sarah isn\'t at her desk right now. She\'s ___ to the bank to open a new account, and she\'ll be back in twenty minutes.',
    options: ['been', 'gone', 'went', 'going to go'],
    correctIndex: 1,
    explanation:
      '"Has gone to" berarti seseorang pergi ke suatu tempat dan masih berada di sana sekarang. "Has been to" berarti sudah pernah pergi dan sudah kembali.',
  },
  {
    id: 'english-004',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah ungkapan frekuensi yang tepat dalam bahasa Inggris.',
    prompt: 'I\'ve only ridden a motorbike ___ in my whole life—once in Bali and once in Yogyakarta.',
    options: ['two time', 'two times', 'twice', 'second time'],
    correctIndex: 2,
    explanation:
      'Untuk menyatakan frekuensi dua kali dalam bahasa Inggris standar (Empower B1 Unit 3A), gunakan "twice" (bukan "two times"), sama seperti "once" untuk satu kali.',
  },
  {
    id: 'english-005',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah kolokasi yang tepat menggunakan "make", "do", atau "give".',
    prompt: 'Every Saturday morning, Leo ___ volunteer work at a local charity shop.',
    options: ['makes', 'does', 'gives', 'takes'],
    correctIndex: 1,
    explanation:
      'Kolokasi baku dalam Empower B1 Unit 3A adalah "do volunteer work" (melakukan kerja sukarela) dan "do something nice".',
  },
  {
    id: 'english-006',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah pilihan yang tepat dengan memperhatikan posisi "just", "already", dan "yet".',
    prompt: 'A: "Would you like a cup of tea?"\nB: "No, thanks. I\'ve ___."',
    options: ['just had one', 'had just one', 'already had one yet', 'yet had one'],
    correctIndex: 0,
    explanation:
      'Kata keterangan "just" dan "already" diletakkan di antara auxiliary "have/has" dan past participle ("I\'ve just had one"). "Yet" hanya dipakai di akhir kalimat negatif atau tanya.',
  },
  {
    id: 'english-007',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah kosakata keuangan yang sesuai dengan konteks kalimat.',
    prompt: 'Maya really wants a new laptop, so she\'s ___ every month instead of eating out.',
    options: ['paying it back', 'saving up for it', 'borrowing it from', 'lending it to'],
    correctIndex: 1,
    explanation:
      '"Save up for something" berarti menabung secara bertahap untuk membeli sesuatu di masa depan. "Pay back" berarti melunasi utang.',
  },
  {
    id: 'english-008',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah perbedaan yang benar antara "borrow" dan "lend".',
    prompt: 'My card isn\'t working. Could I ___ GBP 15 from you until tomorrow? I promise I\'ll pay you back.',
    options: ['lend', 'owe', 'borrow', 'afford'],
    correctIndex: 2,
    explanation:
      '"Borrow (something) from (someone)" berarti meminjam (menerima sementara), sedangkan "lend (something) to (someone)" berarti meminjamkan (memberi sementara).',
  },
  {
    id: 'english-009',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Identifikasilah makna kata "just" pada kalimat berikut berdasarkan empat makna "just" di Unit 3.',
    prompt: 'Perhatikan kalimat: "Hold on—we\'re just leaving the house, so we\'ll be at the café in five minutes."',
    visual: {
      kind: 'quote',
      label: 'Wordpower: just',
      text: 'Hold on—we\'re just leaving the house, so we\'ll be at the café in five minutes.',
    },
    options: ['a short time ago', 'only', 'almost not', 'soon / about to happen'],
    correctIndex: 3,
    explanation:
      'Dalam bentuk "be just + -ing" (we\'re just leaving), "just" bermakna "soon" (sebentar lagi / akan segera berangkat). Bandingkan dengan Present Perfect + "just" yang berarti "a short time ago".',
  },
  {
    id: 'english-010',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah ungkapan yang tepat untuk mengubah keputusan saat berbelanja.',
    prompt: 'Customer: "I\'ll take the blue jacket, please. ___, I think I\'ll get the black one instead—it matches my boots better."',
    options: ['Who\'s next', 'On second thoughts', 'Here\'s your receipt', 'Just in time'],
    correctIndex: 1,
    explanation:
      'Dalam Everyday English Unit 3C, frasa "On second thoughts, ..." atau "Actually, I think I\'ll ..." digunakan saat berubah pikiran sebelum membayar.',
  },

  // --- FILL-BLANK (9 soal) ---
  {
    id: 'english-011',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Lengkapi kalimat tanya Present Perfect berikut dengan bentuk past participle (V3) yang tepat.',
    prompt: 'Have you ever ___ (drive) a sports car on a long trip?',
    blanks: [
      {
        label: 'Past participle dari "drive"',
        placeholder: 'ketik 1 kata',
        acceptedAnswers: ['driven'],
        mode: 'text',
      },
    ],
    explanation:
      'Kata kerja tak beraturan "drive" berpola drive – drove – driven. Setelah "Have you ever", gunakan bentuk V3 yaitu "driven".',
  },
  {
    id: 'english-012',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapi dialog berikut dengan bentuk kata kerja yang benar (Present Perfect atau Past Simple).',
    prompt: 'A: "Have you ever ___ (see) the Northern Lights?"\nB: "Yes, I ___ (see) them when we went to Norway last winter."',
    blanks: [
      {
        label: 'Bagian A (Present Perfect)',
        placeholder: 'V3 dari see',
        acceptedAnswers: ['seen'],
        mode: 'text',
      },
      {
        label: 'Bagian B (Past Simple)',
        placeholder: 'V2 dari see',
        acceptedAnswers: ['saw'],
        mode: 'text',
      },
    ],
    explanation:
      'Pertanyaan A menanyakan pengalaman tanpa waktu spesifik ("seen"). Jawaban B menyebut waktu spesifik "when we went to Norway last winter", sehingga memakai Past Simple ("saw").',
  },
  {
    id: 'english-013',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah bagian kosong dengan "just", "already", atau "yet".',
    prompt: 'Don\'t buy any milk—I\'ve ___ bought two bottles on my way home, and they\'re in the fridge.',
    blanks: [
      {
        label: 'Kata keterangan waktu',
        placeholder: 'just / already / yet',
        acceptedAnswers: ['already', 'just'],
        mode: 'text',
      },
    ],
    explanation:
      '"Already" (sudah lebih cepat dari perkiraan) dan "just" (baru saja) sama-sama diletakkan sebelum past participle "bought" dalam kalimat positif.',
  },
  {
    id: 'english-014',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah bagian kosong pada kalimat negatif Present Perfect berikut.',
    prompt: 'I\'m sorry, I haven\'t paid the electricity bill ___, but I\'ll do it this afternoon.',
    blanks: [
      {
        label: 'Kata keterangan di akhir kalimat negatif',
        placeholder: '1 kata',
        acceptedAnswers: ['yet'],
        mode: 'text',
      },
    ],
    explanation:
      'Dalam kalimat negatif dan kalimat tanya Present Perfect untuk menanyakan/menyatakan sesuatu yang belum terjadi hingga sekarang, gunakan "yet" di akhir kalimat.',
  },
  {
    id: 'english-015',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapilah kolokasi dengan "make", "do", atau "give" dalam bentuk yang tepat.',
    prompt: '1. It was raining heavily, so a kind neighbour ___ me a lift to the station.\n2. Ben always tells funny stories to ___ everyone smile.',
    blanks: [
      {
        label: 'Nomor 1 (Past Simple)',
        placeholder: 'bentuk lampau',
        acceptedAnswers: ['gave'],
        mode: 'text',
      },
      {
        label: 'Nomor 2 (Infinitive)',
        placeholder: 'kata dasar',
        acceptedAnswers: ['make'],
        mode: 'text',
      },
    ],
    explanation:
      'Kolokasi Unit 3A: "give someone a lift" (memberi tumpangan; lampaunya "gave") dan "make someone smile" (membuat seseorang tersenyum).',
  },
  {
    id: 'english-016',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah bagian kosong dengan kosakata uang yang tepat dari Unit 3B.',
    prompt: 'These trainers usually cost GBP 80, but there\'s a 25% ___ today, so they\'re only GBP 60! Still, I can\'t ___ them right now because I only have GBP 30 left.',
    blanks: [
      {
        label: 'Potongan harga',
        placeholder: 'kata benda',
        acceptedAnswers: ['discount'],
        mode: 'text',
      },
      {
        label: 'Mampu membeli (kata kerja)',
        placeholder: 'kata kerja',
        acceptedAnswers: ['afford'],
        mode: 'text',
      },
    ],
    explanation:
      '"Discount" adalah potongan harga (25% discount), sedangkan "can\'t afford something" berarti tidak memiliki cukup uang untuk membelinya.',
  },
  {
    id: 'english-017',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapilah dialog pembayaran di kasir (Everyday English Unit 3C).',
    prompt: 'Cashier: "How would you like to pay?"\nCustomer: "By card, please."\nCashier: "Sure. Can you put your card in, please? ... Great. Now can you ___ your PIN, please?"',
    blanks: [
      {
        label: 'Kata kerja untuk memasukkan PIN',
        placeholder: '1 kata',
        acceptedAnswers: ['enter', 'type'],
        mode: 'text',
      },
    ],
    explanation:
      'Ungkapan baku kasir di Empower B1 Unit 3C adalah "Can you put your card in, please?" diikuti "Can you enter your PIN, please?".',
  },
  {
    id: 'english-018',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Lengkapilah ekspresi Wordpower "just" berikut dengan satu kata yang tepat.',
    prompt: '1. Hurry up! The train leaves at 8:00 and it\'s 7:58—we arrived just ___ time!\n2. The jacket cost GBP 49.50, which is just ___ GBP 50.',
    blanks: [
      {
        label: 'Nomor 1 (tepat sebelum terlambat)',
        placeholder: 'preposisi',
        acceptedAnswers: ['in'],
        mode: 'text',
      },
      {
        label: 'Nomor 2 (sedikit di bawah 50)',
        placeholder: 'preposisi',
        acceptedAnswers: ['under'],
        mode: 'text',
      },
    ],
    explanation:
      'Ekspresi Wordpower "just" di Unit 3: "just in time" (nyaris terlambat / tepat waktu sebelum batas akhir) dan "just under" (sedikit di bawah angka tertentu).',
  },
  {
    id: 'english-019',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Ubahlah bentuk kata kerja dalam kurung menjadi past participle (V3) yang benar.',
    prompt: '1. Have you ___ (write) the thank-you email to your aunt yet?\n2. Oh no, I\'ve ___ (spend) all my pocket money on concert tickets!',
    blanks: [
      {
        label: 'V3 dari "write"',
        placeholder: '1 kata',
        acceptedAnswers: ['written'],
        mode: 'text',
      },
      {
        label: 'V3 dari "spend"',
        placeholder: '1 kata',
        acceptedAnswers: ['spent'],
        mode: 'text',
      },
    ],
    explanation:
      'Bentuk V3 kata kerja tak beraturan Unit 3A: write – wrote – written, dan spend – spent – spent (sering keliru ditulis "spended").',
  },

  // --- MATCHING (7 soal) ---
  {
    id: 'english-020',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap kata kerja dasar (V1) dengan bentuk past participle (V3) yang tepat.',
    prompt: 'Jodohkan kata kerja tak beraturan dari Unit 3A berikut ini:',
    pairs: [
      { left: 'lend', right: 'lent' },
      { left: 'ride', right: 'ridden' },
      { left: 'take', right: 'taken' },
      { left: 'sell', right: 'sold' },
      { left: 'give', right: 'given' },
    ],
    explanation:
      'Kelima irregular verbs tersebut sering muncul dalam latihan Present Perfect Unit 3A: lend–lent, ride–ridden, take–taken, sell–sold, give–given.',
  },
  {
    id: 'english-021',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan kolokasi "make", "do", atau "give" di kolom kiri dengan frasa benda yang tepat di kolom kanan.',
    prompt: 'Lengkapi kolokasi kegiatan kebaikan dari Unit 3A:',
    pairs: [
      { left: 'do', right: 'volunteer work' },
      { left: 'give', right: 'a stranger a lift' },
      { left: 'make', right: 'someone smile' },
      { left: 'give away', right: 'old clothes to charity' },
    ],
    explanation:
      'Pasangan kolokasi standar Unit 3A: do volunteer work, give a stranger a lift, make someone smile, dan give away old clothes.',
  },
  {
    id: 'english-022',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan istilah keuangan di kolom kiri dengan definisi yang tepat di kolom kanan.',
    prompt: 'Cocokkan kosakata topik uang dari Unit 3B:',
    pairs: [
      { left: 'owe', right: 'need to pay someone money back' },
      { left: 'get a loan', right: 'receive money from a bank that you must pay back' },
      { left: 'the sales', right: 'a time when shops sell things at lower prices' },
      { left: 'special offer', right: 'a lower price or extra item for a short time' },
    ],
    explanation:
      '"Owe" berarti berutang; "get a loan" berarti mengambil pinjaman; "the sales" adalah periode obral/diskon musiman; dan "special offer" adalah penawaran khusus.',
  },
  {
    id: 'english-023',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan ekspresi Wordpower "just" dengan maknanya dalam kalimat.',
    prompt: 'Cocokkan setiap penggunaan "just" berikut dengan artinya:',
    pairs: [
      { left: 'just like my brother', right: 'very similar to someone' },
      { left: 'just over GBP 100', right: 'a little more than 100' },
      { left: 'just under an hour', right: 'a little less than 60 minutes' },
      { left: 'just about finished', right: 'almost finished' },
    ],
    explanation:
      'Lima ekspresi Wordpower "just" di Unit 3 mencakup "just like" (mirip sekali), "just over" (sedikit di atas), "just under" (sedikit di bawah), "just about" (hampir), dan "just in time" (nyaris terlambat).',
  },
  {
    id: 'english-024',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kalimat kasir atau situasi pembayaran di kolom kiri dengan respons yang paling wajar.',
    prompt: 'Cocokkan percakapan di kasir dari Unit 3C:',
    pairs: [
      { left: 'Who\'s next, please?', right: 'I am! Just this coffee, please.' },
      { left: 'How would you like to pay?', right: 'In cash, please.' },
      { left: 'Can you enter your PIN, please?', right: 'Sure—there you go.' },
      { left: 'Here\'s your receipt.', right: 'Thanks very much. Bye!' },
    ],
    explanation:
      'Urutan dan pasangan respons alami saat membayar di kasir (Unit 3C): menanggapi panggilan antrean, memilih cara bayar (in cash / by card), memasukkan PIN, dan menerima struk.',
  },
  {
    id: 'english-025',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan setiap pertanyaan Present Perfect dengan jawaban yang paling sesuai secara tata bahasa.',
    prompt: 'Perhatikan penggunaan "been", "gone", "yet", dan "twice":',
    pairs: [
      { left: 'Where has Tom gone?', right: 'He\'s at the supermarket right now.' },
      { left: 'Have you ever been to Rome?', right: 'Yes, twice—in 2019 and 2022.' },
      { left: 'Have you checked your bank account yet?', right: 'No, I haven\'t checked it yet.' },
      { left: 'Why is Mia smiling?', right: 'She\'s just won a free voucher!' },
    ],
    explanation:
      '"Where has Tom gone?" menanyakan lokasi seseorang yang belum kembali; "been to Rome" untuk pengalaman berkunjung; "yet" untuk pertanyaan/negatif; dan "just" untuk kejadian yang baru saja berlangsung.',
  },
  {
    id: 'english-026',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan bagian kalimat di kolom kiri dengan lanjutannya di kolom kanan agar bermakna tepat.',
    prompt: 'Cocokkan frasa terkait keuangan dan kebaikan berikut:',
    pairs: [
      { left: 'I spent too much money on', right: 'clothes during the winter sales.' },
      { left: 'Can you give me directions', right: 'to the nearest cash machine?' },
      { left: 'Don\'t forget to give the waiter', right: 'a small tip for the great service.' },
      { left: 'I\'ll pay you back as soon as', right: 'I get my salary on Friday.' },
    ],
    explanation:
      'Kolokasi yang tepat: "spend money on", "give directions to", "give a tip", dan "pay someone back".',
  },

  // --- ORDERING (5 soal) ---
  {
    id: 'english-027',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat tanya Present Perfect yang benar.',
    prompt: 'Susunlah pertanyaan tentang pengalaman memberi bantuan:',
    items: ['Have you', 'ever', 'given', 'a stranger', 'a lift?'],
    explanation:
      'Pola pertanyaan pengalaman Present Perfect: Have + subject + ever + V3 ("given") + object ("a stranger a lift?").',
  },
  {
    id: 'english-028',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat positif Present Perfect dengan "already".',
    prompt: 'Susunlah kalimat tentang membayar tagihan:',
    items: ['We have', 'already', 'paid back', 'the bank loan.'],
    explanation:
      'Kata "already" ditempatkan di antara "have/has" dan past participle ("paid back"): "We have already paid back the bank loan."',
  },
  {
    id: 'english-029',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah giliran percakapan di kasir dari awal hingga akhir secara kronologis.',
    prompt: 'Urutkan dialog pembayaran kartu di sebuah toko (Unit 3C):',
    items: [
      'Cashier: Who\'s next, please?',
      'Customer: Me, please. Just these socks.',
      'Cashier: That\'s GBP 6. How would you like to pay?',
      'Customer: By card, please.',
      'Cashier: Can you put your card in and enter your PIN, please?',
    ],
    explanation:
      'Alur pembayaran standar di kasir (Unit 3C): kasir memanggil pelanggan berikutnya -> pelanggan menyerahkan barang -> kasir menanyakan cara bayar -> pelanggan memilih kartu -> kasir meminta memasukkan kartu dan PIN.',
  },
  {
    id: 'english-030',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat negatif Present Perfect dengan "yet".',
    prompt: 'Susunlah kalimat tentang menabung:',
    items: ['I haven\'t', 'saved up', 'enough money', 'for a new phone', 'yet.'],
    explanation:
      'Dalam kalimat negatif Present Perfect, "yet" diletakkan di bagian paling akhir kalimat: "I haven\'t saved up enough money for a new phone yet."',
  },
  {
    id: 'english-031',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah potongan kalimat berikut menjadi ungkapan berubah pikiran yang alami.',
    prompt: 'Susunlah kalimat pelanggan di sebuah kafe:',
    items: [
      'Could I have a small latte, please?',
      'Actually, on second thoughts,',
      'I think I\'ll have',
      'a large cappuccino instead.',
    ],
    explanation:
      'Untuk berubah pikiran saat memesan (Unit 3C), awali pesanan awal lalu gunakan "Actually, on second thoughts, I think I\'ll have ... instead."',
  },

  // --- TRUE-FALSE (3 soal) ---
  {
    id: 'english-032',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah kalimat bahasa Inggris berikut BENAR atau SALAH secara tata bahasa.',
    prompt: 'Perhatikan penggunaan "already" dengan keterangan waktu lampau pada kalimat di bawah ini:',
    statement: 'She has already bought a new coat during the sales last week.',
    correctAnswer: false,
    explanation:
      'Salah. Present Perfect dengan "already" atau "just" tidak boleh digabung dengan keterangan waktu lampau yang spesifik seperti "last week". Kalimat yang benar menggunakan Past Simple: "She bought a new coat during the sales last week."',
  },
  {
    id: 'english-033',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah kalimat berikut menggunakan kata kerja "make/do/give" dan kata keterangan yang BENAR atau SALAH.',
    prompt: 'Evaluasilah ketepatan tata bahasa dan kolokasi kalimat berikut:',
    statement: 'Dan has done a lot of jokes today to make his colleagues smile.',
    correctAnswer: false,
    explanation:
      'Salah. Kolokasi yang benar di Unit 3A adalah "make a joke" (atau "tell a joke"), bukan "do a joke". Seharusnya: "Dan has made a lot of jokes today..."',
  },
  {
    id: 'english-034',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Bacalah kutipan singkat tentang kebiasaan belanja berikut, lalu tentukan apakah pernyataan di bawahnya BENAR atau SALAH.',
    prompt: 'Bacalah catatan pengeluaran Nadia berikut ini:',
    visual: {
      kind: 'quote',
      label: 'Nadia\'s Spending Diary',
      text: 'I usually buy clothes in the January sales because I hate paying full price. Last Saturday I saw a winter coat for GBP 120, which I couldn\'t afford, so I borrowed GBP 40 from my sister. I\'ve already paid back half of it, and I\'ll give her the rest on Friday.',
    },
    statement: 'Nadia still owes her sister GBP 20.',
    correctAnswer: true,
    explanation:
      'Benar. Nadia meminjam GBP 40 dari kakaknya dan sudah mengembalikan setengahnya ("already paid back half of it" = GBP 20), jadi ia masih berutang GBP 20 lagi.',
  },

  // =========================================================================
  // UNIT 4: SOCIAL LIFE — BAGIAN 1 (16 soal: english-035 .. english-050)
  // Distribusi: 5 mcq, 4 fill-blank, 4 matching, 2 ordering, 1 true-false
  // =========================================================================

  // --- MCQ (5 soal) ---
  {
    id: 'english-035',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah bentuk future yang paling tepat untuk jadwal yang sudah dipesan atau disepakati bersama.',
    prompt: 'A: "Are you free on Saturday evening?"\nB: "Sorry, I ___ dinner with Clara and Ben at Luigi\'s at 7:30—I booked the table yesterday."',
    options: ['will have', '\'m having', 'going to have', 'have'],
    correctIndex: 1,
    explanation:
      'Karena acara sudah direncanakan dan dipesan bersama orang lain ("booked the table yesterday", ada waktu spesifik "at 7:30"), gunakan Present Continuous ("I\'m having") untuk fixed arrangement.',
  },
  {
    id: 'english-036',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah bentuk future yang tepat untuk niat pribadi yang belum dijadwalkan secara resmi.',
    prompt: 'I haven\'t bought any presents or booked anything yet, but next month I ___ learn how to dance salsa!',
    options: ['\'m going to', 'am', 'shall', 'am having'],
    correctIndex: 0,
    explanation:
      '"Be going to + infinitive" digunakan untuk rencana atau niat pribadi yang sudah diputuskan pembicara, tetapi belum diatur/dipesan dengan pihak lain.',
  },
  {
    id: 'english-037',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah kata benda pakaian/aksesori yang sesuai dengan deskripsi.',
    prompt: 'If you\'re going to walk all day around the city, don\'t wear high heels—put on some comfortable ___ instead.',
    options: ['tights', 'flat shoes', 'earrings', 'scarves'],
    correctIndex: 1,
    explanation:
      'Lawan yang paling tepat dari "high heels" (sepatu hak tinggi) untuk berjalan nyaman sepanjang hari adalah "flat shoes" (sepatu datar) atau "trainers".',
  },
  {
    id: 'english-038',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah ungkapan yang tepat untuk menawarkan bantuan dengan "Shall".',
    prompt: 'A: "It\'s really hot in this room."\nB: "___ open the window?"\nA: "Yes, please."',
    options: ['Will I', 'Shall I', 'Am I going to', 'Do I'],
    correctIndex: 1,
    explanation:
      'Untuk menawarkan bantuan ("Apakah saya perlu/boleh membukakan jendela?"), gunakan "Shall I + infinitive?" (bukan "Will I?").',
  },
  {
    id: 'english-039',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah balasan yang tepat untuk tawaran dengan "Shall I...?".',
    prompt: 'A: "Shall I make some coffee while we wait for the others?"\nB: "___"',
    options: ['Yes, you shall.', 'Yes, please—that would be lovely.', 'No, you won\'t.', 'Yes, I shall.'],
    correctIndex: 1,
    explanation:
      'Untuk menjawab tawaran "Shall I ...?", gunakan jawaban sopan seperti "Yes, please" atau "No, thanks", JANGAN menjawab "Yes, you shall".',
  },

  // --- FILL-BLANK (4 soal) ---
  {
    id: 'english-040',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapi keputusan spontan berikut menggunakan bentuk singkat atau lengkap dari "will".',
    prompt: 'A: "Oh no, there\'s someone knocking at the front door, and my hands are wet!"\nB: "Don\'t worry, I ___ get it!"',
    blanks: [
      {
        label: 'Keputusan spontan saat berbicara',
        placeholder: '\'ll / will',
        acceptedAnswers: ['\'ll', 'will'],
        mode: 'text',
      },
    ],
    explanation:
      'Keputusan spontan yang dibuat tepat pada saat berbicara ("I\'ll get it!") menggunakan "will" atau bentuk singkat "\'ll", bukan "going to".',
  },
  {
    id: 'english-041',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Lengkapi saran kegiatan bersama menggunakan "Shall" atau "will".',
    prompt: '___ we go to the cinema after work on Friday, or would you prefer to stay at home?',
    blanks: [
      {
        label: 'Kata tanya untuk ajakan/saran',
        placeholder: '1 kata',
        acceptedAnswers: ['Shall'],
        mode: 'text',
      },
    ],
    explanation:
      'Untuk memberi saran atau mengajak melakukan sesuatu bersama ("Bagaimana kalau kita...?"), gunakan "Shall we + infinitive?".',
  },
  {
    id: 'english-042',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Isilah bagian kosong dengan kolokasi persiapan acara dari Unit 4A.',
    prompt: 'Before the wedding, Omar wants to ___ a shave, and Hannah is going to the ___ to have her hair cut and styled.',
    blanks: [
      {
        label: 'Kata kerja sebelum "a shave"',
        placeholder: '1 kata',
        acceptedAnswers: ['have', 'get'],
        mode: 'text',
      },
      {
        label: 'Tempat potong/tata rambut',
        placeholder: 'akhiri dengan \'s',
        acceptedAnswers: ['hairdresser\'s', 'hairdressers'],
        mode: 'text',
      },
    ],
    explanation:
      'Kolokasi Unit 4A untuk bersiap ke acara spesial: "have a shave" (bercukur) dan "go to the hairdresser\'s" (pergi ke salon rambut).',
  },
  {
    id: 'english-043',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Lengkapilah kalimat berikut dengan preposisi yang tepat untuk Wordpower "look".',
    prompt: '1. We\'re really looking ___ to seeing you at the barbecue next weekend!\n2. Could you look ___ my cat while I\'m away in Madrid?',
    blanks: [
      {
        label: 'Nomor 1 (menantikan dengan antusias)',
        placeholder: '1 kata',
        acceptedAnswers: ['forward'],
        mode: 'text',
      },
      {
        label: 'Nomor 2 (merawat / menjaga)',
        placeholder: '1 kata',
        acceptedAnswers: ['after'],
        mode: 'text',
      },
    ],
    explanation:
      '"Look forward to (+ -ing/noun)" berarti sangat menantikan sesuatu, sedangkan "look after" berarti menjaga atau merawat.',
  },

  // --- MATCHING (4 soal) ---
  {
    id: 'english-044',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan kosakata pakaian dan aksesori (Unit 4A) dengan fungsinya.',
    prompt: 'Cocokkan setiap benda berikut dengan deskripsi yang sesuai:',
    pairs: [
      { left: 'sunglasses', right: 'worn over the eyes on sunny days' },
      { left: 'belt', right: 'worn around the waist to hold trousers up' },
      { left: 'gloves', right: 'worn on the hands when it is cold' },
      { left: 'necklace', right: 'jewellery worn around the neck' },
      { left: 'raincoat', right: 'a waterproof coat for wet weather' },
    ],
    explanation:
      'Kosakata pakaian dan aksesori Unit 4A: sunglasses (kacamata hitam), belt (ikat pinggang), gloves (sarung tangan), necklace (kalung), dan raincoat (jas hujan).',
  },
  {
    id: 'english-045',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap kalimat yang menggunakan "will" atau "shall" dengan fungsi komunikatifnya (Unit 4B).',
    prompt: 'Cocokkan ujaran di kolom kiri dengan tujuannya di kolom kanan:',
    pairs: [
      { left: 'I\'ll help you carry those heavy bags.', right: 'Offer (tawaran bantuan)' },
      { left: 'I won\'t tell anyone your secret.', right: 'Promise (janji)' },
      { left: 'Will you send me the photos tonight?', right: 'Request (permintaan)' },
      { left: 'What shall we get Maya for her birthday?', right: 'Suggestion (meminta/memberi saran)' },
    ],
    explanation:
      'Unit 4B membedakan fungsi modal: "I\'ll..." untuk tawaran atau keputusan spontan, "I won\'t..." untuk janji, "Will you...?" untuk permintaan, dan "Shall we / What shall we...?" untuk saran.',
  },
  {
    id: 'english-046',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kata kerja persiapan acara (Unit 4A) di kolom kiri dengan pelengkapnya di kolom kanan.',
    prompt: 'Cocokkan kolokasi persiapan sebelum menghadiri pesta:',
    pairs: [
      { left: 'look', right: 'my best' },
      { left: 'get', right: 'a new outfit' },
      { left: 'go to', right: 'the beautician\'s' },
      { left: 'wear', right: 'something nice' },
    ],
    explanation:
      'Kolokasi Unit 4A: "look my best" (tampil maksimal), "get a new outfit" (membeli setelan baru), "go to the beautician\'s" (pergi ke ahli kecantikan), dan "wear something nice" (memakai pakaian bagus).',
  },
  {
    id: 'english-047',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan frasa Wordpower "look" di kolom kiri dengan maknanya di kolom kanan.',
    prompt: 'Cocokkan setiap frasa "look" berikut:',
    pairs: [
      { left: 'look up a word', right: 'find information in a dictionary or online' },
      { left: 'look for your keys', right: 'try to find something you lost' },
      { left: 'look around the shop', right: 'walk through a place to see what is there' },
      { left: 'look tired', right: 'seem or appear to be in a certain state' },
    ],
    explanation:
      'Wordpower "look" Unit 4: "look up" (mencari informasi di kamus/internet), "look for" (mencari barang hilang), "look around" (melihat-lihat sekitar), dan "look + adj" (tampak/terlihat).',
  },

  // --- ORDERING (2 soal) ---
  {
    id: 'english-048',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat Present Continuous untuk agenda yang sudah diatur.',
    prompt: 'Susunlah kalimat tentang rencana akhir pekan:',
    items: ['We are', 'meeting', 'our friends', 'at the café', 'on Sunday afternoon.'],
    explanation:
      'Struktur Present Continuous untuk fixed arrangement: Subject + am/is/are + V-ing + object + place + future time expression.',
  },
  {
    id: 'english-049',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat permintaan sopan dengan "Will you...?".',
    prompt: 'Susunlah kalimat permintaan kepada seorang teman:',
    items: ['Will you', 'bring', 'some snacks', 'to the party', 'tomorrow evening?'],
    explanation:
      'Untuk membuat permintaan (request), pola kalimatnya adalah "Will you + verb base + object + place + time?".',
  },

  // --- TRUE-FALSE (1 soal) ---
  {
    id: 'english-050',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah kalimat berikut BENAR atau SALAH secara tata bahasa Inggris.',
    prompt: 'Periksalah pola kata kerja setelah "look forward to" pada kalimat di bawah ini:',
    statement: 'I\'m really looking forward to see you at the graduation dinner next week.',
    correctAnswer: false,
    explanation:
      'Salah. Kata "to" dalam "look forward to" adalah preposisi, bukan bagian dari to-infinitive. Karena itu, kata kerja setelahnya wajib berbentuk -ing: "looking forward to seeing you".',
  },
];
