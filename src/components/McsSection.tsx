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
    <section id="mcs" className="bg-[#141418] text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 border-b border-white/15 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#d20a0a]">
              Competidores Temporada 2
            </p>
            <h2 className="mt-1 font-condensed text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-white leading-none">
              ROSTER DE MCS
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setFilter('oficial')}
              className={`pb-2 font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                filter === 'oficial'
                  ? 'border-[#d20a0a] text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              10 MCs Oficiales
            </button>
            <button
              type="button"
              onClick={() => setFilter('leyenda')}
              className={`pb-2 font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                filter === 'leyenda'
                  ? 'border-[#d20a0a] text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Invitados y Exhibición
            </button>
          </div>
        </div>

        {/* Clean Athletic Roster Cards */}
        <div
          className={`grid gap-x-5 gap-y-8 ${
            filter === 'oficial'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {list.map((mc) => (
            <article
              key={mc.id}
              onClick={() => onSelectMc(mc)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-black overflow-hidden">
                <YoutubeThumb
                  youtubeId={mc.accentYoutubeId}
                  alt={mc.name}
                  className={`h-full w-full object-cover ${mc.thumbPosition || 'object-center'} transition-transform duration-500 group-hover:scale-[1.05]`}
                />
                <span className="absolute top-0 left-0 bg-[#d20a0a] text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5">
                  {mc.isChampion ? 'CAMPEÓN T1' : mc.rank ? `#${mc.rank} · ${mc.stateCode}` : mc.stateCode}
                </span>
              </div>

              <div className="pt-3 border-b border-white/10 pb-3">
                <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white group-hover:text-[#d20a0a] transition-colors leading-none">
                  {mc.name}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">
                  {mc.stats
                    ? `${mc.state} · ${mc.stats.pts} pts`
                    : `${mc.state} · Batalla especial`}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
