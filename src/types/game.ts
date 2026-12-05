export type CategoryId = 'food' | 'clothing' | 'instruments' | 'dance';

export type QuizCategorySelection = CategoryId | 'mixed';

export type AppView = 'home' | 'quiz' | 'gallery' | 'badges';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  indonesianName: string;
  tagline: string;
  image: string;
  accentHex: string;
  gradientClass: string;
}

export interface CulturalArtifact {
  id: string;
  category: CategoryId;
  name: string;
  pronunciation: string;
  region: string;
  island: string;
  summary: string;
  story: string;
  funDetail: string;
  starterUnlocked?: boolean;
}

export interface QuizQuestion {
  id: string;
  category: CategoryId;
  prompt: string;
  indonesianTerm?: string;
  pronunciation?: string;
  options: [string, string, string, string];
  correctIndex: number;
  funFact: string;
  region: string;
  linkedArtifactId: string;
}

export interface CategoryStat {
  gamesPlayed: number;
  bestScore: number;
  totalCorrect: number;
}

export interface PlayerPreferences {
  relaxedMode: boolean;
  soundEnabled: boolean;
  musicEnabled: boolean;
}

export interface PlayerProgress {
  xp: number;
  unlockedArtifactIds: string[];
  unlockedBadgeIds: string[];
  categoryStats: Record<CategoryId, CategoryStat>;
  bestStreak: number;
  totalQuizzesCompleted: number;
  totalAnswered: number;
  totalCorrect: number;
  perfectQuizzes: number;
  preferences: PlayerPreferences;
}

export type BadgeIconKind =
  | 'compass'
  | 'flame'
  | 'star'
  | 'food'
  | 'clothing'
  | 'instruments'
  | 'dance'
  | 'crown'
  | 'treasure'
  | 'scroll'
  | 'trophy'
  | 'spark';

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  hint: string;
  icon: BadgeIconKind;
  checkUnlocked: (progress: PlayerProgress, level: number) => boolean;
}

export interface CelebrationItem {
  id: string;
  kind: 'badge' | 'level';
  title: string;
  subtitle: string;
  description: string;
  badgeIcon?: BadgeIconKind;
  levelNumber?: number;
}

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
  isMaxLevel: boolean;
}
