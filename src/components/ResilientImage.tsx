import { useState } from 'react';
import type { CategoryId } from '../types/game';
import { CategoryIcon } from './CulturalIcons';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackCategory?: CategoryId;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackCategory = 'food',
  fallbackTitle = 'Nusantara Heritage',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#232F5E] via-[#1B244A] to-[#4A1426] p-4 text-center text-[#F9D976] ${className}`}
        role="img"
        aria-label={alt}
      >
        <CategoryIcon category={fallbackCategory} className="h-9 w-9 text-[#F2B830]" />
        <span className="font-display text-sm font-semibold tracking-wide text-[#FDF8EE]">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
