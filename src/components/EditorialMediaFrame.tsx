import { useState } from 'react';
import type { MediaAsset } from '../data/restaurant';

interface EditorialMediaFrameProps {
  media: MediaAsset;
  className?: string;
  aspectClass?: string;
  showCaptionOverlay?: boolean;
  priority?: boolean;
}

const TONE_STYLES: Record<
  MediaAsset['tone'],
  { bg: string; border: string; ink: string; muted: string; accent: string; glow: string }
> = {
  obsidian: {
    bg: 'bg-[#0F0F0F]',
    border: 'border-[#F5C400]/28',
    ink: 'text-[#FFFFFF]',
    muted: 'text-[#C4C4C4]',
    accent: '#F5C400',
    glow: 'radial-gradient(ellipse 75% 65% at 50% 38%, rgba(245, 196, 0, 0.14) 0%, rgba(15, 15, 15, 0.04) 70%)',
  },
  carbon: {
    bg: 'bg-[#171717]',
    border: 'border-white/16',
    ink: 'text-[#FFFFFF]',
    muted: 'text-[#B8B8B8]',
    accent: '#F5C400',
    glow: 'radial-gradient(ellipse 70% 60% at 62% 35%, rgba(245, 196, 0, 0.1) 0%, rgba(23, 23, 23, 0.04) 75%)',
  },
  graphite: {
    bg: 'bg-[#1F1F1F]',
    border: 'border-[#F5C400]/22',
    ink: 'text-[#FFFFFF]',
    muted: 'text-[#C2C2C2]',
    accent: '#F5C400',
    glow: 'radial-gradient(ellipse 70% 60% at 45% 32%, rgba(255, 255, 255, 0.07) 0%, rgba(31, 31, 31, 0.04) 72%)',
  },
  slate: {
    bg: 'bg-[#262626]',
    border: 'border-white/16',
    ink: 'text-[#FFFFFF]',
    muted: 'text-[#C8C8C8]',
    accent: '#F5C400',
    glow: 'radial-gradient(ellipse 70% 60% at 50% 38%, rgba(245, 196, 0, 0.09) 0%, rgba(38, 38, 38, 0.04) 75%)',
  },
  white: {
    bg: 'bg-[#F5F5F5]',
    border: 'border-[#0A0A0A]/14',
    ink: 'text-[#0A0A0A]',
    muted: 'text-[#525252]',
    accent: '#0A0A0A',
    glow: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(255, 255, 255, 0.9) 0%, rgba(245, 245, 245, 0.2) 75%)',
  },
};

