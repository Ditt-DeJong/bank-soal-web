import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CaretLeft,
  CaretRight,
  FileText,
  Function as FunctionIcon,
  Play,
  Stack,
} from '@phosphor-icons/react';
import type { AllProgressState, CourseDefinition, CourseId, QuizMode } from '../types/quiz';
import { COURSE_THEMES, DECK_ORDER } from '../utils/gamification';
import { getCourseStats } from '../utils/storage';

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
  // Default fokus ke Matematika Pemrograman (indeks 3 di DECK_ORDER 8 mata kuliah).
  const [centerIndex, setCenterIndex] = useState<number>(3);

  const orderedCourses = DECK_ORDER.map((id) => courses.find((c) => c.id === id)!).filter(Boolean);
  const focusedCourse = orderedCourses[centerIndex] ?? orderedCourses[0];
  const focusedTheme = COURSE_THEMES[focusedCourse.id];
  const focusedStats = getCourseStats(progress[focusedCourse.id], focusedCourse.questions);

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

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        setCenterIndex((i) => (i - 1 + orderedCourses.length) % orderedCourses.length);
      } else if (e.key === 'ArrowRight') {
        setCenterIndex((i) => (i + 1) % orderedCourses.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [orderedCourses.length]);

  const getOffset = (idx: number) => {
    const len = orderedCourses.length;
    let diff = idx - centerIndex;
    if (diff > len / 2) diff -= len;
    if (diff < -len / 2) diff += len;
    return diff;
  };

  return (
    <div className="pb-14">
      {/* Bagian Atas: Headline Bersih + Dek Kartu Berkipas */}
      <section className="pt-2 md:pt-4 pb-4 flex flex-col items-center">
        <h1 className="text-center text-3xl sm:text-5xl md:text-[50px] font-extrabold tracking-[-0.035em] leading-[1.08] text-[#F4F5F8]">
          Bank Soal
          <br />
          Perkuliahan Interaktif
        </h1>

        <p className="mt-3 max-w-2xl text-center text-xs sm:text-sm leading-relaxed text-[#A1A8B8]">
          {courses.length} mata kuliah, {totalTopics} bab materi, {totalQuestions} soal (campuran
          maupun per bab), dan {totalExamples} contoh terjawab ({totalAnswered} soal sudah tuntas).
        </p>

        {/* Dek Kartu Berkipas (Desktop >= lg, menampilkan 5 kartu terdekat dari 8) */}
        <div className="hidden lg:block relative w-full max-w-[920px] h-[350px] mt-4 select-none overflow-x-clip">
          <button
            type="button"
            aria-label="Geser kartu mata kuliah ke kiri"
            onClick={() =>
              setCenterIndex((i) => (i - 1 + orderedCourses.length) % orderedCourses.length)
            }
            className="absolute left-2 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-xl bg-[#161820]/95 border border-white/15 text-[#F4F5F8] hover:border-white/35 flex items-center justify-center transition-colors"
          >
            <CaretLeft className="w-5 h-5" weight="bold" aria-hidden="true" />
          </button>

          <button
            type="button"
            aria-label="Geser kartu mata kuliah ke kanan"
            onClick={() => setCenterIndex((i) => (i + 1) % orderedCourses.length)}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-40 w-11 h-11 rounded-xl bg-[#161820]/95 border border-white/15 text-[#F4F5F8] hover:border-white/35 flex items-center justify-center transition-colors"
          >
            <CaretRight className="w-5 h-5" weight="bold" aria-hidden="true" />
          </button>

          <div className="relative w-full h-full flex items-end justify-center overflow-visible">
            {orderedCourses.map((course, idx) => {
              const offset = getOffset(idx);
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              const theme = COURSE_THEMES[course.id];
              const stats = getCourseStats(progress[course.id], course.questions);
              const isCenter = offset === 0;

              const tx = offset * 148;
              const ty = absOffset === 0 ? 0 : absOffset === 1 ? 24 : 56;
              const rot = offset * 6.5;
              const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.91 : 0.82;
              const zIndex = 30 - absOffset * 10;

              return (
                <button
                  key={course.id}
                  type="button"
                  tabIndex={isVisible ? 0 : -1}
                  aria-hidden={!isVisible}
                  onClick={() => {
                    if (!isVisible) return;
                    if (isCenter) {
                      onOpenCourse(course.id, 'practice');
                    } else {
                      setCenterIndex(idx);
                    }
                  }}
                  style={{
                    transform: `translateX(${tx}px) translateY(${ty}px) rotate(${rot}deg) scale(${scale})`,
                    zIndex: isVisible ? zIndex : 0,
                    opacity: isVisible ? 1 : 0,
                    pointerEvents: isVisible ? 'auto' : 'none',
                    background: `linear-gradient(165deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 100%)`,
                  }}
                  className={`console-card-spring absolute bottom-2 w-[238px] h-[318px] rounded-[24px] overflow-hidden text-left border border-white/20 flex flex-col justify-start ${
                    isCenter
                      ? 'shadow-[0_24px_48px_-14px_rgba(0,0,0,0.85)] ring-1 ring-white/30'
                      : 'shadow-[0_16px_32px_-14px_rgba(0,0,0,0.75)] brightness-95 hover:brightness-105'
                  }`}
                >
                  <div className="absolute inset-x-0 top-0 z-20 p-4 pb-6 flex items-start justify-between gap-2 bg-gradient-to-b from-[#0D0E12]/80 via-[#0D0E12]/52 to-transparent">
                    <div className="min-w-0">
                      <h2 className="text-[17px] font-extrabold tracking-tight text-white leading-tight">
                        {theme.cardTitle}
                      </h2>
                      <p className="text-[11px] font-medium text-[#E5E7EB] mt-0.5">
                        {theme.cardSubtitle}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-lg bg-[#0D0E12]/70 px-2 py-1 text-[11px] font-mono font-bold text-white border border-white/15">
                      {stats.answeredCount}/{stats.total}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 h-[218px] pointer-events-none flex items-end justify-center">
                    <img
                      src={theme.artPath}
                      alt={course.name}
                      width={238}
                      height={218}
                      fetchPriority={isCenter ? 'high' : 'auto'}
                      className="w-full h-full object-cover object-bottom art-blend-mask"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pilihan Cepat 8 Mata Kuliah (Desktop >= lg) */}
        <div
          className="hidden lg:flex flex-wrap items-center justify-center gap-2 mt-4 max-w-4xl"
          role="group"
          aria-label="Pilih cepat mata kuliah"
        >
          {orderedCourses.map((course, idx) => {
            const active = idx === centerIndex;
            const theme = COURSE_THEMES[course.id];
            return (
              <button
                key={course.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCenterIndex(idx)}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border inline-flex items-center gap-2 transition-colors ${
                  active
                    ? 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]'
                    : 'bg-[#161820] border-white/10 text-[#D1D5DB] hover:text-[#F4F5F8] hover:border-white/25'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: theme.accentHex }}
                  aria-hidden="true"
                />
                <span>{theme.cardTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Carousel Horizontal Responsif (Mobile & Tablet < lg) */}
        <div className="lg:hidden w-full mt-6 flex gap-4 overflow-x-auto snap-x snap-mandatory px-1 pb-3">
          {orderedCourses.map((course, idx) => {
            const theme = COURSE_THEMES[course.id];
            const stats = getCourseStats(progress[course.id], course.questions);
            const active = idx === centerIndex;
            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setCenterIndex(idx)}
                style={{
                  background: `linear-gradient(165deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 100%)`,
                }}
                className={`snap-center shrink-0 w-[224px] h-[296px] rounded-[24px] relative overflow-hidden text-left border transition-transform flex flex-col justify-start ${
                  active ? 'border-white/55 scale-[1.01]' : 'border-white/15 opacity-90'
                }`}
              >
                <div className="absolute inset-x-0 top-0 z-10 p-4 pb-6 flex items-start justify-between gap-2 bg-gradient-to-b from-[#0D0E12]/80 via-[#0D0E12]/50 to-transparent">
                  <div className="min-w-0">
                    <h2 className="text-base font-extrabold text-white leading-tight">
                      {theme.cardTitle}
                    </h2>
                    <p className="text-[11px] text-[#E5E7EB]">{theme.cardSubtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-[#0D0E12]/70 px-2 py-0.5 text-[11px] font-mono font-bold text-white border border-white/15">
                    {stats.answeredCount}/{stats.total}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[214px] pointer-events-none">
                  <img
                    src={theme.artPath}
                    alt={course.name}
                    width={224}
                    height={214}
                    className="w-full h-full object-cover object-bottom art-blend-mask"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Action Dock untuk Kartu Fokus */}
        <div className="mt-5 w-full max-w-4xl rounded-2xl console-surface p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <img
              src={focusedTheme.artPath}
              alt={focusedCourse.shortName}
              width={52}
              height={52}
              className="w-13 h-13 rounded-xl object-cover shrink-0 border border-white/15"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-bold text-[#F4F5F8] truncate">
                  {focusedCourse.name}
                </span>
                <span
                  className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold border border-white/10"
                  style={{ backgroundColor: focusedTheme.tintBg, color: focusedTheme.tintText }}
                >
                  {focusedCourse.topics.length} Bab
                </span>
              </div>
              <p className="text-xs text-[#A1A8B8] truncate mt-0.5">
                {focusedStats.answeredCount}/{focusedStats.total} soal tuntas
                {focusedStats.answeredCount > 0 ? ` • Akurasi ${focusedStats.accuracy}%` : ''} •{' '}
                {focusedTheme.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStartQuickMixed(focusedCourse.id, 'practice')}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] px-5 py-2.5 text-xs font-extrabold transition-colors"
            >
              <Play className="w-4 h-4" weight="fill" aria-hidden="true" />
              Mulai 10 Soal
            </button>
            <button
              type="button"
              onClick={() => onOpenCourse(focusedCourse.id, 'formulas')}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#1F222D] hover:bg-[#2A2E3C] border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-[#F4F5F8] transition-colors"
            >
              <FunctionIcon className="w-4 h-4 text-[#7DD3FC]" weight="duotone" aria-hidden="true" />
              Rumus
            </button>
            <button
              type="button"
              onClick={() => onOpenCourse(focusedCourse.id, 'examples')}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#1F222D] hover:bg-[#2A2E3C] border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-[#F4F5F8] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#A1A8B8]" weight="duotone" aria-hidden="true" />
              Contoh
            </button>
            <button
              type="button"
              onClick={() => onOpenCourse(focusedCourse.id, 'practice')}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#1F222D] hover:bg-[#2A2E3C] border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-[#F4F5F8] transition-colors"
            >
              Pilih Bab
              <ArrowRight className="w-4 h-4" weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Ringkasan Progres Belajar 8 Mata Kuliah */}
      <section className="mt-10 console-surface rounded-3xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
          <div>
            <h2 className="text-lg font-extrabold text-[#F4F5F8] flex items-center gap-2">
              <Stack className="w-5 h-5 text-[#F59E0B]" weight="duotone" aria-hidden="true" />
              Daftar dan Progres {courses.length} Mata Kuliah
            </h2>
            <p className="text-xs text-[#A1A8B8] mt-1">
              Pilih mata kuliah untuk latihan campuran, latihan spesifik per bab, contoh soal, atau ringkasan rumus.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-2 font-mono text-xs">
            <span className="rounded-xl border border-white/10 bg-[#121319] px-3 py-2 text-[#F4F5F8] tabular-nums">
              {totalAnswered}/{totalQuestions} tuntas
            </span>
            <span className="rounded-xl border border-white/10 bg-[#121319] px-3 py-2 text-[#A1A8B8] tabular-nums">
              Akurasi {totalAnswered > 0 ? `${overallAccuracy}%` : '-'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {orderedCourses.map((course) => {
            const theme = COURSE_THEMES[course.id];
            const stats = getCourseStats(progress[course.id], course.questions);
            const pct = Math.round((stats.answeredCount / Math.max(1, stats.total)) * 100);

            return (
              <div
                key={course.id}
                className="rounded-2xl border border-white/[0.08] bg-[#121319] p-4 flex items-center gap-3.5 hover:border-white/20 transition-colors"
              >
                <img
                  src={theme.artPath}
                  alt={course.shortName}
                  width={52}
                  height={52}
                  className="w-13 h-13 rounded-xl object-cover shrink-0 border border-white/10"
                />

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`#/course/${course.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenCourse(course.id, 'practice');
                      }}
                      className="text-sm font-bold text-[#F4F5F8] hover:text-[#FCD34D] truncate"
                    >
                      {course.name}
                    </a>
                    <span
                      className="shrink-0 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold"
                      style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                    >
                      {course.topics.length} Bab
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, backgroundColor: theme.accentHex }}
                      />
                    </div>
                    <span className="font-mono text-[11px] text-[#A1A8B8] tabular-nums shrink-0">
                      {stats.answeredCount}/{stats.total}
                      {stats.answeredCount > 0 ? ` • ${stats.accuracy}%` : ''}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label={`Buka ${course.name}`}
                  onClick={() => onOpenCourse(course.id, 'practice')}
                  className="w-11 h-11 rounded-xl bg-[#1F222D] hover:bg-[#2A2E3C] border border-white/10 text-[#F4F5F8] inline-flex items-center justify-center shrink-0 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" weight="bold" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
