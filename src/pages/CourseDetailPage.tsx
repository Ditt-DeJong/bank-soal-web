import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowCounterClockwise,
  ArrowLeft,
  BookOpenText,
  Clock,
  ClockCounterClockwise,
  FileText,
  Function as FunctionIcon,
  Play,
  Stack,
  Trash,
} from '@phosphor-icons/react';
import type {
  CourseDefinition,
  CourseProgressState,
  QuestionTypeId,
  QuizMode,
} from '../types/quiz';
import { createExampleAnswer } from '../utils/grading';
import { COURSE_THEMES } from '../utils/gamification';
import { getFilteredPoolStats } from '../utils/sessionBuilder';
import { getCourseStats } from '../utils/storage';
import { QuestionRenderer } from '../components/questions/QuestionRenderer';
import { FormulaSheetContent } from '../components/FormulaSheetContent';
import { getCourseFormulaSheet } from '../data/formulas';

interface CourseDetailPageProps {
  course: CourseDefinition;
  courseProgress: CourseProgressState;
  initialTab?: 'practice' | 'examples' | 'formulas' | 'topics';
  onBack: () => void;
  onStartSession: (
    filterType: QuestionTypeId | 'mixed',
    mode: QuizMode,
    examMinutes: number,
    topic?: string,
  ) => void;
  onResetProgress: () => void;
}

