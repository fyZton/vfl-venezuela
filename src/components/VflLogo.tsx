import React from 'react';

interface VflLogoProps {
  className?: string;
  showText?: boolean;
}

export const VflLogo: React.FC<VflLogoProps> = ({ className = 'h-10 w-10', showText = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 64 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Escudo Liga Freestyle Venezuela VFL"
      >
        {/* Outer Vinotinto Shield */}
        <path
          d="M32 2.5L59.5 12.8V34.2C59.5 51.5 47.4 63.8 32 69.5C16.6 63.8 4.5 51.5 4.5 34.2V12.8L32 2.5Z"
          fill="#0B0B10"
          stroke="#C81E37"
          strokeWidth="4"
        />
        {/* Inner Metallic Gold Frame */}
        <path
          d="M32 8.2L53.6 16.3V33.9C53.6 47.8 43.9 57.9 32 62.8C20.1 57.9 10.4 47.8 10.4 33.9V16.3L32 8.2Z"
          stroke="#E5B84B"
          strokeWidth="1.5"
          strokeOpacity="0.9"
        />
        {/* 8 Golden Stars Arc (Venezuela) */}
        <g fill="#E5B84B">
          <circle cx="16.2" cy="24.2" r="1.15" />
          <circle cx="19.6" cy="20.7" r="1.2" />
          <circle cx="24.0" cy="18.3" r="1.25" />
          <circle cx="29.1" cy="17.1" r="1.3" />
          <circle cx="34.9" cy="17.1" r="1.3" />
          <circle cx="40.0" cy="18.3" r="1.25" />
          <circle cx="44.4" cy="20.7" r="1.2" />
          <circle cx="47.8" cy="24.2" r="1.15" />
        </g>
        {/* Bold Monogram */}
        <text
          x="32"
          y="42.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Barlow Condensed, sans-serif"
          fontWeight="900"
          fontSize="21"
          letterSpacing="1.5"
        >
          VFL
        </text>
        {/* Bottom Subtle Accent */}
        <path d="M22 49H42" stroke="#C81E37" strokeWidth="2.2" strokeLinecap="round" />
        <text
          x="32"
          y="56.5"
          textAnchor="middle"
          fill="#E5B84B"
          fontFamily="Inter, sans-serif"
          fontWeight="700"
          fontSize="5.4"
          letterSpacing="1.2"
        >
          LA LIGA
        </text>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-[var(--font-display)] text-lg sm:text-xl font-extrabold uppercase tracking-wider text-white">
            LIGA FREESTYLE
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.26em] text-[#E5B84B]">
            VENEZUELA · T2
          </span>
        </div>
      )}
    </div>
  );
};
