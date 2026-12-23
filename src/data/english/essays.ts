import type { EssayQuestion, SolvedExample } from '../../types/quiz';

export const englishEssayQuestions: EssayQuestion[] = [
  // =========================================================================
  // Unit 3: Money (3 soal)
  // =========================================================================
  {
    id: 'english-e-01',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 35,
    instruction:
      'Tulislah satu paragraf pendek dalam bahasa Inggris (4-6 kalimat) tentang kebiasaan menabung dan satu pengalaman berbelanja. Gunakan minimal satu kalimat Present Perfect (have/has + V3) dengan ever/already/yet/just dan minimal satu kalimat Past Simple dengan keterangan waktu lampau yang spesifik.',
    prompt:
      'Ceritakan barang apa yang sedang kamu tabung (save up for), apakah kamu sudah pernah membelinya atau belum, dan ceritakan satu pengalaman membeli sesuatu yang kamu sukai tahun lalu atau bulan lalu.',
    placeholder: 'Write your short English paragraph here...',
    modelAnswer:
      'I have always tried to be careful with my money, and right now I am saving up for a new laptop. I have already saved half of the price, but I have not bought it yet because I want to wait for a big sale. Last month, I went to a weekend market and bought a second-hand jacket for a very good price. I have worn it twice since then, and I still love it.',
    rubric: [
      {
        id: 'r1',
        label: 'Menggunakan Present Perfect secara tepat (have/has + V3 dengan already/yet/just/ever)',
        weight: 35,
        keywords: ['have', 'has', 'already', 'yet', 'just', 'ever', 'saved', 'bought'],
      },
      {
        id: 'r2',
        label: 'Menggunakan Past Simple dengan keterangan waktu lampau yang spesifik',
        weight: 35,
        keywords: ['last', 'ago', 'yesterday', 'went', 'bought', 'paid', 'spent'],
      },
      {
        id: 'r3',
        label: 'Memakai kosakata uang/belanja Unit 3 secara alami dan runtut',
        weight: 30,
        keywords: ['money', 'saving', 'save', 'price', 'sale', 'afford', 'twice'],
      },
    ],
    explanation:
      'Present Perfect dipakai untuk pengalaman umum atau hal yang belum/sudah selesai sampai sekarang ("I have already saved...", "I have not bought it yet"). Ketika beralih ke waktu lampau yang jelas ("Last month"), gunakan Past Simple ("I went... and bought...").',
  },
  {
    id: 'english-e-02',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 35,
    instruction:
      'Tulislah paragraf bahasa Inggris (4-6 kalimat) yang membandingkan pengalaman meminjam uang (borrow from) dan meminjamkan uang (lend to) serta bagaimana kamu mengembalikannya (pay back). Sertakan minimal satu kolokasi make/do/give dari Unit 3.',
    prompt:
      'Jelaskan satu situasi ketika kamu meminjam atau meminjamkan uang kepada teman atau anggota keluarga. Gunakan bentuk lampau dan Present Perfect secara tepat, serta gunakan salah satu frasa seperti "do volunteer work", "give someone a lift", atau "make someone smile".',
    placeholder: 'Write your paragraph in English using borrow/lend and pay back...',
    modelAnswer:
      'Two months ago, I forgot my wallet at home, so I had to borrow some money from my sister to pay for lunch. She lent it to me gladly because she knew I would return it soon. I have already paid her back, and I also bought her a cup of coffee to make her smile. On weekends, I sometimes do volunteer work at a charity shop, so I appreciate people who help each other.',
    rubric: [
      {
        id: 'r1',
        label: 'Membedakan penggunaan borrow (from) dan lend (to) dengan benar',
        weight: 35,
        keywords: ['borrow', 'borrowed', 'from', 'lend', 'lent', 'to'],
      },
      {
        id: 'r2',
        label: 'Menggunakan frasa pay back dan struktur tense yang akurat',
        weight: 35,
        keywords: ['pay', 'paid', 'back', 'have', 'already', 'ago', 'last'],
      },
      {
        id: 'r3',
        label: 'Menyertakan kolokasi make/do/give dari Unit 3 dengan tepat',
        weight: 30,
        keywords: ['make', 'smile', 'do', 'volunteer', 'work', 'give', 'gave', 'lift'],
      },
    ],
    explanation:
      'Perhatikan arah pinjaman: "borrow something from someone" (meminjam) vs "lend something to someone" (meminjamkan). Pastikan juga memakai kolokasi baku seperti "make someone smile", "do volunteer work", atau "give someone a lift".',
  },
  {
    id: 'english-e-03',
    courseId: 'english',
    topic: 'Unit 3: Money',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 35,
    instruction:
      'Tulislah email atau pesan singkat dalam bahasa Inggris (5-7 kalimat) kepada teman tentang rencana belanja atau hadiah yang baru saja berubah. Sertakan penggunaan been/gone, Present Perfect dengan just atau yet, dan frasa perubahan keputusan "on second thoughts".',
    prompt:
      'Beri tahu temanmu bahwa seorang anggota keluarga sedang pergi ke mal atau bank (has gone to), ceritakan barang yang tadinya ingin kamu beli namun berubah pikiran (on second thoughts), dan sebutkan apakah kamu sudah membayarnya atau belum.',
    placeholder: 'Hi ..., I have just...',
    modelAnswer:
      'Hi Maya, I have just checked the prices online for the birthday present we talked about. My brother has gone to the shopping centre right now, so I asked him to look at a blue jacket for me. At first, I wanted to buy the expensive coat, but on second thoughts, I think I will get the simpler jumper instead because it is cheaper. Have you ever bought something online and changed your mind? I have not ordered it yet, so tell me what you think tonight!',
    rubric: [
      {
        id: 'r1',
        label: 'Menggunakan has/have gone (atau been) sesuai makna dengan benar',
        weight: 30,
        keywords: ['gone', 'been', 'has', 'have', 'to', 'shop', 'bank', 'centre'],
      },
      {
        id: 'r2',
        label: 'Memakai Present Perfect dengan just/yet/ever secara tepat',
        weight: 35,
        keywords: ['just', 'yet', 'ever', 'already', 'ordered', 'checked', 'bought'],
      },
      {
        id: 'r3',
        label: 'Menyertakan ungkapan perubahan keputusan "on second thoughts" dalam format pesan alami',
        weight: 35,
        keywords: ['on second thoughts', 'instead', 'actually', 'hi', 'think', 'price'],
      },
    ],
    explanation:
      'Gunakan "has gone to" untuk orang yang sedang berada di tempat tujuan dan belum kembali. Frasa Everyday English Unit 3C "on second thoughts" membuat pergantian keputusan belanja terdengar alami.',
  },

  // =========================================================================
  // Unit 4: Social Life (3 soal)
  // =========================================================================
  {
    id: 'english-e-04',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 35,
    instruction:
      'Tulislah balasan email undangan tidak resmi dalam bahasa Inggris (5-6 kalimat) sesuai pola Unit 4D. Kamu boleh menerima atau menolak secara sopan, tetapi wajib memakai Present Continuous untuk jadwal tetap (fixed arrangement) dan "be going to" untuk rencana pribadi.',
    prompt:
      'Temanmu, Sam, mengundangmu ke pesta makan malam Sabtu malam pukul 19.00. Balas email Sam dengan ucapan terima kasih, sampaikan apakah kamu bisa datang beserta alasannya (pakai Present Continuous), dan sebutkan satu niat/rencana pribadimu (pakai going to).',
    placeholder: 'Hi Sam, thanks for the invite!...',
    modelAnswer:
      'Hi Sam, thanks so much for the invite! I would love to come to your dinner party, and I am really looking forward to seeing everyone. I am meeting my cousin for lunch on Saturday afternoon, but I am free in the evening, so I can definitely make it at 7 p.m. I am going to bring a homemade cake and some juice for the table. Let me know if you need anything else. See you soon!',
    rubric: [
      {
        id: 'r1',
        label: 'Format email balasan ramah (sapaan, terima kasih atas undangan, penutup)',
        weight: 30,
        keywords: ['hi', 'thanks', 'invite', 'invitation', 'love', 'see you', 'sorry'],
      },
      {
        id: 'r2',
        label: 'Menggunakan Present Continuous untuk jadwal tetap (fixed arrangement)',
        weight: 35,
        keywords: ['am meeting', 'am visiting', 'am having', 'am working', 'saturday', 'evening'],
      },
      {
        id: 'r3',
        label: 'Menggunakan be going to untuk niat/rencana pribadi',
        weight: 35,
        keywords: ['going to', 'bring', 'buy', 'make', 'cook', 'wear'],
      },
    ],
    explanation:
      'Email balasan undangan (Unit 4D) dibuka dengan terima kasih ("Thanks for the invite!"). Gunakan Present Continuous untuk jadwal yang sudah pasti bersama orang lain, dan "be going to" untuk niat pribadi.',
  },
  {
    id: 'english-e-05',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 35,
    instruction:
      'Tulislah satu paragraf atau dialog singkat dalam bahasa Inggris (5-6 kalimat) tentang rencana kumpul bersama teman. Wajib memakai keempat bentuk future Unit 4: Present Continuous, be going to, will (tawaran atau janji), dan Shall we (saran).',
    prompt:
      'Deskripsikan rencana akhir pekan bersama dua temanmu: sebutkan waktu dan tempat yang sudah disepakati, niat pribadimu sebelum pergi, satu tawaran atau janji memakai will/won\'t, dan satu saran kegiatan memakai Shall we.',
    placeholder: 'Write your short paragraph or dialogue using all four future forms...',
    modelAnswer:
      'This Sunday, my friends and I are meeting at the new Thai cafe at 5 p.m. because we already reserved a table. Before that, I am going to wash my jacket and finish my homework early. I promised them that I will not be late, and I will bring my camera so we can take photos. After dinner, shall we go for a walk in the park nearby? I think it will be a relaxing evening.',
    rubric: [
      {
        id: 'r1',
        label: 'Menggunakan Present Continuous untuk jadwal tetap bersama orang lain',
        weight: 25,
        keywords: ['are meeting', 'am meeting', 'are having', 'are going', 'sunday', 'saturday', 'friday'],
      },
      {
        id: 'r2',
        label: 'Menggunakan be going to untuk niat pribadi',
        weight: 25,
        keywords: ['going to', 'am going', 'is going', 'are going', 'plan', 'before'],
      },
      {
        id: 'r3',
        label: 'Menggunakan will atau won\'t untuk janji/tawaran/keputusan spontan',
        weight: 25,
        keywords: ['will', 'won\'t', 'promise', 'bring', 'help', 'late'],
      },
      {
        id: 'r4',
        label: 'Menggunakan Shall we untuk memberi saran kegiatan bersama',
        weight: 25,
        keywords: ['shall we', 'shall i', 'walk', 'cafe', 'dinner', 'cinema'],
      },
    ],
    explanation:
      'Ringkasan empat bentuk future Unit 4: Present Continuous = jadwal tetap bersama; be going to = niat pribadi; will/won\'t = tawaran, janji, atau keputusan spontan; Shall we = saran kegiatan bersama.',
  },
  {
    id: 'english-e-06',
    courseId: 'english',
    topic: 'Unit 4: Social Life',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 35,
    instruction:
      'Tulislah paragraf bahasa Inggris (5-6 kalimat) tentang persiapan menghadiri acara spesial (seperti pernikahan atau wisuda). Gunakan minimal tiga kosakata pakaian/aksesori Unit 4A dan minimal dua frasa Wordpower "look" (misalnya look forward to + -ing, look for, look after, look my best).',
    prompt:
      'Ceritakan pakaian dan aksesori apa yang akan kamu kenakan agar tampil maksimal (look my best), persiapan apa yang kamu lakukan sebelumnya, dan siapa atau acara apa yang sangat kamu nantikan.',
    placeholder: 'Describe your outfit and preparations for a special event...',
    modelAnswer:
      'Next Saturday, I am attending my cousin\'s wedding, and I want to look my best. Yesterday, I went to the mall to look for a smart dark suit and a silk tie, and I finally found a comfortable pair of flat shoes. My sister is going to wear a long dress with gold earrings and a small handbag. Before the ceremony, I am going to the hairdresser\'s for a quick trim. We are all really looking forward to celebrating with the whole family.',
    rubric: [
      {
        id: 'r1',
        label: 'Memakai kosakata pakaian atau aksesori Unit 4A secara tepat (min. 3 item)',
        weight: 35,
        keywords: ['suit', 'tie', 'dress', 'shoes', 'scarf', 'earrings', 'jacket', 'belt'],
      },
      {
        id: 'r2',
        label: 'Menggunakan minimal dua frasa Wordpower "look" dengan tata bahasa benar',
        weight: 40,
        keywords: ['look forward', 'looking forward', 'look for', 'look after', 'look my best', 'look up'],
      },
      {
        id: 'r3',
        label: 'Struktur paragraf runtut tentang persiapan acara (mis. hairdresser\'s, outfit)',
        weight: 25,
        keywords: ['wedding', 'party', 'graduation', 'hairdresser', 'outfit', 'wear', 'celebrating'],
      },
    ],
    explanation:
      'Ingat pola penting Wordpower Unit 4: setelah "look forward to", kata kerja harus berbentuk -ing ("looking forward to celebrating"). Padukan dengan kosakata pakaian seperti suit, tie, flat shoes, dress, dan earrings.',
  },

  // =========================================================================
  // Unit 5: Work (4 soal)
  // =========================================================================
  {
    id: 'english-e-07',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 35,
    instruction:
      'Tulislah pengumuman aturan tempat kerja (staff notice) singkat dalam bahasa Inggris (5-6 kalimat) untuk karyawan baru. Wajib memakai must, mustn\'t, don\'t have to, dan can secara tepat sesuai perbedaan maknanya di Unit 5A.',
    prompt:
      'Buatlah pengumuman untuk tim baru di sebuah kafe atau kantor modern yang menjelaskan: (1) satu hal wajib (must), (2) satu hal yang dilarang keras (mustn\'t), (3) satu hal yang tidak wajib/opsional (don\'t have to), dan (4) satu hal yang diperbolehkan (can).',
    placeholder: 'Welcome to the team! Here are a few workplace rules...',
    modelAnswer:
      'Welcome to our team! To keep the workplace safe and friendly, please follow these simple rules. All employees must arrive ten minutes before their shift starts and wear their name badge. You mustn\'t share customer passwords or use your personal phone while serving guests. You don\'t have to wear a formal suit on Fridays because smart casual clothes are fine. Finally, you can take a 45-minute lunch break between 12 and 2 p.m. in the staff room.',
    rubric: [
      {
        id: 'r1',
        label: 'Menggunakan must untuk aturan wajib dengan kata kerja dasar',
        weight: 25,
        keywords: ['must', 'have to', 'arrive', 'wear', 'sign', 'follow'],
      },
      {
        id: 'r2',
        label: 'Menggunakan mustn\'t secara tepat untuk larangan keras',
        weight: 25,
        keywords: ['mustn\'t', 'must not', 'share', 'smoke', 'use', 'phone'],
      },
      {
        id: 'r3',
        label: 'Menggunakan don\'t have to secara tepat untuk hal yang tidak wajib',
        weight: 25,
        keywords: ['don\'t have to', 'do not have to', 'uniform', 'suit', 'lunch', 'optional'],
      },
      {
        id: 'r4',
        label: 'Menggunakan can untuk izin/kebebasan dan konteks tempat kerja jelas',
        weight: 25,
        keywords: ['can', 'break', 'room', 'employees', 'staff', 'team'],
      },
    ],
    explanation:
      'Hati-hati membedakan "mustn\'t" (dilarang keras) dan "don\'t have to" (tidak wajib/opsional). Pastikan seluruh modal langsung diikuti kata kerja dasar tanpa "to".',
  },
  {
    id: 'english-e-08',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 35,
    instruction:
      'Tulislah satu paragraf bahasa Inggris (5-6 kalimat) tentang pekerjaan impian atau bidang karier yang kamu minati. Gunakan kosakata profesi Unit 5 secara alami (mis. work in IT, architect, accountant, journalist), kolokasi kerja (work long hours, work in a team, deal with, earn a good salary), dan bedakan penggunaan kata "job" (countable) dan "work" (uncountable).',
    prompt:
      'Jelaskan pekerjaan apa yang ingin kamu lakukan, kualifikasi apa yang dibutuhkan, serta keuntungan dan tantangannya dengan memakai kata "job" dan "work" secara tepat.',
    placeholder: 'In the future, I would like to...',
    modelAnswer:
      'In the future, I would like to work in IT as a computer programmer because I enjoy solving technical problems. Getting a good job in this field takes hard work, and you usually need a university degree and strong qualifications. Programmers sometimes work long hours and have to deal with tight deadlines, especially before a big launch. However, I like working in a team and creating useful apps for people. If I gain enough experience, I can earn a good salary and have a nice working environment.',
    rubric: [
      {
        id: 'r1',
        label: 'Menyebutkan profesi/bidang kerja secara alami (mis. work in IT, architect, accountant)',
        weight: 30,
        keywords: ['work in it', 'programmer', 'architect', 'accountant', 'lawyer', 'journalist', 'designer'],
      },
      {
        id: 'r2',
        label: 'Memakai kolokasi dunia kerja Unit 5A dengan tepat (min. 2 frasa)',
        weight: 35,
        keywords: ['hours', 'team', 'deal with', 'salary', 'degree', 'qualifications', 'environment'],
      },
      {
        id: 'r3',
        label: 'Membedakan kata job (countable) dan work (uncountable) dengan benar',
        weight: 35,
        keywords: ['a good job', 'job', 'hard work', 'work', 'a lot of work'],
      },
    ],
    explanation:
      'Menurut Empower B1 Unit 5, gunakan "work in IT" (bukan "IT worker"). Ingat pula bahwa "job" dapat dihitung ("a good job"), sedangkan "work" untuk usaha atau aktivitas kerja bersifat uncountable ("hard work", tanpa "a").',
  },
  {
    id: 'english-e-09',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'essay',
    difficulty: 'sedang',
    minWords: 35,
    instruction:
      'Tulislah paragraf prediksi karier 1-2 tahun ke depan dalam bahasa Inggris (5-6 kalimat). Gunakan "might" atau "might not" (tanpa "to") untuk rencana yang belum pasti (~50%), pola negatif alami "I don\'t think I\'ll...", dan satu rencana yang sudah pasti ("I\'m sure I\'ll..." atau "I\'m going to...").',
    prompt:
      'Ceritakan apa yang pasti akan kamu lakukan setelah lulus atau menyelesaikan kelas ini, pilihan pekerjaan atau kota yang mungkin kamu coba (might), dan hal yang menurutmu tidak akan terjadi dalam waktu dekat.',
    placeholder: 'After I finish my studies, I am sure I will...',
    modelAnswer:
      'After I finish my studies next year, I am sure I will take a short holiday to rest and visit my grandparents. After that, I might apply for a job as a junior accountant in Jakarta, or I might not move away yet if I find a good opportunity in my hometown. I don\'t think I will start my own business right away because I still need more experience. However, I am going to take an online English course to improve my communication skills.',
    rubric: [
      {
        id: 'r1',
        label: 'Menggunakan might atau might not + verb base (tanpa "to")',
        weight: 35,
        keywords: ['might', 'might not', 'may', 'apply', 'move', 'stay', 'work'],
      },
      {
        id: 'r2',
        label: 'Menggunakan pola prediksi negatif alami "I don\'t think I\'ll..."',
        weight: 35,
        keywords: ['don\'t think', 'will', 'won\'t', 'i\'ll', 'right away', 'start'],
      },
      {
        id: 'r3',
        label: 'Menyatakan rencana pasti dengan "I\'m sure I\'ll..." atau "going to"',
        weight: 30,
        keywords: ['sure', 'going to', 'finish', 'studies', 'course', 'holiday'],
      },
    ],
    explanation:
      'Modal "might" dan "might not" menyatakan kemungkinan yang belum pasti (~50%) dan tidak pernah diikuti "to". Untuk menyangkal opini masa depan, bentuk alami Unit 5B adalah "I don\'t think I\'ll..." (bukan "I think I won\'t...").',
  },
  {
    id: 'english-e-10',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'essay',
    difficulty: 'sulit',
    minWords: 35,
    instruction:
      'Tulislah pesan singkat dalam bahasa Inggris (5-6 kalimat) kepada rekan kerja yang sedang kewalahan dengan tenggat waktu laporan. Sertakan minimal satu tawaran bantuan sopan ("Would you like me to..." atau "Shall I..."), dua ungkapan saran ("How about + -ing", "Why don\'t you...", atau "Maybe you should..."), serta satu frasa Wordpower "work" (mis. "work out" atau "at work").',
    prompt:
      'Rekan kerjamu, Raka, kesulitan menghitung angka pajak pada spreadsheet sebelum rapat pukul 15.00. Tawarkan bantuan langsung dan berikan dua saran praktis agar ia selesai tepat waktu.',
    placeholder: 'Hi Raka, I saw you are still busy at work...',
    modelAnswer:
      'Hi Raka, I noticed you look stressed at work because of the afternoon deadline. Would you like me to check the spreadsheet formulas on my laptop while you prepare the slides? I can also help you work out the total tax figures so we do not miss any mistakes. How about taking a quick five-minute break first to clear your head? Also, why don\'t you save a backup copy before sending the report to the manager?',
    rubric: [
      {
        id: 'r1',
        label: 'Menyertakan tawaran bantuan sopan (Would you like me to / Shall I / Do you want me to)',
        weight: 30,
        keywords: ['would you like me to', 'shall i', 'do you want me to', 'help', 'check'],
      },
      {
        id: 'r2',
        label: 'Menyertakan dua ungkapan saran dengan struktur kata kerja yang tepat',
        weight: 40,
        keywords: ['how about', 'why don\'t you', 'maybe you should', 'you could', 'break', 'save'],
      },
      {
        id: 'r3',
        label: 'Menggunakan frasa Wordpower "work" (work out / at work / leave work) dalam konteks kantor',
        weight: 30,
        keywords: ['work out', 'at work', 'leave work', 'deadline', 'report', 'manager'],
      },
    ],
    explanation:
      'Perhatikan perbedaan struktur setelah ungkapan saran Unit 5C: "How about + V-ing" ("How about taking..."), sedangkan "Why don\'t you..." dan "Maybe you should..." diikuti kata kerja dasar. Frasa "work out" berarti menghitung atau memecahkan masalah.',
  },
];

