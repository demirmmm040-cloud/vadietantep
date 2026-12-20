interface BrandMarkProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Vadi Et Döner İskender gerçek logosundaki siyah zemin üzerinde sarı
 * "V + döner silueti + D yayı" monogramını yansıtan vektör marka işareti.
 */
export function BrandMark({ tone = 'light', compact = false }: BrandMarkProps) {
  const yellowColor = tone === 'light' ? '#F5C400' : '#0A0A0A';
  const skewerCutout = tone === 'light' ? '#0A0A0A' : '#F5C400';
  const textColor = tone === 'light' ? 'text-[#F5C400]' : 'text-[#0A0A0A]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width={compact ? 30 : 36}
        height={compact ? 25 : 30}
        viewBox="0 0 44 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* V harfi çizgisi */}
        <path
          d="M4 6L16.5 31L27.5 11"
          stroke={yellowColor}
          strokeWidth="2.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Döner silueti */}
        <path
          d="M14.2 6.5H20.8L19.6 18.8C19.5 19.8 18.6 20.6 17.5 20.6C16.4 20.6 15.5 19.8 15.4 18.8L14.2 6.5Z"
          fill={yellowColor}
        />
        <line
          x1="17.5"
          y1="3.2"
          x2="17.5"
          y2="6.5"
          stroke={yellowColor}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          x1="15.1"
          y1="10.5"
          x2="19.9"
          y2="10.5"
          stroke={skewerCutout}
          strokeWidth="1"
          strokeOpacity="0.8"
        />
        <line
          x1="15.5"
          y1="14.5"
          x2="19.5"
          y2="14.5"
          stroke={skewerCutout}
          strokeWidth="1"
          strokeOpacity="0.8"
        />
        {/* D yayı */}
        <path
          d="M27.5 6.5C35.2 6.5 40 11.4 40 18C40 24.8 34.8 29.8 26.8 29.8"
          stroke={yellowColor}
          strokeWidth="2.7"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-serif font-bold tracking-[0.05em] ${textColor} ${
          compact ? 'text-[1.08rem]' : 'text-[1.16rem] sm:text-[1.26rem]'
        } leading-none`}
      >
        VADİ DÖNER KEBAP
      </span>
    </span>
  );
}
