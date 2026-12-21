import type { Question } from '../../types/quiz';

export const englishQuestionsPart2: Question[] = [
  // =========================================================================
  // UNIT 4: SOCIAL LIFE — BAGIAN 2 (17 soal: english-051 .. english-067)
  // Distribusi: 5 mcq, 4 fill-blank, 3 matching, 3 ordering, 2 true-false
  // =========================================================================

  // --- MCQ (5 soal) ---
  {
    id: 'english-051',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah ungkapan yang tepat untuk membuat janji pertemuan sosial (Everyday English Unit 4C).',
    prompt: 'A: "Are you free on Wednesday evening?"\nB: "Sorry, I ___ Wednesday—I have football practice. How about Thursday? We ___ Thursday."',
    options: [
      'can\'t do / can do',
      'don\'t make / make',
      'won\'t be / are going',
      'mustn\'t / can\'t',
    ],
    correctIndex: 0,
    explanation:
      'Dalam percakapan sehari-hari untuk mengatur jadwal (Empower B1 Unit 4C), kita sering memakai "can do + hari" dan "can\'t do + hari", misalnya "I can\'t do Wednesday" dan "We can do Thursday".',
  },
  {
    id: 'english-052',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah kata pakaian yang sesuai dengan gambar atau situasi yang dijelaskan.',
    prompt: 'When you go jogging in the park on a cool morning, it\'s comfortable to wear a ___ and trainers.',
    options: ['suit and tie', 'tracksuit', 'high heels', 'handbag'],
    correctIndex: 1,
    explanation:
      '"Tracksuit" adalah pakaian olahraga (jaket dan celana olahraga) yang biasa dipadukan dengan "trainers" (sepatu kets).',
  },
  {
    id: 'english-053',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah ungkapan untuk meminta waktu berpikir sejenak saat menelepon atau berdiskusi jadwal (Unit 4C).',
    prompt: 'A: "Can you come to dinner on Tuesday at 7?"\nB: "___—let me check my diary first."',
    options: [
      'I\'m going to',
      'Just a second',
      'You\'re welcome',
      'On second thoughts',
    ],
    correctIndex: 1,
    explanation:
      'Untuk "making time to think" saat mengatur janji (Unit 4C), gunakan frasa seperti "Just a second", "Hold on a minute", atau "Let me check my diary".',
  },
  {
    id: 'english-054',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah kalimat pembuka atau penutup email undangan/balasan yang tepat (Unit 4D).',
    prompt: 'Kamu menerima email undangan pesta ulang tahun dari temanmu, tetapi kamu tidak bisa datang karena ada acara keluarga. Kalimat penolakan yang paling ramah dan alami adalah ...',
    options: [
      'I refuse your party completely because I am busy.',
      'Thanks for the invite! I\'d love to come, but unfortunately I\'m away with my family that weekend.',
      'I won\'t go to your birthday and I don\'t like parties.',
      'Yes, you shall have a great birthday without me.',
    ],
    correctIndex: 1,
    explanation:
      'Dalam balasan email undangan tidak resmi (Unit 4D), mulailah dengan berterima kasih ("Thanks for the invite!"), tunjukkan ketertarikan ("I\'d love to come, but..."), lalu berikan alasan secara sopan.',
  },
  {
    id: 'english-055',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Bandingkan makna Present Continuous dan "be going to" pada situasi berikut.',
    prompt: 'Manakah kalimat yang paling tepat jika kamu dan temanmu SUDAH memesan tiket bioskop untuk pukul 20.00 malam ini?',
    options: [
      'We\'re going to see a film someday soon.',
      'We\'re seeing a film at the Odeon at 8 o\'clock tonight.',
      'We\'ll probably see a film last night.',
      'Shall we seeing a film at 8 o\'clock tonight?',
    ],
    correctIndex: 1,
    explanation:
      'Karena waktu sudah pasti ("at 8 o\'clock tonight") dan tiket sudah dipesan bersama orang lain (fixed arrangement), Present Continuous ("We\'re seeing...") paling tepat digunakan.',
  },

  // --- FILL-BLANK (4 soal) ---
  {
    id: 'english-056',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapi percakapan pengaturan jadwal berikut menggunakan pola dari Unit 4C.',
    prompt: 'A: "How about next Tuesday?"\nB: "Let me check. No, I ___ do Tuesday—I\'m working late. What about Friday? I ___ do Friday after 6 p.m."',
    blanks: [
      {
        label: 'Bagian 1 (tidak bisa di hari Selasa)',
        placeholder: '1 kata',
        acceptedAnswers: ['can\'t', 'cannot'],
        mode: 'text',
      },
      {
        label: 'Bagian 2 (bisa di hari Jumat)',
        placeholder: '1 kata',
        acceptedAnswers: ['can'],
        mode: 'text',
      },
    ],
    explanation:
      'Pola Everyday English Unit 4C: "I can\'t do [day]" untuk menolak hari tertentu dan "I can do [day]" untuk menyetujui hari tersebut.',
  },
  {
    id: 'english-057',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah bagian kosong dengan nama pakaian atau aksesori yang tepat dari Unit 4A.',
    prompt: '1. It\'s freezing outside—wrap this warm wool ___ around your neck!\n2. Leo has a job interview today, so he\'s wearing a smart dark ___ with a white shirt and a tie.',
    blanks: [
      {
        label: 'Nomor 1 (dipakai di leher saat dingin)',
        placeholder: '1 kata',
        acceptedAnswers: ['scarf'],
        mode: 'text',
      },
      {
        label: 'Nomor 2 (setelan jas formal)',
        placeholder: '1 kata',
        acceptedAnswers: ['suit'],
        mode: 'text',
      },
    ],
    explanation:
      '"Scarf" adalah syal yang dililitkan di leher saat dingin, sedangkan "suit" adalah setelan jas dan celana formal yang dipadukan dengan kemeja dan dasi ("tie").',
  },
  {
    id: 'english-058',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapi kalimat janji berikut menggunakan bentuk negatif "will".',
    prompt: 'Thanks for lending me your camera. I promise I ___ break it, and I\'ll give it back on Monday.',
    blanks: [
      {
        label: 'Bentuk negatif "will"',
        placeholder: '1 atau 2 kata',
        acceptedAnswers: ['won\'t', 'will not'],
        mode: 'text',
      },
    ],
    explanation:
      'Untuk membuat janji (promise) agar sesuatu tidak terjadi, gunakan "will not" atau bentuk singkatnya "won\'t" ("I promise I won\'t break it").',
  },
  {
    id: 'english-059',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Lengkapi email balasan undangan makan malam (Unit 4D) dengan masing-masing satu kata yang tepat.',
    prompt: 'Hi Ella,\nThanks so much for the ___! I\'d ___ to come to your housewarming party on Saturday. Should I bring anything to eat or drink?\nSee you soon,\nNora',
    blanks: [
      {
        label: 'Kata benda dari "invite"',
        placeholder: 'invitation / invite',
        acceptedAnswers: ['invitation', 'invite'],
        mode: 'text',
      },
      {
        label: 'Kata kerja setelah "I\'d"',
        placeholder: '1 kata',
        acceptedAnswers: ['love', 'like'],
        mode: 'text',
      },
    ],
    explanation:
      'Ungkapan standar menerima undangan secara ramah dalam email (Unit 4D): "Thanks so much for the invitation/invite! I\'d love to come...".',
  },

  // --- MATCHING (3 soal) ---
  {
    id: 'english-060',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan setiap jenis pakaian atau alas kaki (Unit 4A) dengan kategorinya yang tepat.',
    prompt: 'Kelompokkan item pakaian berikut:',
    pairs: [
      { left: 'boots & sandals', right: 'footwear (alas kaki)' },
      { left: 'jumper & sweatshirt', right: 'warm tops (atasan hangat)' },
      { left: 'earrings & bracelet', right: 'jewellery (perhiasan)' },
      { left: 'socks & tights', right: 'items worn under shoes/dresses' },
    ],
    explanation:
      'Pengelompokan kosakata Unit 4A: boots & sandals (alas kaki), jumper & sweatshirt (atasan hangat), earrings & bracelet (perhiasan), socks & tights (kaus kaki & stoking).',
  },
  {
    id: 'english-061',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan ungkapan percakapan mengatur janji (Unit 4C) dengan fungsinya.',
    prompt: 'Cocokkan setiap frasa percakapan berikut dengan tujuannya:',
    pairs: [
      { left: 'Hold on a minute, let me check.', right: 'Making time to think' },
      { left: 'I\'m afraid I can\'t do Friday.', right: 'Saying a day is not possible' },
      { left: 'Saturday works well for me.', right: 'Agreeing on a day' },
      { left: 'Are you doing anything on Sunday?', right: 'Asking if someone is free' },
    ],
    explanation:
      'Unit 4C melatih tiga keterampilan penting saat membuat janji: menanyakan kesediaan, memberi waktu berpikir ("Hold on a minute"), menolak hari yang bentrok, dan menyepakati waktu.',
  },
  {
    id: 'english-062',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kalimat dengan bentuk future yang tepat sesuai konteks rencananya (Unit 4A & 4B).',
    prompt: 'Cocokkan situasi dengan contoh kalimat yang paling sesuai:',
    pairs: [
      { left: 'Fixed arrangement with a friend', right: 'I\'m meeting Jake at 6 p.m. tomorrow.' },
      { left: 'Personal intention (not booked yet)', right: 'I\'m going to buy a new suit soon.' },
      { left: 'Spontaneous decision on the spot', right: 'The phone\'s ringing—I\'ll answer it!' },
      { left: 'Suggestion for two or more people', right: 'Shall we order pizza tonight?' },
    ],
    explanation:
      'Ringkasan grammar Unit 4: Present Continuous = fixed arrangement; be going to = intention; will/\'ll = spontaneous decision; Shall we = suggestion.',
  },

  // --- ORDERING (3 soal) ---
  {
    id: 'english-063',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah giliran percakapan telepon untuk mengatur waktu makan siang (Unit 4C) secara runtut.',
    prompt: 'Urutkan dialog antara Tari dan Kevin berikut ini:',
    items: [
      'Tari: Hi Kevin, are you free for lunch next week?',
      'Kevin: Let me check my diary... I can\'t do Monday or Tuesday.',
      'Tari: No problem. How about Wednesday?',
      'Kevin: Yes, I can do Wednesday! Shall we meet at 12:30?',
      'Tari: Sounds great—see you at 12:30!',
    ],
    explanation:
      'Alur percakapan Unit 4C: ajukan ajakan -> beri jeda memeriksa agenda & tolak hari yang tidak bisa -> tawarkan hari alternatif -> setujui hari dan usulkan jam -> konfirmasi.',
  },
  {
    id: 'english-064',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat rencana masa depan dengan "be going to".',
    prompt: 'Susunlah kalimat tentang persiapan pesta:',
    items: ['Emma is', 'going to', 'wear', 'her new', 'black dress.'],
    explanation:
      'Pola "be going to": Subject + am/is/are + going to + verb base ("wear") + object ("her new black dress").',
  },
  {
    id: 'english-065',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat dengan frasa Wordpower "look".',
    prompt: 'Susunlah kalimat berikut dengan tepat:',
    items: ['I am', 'really', 'looking forward to', 'meeting', 'your cousins.'],
    explanation:
      'Struktur yang benar: "I am really looking forward to meeting your cousins." Perhatikan bahwa setelah "looking forward to", kata kerja berbentuk -ing ("meeting").',
  },

  // --- TRUE-FALSE (2 soal) ---
  {
    id: 'english-066',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Bacalah email undangan berikut (Unit 4D), lalu tentukan apakah pernyataan di bawahnya BENAR atau SALAH.',
    prompt: 'Bacalah email dari Sam untuk teman-temannya:',
    visual: {
      kind: 'quote',
      label: 'Email Invitation',
      text: 'Hi everyone! We\'re having a picnic in Green Park this Sunday afternoon from 2 p.m. to celebrate finishing our exams. Don\'t worry about bringing food—we\'re going to make sandwiches and salad. Just bring a blanket to sit on and something to drink. Let me know by Friday if you can come!',
      source: 'Sam',
    },
    statement: 'Guests need to cook and bring their own sandwiches to the picnic.',
    correctAnswer: false,
    explanation:
      'Salah. Di email tertulis "Don\'t worry about bringing food—we\'re going to make sandwiches and salad", jadi tamu hanya perlu membawa alas duduk (blanket) dan minuman.',
  },
  {
    id: 'english-067',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'true-false',
    difficulty: 'mudah',
    instruction: 'Tentukan apakah kalimat bahasa Inggris berikut BENAR atau SALAH secara tata bahasa.',
    prompt: 'Perhatikan penggunaan kata tanya untuk tawaran berikut:',
    statement: 'Will I carry that heavy suitcase up the stairs for you?',
    correctAnswer: false,
    explanation:
      'Salah. Untuk menawarkan bantuan kepada orang lain dengan subjek "I", bahasa Inggris memakai "Shall I...?" ("Shall I carry that heavy suitcase...?"), bukan "Will I...?".',
  },

  // =========================================================================
  // UNIT 5: WORK (33 soal: english-068 .. english-100)
  // Distribusi: 10 mcq, 8 fill-blank, 6 matching, 5 ordering, 4 true-false
  // =========================================================================

  // --- MCQ (10 soal) ---
  {
    id: 'english-068',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah modal verb yang tepat untuk membedakan larangan dan ketidakharusan (Unit 5A).',
    prompt: 'At our office, staff ___ wear a tie on Fridays—casual clothes are fine. However, you ___ forget to bring your ID badge or security won\'t let you in.',
    options: [
      'mustn\'t / don\'t have to',
      'don\'t have to / mustn\'t',
      'can\'t / have to',
      'must / can',
    ],
    correctIndex: 1,
    explanation:
      '"Don\'t have to" berarti tidak wajib / boleh memilih tidak melakukannya (pakaian kasual diperbolehkan), sedangkan "mustn\'t" berarti dilarang keras ("you mustn\'t forget").',
  },
  {
    id: 'english-069',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah bentuk pertanyaan yang benar menggunakan "have to" (Unit 5A).',
    prompt: '___ your sister ___ work at weekends in her new hospital job?',
    options: [
      'Has / to',
      'Does / have to',
      'Do / has to',
      'Must / to',
    ],
    correctIndex: 1,
    explanation:
      'Pertanyaan dengan "have to" menggunakan auxiliary "Do/Does" + subject + "have to" + verb base. Karena subjeknya tunggal ("your sister"), gunakan "Does ... have to".',
  },
  {
    id: 'english-070',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah cara paling tepat dan alami dalam bahasa Inggris untuk menyebut pekerjaan di bidang teknologi informasi (Unit 5A).',
    prompt: 'A: "What do you do for a living?"\nB: "___"',
    options: [
      'I\'m an IT worker.',
      'I work in IT.',
      'I work an IT.',
      'I do IT job.',
    ],
    correctIndex: 1,
    explanation:
      'Catatan penting Empower B1 Unit 5A: penutur bahasa Inggris mengatakan "I work in IT" (bukan "I\'m an IT worker").',
  },
  {
    id: 'english-071',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah nama pekerjaan yang sesuai dengan deskripsi tugasnya (Unit 5A & 5B).',
    prompt: 'Someone whose job is to repair water pipes, baths, and toilets in people\'s homes is a ___.',
    options: ['plumber', 'electrician', 'accountant', 'vet'],
    correctIndex: 0,
    explanation:
      '"Plumber" adalah tukang pipa/ledeng. "Electrician" menangani instalasi listrik, "accountant" mengelola laporan keuangan, dan "vet" adalah dokter hewan.',
  },
  {
    id: 'english-072',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah kalimat prediksi yang paling tepat jika kamu 50% yakin (belum pasti) tentang masa depan (Unit 5B).',
    prompt: 'I\'ve applied for two internships, so I ___ move to Bandung next month, or I might stay here in Surabaya. I\'m not sure yet.',
    options: ['will definitely', 'might', 'might to', 'am must'],
    correctIndex: 1,
    explanation:
      '"Might" digunakan untuk kemungkinan yang belum pasti (sekitar 50% yakin) dan langsung diikuti kata kerja dasar tanpa "to" ("might move").',
  },
  {
    id: 'english-073',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Pilihlah bentuk kalimat negatif prediksi yang paling alami dalam bahasa Inggris (Unit 5B).',
    prompt: 'Kamu cukup yakin tidak akan mendapatkan promosi tahun ini. Manakah kalimat yang paling alami menurut Empower B1 Unit 5B?',
    options: [
      'I think I won\'t get the promotion this year.',
      'I don\'t think I\'ll get the promotion this year.',
      'I mightn\'t to get the promotion this year.',
      'I sure I won\'t get the promotion this year.',
    ],
    correctIndex: 1,
    explanation:
      'Dalam bahasa Inggris yang alami, pengingkaran diletakkan pada "think": "I don\'t think I\'ll..." jauh lebih lazim daripada "I think I won\'t...".',
  },
  {
    id: 'english-074',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'mudah',
    instruction: 'Pilihlah nama profesi yang sesuai dengan definisi berikut (Unit 5B).',
    prompt: 'An ___ designs houses, office towers, and other buildings before builders construct them.',
    options: ['actor', 'architect', 'journalist', 'carer'],
    correctIndex: 1,
    explanation:
      '"Architect" adalah arsitek yang merancang bangunan; "builder" adalah pekerja konstruksi; "journalist" adalah wartawan; "carer" adalah perawat pendamping lansia/pasien.',
  },
  {
    id: 'english-075',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah ungkapan saran (suggestion) yang benar secara tata bahasa (Unit 5C).',
    prompt: 'A: "I\'m nervous about my job interview tomorrow."\nB: "___ practising some common interview questions with me tonight?"',
    options: [
      'Why don\'t you',
      'How about',
      'Maybe you should',
      'You could',
    ],
    correctIndex: 1,
    explanation:
      'Karena diikuti bentuk kata kerja -ing ("practising"), ungkapan saran yang tepat adalah "How about + -ing?". Ketiga opsi lain diikuti infinitive tanpa "to" ("practise").',
  },
  {
    id: 'english-076',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sedang',
    instruction: 'Pilihlah kata yang tepat antara "job" dan "work" (Wordpower Unit 5).',
    prompt: 'Finding a good ___ after university takes patience, because you have to do a lot of ___ preparing your CV and portfolio.',
    options: [
      'work / job',
      'job / work',
      'job / works',
      'works / job',
    ],
    correctIndex: 1,
    explanation:
      '"Job" adalah kata benda dapat dihitung (countable: "a good job"), sedangkan "work" untuk pekerjaan/usaha bersifat tidak dapat dihitung (uncountable: "a lot of work").',
  },
  {
    id: 'english-077',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'mcq',
    difficulty: 'sulit',
    instruction: 'Tentukan arti kata "work" pada kalimat berikut berdasarkan Wordpower Unit 5.',
    prompt: 'Perhatikan dialog: "I tried restarting the printer twice, but it still doesn\'t work."',
    visual: {
      kind: 'quote',
      label: 'Wordpower: job & work',
      text: 'I tried restarting the printer twice, but it still doesn\'t work.',
    },
    options: [
      'have a paid job',
      'function properly / be effective',
      'do physical exercise',
      'solve a maths problem',
    ],
    correctIndex: 1,
    explanation:
      'Dalam kalimat "doesn\'t work" (untuk mesin, alat, atau ide), kata kerja "work" berarti berfungsi dengan baik atau berhasil/efektif.',
  },

  // --- FILL-BLANK (8 soal) ---
  {
    id: 'english-078',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapilah peraturan kantor berikut menggunakan "must", "mustn\'t", atau "don\'t have to".',
    prompt: '1. Visitors ___ sign in at reception before entering the building—it\'s a strict safety rule.\n2. You ___ bring your own lunch; the company canteen provides free meals.',
    blanks: [
      {
        label: 'Nomor 1 (aturan wajib tertulis)',
        placeholder: '1 kata',
        acceptedAnswers: ['must', 'have to'],
        mode: 'text',
      },
      {
        label: 'Nomor 2 (tidak perlu / opsional)',
        placeholder: '3 kata',
        acceptedAnswers: ['don\'t have to', 'do not have to'],
        mode: 'text',
      },
    ],
    explanation:
      'Aturan wajib tertulis menggunakan "must" (atau "have to"). Hal yang tidak wajib atau opsional menggunakan "don\'t have to".',
  },
  {
    id: 'english-079',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Lengkapilah kolokasi dunia kerja berikut dengan satu kata yang tepat (Unit 5A).',
    prompt: 'Doctors often work long ___ and sometimes have to deal ___ serious medical emergencies.',
    blanks: [
      {
        label: 'Setelah "work long ..."',
        placeholder: 'jam kerja (jamak)',
        acceptedAnswers: ['hours'],
        mode: 'text',
      },
      {
        label: 'Preposisi setelah "deal"',
        placeholder: '1 kata',
        acceptedAnswers: ['with'],
        mode: 'text',
      },
    ],
    explanation:
      'Kolokasi baku Unit 5A: "work long hours" (bekerja berjam-jam / jam kerja panjang) dan "deal with serious problems/emergencies" (menangani masalah serius).',
  },
  {
    id: 'english-080',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapi kalimat prediksi kemungkinan 50% berikut dalam bentuk negatif (Unit 5B).',
    prompt: 'The traffic is terrible today, so our manager ___ arrive on time for the 9 a.m. meeting—she might be ten minutes late.',
    blanks: [
      {
        label: 'Bentuk negatif "might" (2 kata)',
        placeholder: '2 kata',
        acceptedAnswers: ['might not'],
        mode: 'text',
      },
    ],
    explanation:
      'Untuk menyatakan kemungkinan negatif yang belum pasti (mungkin tidak), gunakan "might not" + kata kerja dasar ("might not arrive").',
  },
  {
    id: 'english-081',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'mudah',
    instruction: 'Isilah bagian kosong dengan nama profesi yang tepat dari Unit 5A/5B.',
    prompt: '1. If a dog or cat is sick, you take it to a ___.\n2. A ___ writes articles for newspapers, magazines, or news websites.',
    blanks: [
      {
        label: 'Dokter hewan (singkatan umum)',
        placeholder: '1 kata',
        acceptedAnswers: ['vet'],
        mode: 'text',
      },
      {
        label: 'Wartawan',
        placeholder: '1 kata',
        acceptedAnswers: ['journalist'],
        mode: 'text',
      },
    ],
    explanation:
      'Kosakata pekerjaan Unit 5B: "vet" (veterinary surgeon / dokter hewan) dan "journalist" (jurnalis/wartawan).',
  },
  {
    id: 'english-082',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapilah ungkapan tawaran bantuan sopan berikut (Everyday English Unit 5C).',
    prompt: 'You look busy with all those files. ___ you like me ___ print the report for you?',
    blanks: [
      {
        label: 'Kata pertama tawaran sopan',
        placeholder: '1 kata',
        acceptedAnswers: ['Would'],
        mode: 'text',
      },
      {
        label: 'Kata penghubung sebelum "print"',
        placeholder: '1 kata',
        acceptedAnswers: ['to'],
        mode: 'text',
      },
    ],
    explanation:
      'Pola tawaran bantuan di Unit 5C: "Would you like me to + verb base?" atau "Do you want me to + verb base?".',
  },
  {
    id: 'english-083',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Lengkapi frasa Wordpower "job" dan "work" berikut dengan satu kata yang tepat.',
    prompt: '1. I can\'t ___ out how much tax we need to pay—let\'s ask the accountant.\n2. Please call me when you\'re ___ work; I need to ask about the schedule.',
    blanks: [
      {
        label: 'Nomor 1 (memecahkan / menghitung)',
        placeholder: '1 kata',
        acceptedAnswers: ['work'],
        mode: 'text',
      },
      {
        label: 'Nomor 2 (sedang di tempat kerja)',
        placeholder: 'preposisi',
        acceptedAnswers: ['at'],
        mode: 'text',
      },
    ],
    explanation:
      '"Work something out" berarti memecahkan, menghitung, atau menemukan jawaban. "At work" berarti sedang berada di tempat kerja (lawan dari "leave work").',
  },
  {
    id: 'english-084',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'sedang',
    instruction: 'Lengkapilah pertanyaan aturan kerja berikut menggunakan "Do/Does" dan "have to".',
    prompt: '___ designers in your studio ___ wear formal clothes, or can they wear jeans?',
    blanks: [
      {
        label: 'Auxiliary pembuka kalimat tanya',
        placeholder: 'Do / Does',
        acceptedAnswers: ['Do'],
        mode: 'text',
      },
      {
        label: 'Bentuk kewajiban setelah subjek',
        placeholder: '2 kata',
        acceptedAnswers: ['have to'],
        mode: 'text',
      },
    ],
    explanation:
      'Karena subjeknya jamak ("designers"), pertanyaan kewajiban menggunakan "Do ... have to + verb base?".',
  },
  {
    id: 'english-085',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'fill-blank',
    difficulty: 'sulit',
    instruction: 'Lengkapilah kolokasi tentang syarat dan penghasilan kerja berikut (Unit 5A).',
    prompt: 'To become a lawyer, you need good ___ and a university ___, and once you qualify, you can earn a good ___.',
    blanks: [
      {
        label: 'Kualifikasi / ijazah (jamak)',
        placeholder: '1 kata',
        acceptedAnswers: ['qualifications'],
        mode: 'text',
      },
      {
        label: 'Gelar sarjana',
        placeholder: '1 kata',
        acceptedAnswers: ['degree'],
        mode: 'text',
      },
      {
        label: 'Gaji',
        placeholder: '1 kata',
        acceptedAnswers: ['salary'],
        mode: 'text',
      },
    ],
    explanation:
      'Kolokasi Unit 5A: "need good qualifications", "need a university degree", dan "earn a good salary".',
  },

  // --- MATCHING (6 soal) ---
  {
    id: 'english-086',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan nama profesi (Unit 5A) dengan deskripsi pekerjaannya yang tepat.',
    prompt: 'Cocokkan pekerjaan berikut dengan tugas utamanya:',
    pairs: [
      { left: 'accountant', right: 'prepares and checks financial records' },
      { left: 'lawyer', right: 'gives legal advice and represents people in court' },
      { left: 'electrician', right: 'installs and repairs electrical wires and lights' },
      { left: 'gardener', right: 'takes care of plants, trees, and lawns' },
      { left: 'hairdresser', right: 'cuts, colours, and styles people\'s hair' },
    ],
    explanation:
      'Lima profesi inti Unit 5A: accountant (akuntan), lawyer (pengacara), electrician (teknisi listrik), gardener (tukang kebun), dan hairdresser (penata rambut).',
  },
  {
    id: 'english-087',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'matching',
    difficulty: 'mudah',
    instruction: 'Pasangkan nama pekerjaan (Unit 5B) di kolom kiri dengan tempat atau bidang kerjanya di kolom kanan.',
    prompt: 'Cocokkan profesi berikut:',
    pairs: [
      { left: 'shop assistant', right: 'helps customers and works at the till in a store' },
      { left: 'computer programmer', right: 'writes code for software and apps' },
      { left: 'carer', right: 'looks after elderly, ill, or disabled people' },
      { left: 'politician', right: 'works in government or parliament' },
      { left: 'builder', right: 'constructs walls, houses, and bridges' },
    ],
    explanation:
      'Kosakata pekerjaan Unit 5B: shop assistant (pramuniaga), computer programmer (pemrogram komputer), carer (perawat pendamping), politician (politikus), builder (pekerja bangunan).',
  },
  {
    id: 'english-088',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan kata kerja di kolom kiri dengan frasa kolokasi kerja yang tepat (Unit 5A).',
    prompt: 'Lengkapi kolokasi dunia kerja berikut:',
    pairs: [
      { left: 'be', right: 'self-employed' },
      { left: 'make', right: 'important decisions' },
      { left: 'have', right: 'a nice working environment' },
      { left: 'work', right: 'in a team' },
      { left: 'need', right: 'several years of training' },
    ],
    explanation:
      'Kolokasi Unit 5A: be self-employed (bekerja mandiri/wirausaha), make important decisions, have a nice working environment, work in a team, dan need several years of training.',
  },
  {
    id: 'english-089',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan setiap kalimat modal aturan kerja (Unit 5A) dengan maknanya.',
    prompt: 'Bedakan arti kewajiban, larangan, izin, dan ketiadaan kewajiban:',
    pairs: [
      { left: 'You must wear safety boots here.', right: 'It is a strict rule (obligatory).' },
      { left: 'You mustn\'t smoke near the entrance.', right: 'It is prohibited (not allowed).' },
      { left: 'You don\'t have to work on Sundays.', right: 'It is not necessary (optional).' },
      { left: 'You can take a break at 10:30.', right: 'It is allowed (permitted).' },
    ],
    explanation:
      'Ringkasan modal Unit 5A: must = wajib; mustn\'t = dilarang; don\'t have to = tidak wajib/opsional; can = diperbolehkan.',
  },
  {
    id: 'english-090',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'matching',
    difficulty: 'sedang',
    instruction: 'Pasangkan ungkapan Unit 5C dengan kategorinya (Offer / Suggestion) dan struktur lanjutan yang benar.',
    prompt: 'Cocokkan ekspresi tawaran dan saran berikut:',
    pairs: [
      { left: 'Do you want me to ...', right: 'Offer (+ infinitive without to)' },
      { left: 'Shall I ...', right: 'Offer (+ infinitive without to)' },
      { left: 'How about ...', right: 'Suggestion (+ -ing form)' },
      { left: 'Maybe you should ...', right: 'Suggestion (+ infinitive without to)' },
    ],
    explanation:
      'Dalam Unit 5C: "Do you want me to...?" dan "Shall I...?" adalah tawaran bantuan; "How about + -ing?" dan "Maybe you should + verb base" adalah saran.',
  },
  {
    id: 'english-091',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'matching',
    difficulty: 'sulit',
    instruction: 'Pasangkan frasa Wordpower "job" dan "work" di kolom kiri dengan maknanya di kolom kanan.',
    prompt: 'Cocokkan penggunaan kata "job" dan "work" berikut:',
    pairs: [
      { left: 'Becoming a surgeon is hard work.', right: 'requires a lot of effort' },
      { left: 'I usually leave work at 5:30 p.m.', right: 'finish at my workplace and go home' },
      { left: 'Did your plan work?', right: 'be successful / effective' },
      { left: 'Can you work out this total?', right: 'calculate or find the answer' },
    ],
    explanation:
      'Wordpower "job" dan "work" Unit 5: "hard work" = kerja keras/butuh banyak usaha; "leave work" = pulang kerja; "work" = berhasil/berfungsi; "work out" = menghitung/memecahkan.',
  },

  // --- ORDERING (5 soal) ---
  {
    id: 'english-092',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'ordering',
    difficulty: 'mudah',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat tanya yang benar tentang aturan kerja.',
    prompt: 'Susunlah pertanyaan wawancara tentang seragam kerja:',
    items: ['Do you', 'have to', 'wear', 'a uniform', 'at work?'],
    explanation:
      'Pertanyaan dengan "have to" selalu diawali "Do/Does + subject + have to + verb base": "Do you have to wear a uniform at work?"',
  },
  {
    id: 'english-093',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat larangan yang benar menggunakan "mustn\'t".',
    prompt: 'Susunlah aturan keselamatan di laboratorium:',
    items: ['Employees', 'mustn\'t', 'use', 'mobile phones', 'inside the laboratory.'],
    explanation:
      'Modal "mustn\'t" langsung diikuti kata kerja dasar tanpa "to": "Employees mustn\'t use mobile phones inside the laboratory."',
  },
  {
    id: 'english-094',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'ordering',
    difficulty: 'sulit',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat prediksi negatif yang alami dengan "don\'t think".',
    prompt: 'Susunlah kalimat tentang kemungkinan hasil wawancara kerja:',
    items: ['I don\'t think', 'I\'ll', 'get', 'the manager\'s', 'job.'],
    explanation:
      'Pola alami Unit 5B untuk prediksi negatif: "I don\'t think I\'ll + verb base" ("I don\'t think I\'ll get the manager\'s job.").',
  },
  {
    id: 'english-095',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah giliran percakapan di kantor tentang menawarkan bantuan dan memberi saran (Unit 5C).',
    prompt: 'Urutkan dialog antara Raka dan Dewi berikut ini:',
    items: [
      'Raka: Oh no, this spreadsheet keeps crashing and the report is due at 3!',
      'Dewi: Would you like me to look at the file on my laptop?',
      'Raka: Yes, please! That would be really helpful.',
      'Dewi: No problem. Also, why don\'t you save a backup copy first?',
      'Raka: Good idea—I\'ll do that right now.',
    ],
    explanation:
      'Alur dialog Unit 5C: menyatakan masalah -> memberi tawaran ("Would you like me to...?") -> menerima tawaran -> memberi saran tambahan ("why don\'t you...?") -> merespons saran.',
  },
  {
    id: 'english-096',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'ordering',
    difficulty: 'sedang',
    instruction: 'Susunlah potongan kata berikut menjadi kalimat saran menggunakan "Why don\'t you...".',
    prompt: 'Susunlah saran bagi rekan kerja yang sedang bingung:',
    items: ['Why don\'t you', 'ask', 'the designer', 'for some', 'new ideas?'],
    explanation:
      'Pola kalimat saran: "Why don\'t you + verb base ("ask") + object ("the designer for some new ideas?")".',
  },

  // --- TRUE-FALSE (4 soal) ---
  {
    id: 'english-097',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah kalimat berikut menggunakan kata "work" dan ungkapan profesi secara BENAR atau SALAH.',
    prompt: 'Periksalah ketepatan tata bahasa dan kosakata kalimat berikut (Unit 5A & Wordpower):',
    statement: 'My cousin is an IT worker, and he has a hard work every day.',
    correctAnswer: false,
    explanation:
      'Salah. Ada dua kesalahan menurut Empower B1 Unit 5: (1) gunakan "works in IT" bukan "is an IT worker"; (2) "work" bersifat uncountable sehingga tidak memakai "a" ("has hard work" atau "works hard").',
  },
  {
    id: 'english-098',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Tentukan apakah kalimat modal kemungkinan (Unit 5B) berikut BENAR atau SALAH.',
    prompt: 'Periksalah struktur kata kerja setelah "might" pada kalimat berikut:',
    statement: 'After graduating next year, Dina might to apply for a job as an accountant.',
    correctAnswer: false,
    explanation:
      'Salah. Modal verb "might" tidak pernah diikuti "to". Bentuk yang benar adalah "Dina might apply for a job as an accountant."',
  },
  {
    id: 'english-099',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'true-false',
    difficulty: 'sedang',
    instruction: 'Bacalah pengumuman aturan kerja berikut (Unit 5A), lalu tentukan apakah pernyataan di bawahnya BENAR atau SALAH.',
    prompt: 'Bacalah pengumuman untuk karyawan baru di sebuah toko buku:',
    visual: {
      kind: 'quote',
      label: 'Staff Notice — PageTurn Bookshop',
      text: 'Welcome to the team! All shop assistants must arrive 15 minutes before the shop opens. You don\'t have to wear a uniform, though smart casual clothes are expected. Please remember you mustn\'t use personal phones at the till while serving customers. You can take a 45-minute lunch break between 12:00 and 2:00 p.m.',
    },
    statement: 'Shop assistants are required to wear an official company uniform.',
    correctAnswer: false,
    explanation:
      'Salah. Pengumuman menyatakan "You don\'t have to wear a uniform" (tidak wajib memakai seragam, cukup pakaian smart casual).',
  },
  {
    id: 'english-100',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'true-false',
    difficulty: 'sulit',
    instruction: 'Bacalah paragraf tentang rencana karier berikut (Unit 5B), lalu tentukan apakah pernyataan di bawahnya BENAR atau SALAH.',
    prompt: 'Bacalah cerita singkat Adam mengenai masa depan kariernya:',
    visual: {
      kind: 'quote',
      label: 'Adam\'s Career Plans',
      text: 'I\'m finishing my engineering degree this July. I\'m sure I\'ll take a two-week holiday first because I\'m exhausted. After that, I might work for my uncle\'s building company for a few months, or I might move to Jakarta if I get a graduate job there. One thing is certain: I won\'t stop studying—I\'m going to take a project management course online.',
    },
    statement: 'Adam is 100% certain that he will move to Jakarta right after his degree.',
    correctAnswer: false,
    explanation:
      'Salah. Adam menggunakan "might" ("I might work for my uncle\'s building company ... or I might move to Jakarta"), yang menunjukkan ia baru sekitar 50% yakin dan belum pasti.',
  },
];