export const englishEssayExample: SolvedExample = {
  type: 'essay',
  note: 'Untuk soal esai General English, pastikan struktur grammar target muncul secara alami dalam kalimat lengkap berbahasa Inggris, bukan sekadar daftar kata.',
  question: {
    id: 'english-ex-06',
    courseId: 'english',
    topic: 'Unit 5: Work',
    type: 'essay',
    difficulty: 'mudah',
    minWords: 35,
    instruction:
      'Tulislah pengumuman singkat dalam bahasa Inggris (4-5 kalimat) mengenai aturan bagi peserta magang baru menggunakan must, mustn\'t, don\'t have to, dan can.',
    prompt:
      'Jelaskan aturan jam datang, kerahasiaan kata sandi, aturan pakaian kasual, dan jam istirahat siang di kantor tempat magang.',
    placeholder: 'Welcome interns! Please read these office rules...',
    modelAnswer:
      'Welcome to our office! All interns must sign in at reception before 9 a.m. every morning. For security reasons, you mustn\'t share your office password with anyone outside the team. You don\'t have to bring a laptop because we provide a computer at every desk. During the day, you can take a lunch break at the canteen between 12 and 1 p.m.',
    rubric: [
      {
        id: 'r1',
        label: 'Memakai must dan mustn\'t secara tepat tanpa "to"',
        weight: 40,
        keywords: ['must', 'mustn\'t', 'must not', 'sign', 'password', 'share'],
      },
      {
        id: 'r2',
        label: 'Memakai don\'t have to untuk hal opsional (tidak wajib)',
        weight: 30,
        keywords: ['don\'t have to', 'do not have to', 'laptop', 'bring', 'uniform'],
      },
      {
        id: 'r3',
        label: 'Memakai can untuk izin dan menulis paragraf yang jelas',
        weight: 30,
        keywords: ['can', 'lunch', 'break', 'office', 'interns', 'desk'],
      },
    ],
    explanation:
      'Contoh jawaban memakai keempat modal Unit 5A dalam satu paragraf pengumuman kantor yang koheren: must (wajib), mustn\'t (dilarang), don\'t have to (tidak perlu), dan can (diperbolehkan).',
  },
};
