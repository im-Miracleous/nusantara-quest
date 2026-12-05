import { useMemo, useState } from 'react';
import { BookOpen, Lock, MapPin, Play, Sparkles, Volume2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ARTIFACTS, CATEGORIES, CATEGORY_MAP } from '../data/culturalData';
import type { CategoryId, CulturalArtifact } from '../types/game';
import { soundEngine } from '../utils/soundEngine';
import { BatikCornerOrnament, CategoryIcon } from './CulturalIcons';
import { ResilientImage } from './ResilientImage';

interface ArtifactGalleryProps {
  unlockedArtifactIds: string[];
  onStartCategoryQuiz: (category: CategoryId) => void;
}

export function ArtifactGallery({
  unlockedArtifactIds,
  onStartCategoryQuiz,
}: ArtifactGalleryProps) {
  const [filter, setFilter] = useState<'all' | CategoryId>('all');
  const [selectedArtifact, setSelectedArtifact] = useState<CulturalArtifact | null>(
    null,
  );

  const unlockedSet = useMemo(
    () => new Set(unlockedArtifactIds),
    [unlockedArtifactIds],
  );

  const filteredArtifacts = useMemo(() => {
    if (filter === 'all') return ARTIFACTS;
    return ARTIFACTS.filter((a) => a.category === filter);
  }, [filter]);

  const discoveryPercent = Math.round(
    (unlockedArtifactIds.length / ARTIFACTS.length) * 100,
  );

  const handleOpenArtifact = (artifact: CulturalArtifact) => {
    soundEngine.playTap();
    setSelectedArtifact(artifact);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 pt-4 pb-24 md:px-6 md:pt-8 md:pb-14">
      {/* Gallery Header & Collection Progress */}
      <section className="batik-gold-frame rounded-3xl bg-[#1B244A] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#14B8A6]">
              Nusantara Museum Collection
            </p>
            <h1 className="font-display text-2xl font-bold text-[#FDF8EE] sm:text-3xl">
              Cultural Artifact Gallery
            </h1>
            <p className="max-w-xl text-sm text-[#FDF8EE]/75">
              Answer quiz questions to unlock traditional dishes, Batik textiles,
              instruments, and dances from across Indonesia!
            </p>
          </div>
          <div className="shrink-0 text-left sm:text-right">
            <p className="font-mono text-xl font-bold text-[#F9D976] tabular-nums">
              {unlockedArtifactIds.length} / {ARTIFACTS.length}
            </p>
            <p className="text-xs text-[#FDF8EE]/65">Artifacts Discovered</p>
          </div>
        </div>

        <div
          className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#131A36]"
          role="progressbar"
          aria-valuenow={discoveryPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Artifact gallery discovery progress"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#14B8A6] to-[#F2B830] transition-all duration-300"
            style={{ width: `${Math.max(4, discoveryPercent)}%` }}
          />
        </div>
      </section>

      {/* Interactive Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter artifacts by cultural category"
        className="flex gap-1.5 overflow-x-auto rounded-2xl bg-[#1B244A]/90 p-1.5"
      >
        <motion.button
          type="button"
          role="tab"
          whileTap={{ scale: 0.96 }}
          aria-selected={filter === 'all'}
          onClick={() => {
            soundEngine.playTap();
            setFilter('all');
          }}
          className={`relative min-h-[44px] shrink-0 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
            filter === 'all'
              ? 'text-[#131A36]'
              : 'text-[#FDF8EE]/75 hover:text-[#FDF8EE]'
          }`}
        >
          {filter === 'all' && (
            <motion.span
              layoutId="gallery-filter-pill"
              transition={{ type: 'spring', stiffness: 460, damping: 32 }}
              className="absolute inset-0 rounded-xl bg-[#F2B830]"
              aria-hidden="true"
            />
          )}
          <span className="relative z-10">All ({ARTIFACTS.length})</span>
        </motion.button>
        {CATEGORIES.map((cat) => {
          const count = ARTIFACTS.filter(
            (a) => a.category === cat.id && unlockedSet.has(a.id),
          ).length;
          const total = ARTIFACTS.filter((a) => a.category === cat.id).length;
          const isActive = filter === cat.id;
          return (
            <motion.button
              key={cat.id}
              type="button"
              role="tab"
              whileTap={{ scale: 0.96 }}
              aria-selected={isActive}
              onClick={() => {
                soundEngine.playTap();
                setFilter(cat.id);
              }}
              className={`relative flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
                isActive
                  ? 'text-[#131A36]'
                  : 'text-[#FDF8EE]/75 hover:text-[#FDF8EE]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#F2B830]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{cat.name}</span>
              <span className="font-mono relative z-10 text-[11px] opacity-80 tabular-nums">
                {count}/{total}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Artifacts Grid */}
      <motion.section
        key={filter}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filteredArtifacts.map((artifact, idx) => {
          const isUnlocked = unlockedSet.has(artifact.id);
          const catMeta = CATEGORY_MAP[artifact.category];

          return (
            <motion.button
              key={artifact.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.2,
                delay: Math.min(idx * 0.025, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleOpenArtifact(artifact)}
              className={`relative flex flex-col overflow-hidden rounded-2xl p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B830] sm:p-5 ${
                isUnlocked
                  ? 'batik-gold-frame bg-[#1B244A] hover:bg-[#232F5E]'
                  : 'border border-[#F2B830]/18 bg-[#161E3D]/90 hover:border-[#F2B830]/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                    isUnlocked
                      ? 'border-[#F2B830]/45 bg-[#131A36] text-[#F2B830]'
                      : 'border-[#FDF8EE]/15 bg-[#131A36]/70 text-[#FDF8EE]/35'
                  }`}
                >
                  {isUnlocked ? (
                    <CategoryIcon category={artifact.category} className="h-6 w-6" />
                  ) : (
                    <Lock className="h-5 w-5" />
                  )}
                </span>

                <span
                  className={`text-xs font-semibold ${
                    isUnlocked ? 'text-[#14B8A6]' : 'text-[#FDF8EE]/45'
                  }`}
                >
                  {isUnlocked ? 'Discovered' : 'Locked'}
                </span>
              </div>

              <div className="mt-3.5 space-y-1.5">
                <h2
                  className={`font-display text-lg font-bold ${
                    isUnlocked ? 'text-[#FDF8EE]' : 'text-[#FDF8EE]/55'
                  }`}
                >
                  {isUnlocked ? artifact.name : 'Undiscovered Treasure'}
                </h2>

                <p className="text-xs text-[#F9D976]/80">
                  {catMeta.name}
                  <span aria-hidden="true"> · </span>
                  {isUnlocked ? artifact.region : artifact.island}
                </p>

                <p className="pt-1 text-sm leading-relaxed text-[#FDF8EE]/75">
                  {isUnlocked
                    ? artifact.summary
                    : `Play the ${catMeta.name} Quest to unlock this cultural artifact!`}
                </p>
              </div>
            </motion.button>
          );
        })}
      </motion.section>

      {/* Artifact Detail Modal / Mobile Bottom Sheet */}
      <AnimatePresence>
        {selectedArtifact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedArtifact(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="artifact-sheet-title"
          >
            <motion.div
              initial={{ y: 44, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 36, scale: 0.96, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="batik-parchment-frame batik-parang-subtle relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[#FDF8EE] text-[#1D2238] sm:rounded-3xl"
            >
              {/* Mobile drag handle */}
              <div className="pt-3 sm:hidden" aria-hidden="true">
                <div className="mx-auto h-1.5 w-10 rounded-full bg-[#1D2238]/20" />
              </div>

              {unlockedSet.has(selectedArtifact.id) ? (
                <>
                  {/* Category Header Artwork */}
                  <div className="relative h-40 w-full overflow-hidden sm:h-48">
                    <ResilientImage
                      src={CATEGORY_MAP[selectedArtifact.category].image}
                      alt={selectedArtifact.name}
                      fallbackCategory={selectedArtifact.category}
                      fallbackTitle={selectedArtifact.name}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#FDF8EE] via-[#FDF8EE]/20 to-black/30"
                      aria-hidden="true"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedArtifact(null)}
                      aria-label="Close artifact details"
                      className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#131A36]/80 text-[#FDF8EE] transition-colors hover:bg-[#131A36]"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="space-y-4 p-5 pt-2 sm:p-6 sm:pt-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8C5B12]">
                        <span>{CATEGORY_MAP[selectedArtifact.category].name}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#C8233B]" />
                          {selectedArtifact.region} ({selectedArtifact.island})
                        </span>
                      </div>

                      <h2
                        id="artifact-sheet-title"
                        className="font-display mt-1 text-2xl font-bold text-[#1D2238]"
                      >
                        {selectedArtifact.name}
                      </h2>

                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                        <Volume2 className="h-3.5 w-3.5" />
                        Say it: {selectedArtifact.pronunciation}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#6B4A14]">
                        <BookOpen className="h-4 w-4 text-[#C8233B]" />
                        <span>Cultural Story</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#1D2238]/90 sm:text-[15px]">
                        {selectedArtifact.story}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#D9A028]/45 bg-[#F5EBD6]/80 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#8C5B12]">
                        <Sparkles className="h-4 w-4 text-[#C8233B]" />
                        <span>Did You Know?</span>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-[#1D2238]">
                        {selectedArtifact.funDetail}
                      </p>
                    </div>

                    <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => {
                          const cat = selectedArtifact.category;
                          setSelectedArtifact(null);
                          onStartCategoryQuiz(cat);
                        }}
                        className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#C8233B] px-4 py-2.5 text-sm font-semibold text-[#FDF8EE] transition-colors hover:bg-[#E0344D]"
                      >
                        <Play className="h-4 w-4" />
                        Practice {CATEGORY_MAP[selectedArtifact.category].name} Quest
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedArtifact(null)}
                        className="min-h-[48px] rounded-xl border border-[#D8C59E] bg-white px-5 py-2.5 text-sm font-semibold text-[#1D2238] hover:bg-[#F5EBD6]"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="relative space-y-4 p-6 text-center">
                  <BatikCornerOrnament position="tl" />
                  <BatikCornerOrnament position="tr" />
                  <button
                    type="button"
                    onClick={() => setSelectedArtifact(null)}
                    aria-label="Close locked artifact dialog"
                    className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#1D2238]/10 text-[#1D2238] hover:bg-[#1D2238]/20"
                  >
                    <X className="h-5 w-5" />
                  </button>

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#D9A028] bg-[#F5EBD6] text-[#8C5B12]">
                    <Lock className="h-7 w-7" />
                  </div>
                  <h2
                    id="artifact-sheet-title"
                    className="font-display text-xl font-bold text-[#1D2238]"
                  >
                    Undiscovered Artifact
                  </h2>
                  <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#1D2238]/80">
                    This cultural treasure comes from{' '}
                    <strong>{selectedArtifact.island}</strong>. Play the{' '}
                    <strong>{CATEGORY_MAP[selectedArtifact.category].name} Quest</strong>{' '}
                    and answer its question to unlock the full story!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const cat = selectedArtifact.category;
                      setSelectedArtifact(null);
                      onStartCategoryQuiz(cat);
                    }}
                    className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#C8233B] px-5 py-3 text-sm font-semibold text-[#FDF8EE] hover:bg-[#E0344D]"
                  >
                    <Play className="h-4 w-4" />
                    Play {CATEGORY_MAP[selectedArtifact.category].name} Quest
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
