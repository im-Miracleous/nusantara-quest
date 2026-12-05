import { Sparkles, Star } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CelebrationItem } from '../types/game';
import { BadgeIcon, BatikCornerOrnament } from './CulturalIcons';

interface CelebrationModalProps {
  item: CelebrationItem | null;
  remainingCount: number;
  onDismiss: () => void;
}

const SPARKLE_POSITIONS = [
  { x: -110, y: -70, color: '#F2B830', delay: 0.04 },
  { x: 115, y: -65, color: '#14B8A6', delay: 0.08 },
  { x: -85, y: 65, color: '#E0344D', delay: 0.1 },
  { x: 95, y: 75, color: '#F9D976', delay: 0.06 },
  { x: 0, y: -95, color: '#F2B830', delay: 0.12 },
  { x: -130, y: 0, color: '#14B8A6', delay: 0.09 },
  { x: 132, y: 10, color: '#E0344D', delay: 0.05 },
];

export function CelebrationModal({
  item,
  remainingCount,
  onDismiss,
}: CelebrationModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="celebration-title"
        >
          <motion.div
            initial={{ scale: 0.82, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0, y: 14 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="batik-gold-frame relative w-full max-w-sm overflow-visible rounded-3xl bg-gradient-to-b from-[#232F5E] via-[#1B244A] to-[#131A36] p-6 text-center shadow-2xl sm:p-7"
          >
            <BatikCornerOrnament position="tl" />
            <BatikCornerOrnament position="tr" />
            <BatikCornerOrnament position="bl" />
            <BatikCornerOrnament position="br" />

            {/* Celebratory compositor-only confetti bursts */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2"
              aria-hidden="true"
            >
              {SPARKLE_POSITIONS.map((dot, idx) => (
                <motion.span
                  key={idx}
                  initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                  animate={{ x: dot.x, y: dot.y, scale: [0, 1.25, 0.8], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.85, delay: dot.delay, ease: 'easeOut' }}
                  style={{ backgroundColor: dot.color }}
                  className="absolute h-2.5 w-2.5 rounded-full"
                />
              ))}
            </div>

            <motion.div
              initial={{ scale: 0.5, rotate: -14 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 460, damping: 20, delay: 0.06 }}
              className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-[#F2B830] bg-[#131A36] text-[#F9D976] shadow-lg shadow-[#F2B830]/20"
            >
              {item.kind === 'badge' && item.badgeIcon ? (
                <BadgeIcon icon={item.badgeIcon} className="h-10 w-10" />
              ) : (
                <div className="flex flex-col items-center">
                  <Star className="h-7 w-7 fill-[#F2B830] text-[#F2B830]" />
                  <span className="font-mono text-xs font-bold text-[#F9D976] tabular-nums">
                    LV {item.levelNumber}
                  </span>
                </div>
              )}
            </motion.div>

            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#14B8A6]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{item.subtitle}</span>
            </div>

            <h2
              id="celebration-title"
              className="font-display mt-1 text-2xl font-bold text-[#FDF8EE]"
            >
              {item.title}
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-[#FDF8EE]/80">
              {item.description}
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 520, damping: 28 }}
              onClick={onDismiss}
              className="mt-6 min-h-[48px] w-full rounded-xl bg-[#F2B830] px-5 py-3 text-sm font-bold text-[#131A36] shadow-md transition-colors hover:bg-[#F9D976]"
            >
              {remainingCount > 1 ? 'Awesome! Next Reward' : 'Awesome! Continue'}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