function MotifIllustration({ motif, color }: { motif: MediaAsset['motif']; color: string }) {
  switch (motif) {
    case 'skewer':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <line x1="60" y1="14" x2="60" y2="106" stroke={color} strokeWidth="1.4" />
          <path d="M40 30H80L75 76C74 84 68 89 60 89C52 89 46 84 45 76L40 30Z" stroke={color} strokeWidth="1.4" />
          <path d="M42 42H78M43.5 54H76.5M45 66H75M48 77H72" stroke={color} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="42" y1="98" x2="78" y2="98" stroke={color} strokeWidth="1.4" />
        </svg>
      );
    case 'plate':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="64" rx="44" ry="20" stroke={color} strokeWidth="1.4" />
          <ellipse cx="60" cy="64" rx="30" ry="12" stroke={color} strokeWidth="1" strokeOpacity="0.7" />
          <path d="M45 48C45 42 49 38 49 33M60 44C60 38 64 34 64 28M75 48C75 42 79 38 79 33" stroke={color} strokeWidth="1.1" strokeLinecap="round" strokeOpacity="0.65" />
        </svg>
      );
    case 'wrap':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <rect x="24" y="46" width="72" height="28" rx="14" transform="rotate(-16 60 60)" stroke={color} strokeWidth="1.4" />
          <line x1="56" y1="43" x2="64" y2="77" stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
          <path d="M36 62C42 57 48 64 53 60" stroke={color} strokeWidth="1" strokeOpacity="0.65" />
        </svg>
      );
    case 'interior':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <path d="M24 92V48C24 30 40 18 60 18C80 18 96 30 96 48V92" stroke={color} strokeWidth="1.4" />
          <path d="M38 92V52C38 40 48 31 60 31C72 31 82 40 82 52V92" stroke={color} strokeWidth="1" strokeOpacity="0.6" />
          <line x1="18" y1="92" x2="102" y2="92" stroke={color} strokeWidth="1.4" />
          <line x1="60" y1="18" x2="60" y2="48" stroke={color} strokeWidth="1" strokeOpacity="0.5" />
          <circle cx="60" cy="52" r="4" stroke={color} strokeWidth="1.1" />
        </svg>
      );
    case 'prep':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <path d="M26 74L92 38" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M40 66L86 41C89 48 87 56 79 60L45 78L40 66Z" stroke={color} strokeWidth="1.2" />
          <line x1="22" y1="88" x2="98" y2="88" stroke={color} strokeWidth="1.4" strokeOpacity="0.7" />
        </svg>
      );
    case 'mezze':
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <circle cx="44" cy="48" r="18" stroke={color} strokeWidth="1.4" />
          <circle cx="78" cy="48" r="14" stroke={color} strokeWidth="1.2" strokeOpacity="0.8" />
          <circle cx="62" cy="78" r="16" stroke={color} strokeWidth="1.2" strokeOpacity="0.7" />
        </svg>
      );
    case 'table':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-20 h-20 opacity-75" fill="none" aria-hidden="true">
          <ellipse cx="60" cy="60" rx="36" ry="26" stroke={color} strokeWidth="1.4" />
          <ellipse cx="60" cy="60" rx="22" ry="15" stroke={color} strokeWidth="1" strokeOpacity="0.65" />
          <line x1="18" y1="36" x2="18" y2="84" stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
          <line x1="102" y1="36" x2="102" y2="84" stroke={color} strokeWidth="1.2" strokeOpacity="0.75" />
        </svg>
      );
  }
}

export function EditorialMediaFrame({
  media,
  className = '',
  aspectClass = 'aspect-[4/5]',
  showCaptionOverlay = false,
  priority = false,
}: EditorialMediaFrameProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const style = TONE_STYLES[media.tone];
  const hasValidImage = Boolean(media.src) && !imageFailed;

  if (hasValidImage && media.src) {
    return (
      <div className={`relative overflow-hidden bg-[#0A0A0A] ${aspectClass} ${className}`}>
        <img
          src={media.src}
          alt={media.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImageFailed(true)}
          style={media.objectPosition ? { objectPosition: media.objectPosition } : undefined}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {showCaptionOverlay && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-5 sm:p-6">
            <p className="text-[11px] tracking-[0.14em] text-[#F5C400] uppercase">
              {media.figureCode}
            </p>
            <p className="mt-1 font-serif text-xl text-white">{media.title}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={media.alt}
      className={`relative overflow-hidden ${style.bg} ${aspectClass} ${className} editorial-grain select-none`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: style.glow }}
        aria-hidden="true"
      />

      <div
        className={`pointer-events-none absolute inset-3 sm:inset-4 border ${style.border}`}
        aria-hidden="true"
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <span className={`text-[11px] font-medium tracking-[0.14em] uppercase ${style.muted} tabular-nums`}>
            {media.figureCode}
          </span>
          <span className={`text-[11px] tracking-[0.1em] ${style.muted} tabular-nums`}>
            {media.aspectNote}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center text-center py-4">
          <MotifIllustration motif={media.motif} color={style.accent} />
          <p className={`mt-4 font-serif text-xl sm:text-2xl font-medium tracking-[0.02em] ${style.ink}`}>
            {media.title}
          </p>
          <p className={`mt-2 max-w-[26ch] text-xs sm:text-[13px] leading-relaxed ${style.muted}`}>
            {media.caption}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-current/12 pt-3">
          <span className={`text-[11px] tracking-[0.08em] ${style.muted}`}>
            Gerçek fotoğraf alanı
          </span>
          <span
            className="h-[2px] w-8 shrink-0"
            style={{ backgroundColor: style.accent }}
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
