import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Heart,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ARTIFACT_MAP,
  CATEGORY_MAP,
  buildQuizDeck,
  getComboMultiplier,
} from '../data/culturalData';
import type {
  CategoryId,
  QuizCategorySelection,
  QuizQuestion,
} from '../types/game';
import { soundEngine } from '../utils/soundEngine';
import { BatikCornerOrnament, CategoryIcon } from './CulturalIcons';

const QUESTION_SECONDS = 15;
const MAX_LIVES = 3;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

type ArenaPhase = 'ACTIVE' | 'REVEALED' | 'COMPLETE' | 'GAME_OVER';

interface QuizArenaProps {
  selection: QuizCategorySelection;
  relaxedMode: boolean;
  onExit: () => void;
  onOpenGallery: () => void;
  onSwitchToRelaxedAndRestart: () => void;
  onRecordAnswer: (params: {
    category: CategoryId;
    isCorrect: boolean;
    xpEarned: number;
    currentStreak: number;
    linkedArtifactId: string;
  }) => { unlockedNewArtifact: boolean };
  onRecordCompletion: (params: {
    selection: QuizCategorySelection;
    score: number;
    totalQuestions: number;
    bonusXp: number;
    bestSessionStreak: number;
  }) => void;
}

export function QuizArena({
  selection,
  relaxedMode,
  onExit,
  onOpenGallery,
  onSwitchToRelaxedAndRestart,
  onRecordAnswer,
  onRecordCompletion,
}: QuizArenaProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizDeck(selection),
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<ArenaPhase>('ACTIVE');
  const [timeLeft, setTimeLeft] = useState(QUESTION_SECONDS);
  const [lives, setLives] = useState(MAX_LIVES);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [timedOut, setTimedOut] = useState(false);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestSessionStreak, setBestSessionStreak] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [lastXpGain, setLastXpGain] = useState(0);
  const [lastUnlockedArtifactId, setLastUnlockedArtifactId] = useState<string | null>(
    null,
  );
  const [sessionArtifactIds, setSessionArtifactIds] = useState<string[]>([]);

  const currentQuestion = questions[currentIndex];
  const multiplier = getComboMultiplier(streak);

  const sessionTitle = useMemo(() => {
    if (selection === 'mixed') return 'Archipelago Mixed Quest';
    return `${CATEGORY_MAP[selection].name} Quest`;
  }, [selection]);

  const restartSession = useCallback(() => {
    soundEngine.playTap();
    setQuestions(buildQuizDeck(selection));
    setCurrentIndex(0);
    setPhase('ACTIVE');
    setTimeLeft(QUESTION_SECONDS);
    setLives(MAX_LIVES);
    setSelectedIndex(null);
    setTimedOut(false);
    setScore(0);
    setStreak(0);
    setBestSessionStreak(0);
    setSessionXp(0);
    setLastXpGain(0);
    setLastUnlockedArtifactId(null);
    setSessionArtifactIds([]);
  }, [selection]);

  const handleSubmitChoice = useCallback(
    (choiceIndex: number | null, wasTimeout = false) => {
      if (phase !== 'ACTIVE' || !currentQuestion) return;

      const isCorrect = choiceIndex === currentQuestion.correctIndex;
      setSelectedIndex(choiceIndex);
      setTimedOut(wasTimeout);
      setPhase('REVEALED');

      let nextStreak = 0;
      let xpEarned = 0;

      if (isCorrect) {
        nextStreak = streak + 1;
        const activeMult = getComboMultiplier(nextStreak);
        const speedBonus = relaxedMode ? 0 : Math.max(0, Math.round(timeLeft * 0.8));
        xpEarned = Math.round(20 * activeMult) + speedBonus;
        setScore((prev) => prev + 1);
        setStreak(nextStreak);
        setBestSessionStreak((prev) => Math.max(prev, nextStreak));
        soundEngine.playCorrect(nextStreak);
      } else {
        // Still award small curiosity XP for reading the fun fact!
        xpEarned = 5;
        setStreak(0);
        if (!relaxedMode) {
          setLives((prev) => Math.max(0, prev - 1));
        }
        soundEngine.playWrong();
      }

      setLastXpGain(xpEarned);
      setSessionXp((prev) => prev + xpEarned);

      const { unlockedNewArtifact } = onRecordAnswer({
        category: currentQuestion.category,
        isCorrect,
        xpEarned,
        currentStreak: nextStreak,
        linkedArtifactId: currentQuestion.linkedArtifactId,
      });

      if (unlockedNewArtifact) {
        setLastUnlockedArtifactId(currentQuestion.linkedArtifactId);
        setSessionArtifactIds((prev) =>
          prev.includes(currentQuestion.linkedArtifactId)
            ? prev
            : [...prev, currentQuestion.linkedArtifactId],
        );
        soundEngine.playArtifactUnlock();
      } else {
        setLastUnlockedArtifactId(null);
      }
    },
    [phase, currentQuestion, streak, relaxedMode, timeLeft, onRecordAnswer],
  );

  // 15-second countdown timer in Standard Mode
  useEffect(() => {
    if (relaxedMode || phase !== 'ACTIVE') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [relaxedMode, phase, currentIndex]);

  // Trigger timeout cleanly when countdown hits 0
  useEffect(() => {
    if (!relaxedMode && phase === 'ACTIVE' && timeLeft === 0) {
      handleSubmitChoice(null, true);
    }
  }, [relaxedMode, phase, timeLeft, handleSubmitChoice]);

  const handleNext = () => {
    soundEngine.playTap();

    if (!relaxedMode && lives <= 0) {
      setPhase('GAME_OVER');
      return;
    }

    if (currentIndex + 1 >= questions.length) {
      const completionBonus = score >= 8 ? 40 : 20;
      setSessionXp((prev) => prev + completionBonus);
      onRecordCompletion({
        selection,
        score,
        totalQuestions: questions.length,
        bonusXp: completionBonus,
        bestSessionStreak,
      });
      setPhase('COMPLETE');
      soundEngine.playCelebration();
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedIndex(null);
    setTimedOut(false);
    setLastUnlockedArtifactId(null);
    setTimeLeft(QUESTION_SECONDS);
    setPhase('ACTIVE');
  };

  if (phase === 'COMPLETE' || phase === 'GAME_OVER') {
    const isGameOver = phase === 'GAME_OVER';
    const accuracy = Math.round((score / questions.length) * 100);

    return (
      <div className="mx-auto max-w-2xl px-4 py-6 pb-16 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="batik-gold-frame relative overflow-hidden rounded-3xl bg-[#1B244A] p-6 text-center sm:p-8"
        >
          <BatikCornerOrnament position="tl" />
          <BatikCornerOrnament position="tr" />
          <BatikCornerOrnament position="bl" />
          <BatikCornerOrnament position="br" />

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#F2B830] bg-[#131A36] text-[#F2B830] shadow-lg">
            {isGameOver ? (
              <Heart className="h-8 w-8 text-[#E0344D]" />
            ) : (
              <Trophy className="h-8 w-8 text-[#F2B830]" />
            )}
          </div>

          <p className="mt-4 text-xs font-semibold tracking-wide text-[#14B8A6]">
            {sessionTitle}
          </p>
          <h1 className="font-display mt-1 text-2xl font-bold text-[#FDF8EE] sm:text-3xl">
            {isGameOver
              ? 'Great Effort, Explorer!'
              : score === questions.length
                ? 'Perfect Nusantara Mastery!'
                : score >= 7
                  ? 'Awesome Cultural Quest!'
                  : 'Quest Completed!'}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#FDF8EE]/80">
            {isGameOver
              ? 'You ran out of hearts this time, but every fun fact makes you smarter. Ready to try again or play without a timer in Relaxed Mode?'
              : 'Every question brings the islands of Indonesia closer to life. Check out your rewards below!'}
          </p>

          {/* Summary Metrics */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#F2B830]/25 bg-[#131A36]/80 p-4">
            <div>
              <p className="text-xs text-[#FDF8EE]/65">Score</p>
              <p className="font-mono mt-0.5 text-xl font-bold text-[#F9D976] tabular-nums sm:text-2xl">
                {score}/{questions.length}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#FDF8EE]/65">XP Earned</p>
              <p className="font-mono mt-0.5 text-xl font-bold text-[#14B8A6] tabular-nums sm:text-2xl">
                +{sessionXp}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#FDF8EE]/65">Best Streak</p>
              <p className="font-mono mt-0.5 text-xl font-bold text-[#FDF8EE] tabular-nums sm:text-2xl">
                {bestSessionStreak}x
              </p>
            </div>
          </div>

          {!isGameOver && (
            <p className="mt-3 text-xs font-medium text-[#FDF8EE]/65">
              Accuracy: <span className="font-mono text-[#F9D976] tabular-nums">{accuracy}%</span>
              {' · '}
              {relaxedMode ? 'Relaxed Mode' : 'Standard Mode'}
            </p>
          )}

          {/* Newly Unlocked Artifacts */}
          {sessionArtifactIds.length > 0 && (
            <div className="mt-6 rounded-2xl border border-[#14B8A6]/35 bg-[#131A36]/75 p-4 text-left">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#14B8A6]">
                <Sparkles className="h-4 w-4" />
                <span>
                  New Cultural Artifacts Discovered ({sessionArtifactIds.length})
                </span>
              </div>
              <ul className="mt-2.5 space-y-2">
                {sessionArtifactIds.map((artId) => {
                  const art = ARTIFACT_MAP[artId];
                  if (!art) return null;
                  return (
                    <li
                      key={artId}
                      className="flex items-center justify-between gap-3 border-t border-[#F2B830]/10 pt-2 first:border-t-0 first:pt-0"
                    >
                      <div>
                        <p className="font-display text-sm font-bold text-[#FDF8EE]">
                          {art.name}
                        </p>
                        <p className="text-xs text-[#FDF8EE]/65">
                          {art.region} · {art.pronunciation}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#F9D976]">
                        In Gallery
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              onClick={restartSession}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#C8233B] px-5 py-3 text-sm font-semibold text-[#FDF8EE] shadow-md transition-colors hover:bg-[#E0344D]"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </motion.button>

            {isGameOver ? (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                onClick={onSwitchToRelaxedAndRestart}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#14B8A6] px-5 py-3 text-sm font-bold text-[#131A36] transition-colors hover:bg-[#2DD4BF]"
              >
                <Heart className="h-4 w-4" />
                Try Relaxed Mode
              </motion.button>
            ) : (
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 520, damping: 28 }}
                onClick={onOpenGallery}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F2B830] px-5 py-3 text-sm font-bold text-[#131A36] transition-colors hover:bg-[#F9D976]"
              >
                <Compass className="h-4 w-4" />
                Open Artifact Gallery
              </motion.button>
            )}

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              onClick={onExit}
              className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#F2B830]/35 bg-[#131A36] px-5 py-3 text-sm font-semibold text-[#FDF8EE] transition-colors hover:border-[#F2B830]"
            >
              Home Menu
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const isCorrectSelection = selectedIndex === currentQuestion.correctIndex;
  const unlockedArtifact = lastUnlockedArtifactId
    ? ARTIFACT_MAP[lastUnlockedArtifactId]
    : null;
  const timerUrgent = !relaxedMode && timeLeft <= 5;
  const timerPercent = Math.round((timeLeft / QUESTION_SECONDS) * 100);

  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 pt-3 pb-14 md:space-y-5 md:px-6 md:pt-7">
      {/* Compact Quiz HUD */}
      <div className="rounded-2xl border border-[#F2B830]/25 bg-[#1B244A]/95 p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={onExit}
            className="flex min-h-[44px] items-center gap-1.5 rounded-xl px-2 text-xs font-semibold text-[#FDF8EE]/80 transition-colors hover:text-[#F9D976] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Exit</span>
          </button>

          {/* Question Counter & Combo */}
          <div className="flex items-center gap-3 text-xs font-semibold sm:text-sm">
            <span className="font-mono text-[#F9D976] tabular-nums">
              Q {currentIndex + 1}/{questions.length}
            </span>
            {streak >= 2 && (
              <motion.span
                key={streak}
                initial={{ scale: 0.85, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.16 }}
                className="flex items-center gap-1 font-mono text-[#F2B830] tabular-nums"
              >
                <Flame className="h-4 w-4 text-[#F2B830]" />
                {streak} Streak ({multiplier}x)
              </motion.span>
            )}
          </div>

          {/* Lives or Relaxed indicator */}
          <div className="flex items-center gap-1.5">
            {relaxedMode ? (
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[#14B8A6]">
                <Heart className="h-4 w-4 fill-[#14B8A6] text-[#14B8A6]" />
                Relaxed
              </span>
            ) : (
              <div
                className="flex items-center gap-1"
                aria-label={`${lives} of ${MAX_LIVES} lives remaining`}
              >
                {Array.from({ length: MAX_LIVES }).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={`h-4 w-4 transition-transform ${
                      idx < lives
                        ? 'fill-[#E0344D] text-[#E0344D]'
                        : 'text-[#FDF8EE]/25'
                    }`}
                  />
                ))}
                <span className="font-mono ml-1 text-xs font-semibold text-[#FDF8EE]/80 tabular-nums">
                  {lives}/{MAX_LIVES}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* 15-Second Countdown Progress Bar (Standard Mode) */}
        {!relaxedMode && (
          <div className="mt-3 flex items-center gap-3">
            <div
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#131A36]"
              role="progressbar"
              aria-valuenow={timeLeft}
              aria-valuemin={0}
              aria-valuemax={QUESTION_SECONDS}
              aria-label="Time remaining for question"
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  timerUrgent ? 'bg-[#E0344D]' : 'bg-[#F2B830]'
                }`}
                style={{ width: `${timerPercent}%` }}
              />
            </div>
            <div
              className={`flex shrink-0 items-center gap-1 font-mono text-xs font-bold tabular-nums ${
                timerUrgent ? 'text-[#FCA5A5]' : 'text-[#F9D976]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>{timeLeft}s</span>
              {timerUrgent && phase === 'ACTIVE' && (
                <span className="font-sans text-[11px] font-semibold">Hurry!</span>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Ornate Gold-Trimmed Parchment Question Card */}
      <AnimatePresence mode="wait">
        <motion.section
          key={currentQuestion.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="batik-parchment-frame batik-parang-subtle relative rounded-3xl bg-[#FDF8EE] p-5 text-[#1D2238] sm:p-7"
        >
          <BatikCornerOrnament position="tl" />
          <BatikCornerOrnament position="tr" />
          <BatikCornerOrnament position="bl" />
          <BatikCornerOrnament position="br" />

          {/* Clean unboxed category & region line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#6B4A14]">
            <div className="flex items-center gap-2">
              <CategoryIcon
                category={currentQuestion.category}
                className="h-5 w-5 text-[#C8233B]"
              />
              <span>{CATEGORY_MAP[currentQuestion.category].name}</span>
              <span aria-hidden="true">·</span>
              <span>{currentQuestion.region}</span>
            </div>
            {currentQuestion.indonesianTerm && (
              <span className="text-xs font-semibold text-[#0F766E]">
                Term: <em>{currentQuestion.indonesianTerm}</em>
                {currentQuestion.pronunciation
                  ? ` (${currentQuestion.pronunciation})`
                  : ''}
              </span>
            )}
          </div>

          <h2 className="font-display mt-3.5 text-xl font-bold leading-snug text-[#1D2238] sm:text-2xl">
            {currentQuestion.prompt}
          </h2>

          {/* 4 Spacious Touch-Friendly Answer Buttons */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedIndex === idx;
              const isRightOption = idx === currentQuestion.correctIndex;
              const revealed = phase === 'REVEALED';

              let buttonClasses =
                'border-[#D8C59E] bg-white text-[#1D2238] hover:border-[#C8233B] hover:bg-[#FFFBF2]';
              let badgeClasses = 'bg-[#F5EBD6] text-[#6B4A14]';

              if (revealed) {
                if (isRightOption) {
                  buttonClasses =
                    'border-[#0D9488] bg-[#ECFDF5] text-[#064E3B] ring-2 ring-[#14B8A6]/40';
                  badgeClasses = 'bg-[#0D9488] text-white';
                } else if (isSelected && !isRightOption) {
                  buttonClasses =
                    'border-[#C8233B] bg-[#FEF2F2] text-[#7F1D1D] ring-2 ring-[#C8233B]/30';
                  badgeClasses = 'bg-[#C8233B] text-white';
                } else {
                  buttonClasses = 'border-[#E5DAC2] bg-[#FAF4E8] text-[#1D2238]/55';
                  badgeClasses = 'bg-[#EDE3CE] text-[#6B4A14]/60';
                }
              }

              const animateState =
                revealed && isRightOption
                  ? { scale: [1, 1.03, 1], x: 0 }
                  : revealed && isSelected && !isRightOption
                    ? { x: [0, -6, 6, -4, 4, 0], scale: 1 }
                    : { scale: 1, x: 0 };

              return (
                <motion.button
                  key={option}
                  type="button"
                  disabled={revealed}
                  whileHover={revealed ? undefined : { scale: 1.015, y: -1 }}
                  whileTap={revealed ? undefined : { scale: 0.97 }}
                  animate={animateState}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleSubmitChoice(idx, false)}
                  className={`flex min-h-[56px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8233B] sm:text-[15px] ${buttonClasses}`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${badgeClasses}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1 leading-snug">{option}</span>
                  {revealed && isRightOption && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    >
                      <CheckCircle2
                        className="h-5 w-5 shrink-0 text-[#0D9488]"
                        aria-label="Correct answer"
                      />
                    </motion.span>
                  )}
                  {revealed && isSelected && !isRightOption && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                    >
                      <XCircle
                        className="h-5 w-5 shrink-0 text-[#C8233B]"
                        aria-label="Incorrect choice"
                      />
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.section>
      </AnimatePresence>

      {/* Educational Fun Fact Reveal Card */}
      <AnimatePresence>
        {phase === 'REVEALED' && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-live="polite"
            className="batik-gold-frame space-y-4 rounded-3xl bg-[#1B244A] p-5 sm:p-6"
          >
            {/* Outcome Header (Icon + Explicit Text — Never Hue Only) */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {isCorrectSelection ? (
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#14B8A6]" />
                ) : (
                  <XCircle className="h-6 w-6 shrink-0 text-[#FCA5A5]" />
                )}
                <h3 className="font-display text-lg font-bold text-[#FDF8EE]">
                  {isCorrectSelection
                    ? streak >= 3
                      ? `Brilliant! ${streak} in a Row!`
                      : 'Correct! Well Done!'
                    : timedOut
                      ? 'Time Is Up — Here Is the Answer!'
                      : 'Good Try — Learn Something New!'}
                </h3>
              </div>

              <span className="font-mono text-sm font-bold text-[#F2B830] tabular-nums">
                +{lastXpGain} XP
              </span>
            </div>

            {/* Cultural Fun Fact Box */}
            <div className="rounded-2xl border border-[#F2B830]/30 bg-[#131A36]/80 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F9D976]">
                <BookOpen className="h-4 w-4" />
                <span>Cultural Fun Fact · {currentQuestion.region}</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#FDF8EE]/90 sm:text-[15px]">
                {currentQuestion.funFact}
              </p>
            </div>

            {/* Newly Discovered Artifact Callout */}
            {unlockedArtifact && (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#14B8A6]/45 bg-[#14B8A6]/12 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14B8A6]/20 text-[#2DD4BF]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#2DD4BF]">
                      New Gallery Artifact Unlocked!
                    </p>
                    <p className="font-display text-sm font-bold text-[#FDF8EE]">
                      {unlockedArtifact.name}{' '}
                      <span className="font-sans text-xs font-normal text-[#FDF8EE]/70">
                        ({unlockedArtifact.pronunciation})
                      </span>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Next Question Primary Button (Ergonomic Thumb Zone) */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              onClick={handleNext}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#F2B830] px-6 py-3 text-base font-bold text-[#131A36] shadow-lg transition-colors hover:bg-[#F9D976]"
            >
              <span>
                {!relaxedMode && lives <= 0
                  ? 'See Quest Summary'
                  : currentIndex + 1 >= questions.length
                    ? 'Finish Quest & Claim Rewards'
                    : 'Next Question'}
              </span>
              <ArrowRight className="h-5 w-5" />
            </motion.button>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
