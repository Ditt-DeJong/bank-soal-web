import type { CourseId, Question } from '../types/quiz';

export interface CourseThemeMeta {
  courseId: CourseId;
  cardTitle: string;
  cardSubtitle: string;
  tagline: string;
  accentHex: string;
  pastelBg: string;
  pastelBorder: string;
  tintBg: string;
  tintText: string;
  artPath: string;
}

export const COURSE_THEMES: Record<CourseId, CourseThemeMeta> = {
  ekonomi: {
    courseId: 'ekonomi',
    cardTitle: 'Ekonomi',
    cardSubtitle: 'Makroekonomi',
    tagline: 'Pendapatan Nasional, 2 Sektor, Fiskal 3 Sektor, dan Ekonomi Terbuka',
    accentHex: '#7C3AED',
    pastelBg: '#F3EEFF',
    pastelBorder: '#D8C7FF',
    tintBg: '#EDE9FE',
    tintText: '#5B21B6',
    artPath: '/art/ekonomi.jpg',
  },
  akuntansi: {
    courseId: 'akuntansi',
    cardTitle: 'Akuntansi',
    cardSubtitle: 'Akuntansi Dasar',
    tagline: 'Perusahaan Dagang, Jurnal Khusus, Aset Tetap, Piutang, dan Rekonsiliasi Bank',
    accentHex: '#E11D48',
    pastelBg: '#FFF0F3',
    pastelBorder: '#FECDD3',
    tintBg: '#FFE4E6',
    tintText: '#9F1239',
    artPath: '/art/akuntansi.jpg',
  },
  dti: {
    courseId: 'dti',
    cardTitle: 'Dasar TI',
    cardSubtitle: 'Teknologi Informasi',
    tagline: 'Arsitektur Komputer, Sistem Bilangan, OS & Jaringan, Keamanan, dan Big Data',
    accentHex: '#0284C7',
    pastelBg: '#ECFAFF',
    pastelBorder: '#BAE6FD',
    tintBg: '#E0F2FE',
    tintText: '#075985',
    artPath: '/art/dti.jpg',
  },
  matpem: {
    courseId: 'matpem',
    cardTitle: 'Mat. Pemrograman',
    cardSubtitle: 'Logika dan Himpunan',
    tagline: 'Proposisi, Hukum Logika, Aljabar Boolean, Kuantor, Himpunan, Relasi, dan Fungsi',
    accentHex: '#1D4ED8',
    pastelBg: '#EEF4FF',
    pastelBorder: '#BFDBFE',
    tintBg: '#DBEAFE',
    tintText: '#1E40AF',
    artPath: '/art/matpem.jpg',
  },
  sim: {
    courseId: 'sim',
    cardTitle: 'SIM',
    cardSubtitle: 'Manajemen SI',
    tagline: 'Bisnis Global, Etika SI, Infrastruktur TI, Basis Data & BI, serta E-Commerce',
    accentHex: '#BE185D',
    pastelBg: '#FDF0F7',
    pastelBorder: '#FBCFE8',
    tintBg: '#FCE7F3',
    tintText: '#9D174D',
    artPath: '/art/sim.jpg',
  },
  pancasila: {
    courseId: 'pancasila',
    cardTitle: 'Pancasila',
    cardSubtitle: 'Pancasila & UUD 1945',
    tagline: 'Etika, Filsafat, Hukum Dasar, Pembukaan & Batang Tubuh UUD 1945, HAM, serta Amandemen',
    accentHex: '#C2410C',
    pastelBg: '#FFF4EC',
    pastelBorder: '#FED7AA',
    tintBg: '#FFEDD5',
    tintText: '#9A3412',
    artPath: '/art/pancasila.jpg',
  },
  agama: {
    courseId: 'agama',
    cardTitle: 'Agama Islam',
    cardSubtitle: 'BAB I sampai IV',
    tagline: 'Mengenal Tuhan, Peranan IMTAQ, Hakikat Manusia, dan Hukum Islam',
    accentHex: '#047857',
    pastelBg: '#ECFDF5',
    pastelBorder: '#A7F3D0',
    tintBg: '#D1FAE5',
    tintText: '#065F46',
    artPath: '/art/agama.jpg',
  },
  english: {
    courseId: 'english',
    cardTitle: 'General English',
    cardSubtitle: 'Empower B1 Unit 3 sampai 5',
    tagline: 'Unit 3 Money, Unit 4 Social Life, dan Unit 5 Work (Grammar dan Vocabulary)',
    accentHex: '#2563EB',
    pastelBg: '#EFF6FF',
    pastelBorder: '#BFDBFE',
    tintBg: '#DBEAFE',
    tintText: '#1E3A8A',
    artPath: '/art/english.jpg',
  },
  manajemen: {
    courseId: 'manajemen',
    cardTitle: 'Dasar Manajemen',
    cardSubtitle: 'Kepemimpinan, Motivasi & SDM',
    tagline: 'Kepemimpinan dalam Organisasi, Motivasi Kerja, serta Fungsi dan Aktivitas Manajemen Personalia',
    accentHex: '#0F766E',
    pastelBg: '#ECFDFB',
    pastelBorder: '#99F6E4',
    tintBg: '#CCFBF1',
    tintText: '#115E59',
    artPath: '/art/manajemen.jpg',
  },
};

export const DECK_ORDER: CourseId[] = [
  'ekonomi',
  'akuntansi',
  'manajemen',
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
  'manajemen',
  'matpem',
  'pancasila',
  'sim',
];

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
