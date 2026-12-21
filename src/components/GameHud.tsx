import { useEffect, useMemo, useState } from 'react';
import {
  ArrowsClockwise,
  CloudCheck,
  CloudSlash,
  List,
  MagnifyingGlass,
  SignIn,
  SlidersHorizontal,
  User,
  X,
} from '@phosphor-icons/react';
import type { CourseDefinition, CourseId } from '../types/quiz';
import { COURSE_THEMES, type GameProfileState } from '../utils/gamification';

export type CloudSyncStatus = 'guest' | 'syncing' | 'synced' | 'error';

interface GameHudProps {
  courses: CourseDefinition[];
  profile: GameProfileState;
  activeView: 'home' | 'course' | 'examples' | 'formulas' | 'session';
  activeCourseId?: CourseId;
  userEmail: string | null;
  syncStatus: CloudSyncStatus;
  onGoHome: () => void;
  onOpenExamples: (courseId: CourseId) => void;
  onOpenFormulas: (courseId: CourseId) => void;
  onNavigateCourse: (courseId: CourseId) => void;
  onOpenProfile: () => void;
  onOpenAuth: () => void;
}

export function GameHud({
  courses,
  profile,
  activeView,
  activeCourseId,
  userEmail,
  syncStatus,
  onGoHome,
  onOpenExamples,
  onOpenFormulas,
  onNavigateCourse,
  onOpenProfile,
  onOpenAuth,
}: GameHudProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const targetCourse: CourseId = activeCourseId ?? 'matpem';

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: { courseId: CourseId; courseName: string; matchLabel: string; accentHex: string }[] = [];
    for (const c of courses) {
      const theme = COURSE_THEMES[c.id];
      if (c.name.toLowerCase().includes(q) || c.shortName.toLowerCase().includes(q)) {
        hits.push({
          courseId: c.id,
          courseName: c.name,
          matchLabel: `Mata Kuliah • ${c.questions.length} Soal`,
          accentHex: theme.accentHex,
        });
      }
      for (const topic of c.topics) {
        if (topic.toLowerCase().includes(q)) {
          hits.push({
            courseId: c.id,
            courseName: c.shortName,
            matchLabel: topic,
            accentHex: theme.accentHex,
          });
        }
      }
    }
    return hits.slice(0, 8);
  }, [courses, query]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0D0E12]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* Kiri: Navigasi Desktop + Pencarian + Trigger Menu Mobile */}
        <div className="flex items-center gap-3 md:gap-5 shrink-0 md:min-w-0 md:flex-1">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden min-h-[44px] px-3 rounded-xl bg-[#161820] border border-white/10 text-xs font-semibold text-[#F4F5F8] inline-flex items-center gap-1.5"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" weight="bold" aria-hidden="true" />
            ) : (
              <List className="w-4 h-4" weight="bold" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-5 shrink-0">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              aria-current={activeView === 'home' ? 'page' : undefined}
              className={`relative py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                activeView === 'home' ? 'text-[#F4F5F8]' : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
              }`}
            >
              Mata Kuliah
              {activeView === 'home' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F59E0B]" />
              )}
            </a>

            <a
              href={`#/course/${targetCourse}/examples`}
              onClick={(e) => {
                e.preventDefault();
                onOpenExamples(targetCourse);
              }}
              aria-current={activeView === 'examples' ? 'page' : undefined}
              className={`relative py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                activeView === 'examples' ? 'text-[#F4F5F8]' : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
              }`}
            >
              Contoh Soal
              {activeView === 'examples' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F59E0B]" />
              )}
            </a>

            <a
              href={`#/course/${targetCourse}/formulas`}
              onClick={(e) => {
                e.preventDefault();
                onOpenFormulas(targetCourse);
              }}
              aria-current={activeView === 'formulas' ? 'page' : undefined}
              className={`relative py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                activeView === 'formulas' ? 'text-[#F4F5F8]' : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
              }`}
            >
              Rumus
              {activeView === 'formulas' && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F59E0B]" />
              )}
            </a>
          </nav>

          {/* Search Input Desktop */}
          <div className="relative hidden lg:block w-56 xl:w-64">
            <label htmlFor="hud-search" className="sr-only">
              Cari mata kuliah atau bab
            </label>
            <div className="flex items-center gap-2 rounded-xl bg-[#161820] border border-white/10 px-3 py-2 focus-within:border-[#F59E0B] focus-within:ring-2 focus-within:ring-[#F59E0B]/40 transition-colors">
              <MagnifyingGlass className="w-4 h-4 text-[#A1A8B8] shrink-0" weight="bold" aria-hidden="true" />
              <input
                id="hud-search"
                type="text"
                value={query}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 160)}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuery('');
                    setSearchFocused(false);
                  }
                }}
                placeholder="Cari mata kuliah atau bab..."
                style={{ outline: 'none' }}
                className="w-full bg-transparent text-xs text-[#F4F5F8] placeholder:text-[#8E95A6]"
              />
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#8E95A6] shrink-0" aria-hidden="true" />
            </div>

            {searchFocused && query.trim().length > 0 && (
              <div className="absolute left-0 w-80 mt-2 rounded-2xl bg-[#161820] border border-white/15 shadow-2xl overflow-hidden z-50">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-[#A1A8B8]">Tidak ada hasil cocok.</div>
                ) : (
                  searchResults.map((hit, idx) => (
                    <button
                      key={`${hit.courseId}-${idx}`}
                      type="button"
                      onMouseDown={() => {
                        setQuery('');
                        onNavigateCourse(hit.courseId);
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-left hover:bg-[#1F222D] flex items-center gap-2.5 border-b border-white/[0.06] last:border-b-0"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: hit.accentHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#F4F5F8] truncate">{hit.courseName}</div>
                        <div className="text-[11px] text-[#A1A8B8] truncate">{hit.matchLabel}</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tengah: Ikon Konsol Minimalis */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          aria-label="Beranda Bank Soal"
          className="hidden sm:inline-flex shrink-0 min-w-[44px] min-h-[44px] px-2 rounded-xl hover:bg-white/[0.06] items-center justify-center transition-colors"
        >
          <svg viewBox="0 0 36 32" className="w-8 h-7" fill="none" aria-hidden="true">
            <path
              d="M9 3H15V29H9C5.686 29 3 26.314 3 23V9C3 5.686 5.686 3 9 3Z"
              stroke="#FFFFFF"
              strokeWidth="2.4"
            />
            <circle cx="9.5" cy="11" r="2.1" fill="#FFFFFF" />
            <path
              d="M20 3H27C30.314 3 33 5.686 33 9V23C33 26.314 30.314 29 27 29H20V3Z"
              fill="#FFFFFF"
            />
            <circle cx="26.5" cy="18.5" r="2.4" fill="#0D0E12" />
          </svg>
        </a>

        {/* Kanan: Status Cloud / Masuk & Profil Pengguna */}
        <div className="flex items-center justify-end gap-1.5 sm:gap-2 min-w-0 flex-1">
          {userEmail ? (
            <button
              type="button"
              onClick={onOpenProfile}
              aria-label={
                syncStatus === 'syncing'
                  ? `Menyinkronkan progres akun ${userEmail}`
                  : syncStatus === 'error'
                  ? `Sinkronisasi cloud gagal untuk ${userEmail}`
                  : `Progres tersinkron ke ${userEmail}`
              }
              title={
                syncStatus === 'syncing'
                  ? `Menyinkronkan (${userEmail})`
                  : syncStatus === 'error'
                  ? `Gagal sinkron ke cloud (${userEmail})`
                  : `Tersinkron ke cloud (${userEmail})`
              }
              className={`h-11 px-2.5 sm:px-3 rounded-xl border inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors ${
                syncStatus === 'error'
                  ? 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                  : 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
              }`}
            >
              {syncStatus === 'syncing' ? (
                <ArrowsClockwise className="w-4 h-4 animate-spin" weight="bold" aria-hidden="true" />
              ) : syncStatus === 'error' ? (
                <CloudSlash className="w-4 h-4" weight="duotone" aria-hidden="true" />
              ) : (
                <CloudCheck className="w-4 h-4" weight="duotone" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {syncStatus === 'syncing'
                  ? 'Menyinkronkan'
                  : syncStatus === 'error'
                  ? 'Gagal Sync'
                  : 'Tersinkron'}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              aria-label="Masuk atau daftar akun cloud"
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] px-3 py-1.5 text-xs font-extrabold whitespace-nowrap transition-colors shrink-0"
            >
              <SignIn className="w-4 h-4" weight="bold" aria-hidden="true" />
              <span>Masuk</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenProfile}
            aria-label={`Buka profil ${profile.playerName}`}
            title={`Profil ${profile.playerName}`}
            className="min-h-[44px] shrink-0 px-2 sm:px-3 rounded-xl bg-[#161820] border border-white/10 hover:border-white/25 inline-flex items-center gap-2 transition-colors"
          >
            <img
              src="/art/avatar.jpg"
              alt={profile.playerName}
              width={28}
              height={28}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-white/20 shrink-0"
            />
            <span className="hidden sm:inline text-xs font-semibold text-[#F4F5F8] max-w-[110px] truncate">
              {profile.playerName}
            </span>
            <User className="w-3.5 h-3.5 text-[#A1A8B8] sm:hidden shrink-0" weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Laci Navigasi & Pencarian Mobile */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-white/[0.08] bg-[#161820] px-4 py-4 space-y-3"
        >
          <div>
            <label htmlFor="mobile-hud-search" className="block text-xs font-semibold text-[#A1A8B8] mb-1.5">
              Cari Mata Kuliah atau Bab
            </label>
            <div className="flex items-center gap-2 rounded-xl bg-[#0D0E12] border border-white/15 px-3 py-2.5 focus-within:border-[#F59E0B] focus-within:ring-2 focus-within:ring-[#F59E0B]/40">
              <MagnifyingGlass className="w-4 h-4 text-[#A1A8B8] shrink-0" weight="bold" aria-hidden="true" />
              <input
                id="mobile-hud-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuery('');
                    setMobileMenuOpen(false);
                  }
                }}
                placeholder="Contoh: akuntansi, dti, pancasila..."
                style={{ outline: 'none' }}
                className="w-full bg-transparent text-sm text-[#F4F5F8] placeholder:text-[#8E95A6]"
              />
            </div>

            {query.trim().length > 0 && (
              <div className="mt-2 rounded-xl bg-[#0D0E12] border border-white/15 overflow-hidden">
                {searchResults.length === 0 ? (
                  <div className="px-3.5 py-2.5 text-xs text-[#A1A8B8]">Tidak ada hasil cocok.</div>
                ) : (
                  searchResults.map((hit, idx) => (
                    <button
                      key={`mob-${hit.courseId}-${idx}`}
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setMobileMenuOpen(false);
                        onNavigateCourse(hit.courseId);
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2 text-left hover:bg-[#1F222D] flex items-center gap-2.5 border-b border-white/[0.06] last:border-b-0"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: hit.accentHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#F4F5F8] truncate">{hit.courseName}</div>
                        <div className="text-[11px] text-[#A1A8B8] truncate">{hit.matchLabel}</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <nav aria-label="Menu mobile" className="grid grid-cols-3 gap-2">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onGoHome();
              }}
              className="min-h-[44px] rounded-xl border border-white/10 bg-[#1F222D] px-2 py-2.5 text-xs font-bold text-[#F4F5F8] flex items-center justify-center text-center"
            >
              Mata Kuliah
            </a>
            <a
              href={`#/course/${targetCourse}/examples`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onOpenExamples(targetCourse);
              }}
              className="min-h-[44px] rounded-xl border border-white/10 bg-[#1F222D] px-2 py-2.5 text-xs font-bold text-[#F4F5F8] flex items-center justify-center text-center"
            >
              Contoh Soal
            </a>
            <a
              href={`#/course/${targetCourse}/formulas`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onOpenFormulas(targetCourse);
              }}
              className="min-h-[44px] rounded-xl border border-white/10 bg-[#1F222D] px-2 py-2.5 text-xs font-bold text-[#F4F5F8] flex items-center justify-center text-center"
            >
              Rumus
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
