import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BADGES,
  STARTER_ARTIFACT_IDS,
  getLevelInfo,
} from '../data/culturalData';
import type {
  CategoryId,
  CelebrationItem,
  PlayerProgress,
  QuizCategorySelection,
} from '../types/game';
import { soundEngine } from '../utils/soundEngine';

const STORAGE_KEY = 'nusantara_quest_progress_v1';

const createDefaultProgress = (): PlayerProgress => ({
  xp: 0,
  unlockedArtifactIds: [...STARTER_ARTIFACT_IDS],
  unlockedBadgeIds: [],
  categoryStats: {
    food: { gamesPlayed: 0, bestScore: 0, totalCorrect: 0 },
    clothing: { gamesPlayed: 0, bestScore: 0, totalCorrect: 0 },
    instruments: { gamesPlayed: 0, bestScore: 0, totalCorrect: 0 },
    dance: { gamesPlayed: 0, bestScore: 0, totalCorrect: 0 },
  },
  bestStreak: 0,
  totalQuizzesCompleted: 0,
  totalAnswered: 0,
  totalCorrect: 0,
  perfectQuizzes: 0,
  preferences: {
    relaxedMode: false,
    soundEnabled: true,
    musicEnabled: false,
  },
});

function loadStoredProgress(): PlayerProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    const defaults = createDefaultProgress();
    const mergedArtifacts = Array.from(
      new Set([...STARTER_ARTIFACT_IDS, ...(parsed.unlockedArtifactIds ?? [])]),
    );
    return {
      ...defaults,
      ...parsed,
      unlockedArtifactIds: mergedArtifacts,
      unlockedBadgeIds: Array.isArray(parsed.unlockedBadgeIds)
        ? parsed.unlockedBadgeIds
        : [],
      categoryStats: {
        food: { ...defaults.categoryStats.food, ...(parsed.categoryStats?.food ?? {}) },
        clothing: {
          ...defaults.categoryStats.clothing,
          ...(parsed.categoryStats?.clothing ?? {}),
        },
        instruments: {
          ...defaults.categoryStats.instruments,
          ...(parsed.categoryStats?.instruments ?? {}),
        },
        dance: { ...defaults.categoryStats.dance, ...(parsed.categoryStats?.dance ?? {}) },
      },
      preferences: {
        ...defaults.preferences,
        ...(parsed.preferences ?? {}),
      },
    };
  } catch {
    return createDefaultProgress();
  }
}