export function CourseDetailPage({
  course,
  courseProgress,
  initialTab = 'practice',
  onBack,
  onStartSession,
  onResetProgress,
}: CourseDetailPageProps) {
  const [activeTab, setActiveTab] = useState<'practice' | 'examples' | 'formulas' | 'topics'>(
    initialTab,
  );
  const [selectedMode, setSelectedMode] = useState<QuizMode>('practice');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [examMinutes, setExamMinutes] = useState<number>(15);
  const [exampleFilter, setExampleFilter] = useState<QuestionTypeId | 'all'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const theme = COURSE_THEMES[course.id];
  const formulaSheet = getCourseFormulaSheet(course.id);
  const totalFormulasCount = formulaSheet.groups.reduce((sum, g) => sum + g.entries.length, 0);
  const stats = getCourseStats(courseProgress, course.questions);
  const answeredIds = courseProgress.answeredIds ?? {};

  const activeTopicArg = selectedTopic === 'all' ? undefined : selectedTopic;
  const mixedPoolStats = getFilteredPoolStats(course, courseProgress, 'mixed', activeTopicArg);
  const mixedSessionCount = Math.min(10, mixedPoolStats.total);

  const filteredExamples =
    exampleFilter === 'all'
      ? course.solvedExamples
      : course.solvedExamples.filter((ex) => ex.type === exampleFilter);

  return (
    <div className="space-y-6 pb-14">
      {/* Hero Banner Mata Kuliah dengan Scrim Kontras AA */}
      <div
        style={{
          background: `linear-gradient(135deg, ${theme.gradientFrom} 0%, ${theme.gradientTo} 100%)`,
        }}
        className="rounded-3xl relative overflow-hidden border border-white/20 shadow-2xl"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0D0E12]/82 via-[#0D0E12]/58 to-[#0D0E12]/18 pointer-events-none"
        />

        <div className="relative z-10 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#0D0E12]/65 hover:bg-[#0D0E12]/85 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white transition-colors"
              >
                <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
                Beranda
              </button>

              <span className="inline-flex items-center rounded-xl bg-[#0D0E12]/65 border border-white/15 px-3 py-2 text-xs font-mono font-bold text-white">
                {course.topics.length} Bab • {course.questions.length} Soal • {course.questionTypeMeta.length} Bentuk
              </span>

              {stats.answeredCount > 0 && (
                <div>
                  {confirmReset ? (
                    <div className="min-h-[44px] inline-flex items-center gap-2 bg-[#0D0E12]/85 border border-white/20 rounded-xl px-3.5 py-2 text-xs text-white">
                      <span>Reset progres?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                        }}
                        className="font-bold text-rose-300 underline px-1"
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-[#D1D5DB] hover:text-white px-1"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-[#0D0E12]/55 hover:bg-[#0D0E12]/80 border border-white/15 px-3 py-2 text-xs font-medium text-white"
                    >
                      <Trash className="w-3.5 h-3.5" weight="duotone" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              )}
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                {course.name}
              </h1>
              <p className="text-sm text-[#E5E7EB] mt-1.5 leading-relaxed">{course.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onStartSession('mixed', selectedMode, examMinutes, activeTopicArg)}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] px-6 py-3 text-xs sm:text-sm font-extrabold shadow-lg transition-colors"
              >
                <Play className="w-4 h-4" weight="fill" aria-hidden="true" />
                Mulai {mixedSessionCount} Soal {activeTopicArg ? 'Bab Terpilih' : 'Campuran'}
              </button>

              <div className="min-h-[44px] inline-flex items-center gap-3 rounded-xl bg-[#0D0E12]/65 px-4 py-2 text-xs font-mono text-white border border-white/15">
                <span>
                  Terjawab: <strong>{stats.answeredCount}/{stats.total}</strong>
                </span>
                <span className="text-white/40">|</span>
                <span>
                  Akurasi: <strong>{stats.accuracy}%</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:block w-48 h-48 shrink-0 relative">
            <img
              src={theme.artPath}
              alt={course.name}
              width={192}
              height={192}
              fetchPriority="high"
              className="w-full h-full object-cover rounded-3xl art-blend-mask"
            />
          </div>
        </div>
      </div>

      {/* Tab Bar dengan Indikator Framer Motion */}
      <div role="tablist" aria-label="Menu mata kuliah" className="flex flex-wrap gap-2">
        {[
          { id: 'practice', label: 'Latihan dan Ujian', icon: Play },
          { id: 'examples', label: `Contoh Soal Terjawab (${course.solvedExamples.length})`, icon: FileText },
          { id: 'formulas', label: 'Rumus dan Kaidah', icon: FunctionIcon },
          { id: 'topics', label: 'Peta Bab dan Riwayat', icon: BookOpenText },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`relative min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                active
                  ? 'text-[#0D0E12]'
                  : 'bg-[#161820] border border-white/10 text-[#A1A8B8] hover:text-[#F4F5F8]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="course-detail-tab-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#F4F5F8]"
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-2">
                <Icon className="w-4 h-4" weight={active ? 'fill' : 'duotone'} aria-hidden="true" />
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Latihan & Ujian (Campuran maupun Per Bab) */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          {/* Panel Mode Pengerjaan */}
          <div className="console-surface rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold text-[#F4F5F8]">Mode Pengerjaan</h2>
                <p className="text-xs text-[#A1A8B8] mt-0.5 leading-relaxed">
                  Mode Latihan menampilkan pembahasan langsung serta semua Bantuan Belajar gratis (Rumus &amp; Kaidah, Petunjuk Konsep, 50:50). Mode Ujian memakai timer tanpa bantuan.
                </p>
              </div>
              <div className="inline-flex rounded-xl border border-white/10 bg-[#0D0E12] p-1 gap-1 self-start shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedMode('practice')}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedMode === 'practice'
                      ? 'bg-[#F4F5F8] text-[#0D0E12]'
                      : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
                  }`}
                >
                  Mode Latihan
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMode('exam')}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedMode === 'exam'
                      ? 'bg-rose-500 text-white'
                      : 'text-[#A1A8B8] hover:text-[#F4F5F8]'
                  }`}
                >
                  Mode Ujian (Timer)
                </button>
              </div>
            </div>

            {selectedMode === 'exam' && (
              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/[0.08] text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#A1A8B8]">
                  <Clock className="w-4 h-4" weight="duotone" aria-hidden="true" />
                  Durasi Timer:
                </span>
                {[10, 15, 20].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setExamMinutes(m)}
                    className={`min-h-[44px] px-3.5 py-1.5 rounded-xl font-mono font-bold border ${
                      examMinutes === m
                        ? 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]'
                        : 'bg-[#121319] text-[#A1A8B8] border-white/10 hover:text-[#F4F5F8]'
                    }`}
                  >
                    {m} menit
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Panel Pilih Bab Materi */}
          <div className="console-surface rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[#F4F5F8]">Pilih Bab Materi</h2>
                <p className="text-xs text-[#A1A8B8] mt-0.5">
                  Fokuskan sesi latihan pada satu bab tertentu atau campur seluruh bab sekaligus.
                </p>
              </div>
              <button
                type="button"
                disabled={mixedPoolStats.total === 0}
                onClick={() => onStartSession('mixed', selectedMode, examMinutes, activeTopicArg)}
                className="min-h-[44px] shrink-0 self-start sm:self-center inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] disabled:opacity-40 px-4 py-2 text-xs font-extrabold transition-colors"
              >
                <Play className="w-3.5 h-3.5" weight="fill" aria-hidden="true" />
                Mulai {mixedSessionCount} Soal {activeTopicArg ? 'Bab Ini' : 'Campuran'}
              </button>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Pilih bab untuk sesi soal">
              <button
                type="button"
                aria-pressed={selectedTopic === 'all'}
                onClick={() => setSelectedTopic('all')}
                className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  selectedTopic === 'all'
                    ? 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]'
                    : 'bg-[#121319] border-white/10 text-[#D1D5DB] hover:text-[#F4F5F8] hover:border-white/25'
                }`}
              >
                Semua Bab ({stats.answeredCount}/{stats.total})
              </button>
              {course.topics.map((topic) => {
                const tStats = getFilteredPoolStats(course, courseProgress, 'mixed', topic);
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedTopic(topic)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors inline-flex items-center gap-2 text-left ${
                      active
                        ? 'bg-[#F4F5F8] text-[#0D0E12] border-[#F4F5F8]'
                        : 'bg-[#121319] border-white/10 text-[#D1D5DB] hover:text-[#F4F5F8] hover:border-white/25'
                    }`}
                  >
                    <span>{topic}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#0D0E12]/75' : 'text-[#A1A8B8]'
                      }`}
                    >
                      ({tStats.answeredCount}/{tStats.total})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid Bentuk Soal Spesifik (Mengikuti Filter Bab Terpilih) */}
          <div className="space-y-3">
            <div>
              <h2 className="text-lg font-bold text-[#F4F5F8]">
                Pilih Soal Spesifik per Bentuk Soal
                {activeTopicArg ? ` (${activeTopicArg})` : ''}
              </h2>
              <p className="text-xs text-[#A1A8B8]">
                Menampilkan jumlah soal yang tersedia sesuai bab terpilih ({mixedPoolStats.unseenCount} belum dicoba).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {course.questionTypeMeta.map((meta) => {
                const poolStats = getFilteredPoolStats(
                  course,
                  courseProgress,
                  meta.type,
                  activeTopicArg,
                );
                const sessionCount = Math.min(10, poolStats.total);

                return (
                  <div
                    key={meta.type}
                    className="console-surface rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-white/25 transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold"
                          style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                        >
                          {meta.shortLabel}
                        </span>
                        <span className="text-xs font-mono text-[#A1A8B8] tabular-nums">
                          {poolStats.answeredCount}/{poolStats.total}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#F4F5F8]">{meta.label}</h3>
                      <p className="text-xs text-[#A1A8B8] leading-relaxed">{meta.description}</p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                      <span className="text-xs text-[#A1A8B8]">
                        {poolStats.total === 0 ? (
                          'Tidak tersedia di bab ini'
                        ) : (
                          <>
                            Belum dicoba:{' '}
                            <strong className="font-mono text-[#F4F5F8]">
                              {poolStats.unseenCount}
                            </strong>
                          </>
                        )}
                      </span>
                      <button
                        type="button"
                        disabled={poolStats.total === 0}
                        onClick={() =>
                          onStartSession(meta.type, selectedMode, examMinutes, activeTopicArg)
                        }
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#F4F5F8] text-[#0D0E12] hover:bg-zinc-200 disabled:opacity-40 transition-colors"
                      >
                        <Stack className="w-4 h-4" weight="duotone" aria-hidden="true" />
                        {poolStats.total === 0 ? 'Kosong' : `Mulai ${sessionCount} Soal`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Contoh Soal Terjawab */}
      {activeTab === 'examples' && (
        <div className="space-y-5">
          <div className="console-surface rounded-2xl p-5 space-y-3">
            <div>
              <h2 className="text-lg font-bold text-[#F4F5F8]">
                Contoh Soal dan Bentuknya (Sudah Terjawab)
              </h2>
              <p className="text-xs text-[#A1A8B8] mt-0.5">
                Pelajari cara mengisi dan menjawab tiap bentuk soal di {course.name} beserta pembahasan lengkapnya.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setExampleFilter('all')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                  exampleFilter === 'all'
                    ? 'bg-[#F4F5F8] text-[#0D0E12]'
                    : 'bg-[#121319] border border-white/10 text-[#A1A8B8] hover:text-[#F4F5F8]'
                }`}
              >
                Semua ({course.solvedExamples.length})
              </button>
              {course.questionTypeMeta.map((meta) => (
                <button
                  key={meta.type}
                  type="button"
                  onClick={() => setExampleFilter(meta.type)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                    exampleFilter === meta.type
                      ? 'bg-[#F4F5F8] text-[#0D0E12]'
                      : 'bg-[#121319] border border-white/10 text-[#A1A8B8] hover:text-[#F4F5F8]'
                  }`}
                >
                  {meta.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {filteredExamples.length === 0 ? (
            <div className="console-surface rounded-2xl p-6 text-center space-y-3">
              <p className="text-sm text-[#A1A8B8]">
                Belum ada contoh khusus untuk filter bentuk soal ini.
              </p>
              <button
                type="button"
                onClick={() => setExampleFilter('all')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F4F5F8] text-[#0D0E12] text-xs font-bold"
              >
                Tampilkan Semua Contoh
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {filteredExamples.map((ex, idx) => {
                const meta = course.questionTypeMeta.find((m) => m.type === ex.type);
                const solvedValue = createExampleAnswer(ex.question);
                return (
                  <div
                    key={`${ex.question.id}-${idx}`}
                    className="console-surface rounded-2xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="rounded-xl bg-[#121319] border border-white/[0.08] p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F4F5F8]">
                          Bentuk Soal: {meta?.label ?? ex.type}
                        </span>
                        <p className="text-xs text-[#A1A8B8] mt-0.5 leading-relaxed">
                          {meta?.howToAnswer}
                        </p>
                      </div>
                      <span className="self-start sm:max-w-[42%] text-[11px] font-mono font-medium px-3 py-1 rounded-lg bg-[#1F222D] border border-white/10 text-[#F4F5F8] leading-snug">
                        {ex.note}
                      </span>
                    </div>

                    <QuestionRenderer
                      question={ex.question}
                      typeMeta={meta}
                      value={solvedValue}
                      onChange={() => {}}
                      mode="example"
                      accentHex={theme.accentHex}
                      tintBg={theme.tintBg}
                      tintText={theme.tintText}
                      showExplanation
                      numberLabel={`Contoh ${idx + 1}`}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Rumus & Kaidah Materi */}
      {activeTab === 'formulas' && (
        <div className="space-y-5">
          <div className="console-surface rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-300">
                <FunctionIcon className="w-4 h-4" weight="duotone" aria-hidden="true" />
                <span>Ringkasan Resmi dari Folder Materi</span>
              </div>
              <h2 className="text-lg font-bold text-[#F4F5F8] mt-1">{formulaSheet.sheetTitle}</h2>
              <p className="text-xs text-[#A1A8B8] mt-0.5 leading-relaxed">
                {formulaSheet.sheetSubtitle}
              </p>
            </div>
            <div className="shrink-0 self-start sm:self-center rounded-xl bg-[#121319] border border-white/10 px-3.5 py-2 text-xs font-mono text-[#F4F5F8] tabular-nums">
              {formulaSheet.groups.length} Bab • {totalFormulasCount} Poin Rumus
            </div>
          </div>

          <FormulaSheetContent course={course} />
        </div>
      )}

      {/* Tab 4: Peta Bab & Riwayat */}
      {activeTab === 'topics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="console-surface rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-[#F4F5F8]">
              Sebaran Bab Materi ({course.questions.length} Soal)
            </h2>
            <div className="space-y-3.5">
              {course.topics.map((topic) => {
                const topicQs = course.questions.filter((q) => q.topic === topic);
                const done = topicQs.filter((q) => Boolean(answeredIds[q.id])).length;
                const pct = topicQs.length > 0 ? Math.round((done / topicQs.length) * 100) : 0;
                return (
                  <div
                    key={topic}
                    className="rounded-xl border border-white/[0.08] bg-[#121319] p-3.5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#F4F5F8]">{topic}</span>
                      <span className="font-mono text-xs text-[#A1A8B8] tabular-nums shrink-0">
                        {done}/{topicQs.length} soal
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-white/[0.08] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: theme.accentHex }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => onStartSession('mixed', selectedMode, examMinutes, topic)}
                        className="min-h-[44px] shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#1F222D] hover:bg-[#2A2E3C] border border-white/15 px-3 py-1.5 text-xs font-bold text-[#F4F5F8] transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 text-[#F59E0B]" weight="fill" aria-hidden="true" />
                        Latih Bab Ini
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="console-surface rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ClockCounterClockwise className="w-5 h-5 text-[#A1A8B8]" weight="duotone" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#F4F5F8]">Riwayat Sesi Terakhir</h2>
            </div>

            {stats.sessions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/15 bg-[#121319] p-6 text-center space-y-3">
                <p className="text-sm text-[#A1A8B8]">
                  Belum ada riwayat sesi pada mata kuliah ini. Mulai 10 soal untuk mencatat progres pertama.
                </p>
                <button
                  type="button"
                  onClick={() => onStartSession('mixed', 'practice', examMinutes)}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] text-[#0D0E12] hover:bg-[#FBBF24] px-4 py-2 text-xs font-extrabold"
                >
                  <Play className="w-3.5 h-3.5" weight="fill" aria-hidden="true" />
                  Mulai 10 Soal Pertama
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {stats.sessions.map((s) => {
                  const pct = Math.round((s.score / Math.max(1, s.total)) * 100);
                  return (
                    <div
                      key={s.id}
                      className="rounded-xl border border-white/[0.08] bg-[#121319] px-4 py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="min-w-[48px] px-2 py-1.5 rounded-lg bg-[#1F222D] border border-white/10 font-mono font-bold text-xs text-center text-[#F4F5F8] tabular-nums shrink-0">
                          {pct}%
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-[#F4F5F8] truncate">
                            {s.filterType === 'mixed'
                              ? 'Campuran'
                              : course.questionTypeMeta.find((m) => m.type === s.filterType)?.shortLabel ??
                                s.filterType}{' '}
                            • {s.mode === 'practice' ? 'Latihan' : 'Ujian'}
                          </div>
                          {s.topic && (
                            <div className="text-[11px] text-[#D1D5DB] truncate mt-0.5">
                              {s.topic}
                            </div>
                          )}
                          <div className="text-[11px] text-[#A1A8B8] mt-0.5">
                            {new Date(s.completedAt).toLocaleString('id-ID')}
                          </div>
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="font-bold text-[#F4F5F8]">
                          {s.score}/{s.total}
                        </div>
                        <div className="text-[11px] text-[#A1A8B8] flex items-center gap-1 justify-end">
                          <ArrowCounterClockwise className="w-3 h-3" aria-hidden="true" />
                          {Math.floor(s.durationSeconds / 60)}m {s.durationSeconds % 60}d
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
