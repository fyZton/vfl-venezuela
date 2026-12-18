import React, { useState } from 'react';
import { LEGEND_MCS, OFFICIAL_MCS } from '../data/mcs';
import { McProfile } from '../types/vfl';
import { YoutubeThumb } from './YoutubeThumb';

interface McsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

export const McsSection: React.FC<McsSectionProps> = ({ onSelectMc }) => {
  const [filter, setFilter] = useState<'oficial' | 'leyenda'>('oficial');
  const list = filter === 'oficial' ? OFFICIAL_MCS : LEGEND_MCS;

  return (
    <section id="mcs" className="border-b border-white/15 bg-[#050505]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {/* Masthead */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              03 — COMPETIDORES TEMPORADA 02
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.9] text-[#F2EFE9]">
              ROSTER VFL
            </h2>
          </div>

          <div className="flex items-center gap-6 font-mono-tech text-xs uppercase tracking-[0.16em]">
            <button
              type="button"
              onClick={() => setFilter('oficial')}
              className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                filter === 'oficial'
                  ? 'border-[#D61F2C] text-[#F2EFE9] font-bold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-200'
              }`}
            >
              Oficiales (10)
            </button>
            <button
              type="button"
              onClick={() => setFilter('leyenda')}
              className={`pb-1.5 border-b-2 transition-colors cursor-pointer ${
                filter === 'leyenda'
                  ? 'border-[#D61F2C] text-[#F2EFE9] font-bold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-200'
              }`}
            >
              Invitados (04)
            </button>
          </div>
        </div>

        {/* Architectural Hairline Roster Grid */}
        <div
          className={`mt-8 grid border-t border-l border-white/15 bg-[#050505] ${
            filter === 'oficial'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {list.map((mc, idx) => (
            <article
              key={mc.id}
              onClick={() => onSelectMc(mc)}
              className="group bg-[#050505] hover:bg-[#0D0D10] border-r border-b border-white/15 transition-colors cursor-pointer flex flex-col justify-between"
            >
              {/* Top Index Line */}
              <div className="px-3.5 py-2.5 border-b border-white/10 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.16em]">
                <span className={mc.rank === 1 ? 'text-[#D61F2C] font-bold' : 'text-zinc-500'}>
                  {mc.rank ? `#${String(mc.rank).padStart(2, '0')}` : `0${idx + 1}`}
                </span>
                <span className="text-zinc-400">
                  {mc.isChampion ? 'CAMPEÓN T1' : mc.stateCode}
                </span>
              </div>

              {/* Raw Monochrome-to-Color Stage Frame */}
              <div className="relative aspect-[16/10] bg-black overflow-hidden">
                <YoutubeThumb
                  youtubeId={mc.accentYoutubeId}
                  alt={mc.name}
                  className={`h-full w-full object-cover ${mc.thumbPosition || 'object-center'} grayscale contrast-125 opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.04]`}
                />
              </div>

              {/* Typographic Identity Block */}
              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="font-display text-2xl sm:text-[28px] uppercase leading-none text-[#F2EFE9] group-hover:text-[#D61F2C] transition-colors">
                    {mc.name}
                  </h3>
                  <p className="mt-1.5 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-500">
                    {mc.state}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-white/10 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                  {mc.stats ? (
                    <>
                      <span className="text-[#F2EFE9] font-semibold">{mc.stats.pts} PTS</span>
                      <span>{Math.round(mc.stats.ptb)} PTB</span>
                    </>
                  ) : (
                    <>
                      <span>Batalla especial</span>
                      <span className="group-hover:text-[#D61F2C]">↗</span>
                    </>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