export function usePlayerProgress() {
  const [progress, setProgress] = useState<PlayerProgress>(loadStoredProgress);
  const [celebrationQueue, setCelebrationQueue] = useState<CelebrationItem[]>([]);
  const progressRef = useRef<PlayerProgress>(progress);

  useEffect(() => {
    progressRef.current = progress;
    soundEngine.setEnabled(progress.preferences.soundEnabled);
    soundEngine.setMusicEnabled(progress.preferences.musicEnabled);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [progress]);

  // If the user previously left Music ON, resume Web Audio cleanly on first interaction
  useEffect(() => {
    if (!progress.preferences.musicEnabled) return;
    const handleFirstGesture = () => {
      soundEngine.resumeMusicIfEnabled();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    window.addEventListener('keydown', handleFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [progress.preferences.musicEnabled]);

  useEffect(() => {
    return () => {
      soundEngine.setMusicEnabled(false);
    };
  }, []);

  const levelInfo = useMemo(() => getLevelInfo(progress.xp), [progress.xp]);

  const enqueueCelebrations = useCallback((items: CelebrationItem[]) => {
    if (items.length === 0) return;
    soundEngine.playCelebration();
    setCelebrationQueue((prev) => [...prev, ...items]);
  }, []);

  const dismissCelebration = useCallback(() => {
    setCelebrationQueue((prev) => prev.slice(1));
  }, []);

  const evaluateMilestones = useCallback(
    (prevProgress: PlayerProgress, nextProgress: PlayerProgress): PlayerProgress => {
      const prevLevel = getLevelInfo(prevProgress.xp);
      const nextLevel = getLevelInfo(nextProgress.xp);
      const newCelebrations: CelebrationItem[] = [];

      if (nextLevel.level > prevLevel.level) {
        newCelebrations.push({
          id: `level-${nextLevel.level}-${Date.now()}`,
          kind: 'level',
          title: `Level ${nextLevel.level} Reached!`,
          subtitle: nextLevel.title,
          description:
            'Your curiosity across the Indonesian archipelago earned you a new Explorer rank!',
          levelNumber: nextLevel.level,
        });
      }

      const newlyEarnedBadgeIds: string[] = [];
      for (const badge of BADGES) {
        if (
          !nextProgress.unlockedBadgeIds.includes(badge.id) &&
          badge.checkUnlocked(nextProgress, nextLevel.level)
        ) {
          newlyEarnedBadgeIds.push(badge.id);
          newCelebrations.push({
            id: `${badge.id}-${Date.now()}`,
            kind: 'badge',
            title: badge.title,
            subtitle: 'New Badge Unlocked',
            description: badge.description,
            badgeIcon: badge.icon,
          });
        }
      }

      if (newCelebrations.length > 0) {
        enqueueCelebrations(newCelebrations);
      }

      if (newlyEarnedBadgeIds.length === 0) {
        return nextProgress;
      }

      return {
        ...nextProgress,
        unlockedBadgeIds: [...nextProgress.unlockedBadgeIds, ...newlyEarnedBadgeIds],
      };
    },
    [enqueueCelebrations],
  );

  const recordAnswer = useCallback(
    (params: {
      category: CategoryId;
      isCorrect: boolean;
      xpEarned: number;
      currentStreak: number;
      linkedArtifactId: string;
    }): { unlockedNewArtifact: boolean } => {
      const currentSnapshot = progressRef.current;
      const alreadyUnlocked = currentSnapshot.unlockedArtifactIds.includes(
        params.linkedArtifactId,
      );
      const unlockedNewArtifact =
        !alreadyUnlocked &&
        (params.isCorrect || currentSnapshot.preferences.relaxedMode);

      setProgress((prev) => {
        const prevAlreadyUnlocked = prev.unlockedArtifactIds.includes(
          params.linkedArtifactId,
        );
        const shouldUnlock =
          !prevAlreadyUnlocked && (params.isCorrect || prev.preferences.relaxedMode);

        const nextArtifacts = shouldUnlock
          ? [...prev.unlockedArtifactIds, params.linkedArtifactId]
          : prev.unlockedArtifactIds;

        const prevCatStat = prev.categoryStats[params.category];
        const nextProgress: PlayerProgress = {
          ...prev,
          xp: prev.xp + params.xpEarned,
          unlockedArtifactIds: nextArtifacts,
          bestStreak: Math.max(prev.bestStreak, params.currentStreak),
          totalAnswered: prev.totalAnswered + 1,
          totalCorrect: prev.totalCorrect + (params.isCorrect ? 1 : 0),
          categoryStats: {
            ...prev.categoryStats,
            [params.category]: {
              ...prevCatStat,
              totalCorrect: prevCatStat.totalCorrect + (params.isCorrect ? 1 : 0),
            },
          },
        };

        return evaluateMilestones(prev, nextProgress);
      });

      return { unlockedNewArtifact };
    },
    [evaluateMilestones],
  );

  const recordQuizCompletion = useCallback(
    (params: {
      selection: QuizCategorySelection;
      score: number;
      totalQuestions: number;
      bonusXp: number;
      bestSessionStreak: number;
    }) => {
      setProgress((prev) => {
        const nextCategoryStats = { ...prev.categoryStats };
        if (params.selection !== 'mixed') {
          const current = nextCategoryStats[params.selection];
          nextCategoryStats[params.selection] = {
            ...current,
            gamesPlayed: current.gamesPlayed + 1,
            bestScore: Math.max(current.bestScore, params.score),
          };
        }

        const isPerfect =
          params.totalQuestions >= 10 && params.score === params.totalQuestions;

        const nextProgress: PlayerProgress = {
          ...prev,
          xp: prev.xp + params.bonusXp,
          bestStreak: Math.max(prev.bestStreak, params.bestSessionStreak),
          totalQuizzesCompleted: prev.totalQuizzesCompleted + 1,
          perfectQuizzes: prev.perfectQuizzes + (isPerfect ? 1 : 0),
          categoryStats: nextCategoryStats,
        };

        return evaluateMilestones(prev, nextProgress);
      });
    },
    [evaluateMilestones],
  );

  const toggleRelaxedMode = useCallback(() => {
    soundEngine.playTap();
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        relaxedMode: !prev.preferences.relaxedMode,
      },
    }));
  }, []);

  const toggleSound = useCallback(() => {
    setProgress((prev) => {
      const nextEnabled = !prev.preferences.soundEnabled;
      soundEngine.setEnabled(nextEnabled);
      if (nextEnabled) {
        soundEngine.playTap();
      }
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          soundEnabled: nextEnabled,
        },
      };
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setProgress((prev) => {
      const nextEnabled = !prev.preferences.musicEnabled;
      soundEngine.setMusicEnabled(nextEnabled);
      if (prev.preferences.soundEnabled) {
        soundEngine.playTap();
      }
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          musicEnabled: nextEnabled,
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    soundEngine.setMusicEnabled(false);
    setProgress(fresh);
    setCelebrationQueue([]);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  }, []);

  return {
    progress,
    levelInfo,
    activeCelebration: celebrationQueue[0] ?? null,
    celebrationCount: celebrationQueue.length,
    dismissCelebration,
    recordAnswer,
    recordQuizCompletion,
    toggleRelaxedMode,
    toggleSound,
    toggleMusic,
    resetProgress,
  };
}
