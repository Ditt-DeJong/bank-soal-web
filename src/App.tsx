import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { COURSES, getCourseById } from './data/courses';
import { getTotalFormulaCount } from './data/formulas';
import type {
  AllProgressState,
  CourseId,
  Question,
  QuestionTypeId,
  QuizMode,
} from './types/quiz';
import { COURSE_THEMES, DECK_ORDER } from './utils/courseThemes';
import { buildMixedSession, buildTypedSession, getFilteredPoolStats } from './utils/sessionBuilder';
import {
  loadProgress,
  recordQuestionResults,
  recordSessionHistory,
  resetCourseProgress,
} from './utils/storage';
import { GameHud } from './components/GameHud';
import { HomePage } from './pages/HomePage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { QuizSessionPage } from './pages/QuizSessionPage';

type ViewState =
  | { view: 'home' }
  | { view: 'course'; courseId: CourseId; tab: 'practice' | 'examples' | 'formulas' | 'topics' }
  | {
      view: 'session';
      sessionKey: number;
      courseId: CourseId;
      questions: Question[];
      mode: QuizMode;
      filterType: QuestionTypeId | 'mixed';
      topicFilter?: string;
      examMinutes: number;
    }
  | { view: 'not-found' };

export function App() {
  const [progress, setProgress] = useState<AllProgressState>(() => loadProgress());
  const [route, setRoute] = useState<ViewState>({ view: 'home' });

  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash;
      const match = h.match(
        /^#\/course\/(agama|akuntansi|dti|ekonomi|english|manajemen|matpem|pancasila|sim)(?:\/(examples|formulas|topics))?$/,
      );
      if (match) {
        const cid = match[1] as CourseId;
        const tab = (match[2] as 'examples' | 'formulas' | 'topics' | undefined) ?? 'practice';
        setRoute((prev) =>
          prev.view === 'course' && prev.courseId === cid && prev.tab === tab
            ? prev
            : { view: 'course', courseId: cid, tab },
        );
      } else if (!h || h === '#/' || h === '#') {
        setRoute((prev) => (prev.view === 'home' ? prev : { view: 'home' }));
      } else {
        setRoute({ view: 'not-found' });
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const navigateHome = () => {
    window.location.hash = '#/';
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateCourse = (
    courseId: CourseId,
    tab: 'practice' | 'examples' | 'formulas' | 'topics' = 'practice',
  ) => {
    window.location.hash = tab === 'practice' ? `#/course/${courseId}` : `#/course/${courseId}/${tab}`;
    setRoute({ view: 'course', courseId, tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startSession = (
    courseId: CourseId,
    filterType: QuestionTypeId | 'mixed',
    mode: QuizMode,
    examMinutes = 15,
    topic?: string,
  ) => {
    const course = getCourseById(courseId);
    if (!course) return;
    const courseProg = progress[courseId];
    const cleanTopic = topic && topic !== 'all' ? topic : undefined;
    const questions =
      filterType === 'mixed'
        ? buildMixedSession(course, courseProg, 10, cleanTopic)
        : buildTypedSession(course, filterType, courseProg, 10, cleanTopic);

    setRoute({
      view: 'session',
      sessionKey: Date.now(),
      courseId,
      questions,
      mode,
      filterType,
      topicFilter: cleanTopic,
      examMinutes,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCourseId =
    route.view === 'course' || route.view === 'session' ? route.courseId : undefined;
  const activeView =
    route.view === 'home' || route.view === 'not-found'
      ? 'home'
      : route.view === 'session'
      ? 'session'
      : route.tab === 'examples'
      ? 'examples'
      : route.tab === 'formulas'
      ? 'formulas'
      : 'course';

  const totalBankQuestions = COURSES.reduce((s, c) => s + c.questions.length, 0);
  const totalBankExamples = COURSES.reduce((s, c) => s + c.solvedExamples.length, 0);
  const totalBankFormulas = getTotalFormulaCount();
  const orderedCourses = DECK_ORDER.map((id) => COURSES.find((c) => c.id === id)!).filter(Boolean);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] flex flex-col storybook-canvas text-[#102A43]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-xl bg-[#F9C846] text-[#102A43] px-4 py-2 text-xs font-bold shadow-lg"
        >
          Langsung ke konten utama
        </a>

        <GameHud
          courses={COURSES}
          activeView={activeView}
          activeCourseId={activeCourseId}
          onGoHome={navigateHome}
          onOpenExamples={(cid) => navigateCourse(cid, 'examples')}
          onOpenFormulas={(cid) => navigateCourse(cid, 'formulas')}
          onNavigateCourse={(cid) => navigateCourse(cid, 'practice')}
        />

        <main id="main-content" className="flex-1 w-full">
          {route.view === 'home' && (
            <HomePage
              courses={COURSES}
              progress={progress}
              onOpenCourse={(id, tab) => navigateCourse(id, tab ?? 'practice')}
              onStartQuickMixed={(id, mode) => startSession(id, 'mixed', mode, 15)}
            />
          )}

          {route.view === 'course' && (() => {
            const course = getCourseById(route.courseId);
            if (!course) return null;
            return (
              <CourseDetailPage
                key={`${course.id}-${route.tab}`}
                course={course}
                courseProgress={progress[course.id]}
                initialTab={route.tab}
                onBack={navigateHome}
                onStartSession={(filterType, mode, mins, topic) =>
                  startSession(course.id, filterType, mode, mins, topic)
                }
                onResetProgress={() => {
                  setProgress((prev) => resetCourseProgress(prev, course.id));
                }}
              />
            );
          })()}

          {route.view === 'session' && (() => {
            const course = getCourseById(route.courseId);
            if (!course) return null;
            const poolStats = getFilteredPoolStats(
              course,
              progress[course.id],
              route.filterType,
              route.topicFilter,
            );
            return (
              <QuizSessionPage
                key={route.sessionKey}
                course={course}
                questions={route.questions}
                mode={route.mode}
                filterType={route.filterType}
                topicFilter={route.topicFilter}
                examMinutes={route.examMinutes}
                unseenRemaining={poolStats.unseenCount}
                onCompleteSession={(results, durationSeconds) => {
                  const score = results.filter((r) => r.correct).length;
                  const sessionEntry = {
                    id: String(Date.now()),
                    courseId: course.id,
                    mode: route.mode,
                    filterType: route.filterType,
                    topic: route.topicFilter,
                    score,
                    total: results.length,
                    durationSeconds,
                    completedAt: Date.now(),
                  };

                  const p1 = recordQuestionResults(progress, course.id, results);
                  const nextProgress = recordSessionHistory(p1, sessionEntry);
                  setProgress(nextProgress);
                }}
                onTryAnother10={() =>
                  startSession(
                    course.id,
                    route.filterType,
                    route.mode,
                    route.examMinutes,
                    route.topicFilter,
                  )
                }
                onExit={() => navigateCourse(course.id, 'practice')}
              />
            );
          })()}

          {route.view === 'not-found' && (
            <div className="max-w-xl mx-auto px-4 sm:px-6 py-12">
              <div className="card-daylight rounded-3xl p-8 text-center space-y-4">
                <h1 className="font-display text-2xl font-bold text-[#102A43]">Halaman tidak ditemukan</h1>
                <p className="text-sm text-[#486581]">
                  Alamat yang dibuka tidak cocok dengan salah satu dari {COURSES.length} mata kuliah yang tersedia.
                </p>
                <button
                  type="button"
                  onClick={navigateHome}
                  className="btn-3d-sun min-h-[44px] px-6 py-2.5 rounded-full text-xs font-bold"
                >
                  Kembali ke Beranda
                </button>
              </div>
            </div>
          )}
        </main>

        {/* Deep Ocean-Teal Storybook Footer (hidden on active quiz for calm focus) */}
        {route.view !== 'session' && (
          <footer className="relative bg-[#0F766E] text-white mt-auto">
            <svg
              viewBox="0 0 1440 42"
              className={`block w-full h-7 sm:h-10 text-[#0F766E] ${
                route.view === 'home' ? 'bg-[#EAF9F5]' : 'bg-[#F4FAFF]'
              }`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M0,18 C320,46 640,0 960,24 C1200,42 1360,12 1440,20 L1440,42 L0,42 Z"
              />
            </svg>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2">
                  <span className="font-display text-xl font-bold text-white">Bank Soal</span>
                </div>
                <p className="text-sm text-[#E6FFFA] leading-relaxed max-w-sm">
                  {COURSES.length} mata kuliah, {totalBankQuestions} soal latihan, {totalBankExamples}{' '}
                  contoh terjawab, dan {totalBankFormulas} rumus materi. Semua progres tersimpan otomatis di browser Anda.
                </p>
              </div>

              <div className="md:col-span-4 space-y-2.5">
                <h2 className="font-display text-sm font-semibold text-white">Mata Kuliah</h2>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs">
                  {orderedCourses.map((c) => (
                    <a
                      key={c.id}
                      href={`#/course/${c.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateCourse(c.id, 'practice');
                      }}
                      className="text-[#E6FFFA] hover:text-white hover:underline py-1"
                    >
                      {COURSE_THEMES[c.id].cardTitle}
                    </a>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 space-y-2.5">
                <h2 className="font-display text-sm font-semibold text-white">Pintasan Keyboard</h2>
                <div className="space-y-1.5 text-xs text-[#E6FFFA]">
                  <div className="flex items-center gap-2">
                    <kbd className="px-2 py-0.5 rounded bg-white/15 border border-white/30 font-mono text-[11px] text-white">
                      1-4
                    </kbd>
                    <span>Pilih opsi pilihan ganda</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <kbd className="px-2 py-0.5 rounded bg-white/15 border border-white/30 font-mono text-[11px] text-white">
                      Esc
                    </kbd>
                    <span>Tutup dialog dan menu</span>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
