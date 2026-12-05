import { useState } from 'react';
import {
  ChevronRight,
  Clock,
  Heart,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ARTIFACTS, BADGES, CATEGORIES, HERO_BANNER_IMAGE } from '../data/culturalData';
import type {
  AppView,
  CategoryId,
  LevelInfo,
  PlayerProgress,
  QuizCategorySelection,
} from '../types/game';
import { BatikCornerOrnament, CategoryIcon } from './CulturalIcons';
import { ResilientImage } from './ResilientImage';

interface HomeHubProps {
  progress: PlayerProgress;
  levelInfo: LevelInfo;
  onStartQuiz: (selection: QuizCategorySelection) => void;
  onNavigate: (view: AppView) => void;
  onToggleRelaxedMode: () => void;
  onResetProgress: () => void;
}

export function HomeHub({
  progress,
  levelInfo,
  onStartQuiz,
  onNavigate,
  onToggleRelaxedMode,
  onResetProgress,
}: HomeHubProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const getCategoryArtifactProgress = (categoryId: CategoryId) => {
    const total = ARTIFACTS.filter((a) => a.category === categoryId).length;
    const unlocked = ARTIFACTS.filter(
      (a) => a.category === categoryId && progress.unlockedArtifactIds.includes(a.id),
    ).length;
    return { unlocked, total };
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-4 pb-24 md:space-y-8 md:px-6 md:pt-8 md:pb-14">
      {/* Hero Banner & Explorer Level Bar */}
      <section className="batik-gold-frame relative overflow-hidden rounded-3xl bg-[#1B244A]">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Illustrated Nusantara Artwork */}
          <div className="relative h-44 sm:h-56 lg:col-span-5 lg:h-full">
            <ResilientImage
              src={HERO_BANNER_IMAGE}
              alt="Illustrated Indonesian archipelago with Borobudur temple and Pinisi sailing ship"
              fallbackCategory="dance"
              fallbackTitle="Nusantara Archipelago"
              className="h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#1B244A] via-[#1B244A]/35 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#1B244A]/30 lg:to-[#1B244A]"
              aria-hidden="true"
            />
          </div>

          {/* Explorer Welcome & Level Bar */}
          <div className="relative flex flex-col justify-between gap-5 p-5 sm:p-7 lg:col-span-7">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#14B8A6]">
                Indonesian Cultural Adventure · Ages 7–11
              </p>
              <h1 className="font-display text-2xl font-bold text-[#FDF8EE] sm:text-3xl lg:text-4xl">
                Explore the Wonders of Nusantara
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[#FDF8EE]/80 sm:text-base">
                Test your knowledge across Indonesia’s foods, Batik fabrics, bamboo
                instruments, and traditional dances—and unlock cultural treasures for
                your gallery!
              </p>
            </div>

            {/* Player Level Bar */}
            <div className="rounded-2xl border border-[#F2B830]/35 bg-[#131A36]/80 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-sm font-semibold text-[#F2B830] tabular-nums">
                    Level {levelInfo.level}
                  </span>
                  <span className="font-display text-base font-bold text-[#FDF8EE]">
                    {levelInfo.title}
                  </span>
                </div>
                <span className="font-mono text-xs font-medium text-[#FDF8EE]/75 tabular-nums">
                  {levelInfo.isMaxLevel
                    ? `${progress.xp} XP · Max Rank`
                    : `${levelInfo.currentLevelXp} / ${levelInfo.nextLevelXp} XP to Lv. ${levelInfo.level + 1}`}
                </span>
              </div>

              {/* XP Progress Track */}
              <div
                className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#232F5E]"
                role="progressbar"
                aria-valuenow={levelInfo.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Explorer level experience progress"
              >
                <motion.div
                  initial={false}
                  animate={{ width: `${Math.max(4, levelInfo.progressPercent)}%` }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#C8233B] via-[#F2B830] to-[#14B8A6]"
                />
              </div>

              {/* Clean unboxed summary stats (zero pills!) */}
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#FDF8EE]/75">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="transition-colors hover:text-[#F9D976]"
                >
                  <span className="font-mono font-semibold text-[#F9D976] tabular-nums">
                    {progress.unlockedArtifactIds.length}/{ARTIFACTS.length}
                  </span>{' '}
                  Artifacts
                </button>
                <span aria-hidden="true" className="text-[#FDF8EE]/35">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('badges')}
                  className="transition-colors hover:text-[#F9D976]"
                >
                  <span className="font-mono font-semibold text-[#F9D976] tabular-nums">
                    {progress.unlockedBadgeIds.length}/{BADGES.length}
                  </span>{' '}
                  Badges
                </button>
                <span aria-hidden="true" className="text-[#FDF8EE]/35">
                  ·
                </span>
                <span>
                  Best Streak{' '}
                  <span className="font-mono font-semibold text-[#14B8A6] tabular-nums">
                    {progress.bestStreak}
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quest Pacing & Audio Toolbar */}
      <section
        aria-label="Quest mode and sound controls"
        className="flex flex-col gap-3 rounded-2xl border border-[#F2B830]/20 bg-[#1B244A]/90 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        {/* Standard vs Relaxed Mode Segmented Control */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
          <div
            role="group"
            aria-label="Quiz pacing mode"
            className="inline-grid grid-cols-2 rounded-xl bg-[#131A36] p-1"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                if (progress.preferences.relaxedMode) onToggleRelaxedMode();
              }}
              aria-pressed={!progress.preferences.relaxedMode}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                !progress.preferences.relaxedMode
                  ? 'bg-[#C8233B] text-[#FDF8EE] shadow-sm'
                  : 'text-[#FDF8EE]/70 hover:text-[#FDF8EE]'
              }`}
            >
              <Clock className="h-4 w-4 shrink-0" />
              Standard Mode
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                if (!progress.preferences.relaxedMode) onToggleRelaxedMode();
              }}
              aria-pressed={progress.preferences.relaxedMode}
              className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                progress.preferences.relaxedMode
                  ? 'bg-[#14B8A6] text-[#131A36] shadow-sm'
                  : 'text-[#FDF8EE]/70 hover:text-[#FDF8EE]'
              }`}
            >
              <Heart className="h-4 w-4 shrink-0" />
              Relaxed Mode
            </motion.button>
          </div>

          <p className="text-xs leading-snug text-[#FDF8EE]/75 sm:text-sm">
            {progress.preferences.relaxedMode
              ? 'No timer & unlimited lives — read and discover at your own pace.'
              : '15-second timer & 3 lives — earn speed & streak bonuses!'}
          </p>
        </div>
      </section>

      {/* 4 Cultural Categories Grid */}
      <section aria-labelledby="categories-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              id="categories-heading"
              className="font-display text-xl font-bold text-[#FDF8EE] sm:text-2xl"
            >
              Choose Your Cultural Quest
            </h2>
            <p className="mt-0.5 text-sm text-[#FDF8EE]/70">
              10 kid-friendly questions per category with a fun fact after every answer.
            </p>
          </div>
          <span className="text-xs font-medium text-[#F9D976]/85">
            4 Realms · 40 Questions
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {CATEGORIES.map((category, idx) => {
            const stat = progress.categoryStats[category.id];
            const artProg = getCategoryArtifactProgress(category.id);

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: idx * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                className="batik-gold-frame group relative flex flex-col overflow-hidden rounded-2xl bg-[#1B244A]"
              >
                {/* Artwork Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <ResilientImage
                    src={category.image}
                    alt={`${category.name} — ${category.indonesianName}`}
                    fallbackCategory={category.id}
                    fallbackTitle={category.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1B244A] via-[#1B244A]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F2B830]/50 bg-[#131A36]/90 text-[#F2B830] shadow-md transition-transform duration-200 group-hover:scale-105">
                      <CategoryIcon category={category.id} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold leading-tight text-[#FDF8EE]">
                        {category.name}
                      </h3>
                      <p className="text-xs font-medium text-[#F9D976]">
                        {category.indonesianName}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Body & CTA */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                  <div className="space-y-2">
                    <p className="text-sm leading-relaxed text-[#FDF8EE]/80">
                      {category.tagline}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-[#FDF8EE]/65">
                      <span>
                        Best Score{' '}
                        <strong className="font-mono text-[#F9D976] tabular-nums">
                          {stat.bestScore}/10
                        </strong>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        Artifacts{' '}
                        <strong className="font-mono text-[#14B8A6] tabular-nums">
                          {artProg.unlocked}/{artProg.total}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                    onClick={() => onStartQuiz(category.id)}
                    className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#C8233B] px-4 py-2.5 text-sm font-semibold text-[#FDF8EE] shadow-md shadow-[#131A36]/40 transition-colors hover:bg-[#E0344D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B830]"
                  >
                    <span>Start {category.name} Quest</span>
                    <ChevronRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Mixed Archipelago Challenge Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="batik-gold-frame relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#232F5E] via-[#1B244A] to-[#4A1426] p-5 sm:p-6"
      >
        <BatikCornerOrnament position="tl" />
        <BatikCornerOrnament position="br" />
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F9D976]">
              <Sparkles className="h-4 w-4" />
              <span>All 4 Cultural Categories Combined</span>
            </div>
            <h2 className="font-display text-lg font-bold text-[#FDF8EE] sm:text-xl">
              Archipelago Mixed Quest
            </h2>
            <p className="max-w-lg text-sm text-[#FDF8EE]/80">
              Ready for a surprise adventure across Java, Sumatra, Bali, Sulawesi, and
              Papua? Answer 10 mixed questions from every realm!
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 520, damping: 28 }}
            onClick={() => onStartQuiz('mixed')}
            className="flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#F2B830] px-5 py-2.5 text-sm font-bold whitespace-nowrap text-[#131A36] shadow-md transition-colors hover:bg-[#F9D976] sm:w-auto"
          >
            <Shuffle className="h-4 w-4" />
            Play Mixed Quest
          </motion.button>
        </div>
      </motion.section>

      {/* Quiet Progress Reset Footer Control */}
      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F2B830]/15 pt-4 text-xs text-[#FDF8EE]/55">
        <span>Progress saves automatically in this browser.</span>

        <AnimatePresence mode="wait">
          {!confirmReset ? (
            <motion.button
              key="reset-trigger"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-[#FDF8EE]/60 transition-colors hover:text-[#F9D976]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Progress
            </motion.button>
          ) : (
            <motion.div
              key="reset-confirm"
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              transition={{ duration: 0.16 }}
              className="flex items-center gap-2"
            >
              <span className="text-[#F9D976]">Reset all XP & artifacts?</span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="min-h-[36px] rounded-lg bg-[#C8233B] px-3 py-1 font-semibold text-[#FDF8EE] hover:bg-[#E0344D]"
              >
                Confirm
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => setConfirmReset(false)}
                className="min-h-[36px] rounded-lg bg-[#232F5E] px-3 py-1 font-semibold text-[#FDF8EE]/80 hover:text-[#FDF8EE]"
              >
                Cancel
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </footer>
    </div>
  );
}
