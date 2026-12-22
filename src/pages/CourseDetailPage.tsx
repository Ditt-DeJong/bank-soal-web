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
import { COURSE_THEMES } from '../utils/courseThemes';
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16 space-y-6">
      {/* Pastel Daylight Course Banner */}
      <div
        style={{ backgroundColor: theme.pastelBg, borderColor: theme.pastelBorder }}
        className="rounded-3xl border overflow-hidden shadow-sm"
      >
        <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBack}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#F4FAFF] border border-[#8EB3D1] px-3.5 py-2 text-xs font-semibold text-[#102A43] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" weight="bold" aria-hidden="true" />
                Beranda
              </button>

              <span className="inline-flex items-center rounded-xl bg-white border border-[#D5E6F3] px-3 py-2 text-xs font-mono font-semibold text-[#334E68]">
                {course.topics.length} Bab • {course.questions.length} Soal • {course.questionTypeMeta.length} Bentuk
              </span>

              {stats.answeredCount > 0 && (
                <div>
                  {confirmReset ? (
                    <div className="min-h-[44px] inline-flex items-center gap-2 bg-white border border-[#FDA4AF] rounded-xl px-3.5 py-2 text-xs text-[#102A43]">
                      <span>Reset progres?</span>
                      <button
                        type="button"
                        onClick={() => {
                          onResetProgress();
                          setConfirmReset(false);
                        }}
                        className="font-bold text-[#BE123C] underline px-1"
                      >
                        Ya
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmReset(false)}
                        className="text-[#486581] hover:text-[#102A43] px-1"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmReset(true)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#FFF1F2] border border-[#BFD4E6] px-3 py-2 text-xs font-medium text-[#334E68] hover:text-[#BE123C] transition-colors"
                    >
                      <Trash className="w-3.5 h-3.5" weight="duotone" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              )}
            </div>

            <div>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#102A43]">
                {course.name}
              </h1>
              <p className="text-sm text-[#334E68] mt-1.5 leading-relaxed">{course.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onStartSession('mixed', selectedMode, examMinutes, activeTopicArg)}
                className="btn-3d-sun min-h-[46px] inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold"
              >
                <Play className="w-4 h-4" weight="fill" aria-hidden="true" />
                Mulai {mixedSessionCount} Soal {activeTopicArg ? 'Bab Terpilih' : 'Campuran'}
              </button>

              <div className="min-h-[44px] inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 text-xs font-mono text-[#102A43] border border-[#D5E6F3] tabular-nums">
                <span>
                  Terjawab: <strong>{stats.answeredCount}/{stats.total}</strong>
                </span>
                <span className="text-[#94B4CE]">|</span>
                <span>
                  Akurasi: <strong>{stats.accuracy}%</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="hidden md:block w-48 h-48 shrink-0 rounded-3xl overflow-hidden border border-white shadow-md bg-white">
            <img
              src={theme.artPath}
              alt={course.name}
              width={192}
              height={192}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Tab Bar */}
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
                  ? 'text-white'
                  : 'bg-white border border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="course-detail-tab-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#145399]"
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

      {/* Tab 1: Latihan & Ujian */}
      {activeTab === 'practice' && (
        <div className="space-y-6">
          <div className="card-daylight rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#102A43]">Mode Pengerjaan</h2>
                <p className="text-xs text-[#486581] mt-0.5 leading-relaxed">
                  Mode Latihan menampilkan pembahasan langsung serta bantuan gratis (Rumus, Petunjuk Konsep, 50:50). Mode Ujian memakai timer tanpa bantuan.
                </p>
              </div>
              <div className="inline-flex rounded-xl border border-[#BFD4E6] bg-[#F4FAFF] p-1 gap-1 self-start shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedMode('practice')}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedMode === 'practice'
                      ? 'bg-[#145399] text-white'
                      : 'text-[#334E68] hover:text-[#102A43]'
                  }`}
                >
                  Mode Latihan
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMode('exam')}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors ${
                    selectedMode === 'exam'
                      ? 'bg-[#BE123C] text-white'
                      : 'text-[#334E68] hover:text-[#102A43]'
                  }`}
                >
                  Mode Ujian (Timer)
                </button>
              </div>
            </div>

            {selectedMode === 'exam' && (
              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#E6F0F8] text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#334E68]">
                  <Clock className="w-4 h-4 text-[#145399]" weight="duotone" aria-hidden="true" />
                  Durasi Timer:
                </span>
                {[10, 15, 20].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setExamMinutes(m)}
                    className={`min-h-[44px] px-3.5 py-1.5 rounded-xl font-mono font-bold border ${
                      examMinutes === m
                        ? 'bg-[#145399] text-white border-[#145399]'
                        : 'bg-white text-[#334E68] border-[#BFD4E6] hover:border-[#145399]'
                    }`}
                  >
                    {m} menit
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="card-daylight rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#102A43]">Pilih Bab Materi</h2>
                <p className="text-xs text-[#486581] mt-0.5">
                  Fokuskan sesi latihan pada satu bab tertentu atau campur seluruh bab sekaligus.
                </p>
              </div>
              <button
                type="button"
                disabled={mixedPoolStats.total === 0}
                onClick={() => onStartSession('mixed', selectedMode, examMinutes, activeTopicArg)}
                className="btn-3d-sun min-h-[44px] shrink-0 self-start sm:self-center inline-flex items-center gap-2 rounded-full disabled:opacity-40 px-4 py-2 text-xs font-bold"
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
                    ? 'bg-[#145399] text-white border-[#145399]'
                    : 'bg-white border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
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
                        ? 'bg-[#145399] text-white border-[#145399]'
                        : 'bg-white border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
                    }`}
                  >
                    <span>{topic}</span>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#E6F4FF]' : 'text-[#486581]'
                      }`}
                    >
                      ({tStats.answeredCount}/{tStats.total})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#102A43]">
                Pilih Soal per Bentuk Soal
                {activeTopicArg ? ` (${activeTopicArg})` : ''}
              </h2>
              <p className="text-xs text-[#486581]">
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
                    className="card-daylight rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-[#8EB3D1] transition-colors"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold border border-[#D5E6F3]"
                          style={{ backgroundColor: theme.tintBg, color: theme.tintText }}
                        >
                          {meta.shortLabel}
                        </span>
                        <span className="text-xs font-mono text-[#486581] tabular-nums">
                          {poolStats.answeredCount}/{poolStats.total}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#102A43]">{meta.label}</h3>
                      <p className="text-xs text-[#486581] leading-relaxed">{meta.description}</p>
                    </div>

                    <div className="pt-3 border-t border-[#E6F0F8] flex items-center justify-between gap-2">
                      <span className="text-xs text-[#486581]">
                        {poolStats.total === 0 ? (
                          'Tidak tersedia di bab ini'
                        ) : (
                          <>
                            Belum dicoba:{' '}
                            <strong className="font-mono text-[#102A43]">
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
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#145399] text-white hover:bg-[#104580] disabled:opacity-40 transition-colors"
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
          <div className="card-daylight rounded-2xl p-5 space-y-3">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#102A43]">
                Contoh Soal dan Bentuknya (Sudah Terjawab)
              </h2>
              <p className="text-xs text-[#486581] mt-0.5">
                Pelajari cara mengisi dan menjawab tiap bentuk soal di {course.name} beserta pembahasan lengkapnya.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setExampleFilter('all')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  exampleFilter === 'all'
                    ? 'bg-[#145399] text-white border-[#145399]'
                    : 'bg-white border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
                }`}
              >
                Semua ({course.solvedExamples.length})
              </button>
              {course.questionTypeMeta.map((meta) => (
                <button
                  key={meta.type}
                  type="button"
                  onClick={() => setExampleFilter(meta.type)}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    exampleFilter === meta.type
                      ? 'bg-[#145399] text-white border-[#145399]'
                      : 'bg-white border-[#BFD4E6] text-[#334E68] hover:text-[#102A43] hover:border-[#145399]'
                  }`}
                >
                  {meta.shortLabel}
                </button>
              ))}
            </div>
          </div>

          {filteredExamples.length === 0 ? (
            <div className="card-daylight rounded-2xl p-6 text-center space-y-3">
              <p className="text-sm text-[#486581]">
                Belum ada contoh khusus untuk filter bentuk soal ini.
              </p>
              <button
                type="button"
                onClick={() => setExampleFilter('all')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#145399] text-white text-xs font-bold"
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
                    className="card-daylight rounded-2xl p-5 sm:p-6 space-y-4"
                  >
                    <div className="rounded-xl bg-[#F4FAFF] border border-[#D5E6F3] p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-mono font-bold text-[#145399]">
                          Bentuk soal: {meta?.label ?? ex.type}
                        </span>
                        <p className="text-xs text-[#334E68] mt-0.5 leading-relaxed">
                          {meta?.howToAnswer}
                        </p>
                      </div>
                      <span className="self-start sm:max-w-[42%] text-[11px] font-mono font-medium px-3 py-1 rounded-lg bg-white border border-[#BFD4E6] text-[#102A43] leading-snug">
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
          <div className="card-daylight rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0F766E]">
                <FunctionIcon className="w-4 h-4" weight="duotone" aria-hidden="true" />
                <span>Ringkasan Resmi dari Folder Materi</span>
              </div>
              <h2 className="font-display text-xl font-semibold text-[#102A43] mt-1">{formulaSheet.sheetTitle}</h2>
              <p className="text-xs text-[#486581] mt-0.5 leading-relaxed">
                {formulaSheet.sheetSubtitle}
              </p>
            </div>
            <div className="shrink-0 self-start sm:self-center rounded-xl bg-[#E6F4FF] border border-[#BFD4E6] px-3.5 py-2 text-xs font-mono font-semibold text-[#102A43] tabular-nums">
              {formulaSheet.groups.length} Bab • {totalFormulasCount} Poin Rumus
            </div>
          </div>

          <FormulaSheetContent course={course} />
        </div>
      )}

      {/* Tab 4: Peta Bab & Riwayat */}
      {activeTab === 'topics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="card-daylight rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[#102A43]">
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
                    className="rounded-xl border border-[#D5E6F3] bg-[#F8FBFF] p-3.5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span className="font-semibold text-[#102A43]">{topic}</span>
                      <span className="font-mono text-xs text-[#486581] tabular-nums shrink-0">
                        {done}/{topicQs.length} soal
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-[#E0EDF7] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: theme.accentHex }}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => onStartSession('mixed', selectedMode, examMinutes, topic)}
                        className="min-h-[44px] shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-[#E6F4FF] border border-[#8EB3D1] px-3 py-1.5 text-xs font-bold text-[#102A43] transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 text-[#145399]" weight="fill" aria-hidden="true" />
                        Latih Bab Ini
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card-daylight rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ClockCounterClockwise className="w-5 h-5 text-[#145399]" weight="duotone" aria-hidden="true" />
              <h2 className="font-display text-lg font-semibold text-[#102A43]">Riwayat Sesi Terakhir</h2>
            </div>

            {stats.sessions.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#8EB3D1] bg-[#F8FBFF] p-6 text-center space-y-3">
                <p className="text-sm text-[#486581]">
                  Belum ada riwayat sesi pada mata kuliah ini. Mulai 10 soal untuk mencatat progres pertama.
                </p>
                <button
                  type="button"
                  onClick={() => onStartSession('mixed', 'practice', examMinutes)}
                  className="btn-3d-sun min-h-[44px] inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold"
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
                      className="rounded-xl border border-[#D5E6F3] bg-[#F8FBFF] px-4 py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="min-w-[48px] px-2 py-1.5 rounded-lg bg-[#E6F4FF] border border-[#BFD4E6] font-mono font-bold text-xs text-center text-[#145399] tabular-nums shrink-0">
                          {pct}%
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-[#102A43] truncate">
                            {s.filterType === 'mixed'
                              ? 'Campuran'
                              : course.questionTypeMeta.find((m) => m.type === s.filterType)?.shortLabel ??
                                s.filterType}{' '}
                            • {s.mode === 'practice' ? 'Latihan' : 'Ujian'}
                          </div>
                          {s.topic && (
                            <div className="text-[11px] text-[#334E68] truncate mt-0.5">
                              {s.topic}
                            </div>
                          )}
                          <div className="text-[11px] text-[#486581] mt-0.5">
                            {new Date(s.completedAt).toLocaleString('id-ID')}
                          </div>
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums shrink-0">
                        <div className="font-bold text-[#102A43]">
                          {s.score}/{s.total}
                        </div>
                        <div className="text-[11px] text-[#486581] flex items-center gap-1 justify-end">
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
