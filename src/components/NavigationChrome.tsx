import { Award, Compass, Home, Music, Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { AppView } from '../types/game';
import { NusantaraLogo } from './CulturalIcons';

interface NavigationChromeProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onStartMixedQuiz: () => void;
  soundEnabled: boolean;
  musicEnabled: boolean;
  onToggleSound: () => void;
  onToggleMusic: () => void;
  unlockedArtifactCount: number;
  unlockedBadgeCount: number;
}

const SPRING_TAP = { type: 'spring' as const, stiffness: 520, damping: 28 };

export function DesktopTopBar({
  activeView,
  onNavigate,
  onStartMixedQuiz,
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
}: Pick<
  NavigationChromeProps,
  | 'activeView'
  | 'onNavigate'
  | 'onStartMixedQuiz'
  | 'soundEnabled'
  | 'musicEnabled'
  | 'onToggleSound'
  | 'onToggleMusic'
>) {
  const navItems: Array<{ id: AppView; label: string }> = [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Artifacts' },
    { id: 'badges', label: 'Badges' },
  ];

  return (
    <header className="sticky top-0 z-30 hidden border-b border-[#F2B830]/20 bg-[#131A36]/92 backdrop-blur-md md:block">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        {/* Brand emblem + wordmark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_TAP}
          onClick={() => onNavigate('home')}
          className="font-display flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xl font-bold tracking-tight text-[#F9D976] transition-colors hover:text-[#FDF8EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B830]"
        >
          <NusantaraLogo className="h-9 w-9 shrink-0 drop-shadow-sm" />
          <span>Nusantara Quest</span>
        </motion.button>

        {/* Clean single-line text navigation links with gliding gold indicator */}
        <nav className="flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive =
              activeView === item.id || (activeView === 'quiz' && item.id === 'home');
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.95 }}
                transition={SPRING_TAP}
                onClick={() => onNavigate(item.id)}
                className={`relative min-h-[44px] shrink-0 whitespace-nowrap px-1 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2B830] ${
                  isActive
                    ? 'text-[#F9D976]'
                    : 'text-[#FDF8EE]/75 hover:text-[#FDF8EE]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute right-0 bottom-2 left-0 h-0.5 rounded-full bg-[#F2B830]"
                    aria-hidden="true"
                  />
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Music & Sound Toggles + Primary Action */}
        <div className="flex shrink-0 items-center gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING_TAP}
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            aria-label={musicEnabled ? 'Turn background music off' : 'Turn background music on'}
            className={`flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B830] ${
              musicEnabled
                ? 'border-[#F2B830]/60 bg-[#F2B830]/15 text-[#F9D976]'
                : 'border-[#F2B830]/20 bg-[#1B244A]/80 text-[#FDF8EE]/65 hover:border-[#F2B830]/45 hover:text-[#FDF8EE]'
            }`}
          >
            <motion.span
              animate={musicEnabled ? { rotate: [-6, 6, -6] } : { rotate: 0 }}
              transition={
                musicEnabled
                  ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.15 }
              }
              className="inline-flex"
            >
              <Music className={`h-4 w-4 shrink-0 ${musicEnabled ? 'text-[#F2B830]' : 'opacity-60'}`} />
            </motion.span>
            <span>{musicEnabled ? 'Music On' : 'Music Off'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING_TAP}
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
            className={`flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B830] ${
              soundEnabled
                ? 'border-[#14B8A6]/55 bg-[#14B8A6]/15 text-[#5EEAD4]'
                : 'border-[#F2B830]/20 bg-[#1B244A]/80 text-[#FDF8EE]/65 hover:border-[#F2B830]/45 hover:text-[#FDF8EE]'
            }`}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 shrink-0 text-[#14B8A6]" />
            ) : (
              <VolumeX className="h-4 w-4 shrink-0 opacity-60" />
            )}
            <span>{soundEnabled ? 'Sound On' : 'Sound Off'}</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={SPRING_TAP}
            onClick={onStartMixedQuiz}
            className="min-h-[40px] shrink-0 whitespace-nowrap rounded-xl bg-[#C8233B] px-4 py-2 text-sm font-semibold text-[#FDF8EE] shadow-md shadow-[#C8233B]/25 transition-colors hover:bg-[#E0344D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B830]"
          >
            Play Mixed Quest
          </motion.button>
        </div>
      </div>
    </header>
  );
}

export function MobileTopBar({
  onNavigate,
  soundEnabled,
  musicEnabled,
  onToggleSound,
  onToggleMusic,
}: Pick<
  NavigationChromeProps,
  'onNavigate' | 'soundEnabled' | 'musicEnabled' | 'onToggleSound' | 'onToggleMusic'
>) {
  return (
    <header className="sticky top-0 z-30 flex h-13 items-center justify-between gap-2 border-b border-[#F2B830]/20 bg-[#131A36]/92 px-3 backdrop-blur-md md:hidden">
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        transition={SPRING_TAP}
        onClick={() => onNavigate('home')}
        className="font-display flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-base font-bold tracking-tight text-[#F9D976]"
      >
        <NusantaraLogo className="h-7 w-7 shrink-0" />
        <span>Nusantara Quest</span>
      </motion.button>

      <div className="flex shrink-0 items-center gap-1.5">
        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          transition={SPRING_TAP}
          onClick={onToggleMusic}
          aria-pressed={musicEnabled}
          aria-label={musicEnabled ? 'Turn background music off' : 'Turn background music on'}
          className={`flex min-h-[44px] items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B830] ${
            musicEnabled
              ? 'border-[#F2B830]/60 bg-[#F2B830]/15 text-[#F9D976]'
              : 'border-[#F2B830]/20 bg-[#1B244A]/75 text-[#FDF8EE]/60'
          }`}
        >
          <motion.span
            animate={musicEnabled ? { rotate: [-6, 6, -6] } : { rotate: 0 }}
            transition={
              musicEnabled
                ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.15 }
            }
            className="inline-flex"
          >
            <Music className={`h-4 w-4 shrink-0 ${musicEnabled ? 'text-[#F2B830]' : 'opacity-65'}`} />
          </motion.span>
          <span>{musicEnabled ? 'Music' : 'Muted'}</span>
        </motion.button>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          transition={SPRING_TAP}
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Turn sound effects off' : 'Turn sound effects on'}
          className={`flex min-h-[44px] items-center gap-1 rounded-xl border px-2.5 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B830] ${
            soundEnabled
              ? 'border-[#14B8A6]/55 bg-[#14B8A6]/15 text-[#5EEAD4]'
              : 'border-[#F2B830]/20 bg-[#1B244A]/75 text-[#FDF8EE]/60'
          }`}
        >
          {soundEnabled ? (
            <Volume2 className="h-4 w-4 shrink-0 text-[#14B8A6]" />
          ) : (
            <VolumeX className="h-4 w-4 shrink-0 opacity-65" />
          )}
          <span>SFX</span>
        </motion.button>
      </div>
    </header>
  );
}

export function MobileBottomTabs({
  activeView,
  onNavigate,
  unlockedArtifactCount,
  unlockedBadgeCount,
}: Pick<
  NavigationChromeProps,
  'activeView' | 'onNavigate' | 'unlockedArtifactCount' | 'unlockedBadgeCount'
>) {
  const tabs: Array<{
    id: AppView;
    label: string;
    icon: typeof Home;
    count?: number;
  }> = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'gallery', label: 'Artifacts', icon: Compass, count: unlockedArtifactCount },
    { id: 'badges', label: 'Badges', icon: Award, count: unlockedBadgeCount },
  ];

  return (
    <AnimatePresence>
      {activeView !== 'quiz' && (
        <motion.nav
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 28, opacity: 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          aria-label="Mobile navigation"
          className="pb-safe fixed right-0 bottom-0 left-0 z-40 border-t border-[#F2B830]/25 bg-[#131A36]/95 backdrop-blur-md md:hidden"
        >
          <div className="grid h-14 grid-cols-3 items-center">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeView === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  transition={SPRING_TAP}
                  onClick={() => onNavigate(tab.id)}
                  className={`relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B830] ${
                    isActive ? 'text-[#F2B830]' : 'text-[#FDF8EE]/65 hover:text-[#FDF8EE]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobile-tab-indicator"
                      transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                      className="absolute top-0 right-6 left-6 h-0.5 rounded-full bg-[#F2B830]"
                      aria-hidden="true"
                    />
                  )}
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.4 : 1.9} />
                  <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                    {tab.label}
                    {typeof tab.count === 'number' ? ` (${tab.count})` : ''}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
