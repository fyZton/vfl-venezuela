import React from 'react';

interface VflLogoProps {
  compact?: boolean;
}

export const VflLogo: React.FC<VflLogoProps> = ({ compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="border border-[#D61F2C] bg-[#050505] px-2.5 py-1 leading-none">
        <span className="font-display text-xl sm:text-2xl uppercase text-[#F2EFE9] tracking-wider">
          VFL
        </span>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-mono-tech text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#F2EFE9]">
            Liga Freestyle Venezuela
          </span>
          <span className="font-mono-tech text-[9px] uppercase tracking-[0.22em] text-zinc-500 mt-1">
            Temporada 02 · #ElPaísMásHipHop
          </span>
        </div>
      )}
    </div>
  );
};
