import type { CourseId, Question, QuizMode } from '../types/quiz';

export type AvatarId = 'knight' | 'mage' | 'scholar' | 'alchemist' | 'explorer';

export interface CourseThemeMeta {
  courseId: CourseId;
  cardTitle: string;
  cardSubtitle: string;
  tagline: string;
  accentHex: string;
  tintBg: string;
  tintText: string;
  stageGlow: string;
  gradientFrom: string;
  gradientTo: string;
  artPath: string;
}

export const COURSE_THEMES: Record<CourseId, CourseThemeMeta> = {
  ekonomi: {
    courseId: 'ekonomi',
    cardTitle: 'Ekonomi',
    cardSubtitle: 'Makroekonomi',
    tagline: 'Pendapatan Nasional, 2 Sektor, Fiskal 3 Sektor, dan Ekonomi Terbuka',
    accentHex: '#9353F8',
    tintBg: 'rgba(147, 83, 248, 0.18)',
    tintText: '#DDD6FE',
    stageGlow: 'rgba(147, 83, 248, 0.14)',
    gradientFrom: '#7E3AF2',
    gradientTo: '#4C1D95',
    artPath: '/art/ekonomi.jpg',
  },
  akuntansi: {
    courseId: 'akuntansi',
    cardTitle: 'Akuntansi',
    cardSubtitle: 'Akuntansi Dasar',
    tagline: 'Perusahaan Dagang, Jurnal Khusus, Aset Tetap, Piutang, dan Rekonsiliasi Bank',
    accentHex: '#FF6B81',
    tintBg: 'rgba(255, 107, 129, 0.18)',
    tintText: '#FECDD3',
    stageGlow: 'rgba(255, 107, 129, 0.14)',
    gradientFrom: '#E11D48',
    gradientTo: '#9F1239',
    artPath: '/art/akuntansi.jpg',
  },
  dti: {
    courseId: 'dti',
    cardTitle: 'Dasar TI',
    cardSubtitle: 'Teknologi Informasi',
    tagline: 'Arsitektur Komputer, Sistem Bilangan, OS & Jaringan, Keamanan, dan Big Data',
    accentHex: '#06B6D4',
    tintBg: 'rgba(6, 182, 212, 0.18)',
    tintText: '#A5F3FC',
    stageGlow: 'rgba(6, 182, 212, 0.13)',
    gradientFrom: '#0891B2',
    gradientTo: '#1E3A8A',
    artPath: '/art/dti.jpg',
  },
  matpem: {
    courseId: 'matpem',
    cardTitle: 'Mat. Pemrograman',
    cardSubtitle: 'Logika dan Himpunan',
    tagline: 'Proposisi, Hukum Logika, Aljabar Boolean, Kuantor, Himpunan, Relasi, dan Fungsi',
    accentHex: '#2BD2FF',
    tintBg: 'rgba(43, 210, 255, 0.16)',
    tintText: '#BAE6FD',
    stageGlow: 'rgba(43, 210, 255, 0.12)',
    gradientFrom: '#0284C7',
    gradientTo: '#1E40AF',
    artPath: '/art/matpem.jpg',
  },
  sim: {
    courseId: 'sim',
    cardTitle: 'SIM',
    cardSubtitle: 'Manajemen SI',
    tagline: 'Bisnis Global, Etika SI, Infrastruktur TI, Basis Data & BI, serta E-Commerce',
    accentHex: '#EC4899',
    tintBg: 'rgba(236, 72, 153, 0.18)',
    tintText: '#FBCFE8',
    stageGlow: 'rgba(219, 39, 119, 0.13)',
    gradientFrom: '#BE185D',
    gradientTo: '#581C87',
    artPath: '/art/sim.jpg',
  },
  pancasila: {
    courseId: 'pancasila',
    cardTitle: 'Pancasila',
    cardSubtitle: 'Etika dan Filsafat',
    tagline: 'Landasan & Tujuan Pendidikan, Sistem Etika & Politik, serta Sistem Filsafat',
    accentHex: '#F97316',
    tintBg: 'rgba(249, 115, 22, 0.18)',
    tintText: '#FED7AA',
    stageGlow: 'rgba(234, 88, 12, 0.13)',
    gradientFrom: '#C2410C',
    gradientTo: '#7C2D12',
    artPath: '/art/pancasila.jpg',
  },
  agama: {
    courseId: 'agama',
    cardTitle: 'Agama Islam',
    cardSubtitle: 'BAB I sampai IV',
    tagline: 'Mengenal Tuhan, Peranan IMTAQ, Hakikat Manusia, dan Hukum Islam',
    accentHex: '#38E4B0',
    tintBg: 'rgba(56, 228, 176, 0.16)',
    tintText: '#A7F3D0',
    stageGlow: 'rgba(16, 185, 129, 0.13)',
    gradientFrom: '#059669',
    gradientTo: '#065F46',
    artPath: '/art/agama.jpg',
  },
  english: {
    courseId: 'english',
    cardTitle: 'General English',
    cardSubtitle: 'Empower B1 Unit 3 sampai 5',
    tagline: 'Unit 3 Money, Unit 4 Social Life, dan Unit 5 Work (Grammar dan Vocabulary)',
    accentHex: '#4A7CFF',
    tintBg: 'rgba(74, 124, 255, 0.18)',
    tintText: '#BFDBFE',
    stageGlow: 'rgba(59, 130, 246, 0.14)',
    gradientFrom: '#2563EB',
    gradientTo: '#1E3A8A',
    artPath: '/art/english.jpg',
  },
};

