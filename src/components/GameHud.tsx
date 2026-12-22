import { useEffect, useMemo, useState } from 'react';
import { List, MagnifyingGlass, X } from '@phosphor-icons/react';
import type { CourseDefinition, CourseId } from '../types/quiz';
import { COURSE_THEMES } from '../utils/courseThemes';

interface GameHudProps {
  courses: CourseDefinition[];
  activeView: 'home' | 'course' | 'examples' | 'formulas' | 'session';
  activeCourseId?: CourseId;
  onGoHome: () => void;
  onOpenExamples: (courseId: CourseId) => void;
  onOpenFormulas: (courseId: CourseId) => void;
  onNavigateCourse: (courseId: CourseId) => void;
}

export function GameHud({
  courses,
  activeView,
  activeCourseId,
  onGoHome,
  onOpenExamples,
  onOpenFormulas,
  onNavigateCourse,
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
    <header className="sticky top-0 z-40 border-b border-[#D5E6F3] bg-white/95 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Kiri: Logo Buku & Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onGoHome();
          }}
          className="inline-flex items-center gap-2.5 shrink-0 min-h-[44px] pr-2 rounded-xl"
        >
          <svg viewBox="0 0 36 32" className="w-9 h-8 shrink-0" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="32" height="24" rx="8" fill="#E6F4FF" />
            <path
              d="M7 9.5C9.5 8 14 8 18 10.5C22 8 26.5 8 29 9.5V22.5C26.5 21 22 21 18 23.5C14 21 9.5 21 7 22.5V9.5Z"
              fill="#145399"
            />
            <path
              d="M18 10.5V23.5"
              stroke="#E6F4FF"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="26.5" cy="8.5" r="4" fill="#F9C846" stroke="#C98E04" strokeWidth="1.2" />
          </svg>
          <span className="font-display text-xl font-bold text-[#145399] tracking-tight whitespace-nowrap">
            Bank Soal
          </span>
        </a>

        {/* Tengah: Navigasi Desktop */}
        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onGoHome();
            }}
            aria-current={activeView === 'home' ? 'page' : undefined}
            className={`relative py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
              activeView === 'home' ? 'text-[#145399]' : 'text-[#334E68] hover:text-[#145399]'
            }`}
          >
            Beranda
            {activeView === 'home' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[#F9C846]" />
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
              activeView === 'examples' ? 'text-[#145399]' : 'text-[#334E68] hover:text-[#145399]'
            }`}
          >
            Contoh Soal
            {activeView === 'examples' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[#F9C846]" />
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
              activeView === 'formulas' ? 'text-[#145399]' : 'text-[#334E68] hover:text-[#145399]'
            }`}
          >
            Rumus
            {activeView === 'formulas' && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[#F9C846]" />
            )}
          </a>
        </nav>

        {/* Kanan: Pencarian Desktop & Tombol Menu Mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative hidden md:block w-56 lg:w-64">
            <label htmlFor="hud-search" className="sr-only">
              Cari mata kuliah atau bab
            </label>
            <div className="flex items-center gap-2 rounded-full bg-[#F4FAFF] border border-[#8EB3D1] px-3.5 py-2 focus-within:border-[#145399] focus-within:ring-2 focus-within:ring-[#145399]/20 transition-colors">
              <MagnifyingGlass className="w-4 h-4 text-[#486581] shrink-0" weight="bold" aria-hidden="true" />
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
                className="w-full bg-transparent text-xs text-[#102A43] placeholder:text-[#486581]"
              />
            </div>

            {searchFocused && query.trim().length > 0 && (
              <div className="absolute right-0 w-80 mt-2 rounded-2xl bg-white border border-[#D5E6F3] shadow-xl overflow-hidden z-50">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-[#486581]">Tidak ada hasil cocok.</div>
                ) : (
                  searchResults.map((hit, idx) => (
                    <button
                      key={`${hit.courseId}-${idx}`}
                      type="button"
                      onMouseDown={() => {
                        setQuery('');
                        onNavigateCourse(hit.courseId);
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2.5 text-left hover:bg-[#F4FAFF] flex items-center gap-2.5 border-b border-[#E6F0F8] last:border-b-0"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: hit.accentHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#102A43] truncate">{hit.courseName}</div>
                        <div className="text-[11px] text-[#486581] truncate">{hit.matchLabel}</div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden min-h-[44px] px-3.5 rounded-xl bg-[#F4FAFF] border border-[#8EB3D1] text-xs font-bold text-[#102A43] inline-flex items-center gap-1.5"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" weight="bold" aria-hidden="true" />
            ) : (
              <List className="w-4 h-4" weight="bold" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      {/* Laci Navigasi Mobile */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#D5E6F3] bg-white px-4 py-4 space-y-3 shadow-lg"
        >
          <div>
            <label htmlFor="mobile-hud-search" className="block text-xs font-semibold text-[#334E68] mb-1.5">
              Cari Mata Kuliah atau Bab
            </label>
            <div className="flex items-center gap-2 rounded-xl bg-[#F4FAFF] border border-[#8EB3D1] px-3 py-2.5 focus-within:border-[#145399] focus-within:ring-2 focus-within:ring-[#145399]/20">
              <MagnifyingGlass className="w-4 h-4 text-[#486581] shrink-0" weight="bold" aria-hidden="true" />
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
                className="w-full bg-transparent text-sm text-[#102A43] placeholder:text-[#486581]"
              />
            </div>

            {query.trim().length > 0 && (
              <div className="mt-2 rounded-xl bg-white border border-[#D5E6F3] overflow-hidden">
                {searchResults.length === 0 ? (
                  <div className="px-3.5 py-2.5 text-xs text-[#486581]">Tidak ada hasil cocok.</div>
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
                      className="w-full min-h-[44px] px-3.5 py-2 text-left hover:bg-[#F4FAFF] flex items-center gap-2.5 border-b border-[#E6F0F8] last:border-b-0"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: hit.accentHex }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#102A43] truncate">{hit.courseName}</div>
                        <div className="text-[11px] text-[#486581] truncate">{hit.matchLabel}</div>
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
              className="min-h-[44px] rounded-xl border border-[#BFD4E6] bg-[#F4FAFF] px-2 py-2.5 text-xs font-bold text-[#102A43] flex items-center justify-center text-center"
            >
              Beranda
            </a>
            <a
              href={`#/course/${targetCourse}/examples`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onOpenExamples(targetCourse);
              }}
              className="min-h-[44px] rounded-xl border border-[#BFD4E6] bg-[#F4FAFF] px-2 py-2.5 text-xs font-bold text-[#102A43] flex items-center justify-center text-center"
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
              className="min-h-[44px] rounded-xl border border-[#BFD4E6] bg-[#F4FAFF] px-2 py-2.5 text-xs font-bold text-[#102A43] flex items-center justify-center text-center"
            >
              Rumus
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
