import React, { useState } from 'react';
import { Crown, Users, Flame, MapPin, ChevronRight } from 'lucide-react';
import { LEGEND_MCS, OFFICIAL_MCS } from '../data/mcs';
import { getYoutubeThumb } from '../data/jornadas';
import { McProfile } from '../types/vfl';

interface McsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

export const McsSection: React.FC<McsSectionProps> = ({ onSelectMc }) => {
  const [filter, setFilter] = useState<'oficial' | 'leyenda'>('oficial');
  const list = filter === 'oficial' ? OFFICIAL_MCS : LEGEND_MCS;

  return (
    <section id="mcs" className="relative py-14 sm:py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E5B84B] mb-2">
              <Users className="h-3.5 w-3.5 text-[#C81E37]" />
              Protagonistas · Temporada 2
            </div>
            <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
              ROSTER <span className="text-[#C81E37]">OFICIAL</span>
            </h2>
          </div>

          <div className="inline-flex bg-[#111117] border border-white/10 p-1 rounded-md self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setFilter('oficial')}
              className={`px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] rounded transition-colors cursor-pointer ${
                filter === 'oficial'
                  ? 'bg-[#C81E37] text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              10 MCs Oficiales
            </button>
            <button
              type="button"
              onClick={() => setFilter('leyenda')}
              className={`px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] rounded transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                filter === 'leyenda'
                  ? 'bg-[#E5B84B] text-[#09090B]'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Invitados & Leyendas
            </button>
          </div>
        </div>

        {/* Fight-Card Roster Grid */}
        <div
          className={`grid gap-3.5 sm:gap-4 ${
            filter === 'oficial'
              ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {list.map((mc) => (
            <article
              key={mc.id}
              onClick={() => onSelectMc(mc)}
              className={`group relative vfl-cut-tr overflow-hidden bg-[#111118] border transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col justify-between ${
                mc.isChampion
                  ? 'border-[#E5B84B]/60 hover:border-[#E5B84B]'
                  : 'border-white/10 hover:border-[#C81E37]/70'
              } ${filter === 'oficial' ? 'min-h-[275px] sm:min-h-[320px]' : 'min-h-[300px]'}`}
            >
              {/* Real Stage Backdrop with Duotone Scrim */}
              <div className="absolute inset-0">
                <img
                  src={getYoutubeThumb(mc.accentYoutubeId, 'hqdefault')}
                  alt={mc.name}
                  loading="lazy"
                  className={`h-full w-full object-cover ${mc.thumbPosition || 'object-center'} opacity-35 grayscale contrast-125 transition-all duration-500 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-45`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#0B0B11]/82 to-[#09090D]/50" />
                <div
                  className={`absolute inset-x-0 top-0 h-1 ${
                    mc.isChampion
                      ? 'bg-gradient-to-r from-[#E5B84B] via-[#fff0b3] to-[#E5B84B]'
                      : 'bg-gradient-to-r from-[#C81E37] to-transparent'
                  }`}
                />
              </div>

              {/* Giant Watermark Rank / Tag */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute right-2 top-8 font-[var(--font-display)] text-7xl sm:text-8xl font-black leading-none text-white/[0.06] tabular-nums"
              >
                {mc.rank ? String(mc.rank).padStart(2, '0') : '★'}
              </span>

              {/* Top Bar */}
              <div className="relative z-10 p-3.5 flex items-start justify-between gap-2">
                <span className="bg-black/75 border border-white/15 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-zinc-200 inline-flex items-center gap-1">
                  <MapPin className="h-2.5 w-2.5 text-[#C81E37]" />
                  {mc.stateCode}
                </span>

                {mc.isChampion ? (
                  <span className="bg-[#E5B84B] text-[#09090B] px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1">
                    <Crown className="h-3 w-3" />
                    Campeón
                  </span>
                ) : mc.rank ? (
                  <span className="text-xs font-black text-[#E5B84B] tabular-nums">
                    #{mc.rank}
                  </span>
                ) : (
                  <span className="bg-[#C81E37]/85 text-white px-2 py-0.5 text-[9px] font-black uppercase tracking-[0.14em]">
                    Estelar
                  </span>
                )}
              </div>

              {/* Bottom Identity & Telemetry */}
              <div className="relative z-10 p-3.5 pt-10 mt-auto space-y-2.5">
                <div>
                  <h3 className="font-[var(--font-display)] text-xl sm:text-2xl font-black uppercase tracking-tight text-white leading-none group-hover:text-[#E5B84B] transition-colors">
                    {mc.name}
                  </h3>
                  <p className="mt-1 text-[11px] text-zinc-400 line-clamp-2 leading-snug">
                    {mc.tagline}
                  </p>
                </div>

                {/* Style pills */}
                <div className="flex flex-wrap gap-1">
                  {mc.styles.slice(0, 2).map((style) => (
                    <span
                      key={style}
                      className="bg-white/[0.06] border border-white/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-zinc-300"
                    >
                      {style}
                    </span>
                  ))}
                </div>

                {/* Mini Stats Footer */}
                {mc.stats ? (
                  <div className="grid grid-cols-3 gap-1 pt-2.5 border-t border-white/10 text-center">
                    <div>
                      <div className="font-[var(--font-display)] text-lg font-black text-white tabular-nums leading-none">
                        {mc.stats.pts}
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                        PTS
                      </div>
                    </div>
                    <div>
                      <div className="font-[var(--font-display)] text-lg font-black text-[#E5B84B] tabular-nums leading-none">
                        {Math.round(mc.stats.ptb)}
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                        PTB
                      </div>
                    </div>
                    <div>
                      <div className="font-[var(--font-display)] text-lg font-black text-emerald-400 tabular-nums leading-none">
                        {mc.stats.v + mc.stats.vr}
                      </div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500">
                        VIC
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-[#E5B84B]">
                    <span>Ver duelos</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