export const DECK_ORDER: CourseId[] = [
  'ekonomi',
  'akuntansi',
  'dti',
  'matpem',
  'sim',
  'pancasila',
  'agama',
  'english',
];

export const ALL_COURSE_IDS: CourseId[] = [
  'agama',
  'akuntansi',
  'dti',
  'ekonomi',
  'english',
  'matpem',
  'pancasila',
  'sim',
];

/**
 * Skema profil tersimpan (tetap menyimpan field lama untuk kompatibilitas
 * tabel user_profiles Supabase tanpa menampilkan elemen game/koin di UI).
 */
export interface GameProfileState {
  playerName: string;
  avatar: AvatarId;
  xp: number;
  coins: number;
  bestCombo: number;
  soundEnabled: boolean;
  unlockedAchievements: string[];
  dailyStreak: number;
  lastStudyDate: string | null;
  dailyDate: string;
  dailyAnswered: number;
  dailyCorrect: number;
  dailySessions: number;
  dailyCoursesPlayed: CourseId[];
  claimedQuestIds: string[];
  powerUpsUsed: number;
  questsClaimedTotal: number;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function syncDailyWindow(profile: GameProfileState): GameProfileState {
  const today = getLocalDateKey();
  if (profile.dailyDate === today) return profile;
  return {
    ...profile,
    dailyDate: today,
    dailyAnswered: 0,
    dailyCorrect: 0,
    dailySessions: 0,
    dailyCoursesPlayed: [],
    claimedQuestIds: [],
  };
}

/** Buat petunjuk konsep aman tanpa memotong blok KaTeX dan tanpa membocorkan huruf opsi. */
export function buildConceptHint(question: Question): string {
  const raw = question.explanation.trim();
  const masked = raw.replace(/\bopsi\s+[A-E]\b/gi, 'opsi yang sesuai');
  const firstPeriodIdx = masked.search(/\.(?=\s+[A-Z0-9])/);
  let snippet = firstPeriodIdx > 18 && firstPeriodIdx < 160 ? masked.slice(0, firstPeriodIdx + 1) : masked;

  if (snippet.length > 175) {
    snippet = snippet.slice(0, 172);
    const lastSpace = snippet.lastIndexOf(' ');
    if (lastSpace > 80) snippet = snippet.slice(0, lastSpace);
    snippet = `${snippet}...`;
  }

  // Pastikan delimiter $ tidak terpotong ganjil saat pemotongan kalimat.
  const dollarCount = (snippet.match(/\$/g) ?? []).length;
  if (dollarCount % 2 !== 0) {
    const lastDollar = snippet.lastIndexOf('$');
    if (lastDollar > 0) {
      snippet = `${snippet.slice(0, lastDollar).trim()}...`;
    }
  }

  return `Fokus materi: ${question.topic}. ${snippet}`;
}

export interface CompanionVisualState {
  mood: 'focus' | 'correct' | 'retry';
  artPath: string;
  badgeLabel: string;
  message: string;
}

export function getCompanionState(params: {
  mode: QuizMode;
  isChecked: boolean;
  isCorrect: boolean | undefined;
  currentIndex: number;
  total: number;
}): CompanionVisualState {
  const { mode, isChecked, isCorrect, currentIndex, total } = params;

  if (mode === 'exam') {
    if (currentIndex === Math.floor(total / 2)) {
      return {
        mood: 'focus',
        artPath: '/art/companion-focus.jpg',
        badgeLabel: 'Simulasi Ujian',
        message: 'Setengah sesi sudah terlewati. Periksa kembali soal bertanda ragu sebelum mengirim jawaban.',
      };
    }
    return {
      mood: 'focus',
      artPath: '/art/companion-focus.jpg',
      badgeLabel: 'Mode Ujian',
      message: 'Kerjakan dengan tenang. Jawaban dikunci dan dinilai serentak setelah sesi berakhir.',
    };
  }

  if (isChecked) {
    if (isCorrect) {
      return {
        mood: 'correct',
        artPath: '/art/companion-correct.jpg',
        badgeLabel: 'Jawaban Tepat',
        message: 'Tepat sekali. Pelajari ringkasan pembahasan di bawah lalu lanjut ke soal berikutnya.',
      };
    }

    return {
      mood: 'retry',
      artPath: '/art/companion-retry.jpg',
      badgeLabel: 'Evaluasi Konsep',
      message: 'Belum tepat, tidak masalah. Cermati pembahasan singkat di bawah agar konsepnya lebih kuat.',
    };
  }

  if (currentIndex === Math.floor(total / 2)) {
    return {
      mood: 'focus',
      artPath: '/art/companion-focus.jpg',
      badgeLabel: `Soal ${currentIndex + 1} dari ${total}`,
      message: `Setengah sesi sudah terlewati, tersisa ${total - currentIndex} soal lagi.`,
    };
  }

  return {
    mood: 'focus',
    artPath: '/art/companion-focus.jpg',
    badgeLabel: 'Pendamping Belajar',
    message: 'Baca instruksi dengan saksama. Semua bantuan belajar tersedia gratis di panel ini.',
  };
}
