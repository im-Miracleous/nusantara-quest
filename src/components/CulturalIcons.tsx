import type { BadgeIconKind, CategoryId } from '../types/game';
import {
  Award,
  Compass,
  Crown,
  Flame,
  Gem,
  ScrollText,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';

interface IconProps {
  className?: string;
}

/** Custom SVG Icon: Indonesian Nasi Tumpeng cone & festive tray */
export function FoodCategoryIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 5L24.5 21H7.5L16 5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M13 11.5L16 5L19 11.5C17.2 12.4 14.8 12.4 13 11.5Z"
        fill="currentColor"
      />
      <ellipse
        cx="16"
        cy="23"
        rx="12"
        ry="3.5"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="10.5" cy="22.5" r="1.3" fill="currentColor" />
      <circle cx="21.5" cy="22.5" r="1.3" fill="currentColor" />
      <path
        d="M16 2.2V4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Custom SVG Icon: Indonesian Batik Kawung diamond & Kebaya motif */
export function ClothingCategoryIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4.5"
        y="4.5"
        width="23"
        height="23"
        rx="5"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="2"
      />
      <ellipse
        cx="16"
        cy="10.5"
        rx="2.6"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <ellipse
        cx="16"
        cy="21.5"
        rx="2.6"
        ry="4.2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <ellipse
        cx="10.5"
        cy="16"
        rx="4.2"
        ry="2.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <ellipse
        cx="21.5"
        cy="16"
        rx="4.2"
        ry="2.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}

/** Custom SVG Icon: Sundanese Bamboo Angklung */
export function InstrumentsCategoryIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5 25H27"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M7 10L25 6.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M9 10V25M23 7V25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="11.5"
        y="12"
        width="3.6"
        height="13"
        rx="1.5"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <rect
        x="17"
        y="9.5"
        width="3.6"
        height="15.5"
        rx="1.5"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M11.5 18H20.6"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/** Custom SVG Icon: Traditional Indonesian Ceremonial Dance Fan & Crown */
export function DanceCategoryIcon({ className = 'w-6 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 25L5.2 14.2C8.1 9.8 11.9 7.5 16 7.5C20.1 7.5 23.9 9.8 26.8 14.2L16 25Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M16 25V7.8M16 25L10.3 10.2M16 25L21.7 10.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="16" cy="5" r="1.6" fill="currentColor" />
      <circle cx="16" cy="25.5" r="2" fill="currentColor" />
    </svg>
  );
}

export function CategoryIcon({
  category,
  className = 'w-6 h-6',
}: {
  category: CategoryId;
  className?: string;
}) {
  switch (category) {
    case 'food':
      return <FoodCategoryIcon className={className} />;
    case 'clothing':
      return <ClothingCategoryIcon className={className} />;
    case 'instruments':
      return <InstrumentsCategoryIcon className={className} />;
    case 'dance':
      return <DanceCategoryIcon className={className} />;
  }
}

export function BadgeIcon({
  icon,
  className = 'w-6 h-6',
}: {
  icon: BadgeIconKind;
  className?: string;
}) {
  switch (icon) {
    case 'food':
      return <FoodCategoryIcon className={className} />;
    case 'clothing':
      return <ClothingCategoryIcon className={className} />;
    case 'instruments':
      return <InstrumentsCategoryIcon className={className} />;
    case 'dance':
      return <DanceCategoryIcon className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'flame':
      return <Flame className={className} />;
    case 'star':
      return <Star className={className} />;
    case 'crown':
      return <Crown className={className} />;
    case 'treasure':
      return <Gem className={className} />;
    case 'scroll':
      return <ScrollText className={className} />;
    case 'trophy':
      return <Trophy className={className} />;
    case 'spark':
      return <Sparkles className={className} />;
    default:
      return <Award className={className} />;
  }
}

/** Delicate golden Batik corner flourish for ornate cards & celebration modals */
export function BatikCornerOrnament({
  position,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
}) {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'rotate-90'
        : position === 'br'
          ? 'rotate-180'
          : '-rotate-90';
  const placement =
    position === 'tl'
      ? 'top-2 left-2'
      : position === 'tr'
        ? 'top-2 right-2'
        : position === 'br'
          ? 'bottom-2 right-2'
          : 'bottom-2 left-2';

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`pointer-events-none absolute h-5 w-5 text-[#D9A028]/70 ${placement} ${rotation}`}
      aria-hidden="true"
    >
      <path
        d="M2 16V4C2 2.9 2.9 2 4 2H16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="6.5" r="2" fill="currentColor" />
    </svg>
  );
}
