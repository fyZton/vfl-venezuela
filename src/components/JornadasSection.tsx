import React, { useState } from 'react';
import { Play, MapPin, Calendar, Eye, Flame, Radio, Sparkles, Clock } from 'lucide-react';
import { Battle, BattleCategory } from '../types/vfl';
import { EXHIBITION_BATTLES, JORNADAS, getYoutubeThumb } from '../data/jornadas';

interface JornadasSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

const CATEGORY_BADGE: Record<BattleCategory, { label: string; className: string }> = {
  liga: { label: 'Liga Regular', className: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/35' },
  historico: { label: 'Duelo Histórico', className: 'bg-[#E5B84B]/20 text-[#f5d57a] border-[#E5B84B]/50' },
  exhibicion: { label: 'Exhibición', className: 'bg-[#C81E37]/25 text-rose-200 border-[#C81E37]/50' },
  playoff: { label: 'Play-Off T2', className: 'bg-purple-500/20 text-purple-200 border-purple-400/40' },
  resumen: { label: 'Mejores Rimas', className: 'bg-white/10 text-zinc-200 border-white/20' },
};

export const JornadasSection: React.FC<JornadasSectionProps> = ({ onPlayVideo }) => {
  const [selectedTab, setSelectedTab] = useState<string>('j4');

  const isExhibitions = selectedTab === 'exhibiciones';
  const currentJornada = JORNADAS.find((j) => j.id === selectedTab);
  const displayedBattles: Battle[] = isExhibitions ? EXHIBITION_BATTLES : currentJornada?.battles ?? [];

  return (
    <section id="jornadas" className="relative py-14 sm:py-20 border-b border-white/10 vfl-slash-pattern">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 mb-7">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E5B84B] mb-2">
              <Radio className="h-3.5 w-3.5 text-[#C81E37]" />
              Archivo Oficial YouTube · @LigaFreestyleVenezuela
            </div>
            <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
              ARENA DE <span className="text-[#E5B84B]">JORNADAS</span>
            </h2>
          </div>

          {/* Horizontal Scrollable Mobile / Full Visible Desktop Jornada Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap sm:overflow-visible no-scrollbar pb-1">
            {JORNADAS.map((j) => {
              const active = selectedTab === j.id;
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => setSelectedTab(j.id)}
                  className={`shrink-0 vfl-cut-sm px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                    active
                      ? 'bg-[#C81E37] text-white shadow-[0_8px_24px_rgba(200,30,55,0.4)]'
                      : 'bg-[#121218] text-zinc-400 border border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {j.shortLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedTab('exhibiciones')}
              className={`shrink-0 vfl-cut-sm px-4 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                isExhibitions
                  ? 'bg-[#E5B84B] text-[#09090B] shadow-[0_8px_24px_rgba(229,184,75,0.35)]'
                  : 'bg-[#121218] text-zinc-400 border border-white/10 hover:text-white hover:border-white/25'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              Exhibiciones
            </button>
          </div>
        </div>

        {/* Active Jornada Broadcast Header Banner */}
        {!isExhibitions && currentJornada && (
          <div className="mb-8 vfl-cut bg-gradient-to-r from-[#151118] via-[#111118] to-[#131214] border border-white/12 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="bg-[#C81E37] text-white text-[10px] font-black uppercase tracking-[0.18em] px-2.5 py-1">
                  JORNADA {currentJornada.number}
                </span>
                {currentJornada.mvp && (
                  <span className="bg-[#E5B84B]/15 border border-[#E5B84B]/40 text-[#E5B84B] text-[10px] font-extrabold uppercase tracking-[0.16em] px-2.5 py-1 inline-flex items-center gap-1">
                    <Sparkles className="h-3 w-3" />
                    MVP: {currentJornada.mvp}
                  </span>
                )}
              </div>
              <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-black uppercase tracking-wide text-white">
                {currentJornada.venue}
              </h3>
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#C81E37]" />
                  {currentJornada.city}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#E5B84B]" />
                  {currentJornada.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-zinc-500" />
                  {currentJornada.battles.length} batallas publicadas
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {currentJornada.fullStreamYoutubeId && (
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: currentJornada.fullStreamYoutubeId!,
                      title: `${currentJornada.name} · Transmisión Completa`,
                      subtitle: `${currentJornada.venue} · ${currentJornada.fullStreamDuration} · ${currentJornada.fullStreamViews} views`,
                    })
                  }
                  className="vfl-cut-sm bg-white hover:bg-[#E5B84B] text-[#09090B] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Stream Completo ({currentJornada.fullStreamDuration})
                </button>
              )}

              {currentJornada.highlightsYoutubeId && (
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: currentJornada.highlightsYoutubeId!,
                      title: `Mejores Rimas · ${currentJornada.name}`,
                      subtitle: `Resumen Oficial Temporada 2`,
                    })
                  }
                  className="vfl-cut-sm bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 px-4 py-3 text-xs font-extrabold uppercase tracking-[0.14em] inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Flame className="h-3.5 w-3.5 text-[#E5B84B]" />
                  Mejores Rimas
                </button>
              )}
            </div>
          </div>
        )}

        {/* Battles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {displayedBattles.map((battle) => {
            const badge = CATEGORY_BADGE[battle.category];
            return (
              <article
                key={battle.id}
                onClick={() =>
                  onPlayVideo({
                    youtubeId: battle.youtubeId,
                    title: battle.title,
                    subtitle: `${battle.views} visualizaciones · Duración ${battle.duration}`,
                  })
                }
                className="group bg-[#101016] border border-white/10 hover:border-[#C81E37]/60 overflow-hidden transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col"
              >
                {/* Real YouTube Thumbnail */}
                <div className="relative aspect-video bg-black overflow-hidden">
                  <img
                    src={getYoutubeThumb(battle.youtubeId, 'hqdefault')}
                    alt={battle.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101016] via-black/20 to-transparent" />

                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                    <div className="h-12 w-12 rounded-full bg-black/70 group-hover:bg-[#C81E37] border border-white/60 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                      <Play className="h-5 w-5 fill-white text-white ml-0.5" />
                    </div>
                  </div>

                  {/* Badges */}
                  <div className="absolute top-2.5 left-2.5">
                    <span
                      className={`inline-block border backdrop-blur-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] ${badge.className}`}
                    >
                      {badge.label}
                    </span>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 bg-black/85 px-2 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    {battle.duration}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h4 className="font-[var(--font-display)] text-2xl font-black uppercase tracking-wide text-white leading-tight group-hover:text-[#E5B84B] transition-colors">
                      {battle.mcA} <span className="text-[#C81E37]">VS</span> {battle.mcB}
                    </h4>
                    {battle.note && (
                      <p className="mt-1 text-xs text-zinc-400">{battle.note}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.07] text-[11px] font-bold text-zinc-400">
                    <span className="inline-flex items-center gap-1.5 text-zinc-300">
                      <Eye className="h-3.5 w-3.5 text-[#E5B84B]" />
                      {battle.views} vistas
                    </span>
                    <span className="uppercase tracking-[0.14em] text-[#C81E37] group-hover:text-white transition-colors">
                      Ver batalla →
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
