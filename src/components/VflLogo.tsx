import React from 'react';

interface VflLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const VflLogo: React.FC<VflLogoProps> = ({ inverted = false, size = 'md' }) => {
  const sizeClass =
    size === 'lg' ? 'text-4xl' : size === 'sm' ? 'text-2xl' : 'text-[30px]';

  return (
    <span className="inline-flex flex-col items-center leading-none select-none">
      <span
        className={`font-condensed font-bold italic uppercase tracking-tight ${sizeClass} ${
          inverted ? 'text-white' : 'text-[#141418]'
        }`}
      >
        VFL
      </span>
      <span className="mt-0.5 block h-[3px] w-full bg-[#d20a0a] vfl-slash" />
    </span>
  );
};
