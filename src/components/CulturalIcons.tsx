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

/** Custom Brand Emblem: Batik Medallion with Gunungan Spire, Kawung Compass Star & Archipelago Waves */
export function NusantaraLogo({ className = 'w-8 h-8' }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Batik Gold Medallion */}
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="12"
        fill="#1B244A"
        stroke="#F2B830"
        strokeWidth="2.4"
      />
      {/* Inner hairline gold frame */}
      <rect
        x="6.5"
        y="6.5"
        width="35"
        height="35"
        rx="8.5"
        stroke="#F9D976"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      {/* Crimson Gunungan / Mountain Spire */}
      <path
        d="M24 9.5C27.5 14.5 34.5 22.5 34.5 29.5H13.5C13.5 22.5 20.5 14.5 24 9.5Z"
        fill="#C8233B"
        stroke="#F2B830"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Four-petal Kawung Compass Star inside Gunungan */}
      <path
        d="M24 16.5L25.8 21.4L30.5 23.2L25.8 25L24 29.8L22.2 25L17.5 23.2L22.2 21.4L24 16.5Z"
        fill="#F9D976"
      />
      <circle cx="24" cy="23.2" r="1.6" fill="#C8233B" />
      {/* Twin Archipelago Teal Sea Waves */}
      <path
        d="M11 33.5C14.5 31.2 17.5 35.8 21 33.5C24.5 31.2 27.5 35.8 31 33.5C33.5 31.8 35.5 33.2 37 33.8"
        stroke="#14B8A6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M14 37.5C17 35.7 19.5 39.2 22.5 37.5C25.5 35.7 28 39.2 31 37.5C32.6 36.6 33.8 37.1 34.5 37.6"
        stroke="#5EEAD4"
        strokeOpacity="0.8"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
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
