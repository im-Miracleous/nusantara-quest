import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArtifactGallery } from './components/ArtifactGallery';
import { BadgesView } from './components/BadgesView';
import { CelebrationModal } from './components/CelebrationModal';
import { HomeHub } from './components/HomeHub';
import {
  DesktopTopBar,
  MobileBottomTabs,
  MobileTopBar,
} from './components/NavigationChrome';
import { QuizArena } from './components/QuizArena';
import { usePlayerProgress } from './hooks/usePlayerProgress';
import type { AppView, QuizCategorySelection } from './types/game';
import { soundEngine } from './utils/soundEngine';

const PAGE_EASE = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const {
    progress,
    levelInfo,
    activeCelebration,
    celebrationCount,
    dismissCelebration,
    recordAnswer,
    recordQuizCompletion,
    toggleRelaxedMode,
    toggleSound,
    toggleMusic,
    resetProgress,
  } = usePlayerProgress();

  const [activeView, setActiveView] = useState<AppView>('home');
  const [quizSelection, setQuizSelection] = useState<QuizCategorySelection>('food');
  const [quizSessionKey, setQuizSessionKey] = useState(0);

  const handleNavigate = (view: AppView) => {
    soundEngine.playTap();
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = (selection: QuizCategorySelection) => {
    soundEngine.playTap();
    setQuizSelection(selection);
    setQuizSessionKey((prev) => prev + 1);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchToRelaxedAndRestart = () => {
    if (!progress.preferences.relaxedMode) {
      toggleRelaxedMode();
    }
    setQuizSessionKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewKey =
    activeView === 'quiz' ? `quiz-${quizSelection}-${quizSessionKey}` : activeView;

  return (
    <MotionConfig reducedMotion="user">
      <div className="batik-kawung-bg min-h-screen text-[#FDF8EE]">
        <DesktopTopBar
          activeView={activeView}
          onNavigate={handleNavigate}
          onStartMixedQuiz={() => handleStartQuiz('mixed')}
          soundEnabled={progress.preferences.soundEnabled}
          musicEnabled={progress.preferences.musicEnabled}
          onToggleSound={toggleSound}
          onToggleMusic={toggleMusic}
        />

        <MobileTopBar
          onNavigate={handleNavigate}
          soundEnabled={progress.preferences.soundEnabled}
          musicEnabled={progress.preferences.musicEnabled}
          onToggleSound={toggleSound}
          onToggleMusic={toggleMusic}
        />

        <main className="overflow-x-clip">
          <AnimatePresence mode="wait">
            <motion.div
              key={viewKey}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: PAGE_EASE }}
            >
              {activeView === 'home' && (
                <HomeHub
                  progress={progress}
                  levelInfo={levelInfo}
                  onStartQuiz={handleStartQuiz}
                  onNavigate={handleNavigate}
                  onToggleRelaxedMode={toggleRelaxedMode}
                  onResetProgress={resetProgress}
                />
              )}

              {activeView === 'quiz' && (
                <QuizArena
                  selection={quizSelection}
                  relaxedMode={progress.preferences.relaxedMode}
                  onExit={() => handleNavigate('home')}
                  onOpenGallery={() => handleNavigate('gallery')}
                  onSwitchToRelaxedAndRestart={handleSwitchToRelaxedAndRestart}
                  onRecordAnswer={recordAnswer}
                  onRecordCompletion={recordQuizCompletion}
                />
              )}

              {activeView === 'gallery' && (
                <ArtifactGallery
                  unlockedArtifactIds={progress.unlockedArtifactIds}
                  onStartCategoryQuiz={(category) => handleStartQuiz(category)}
                />
              )}

              {activeView === 'badges' && (
                <BadgesView progress={progress} levelInfo={levelInfo} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <MobileBottomTabs
          activeView={activeView}
          onNavigate={handleNavigate}
          unlockedArtifactCount={progress.unlockedArtifactIds.length}
          unlockedBadgeCount={progress.unlockedBadgeIds.length}
        />

        <CelebrationModal
          item={activeCelebration}
          remainingCount={celebrationCount}
          onDismiss={dismissCelebration}
        />
      </div>
    </MotionConfig>
  );
}
