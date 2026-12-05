import { CheckCircle2, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { ARTIFACTS, BADGES } from '../data/culturalData';
import type { LevelInfo, PlayerProgress } from '../types/game';
import { BadgeIcon } from './CulturalIcons';

interface BadgesViewProps {
  progress: PlayerProgress;
  levelInfo: LevelInfo;
}

export function BadgesView({ progress, levelInfo }: BadgesViewProps) {
  const unlockedSet = new Set(progress.unlockedBadgeIds);
  const accuracy =
    progress.totalAnswered > 0
      ? Math.round((progress.totalCorrect / progress.totalAnswered) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-4 pb-24 md:px-6 md:pt-8 md:pb-14">
      {/* Header & Explorer Stats */}
      <section className="batik-gold-frame rounded-3xl bg-[#1B244A] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#F2B830]">
              Explorer Achievements · Level {levelInfo.level} {levelInfo.title}
            </p>
            <h1 className="font-display text-2xl font-bold text-[#FDF8EE] sm:text-3xl">
              Nusantara Badges
            </h1>
            <p className="max-w-xl text-sm text-[#FDF8EE]/75">
              Collect golden heritage badges by building answer streaks, mastering
              cultural realms, and discovering artifacts.
            </p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="font-mono text-xl font-bold text-[#F9D976] tabular-nums">
              {progress.unlockedBadgeIds.length} / {BADGES.length}
            </p>
            <p className="text-xs text-[#FDF8EE]/65">Badges Earned</p>
          </div>
        </div>

        {/* Clean 4-column explorer stats strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#F2B830]/20 bg-[#131A36]/75 p-4 sm:grid-cols-4">
          <div>
            <p className="text-xs text-[#FDF8EE]/60">Total XP</p>
            <p className="font-mono mt-0.5 text-lg font-bold text-[#F9D976] tabular-nums">
              {progress.xp}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#FDF8EE]/60">Accuracy</p>
            <p className="font-mono mt-0.5 text-lg font-bold text-[#14B8A6] tabular-nums">
              {accuracy}%
            </p>
          </div>
          <div>
            <p className="text-xs text-[#FDF8EE]/60">Best Streak</p>
            <p className="font-mono mt-0.5 text-lg font-bold text-[#FDF8EE] tabular-nums">
              {progress.bestStreak}x
            </p>
          </div>
          <div>
            <p className="text-xs text-[#FDF8EE]/60">Artifacts</p>
            <p className="font-mono mt-0.5 text-lg font-bold text-[#FDF8EE] tabular-nums">
              {progress.unlockedArtifactIds.length}/{ARTIFACTS.length}
            </p>
          </div>
        </div>
      </section>

      {/* 12-Badge Showcase Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {BADGES.map((badge, idx) => {
          const isUnlocked = unlockedSet.has(badge.id);

          return (
            <motion.article
              key={badge.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                delay: Math.min(idx * 0.03, 0.22),
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -2 }}
              className={`flex items-start gap-4 rounded-2xl p-4 sm:p-5 ${
                isUnlocked
                  ? 'batik-gold-frame bg-[#1B244A]'
                  : 'border border-[#F2B830]/15 bg-[#161E3D]/85'
              }`}
            >
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                  isUnlocked
                    ? 'border-[#F2B830] bg-gradient-to-br from-[#F2B830]/25 to-[#C8233B]/25 text-[#F9D976]'
                    : 'border-[#FDF8EE]/15 bg-[#131A36] text-[#FDF8EE]/30'
                }`}
              >
                {isUnlocked ? (
                  <BadgeIcon icon={badge.icon} className="h-6 w-6" />
                ) : (
                  <Lock className="h-5 w-5" />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h2
                    className={`font-display text-base font-bold ${
                      isUnlocked ? 'text-[#FDF8EE]' : 'text-[#FDF8EE]/55'
                    }`}
                  >
                    {badge.title}
                  </h2>
                  {isUnlocked && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#14B8A6]"
                      aria-label="Unlocked"
                    />
                  )}
                </div>

                <p
                  className={`text-sm leading-relaxed ${
                    isUnlocked ? 'text-[#FDF8EE]/80' : 'text-[#FDF8EE]/50'
                  }`}
                >
                  {isUnlocked ? badge.description : badge.hint}
                </p>
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
