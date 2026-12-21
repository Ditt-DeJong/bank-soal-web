import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { MotionConfig } from 'framer-motion';
import type { User } from '@supabase/supabase-js';
import { COURSES, getCourseById } from './data/courses';
import { supabase } from './lib/supabase';
import type {
  AllProgressState,
  CourseId,
  Question,
  QuestionTypeId,
  QuizMode,
} from './types/quiz';
import {
  deleteCloudCourseProgress,
  fetchCloudData,
  mergeGuestAndCloud,
  syncFullStateToCloud,
  syncProfileToCloud,
  syncSessionOutcomeToCloud,
} from './utils/cloudSync';
import { buildMixedSession, buildTypedSession, getFilteredPoolStats } from './utils/sessionBuilder';
import { COURSE_THEMES, type GameProfileState } from './utils/gamification';
import {
  createDefaultGameProfile,
  createEmptyProgress,
  getCourseStats,
  loadGameProfile,
  loadProgress,
  recordQuestionResults,
  recordSessionHistory,
  resetCourseProgress,
  saveGameProfile,
  saveProgress,
} from './utils/storage';
import { GameHud, type CloudSyncStatus } from './components/GameHud';
import { ProfileAchievementsModal } from './components/ProfileAchievementsModal';
import { AuthModal } from './components/AuthModal';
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
  const [profile, setProfile] = useState<GameProfileState>(() => loadGameProfile());
  const [route, setRoute] = useState<ViewState>({ view: 'home' });
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('guest');
  const [syncError, setSyncError] = useState<string | null>(null);

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const profileRef = useRef(profile);
  profileRef.current = profile;
  const hydratedUserIdRef = useRef<string | null>(null);

  const hydrateCloudSession = useCallback(async (user: User) => {
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const cloud = await fetchCloudData(user.id);
      const metadataName =
        typeof user.user_metadata?.player_name === 'string'
          ? user.user_metadata.player_name
          : undefined;

      const merged = mergeGuestAndCloud(
        profileRef.current,
        progressRef.current,
        cloud.profile,
        cloud.progress,
        metadataName,
      );

      setProfile(merged.profile);
      saveGameProfile(merged.profile);
      setProgress(merged.progress);
      saveProgress(merged.progress);

      if (merged.needsCloudUpload) {
        await syncFullStateToCloud(user.id, merged.profile, merged.progress);
      }
      setSyncStatus('synced');
    } catch (err) {
      setSyncStatus('error');
      setSyncError(err instanceof Error ? err.message : 'Gagal menyinkronkan data cloud.');
    }
  }, []);

  useEffect(() => {
    if (!supabase) return;
    let active = true;

    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const user = data.session?.user ?? null;
      setAuthUser(user);
      if (user) {
        hydratedUserIdRef.current = user.id;
        void hydrateCloudSession(user);
      } else {
        setSyncStatus('guest');
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const user = session?.user ?? null;
      setAuthUser(user);

      if (user && (event === 'SIGNED_IN' || event === 'INITIAL_SESSION' || event === 'USER_UPDATED')) {
        if (hydratedUserIdRef.current !== user.id) {
          hydratedUserIdRef.current = user.id;
          void hydrateCloudSession(user);
        }
      } else if (!user && event === 'SIGNED_OUT') {
        hydratedUserIdRef.current = null;
        setSyncStatus('guest');
        setSyncError(null);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [hydrateCloudSession]);

  useEffect(() => {
    const applyHash = () => {
      const h = window.location.hash;
      const match = h.match(
        /^#\/course\/(agama|akuntansi|dti|ekonomi|english|matpem|pancasila|sim)(?:\/(examples|formulas|topics))?$/,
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
  };

  const navigateCourse = (
    courseId: CourseId,
    tab: 'practice' | 'examples' | 'formulas' | 'topics' = 'practice',
  ) => {
    window.location.hash = tab === 'practice' ? `#/course/${courseId}` : `#/course/${courseId}/${tab}`;
    setRoute({ view: 'course', courseId, tab });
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

  const pushProfileToCloud = (nextProfile: GameProfileState) => {
    if (!authUser) return;
    setSyncStatus('syncing');
    setSyncError(null);
    void syncProfileToCloud(authUser.id, nextProfile)
      .then(() => setSyncStatus('synced'))
      .catch((err) => {
        setSyncStatus('error');
        setSyncError(err instanceof Error ? err.message : 'Gagal menyinkronkan profil.');
      });
  };

  const updateProfile = (patch: Partial<GameProfileState>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      saveGameProfile(next);
      pushProfileToCloud(next);
      return next;
    });
  };

  const handleManualSync = () => {
    if (!authUser) return;
    setSyncStatus('syncing');
    setSyncError(null);
    void syncFullStateToCloud(authUser.id, profileRef.current, progressRef.current)
      .then(() => setSyncStatus('synced'))
      .catch((err) => {
        setSyncStatus('error');
        setSyncError(err instanceof Error ? err.message : 'Gagal menyinkronkan ke cloud.');
      });
  };

  const handleSignOut = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    hydratedUserIdRef.current = null;
    const cleanProfile = createDefaultGameProfile();
    const cleanProgress = createEmptyProgress();
    setAuthUser(null);
    setProfile(cleanProfile);
    setProgress(cleanProgress);
    saveGameProfile(cleanProfile);
    saveProgress(cleanProgress);
    setSyncStatus('guest');
    setSyncError(null);
    setProfileModalOpen(false);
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

  const stageStyle: CSSProperties = {
    '--stage-tint': activeCourseId
      ? COURSE_THEMES[activeCourseId].stageGlow
      : 'rgba(43, 210, 255, 0.08)',
  } as CSSProperties;

  const totalBankQuestions = COURSES.reduce((s, c) => s + c.questions.length, 0);
  const totalBankExamples = COURSES.reduce((s, c) => s + c.solvedExamples.length, 0);
  const totalAnsweredAll = COURSES.reduce(
    (s, c) => s + getCourseStats(progress[c.id], c.questions).answeredCount,
    0,
  );
  const totalCorrectAll = COURSES.reduce(
    (s, c) => s + getCourseStats(progress[c.id], c.questions).correctCount,
    0,
  );
  const overallAccuracyAll =
    totalAnsweredAll > 0 ? Math.round((totalCorrectAll / totalAnsweredAll) * 100) : 0;

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={stageStyle}
        className="min-h-[100dvh] flex flex-col bg-console-chassis text-[#F4F5F8]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 rounded-xl bg-[#F59E0B] text-[#0D0E12] px-4 py-2 text-xs font-bold shadow-lg"
        >
          Langsung ke konten utama
        </a>

        <GameHud
          courses={COURSES}
          profile={profile}
          activeView={activeView}
          activeCourseId={activeCourseId}
          userEmail={authUser?.email ?? null}
          syncStatus={syncStatus}
          onGoHome={navigateHome}
          onOpenExamples={(cid) => navigateCourse(cid, 'examples')}
          onOpenFormulas={(cid) => navigateCourse(cid, 'formulas')}
          onNavigateCourse={(cid) => navigateCourse(cid, 'practice')}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenAuth={() => setAuthModalOpen(true)}
        />

        <main id="main-content" className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5">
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
                  if (authUser) {
                    setSyncStatus('syncing');
                    setSyncError(null);
                    void deleteCloudCourseProgress(authUser.id, course.id)
                      .then(() => setSyncStatus('synced'))
                      .catch((err) => {
                        setSyncStatus('error');
                        setSyncError(
                          err instanceof Error ? err.message : 'Gagal menghapus progres cloud.',
                        );
                      });
                  }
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

                  if (authUser) {
                    setSyncStatus('syncing');
                    setSyncError(null);
                    void syncSessionOutcomeToCloud(
                      authUser.id,
                      course.id,
                      results.map((r) => r.questionId),
                      nextProgress,
                      sessionEntry,
                      profileRef.current,
                    )
                      .then(() => setSyncStatus('synced'))
                      .catch((err) => {
                        setSyncStatus('error');
                        setSyncError(
                          err instanceof Error ? err.message : 'Gagal menyimpan sesi ke cloud.',
                        );
                      });
                  }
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
            <div className="console-surface rounded-3xl p-8 text-center space-y-4 my-6">
              <h1 className="text-xl font-extrabold text-[#F4F5F8]">Halaman tidak ditemukan</h1>
              <p className="text-sm text-[#A1A8B8]">
                Alamat yang dibuka tidak cocok dengan salah satu dari {COURSES.length} mata kuliah yang tersedia.
              </p>
              <button
                type="button"
                onClick={navigateHome}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F59E0B] text-[#0D0E12] text-xs font-extrabold"
              >
                Kembali ke Beranda
              </button>
            </div>
          )}
        </main>

        <footer className="border-t border-white/[0.06] py-5 px-4 sm:px-6 text-xs text-[#8E95A6]">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>
              Bank Soal Perkuliahan • {COURSES.length} Mata Kuliah, {totalBankQuestions} Soal, {totalBankExamples} Contoh Terjawab
            </span>
            <span className="font-mono text-[11px]">
              Pintasan: Panah Kiri/Kanan (pilih kartu) • Angka 1-4 (opsi PG) • Esc (tutup dialog)
            </span>
          </div>
        </footer>

        {profileModalOpen && (
          <ProfileAchievementsModal
            profile={profile}
            totalAnswered={totalAnsweredAll}
            totalQuestions={totalBankQuestions}
            overallAccuracy={overallAccuracyAll}
            userEmail={authUser?.email ?? null}
            syncStatus={syncStatus}
            syncError={syncError}
            onUpdateProfile={updateProfile}
            onOpenAuth={() => setAuthModalOpen(true)}
            onSyncNow={handleManualSync}
            onSignOut={() => void handleSignOut()}
            onClose={() => setProfileModalOpen(false)}
          />
        )}

        {authModalOpen && (
          <AuthModal
            defaultDisplayName={profile.playerName}
            onClose={() => setAuthModalOpen(false)}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
