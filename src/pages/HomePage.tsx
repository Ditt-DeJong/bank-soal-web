import { useState } from 'react';
import {
  ArrowRight,
  ArrowsClockwise,
  BookOpenText,
  CheckCircle,
  Function as FunctionIcon,
  Play,
  Stack,
} from '@phosphor-icons/react';
import type { AllProgressState, CourseDefinition, CourseId, QuizMode } from '../types/quiz';
import { COURSE_THEMES, DECK_ORDER } from '../utils/courseThemes';
import { getCourseStats } from '../utils/storage';
import { CourseCard3D } from '../components/CourseCard3D';

interface HomePageProps {
  courses: CourseDefinition[];
  progress: AllProgressState;
  onOpenCourse: (
    courseId: CourseId,
    tab?: 'practice' | 'examples' | 'formulas' | 'topics',
  ) => void;
  onStartQuickMixed: (courseId: CourseId, mode: QuizMode) => void;
}

export function HomePage({
  courses,
  progress,
  onOpenCourse,
  onStartQuickMixed,
}: HomePageProps) {
  const [quickCourseId, setQuickCourseId] = useState<CourseId>('matpem');
  const [quickMode, setQuickMode] = useState<QuizMode>('practice');

  const orderedCourses = DECK_ORDER.map((id) => courses.find((c) => c.id === id)!).filter(Boolean);
  const selectedCourse = courses.find((c) => c.id === quickCourseId) ?? orderedCourses[0];
  const selectedTheme = COURSE_THEMES[selectedCourse.id];
  const selectedStats = getCourseStats(progress[selectedCourse.id], selectedCourse.questions);

  const totalQuestions = courses.reduce((s, c) => s + c.questions.length, 0);
  const totalExamples = courses.reduce((s, c) => s + c.solvedExamples.length, 0);
  const totalTopics = courses.reduce((s, c) => s + c.topics.length, 0);
  const totalAnswered = courses.reduce(
    (s, c) => s + getCourseStats(progress[c.id], c.questions).answeredCount,
    0,
  );
  const totalCorrect = courses.reduce(
    (s, c) => s + getCourseStats(progress[c.id], c.questions).correctCount,
    0,
  );
  const overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const scrollToCourses = () => {
    const el = document.getElementById('daftar-mata-kuliah');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      {/* Band 1: Sunlit 3D Storybook Hero */}
      <section className="relative bg-[#DDF2FF] overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-14 sm:pb-16">
          <div className="relative rounded-[32px] overflow-hidden border border-[#C2E3FA] bg-[#D9F1FF] shadow-[0_24px_48px_-24px_rgba(16,42,67,0.22)] min-h-[420px] sm:min-h-[480px] md:min-h-[520px] flex flex-col items-center justify-start">
            <img
              src="/art/hero-world.jpg"
              alt="Pulau belajar 3D dengan buku, kalkulator, kompas, dan bola dunia"
              width={1200}
              height={675}
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none select-none"
            />

            {/* Soft sky scrim so navy headline reads sharply above 9:1 */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#E7F6FF]/92 via-[#E7F6FF]/72 via-[48%] to-transparent pointer-events-none"
            />

            <div className="relative z-10 w-full max-w-2xl px-5 sm:px-8 pt-10 sm:pt-12 pb-28 sm:pb-36 text-center flex flex-col items-center">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/90 border border-[#BFDFF5] text-xs font-semibold text-[#145399] shadow-sm">
                Gratis dipakai tanpa perlu login
              </span>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-[54px] font-bold tracking-[-0.02em] leading-[1.08] text-[#102A43]">
                Belajar Seru, Taklukkan Soal Kuliah
              </h1>

              <p className="mt-3.5 max-w-xl text-sm sm:text-base leading-relaxed text-[#334E68] font-medium">
                {courses.length} mata kuliah, {totalTopics} bab materi, {totalQuestions} soal
                interaktif, dan 106 rumus siap pakai langsung di browser Anda.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={scrollToCourses}
                  className="btn-3d-sun min-h-[48px] inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
                >
                  <Play className="w-4 h-4" weight="fill" aria-hidden="true" />
                  <span>Mulai Latihan Sekarang</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenCourse('matpem', 'formulas')}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-full bg-white/95 hover:bg-white border border-[#8EB3D1] px-5 py-3 text-sm font-semibold text-[#102A43] shadow-sm transition-colors"
                >
                  <FunctionIcon className="w-4 h-4 text-[#145399]" weight="duotone" aria-hidden="true" />
                  <span>Lihat Rumus</span>
                </button>
              </div>
            </div>
          </div>

          {/* Floating Capability Strip overlapping hero bottom */}
          <div className="relative z-20 -mt-9 mx-auto max-w-4xl">
            <div className="rounded-2xl sm:rounded-full bg-white border border-[#D5E6F3] shadow-[0_14px_30px_-14px_rgba(16,42,67,0.18)] px-4 sm:px-6 py-3.5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                <span className="w-8 h-8 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center shrink-0">
                  <CheckCircle className="w-4 h-4 text-[#047857]" weight="fill" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold text-[#102A43] leading-tight">
                  {totalQuestions} Soal dan Pembahasan
                </span>
              </div>

              <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                <span className="w-8 h-8 rounded-full bg-[#EEF4FF] border border-[#BFDBFE] flex items-center justify-center shrink-0">
                  <BookOpenText className="w-4 h-4 text-[#145399]" weight="duotone" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold text-[#102A43] leading-tight">
                  Latihan Fokus per Bab
                </span>
              </div>

              <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                <span className="w-8 h-8 rounded-full bg-[#FFFBEB] border border-[#FCD34D] flex items-center justify-center shrink-0">
                  <FunctionIcon className="w-4 h-4 text-[#B45309]" weight="duotone" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold text-[#102A43] leading-tight">
                  106 Rumus Gratis
                </span>
              </div>

              <div className="flex items-center gap-2.5 justify-center sm:justify-start">
                <span className="w-8 h-8 rounded-full bg-[#FDF0F7] border border-[#FBCFE8] flex items-center justify-center shrink-0">
                  <ArrowsClockwise className="w-4 h-4 text-[#BE185D]" weight="bold" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold text-[#102A43] leading-tight">
                  Ganti Angka 5 Varian
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Wavy divider transitioning to #F4FAFF */}
        <svg
          viewBox="0 0 1440 54"
          className="block w-full h-8 sm:h-12 text-[#F4FAFF]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,28 C240,58 480,0 720,26 C960,52 1200,6 1440,28 L1440,54 L0,54 Z"
          />
        </svg>
      </section>

      {/* Band 2: Interactive 3D Grid of All 8 Courses */}
      <section id="daftar-mata-kuliah" className="bg-[#F4FAFF] py-12 sm:py-16 scroll-mt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#145399]">
                Pilih Mata Kuliah
              </h2>
              <p className="text-sm text-[#486581] max-w-xl">
                Arahkan kursor pada kartu untuk efek 3D ringan, lalu pilih latihan campuran,
                fokus per bab, atau buka ringkasan rumus.
              </p>
            </div>

            <div className="shrink-0 flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums">
              <span className="rounded-full bg-white border border-[#D5E6F3] px-3.5 py-2 text-[#102A43] font-semibold">
                {totalAnswered}/{totalQuestions} soal tuntas
              </span>
              {totalAnswered > 0 && (
                <span className="rounded-full bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-2 text-[#065F46] font-semibold">
                  Akurasi {overallAccuracy}%
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {orderedCourses.map((course) => {
              const theme = COURSE_THEMES[course.id];
              const stats = getCourseStats(progress[course.id], course.questions);
              return (
                <CourseCard3D
                  key={course.id}
                  course={course}
                  theme={theme}
                  answeredCount={stats.answeredCount}
                  totalQuestions={stats.total}
                  accuracy={stats.accuracy}
                  onOpenPractice={() => onOpenCourse(course.id, 'practice')}
                  onOpenFormulas={() => onOpenCourse(course.id, 'formulas')}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Wavy divider transitioning to soft mint #EAF9F5 */}
      <svg
        viewBox="0 0 1440 54"
        className="block w-full h-8 sm:h-12 bg-[#F4FAFF] text-[#EAF9F5]"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,22 C280,54 560,0 840,28 C1120,54 1280,12 1440,24 L1440,54 L0,54 Z"
        />
      </svg>

      {/* Band 3: Asymmetric Interactive Quick-Launch Studio */}
      <section className="bg-[#EAF9F5] py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive Configurator */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43]">
                  Mulai Sesi Cepat Sesuai Fokus
                </h2>
                <p className="text-sm text-[#334E68] leading-relaxed max-w-xl">
                  Pilih satu mata kuliah dan mode pengerjaan di bawah ini untuk langsung mengerjakan
                  10 soal dalam tampilan belajar yang tenang tanpa distraksi.
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#334E68]">1. Pilih mata kuliah</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih mata kuliah sesi cepat">
                  {orderedCourses.map((course) => {
                    const theme = COURSE_THEMES[course.id];
                    const active = course.id === quickCourseId;
                    return (
                      <button
                        key={course.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setQuickCourseId(course.id)}
                        className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold border inline-flex items-center gap-2 transition-colors ${
                          active
                            ? 'bg-[#145399] text-white border-[#145399]'
                            : 'bg-white border-[#B9DFD5] text-[#102A43] hover:border-[#145399]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: active ? '#F9C846' : theme.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{theme.cardTitle}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#334E68]">2. Pilih mode belajar</p>
                <div className="inline-flex rounded-2xl bg-white border border-[#B9DFD5] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setQuickMode('practice')}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                      quickMode === 'practice'
                        ? 'bg-[#145399] text-white'
                        : 'text-[#334E68] hover:text-[#102A43]'
                    }`}
                  >
                    Mode Latihan (Dengan Bantuan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuickMode('exam')}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                      quickMode === 'exam'
                        ? 'bg-[#BE123C] text-white'
                        : 'text-[#334E68] hover:text-[#102A43]'
                    }`}
                  >
                    Mode Ujian (Timer)
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartQuickMixed(selectedCourse.id, quickMode)}
                  className="btn-3d-sun min-h-[48px] inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold"
                >
                  <Play className="w-4 h-4" weight="fill" aria-hidden="true" />
                  <span>Mulai 10 Soal {selectedTheme.cardTitle}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenCourse(selectedCourse.id, 'examples')}
                  className="min-h-[48px] inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F4FAFF] border border-[#8EB3D1] px-5 py-3 text-xs font-bold text-[#102A43] transition-colors"
                >
                  <span>Contoh Soal ({selectedCourse.solvedExamples.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right: Selected Course 3D Preview Card */}
            <div className="lg:col-span-5">
              <div
                style={{ borderColor: selectedTheme.pastelBorder }}
                className="rounded-[28px] bg-white border p-5 shadow-[0_18px_36px_-18px_rgba(16,42,67,0.16)] space-y-4"
              >
                <div className="flex items-center gap-4">
                  <div
                    style={{ backgroundColor: selectedTheme.pastelBg, borderColor: selectedTheme.pastelBorder }}
                    className="w-24 h-24 rounded-2xl border overflow-hidden shrink-0"
                  >
                    <img
                      src={selectedTheme.artPath}
                      alt={selectedCourse.name}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span
                      style={{ backgroundColor: selectedTheme.tintBg, color: selectedTheme.tintText }}
                      className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold mb-1"
                    >
                      {selectedCourse.topics.length} bab • {selectedCourse.questions.length} soal
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#102A43] leading-tight">
                      {selectedCourse.name}
                    </h3>
                    <p className="text-xs text-[#486581] mt-1 font-mono tabular-nums">
                      {selectedStats.answeredCount}/{selectedStats.total} tuntas
                      {selectedStats.answeredCount > 0 ? ` • Akurasi ${selectedStats.accuracy}%` : ''}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#E6F0F8] pt-3.5 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#334E68]">
                    <Stack className="w-4 h-4 text-[#145399]" weight="duotone" aria-hidden="true" />
                    <span>Cakupan bab materi</span>
                  </div>
                  <ul className="space-y-1.5">
                    {selectedCourse.topics.slice(0, 4).map((topic) => (
                      <li
                        key={topic}
                        className="text-xs text-[#334E68] bg-[#F4FAFF] border border-[#E0EDF7] rounded-xl px-3 py-2 truncate"
                      >
                        {topic}
                      </li>
                    ))}
                    {selectedCourse.topics.length > 4 && (
                      <li className="text-xs font-medium text-[#486581] pl-1">
                        dan {selectedCourse.topics.length - 4} bab lainnya
                      </li>
                    )}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-2 text-xs text-[#486581]">
                  <span>Total contoh terjawab: {totalExamples}</span>
                  <button
                    type="button"
                    onClick={() => onOpenCourse(selectedCourse.id, 'practice')}
                    className="font-bold text-[#145399] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Pilih Bab</span>
                    <ArrowRight className="w-3.5 h-3.5" weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
