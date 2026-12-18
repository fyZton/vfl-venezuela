import React, { useState } from 'react';
import { Battle, BattleCategory } from '../types/vfl';
import { SPECIAL_BATTLES } from '../data/jornadas';
import { COMPLETED_JORNADAS, OFFICIAL_STANDINGS, getJornadaLabel } from '../domain/standings';
import { YoutubeThumb } from './YoutubeThumb';

interface JornadasSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string; battle?: Battle }) => void;
}

const TAG_LABEL: Record<BattleCategory, string> = {
  liga: 'LIGA REGULAR',
  showcase: 'SHOWCASE · CANCIONES',
  exhibicion: 'EXHIBICIÓN',
  playoff: 'PLAY-OFF T2',
  archivo: 'ARCHIVO T1',
};

export const JornadasSection: React.FC<JornadasSectionProps> = ({ onPlayVideo }) => {
  const [selectedTab, setSelectedTab] = useState<string>(COMPLETED_JORNADAS[0]?.id ?? 'j4');

  const isSpecials = selectedTab === 'especiales';
  const currentJornada = COMPLETED_JORNADAS.find((j) => j.id === selectedTab);
  const displayedBattles: Battle[] = isSpecials ? SPECIAL_BATTLES : currentJornada?.battles ?? [];

  // Promote featured battle when total is odd (7 -> 1 featured + 6 grid, 5 -> 1 featured + 4 grid)
  const useFeaturedLayout = displayedBattles.length === 7 || displayedBattles.length === 5;
  const featuredBattle = useFeaturedLayout ? displayedBattles[0] : undefined;
  const gridBattles = useFeaturedLayout ? displayedBattles.slice(1) : displayedBattles;

  const mvpName = currentJornada?.mvpId
    ? OFFICIAL_STANDINGS.find((s) => s.mc.id === currentJornada.mvpId)?.mc.name
    : undefined;

  return (
    <section id="jornadas" className="bg-[#26262b] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header + Accessible Wrap Tabs (100% Visible on Mobile) */}
        <div className="flex flex-col gap-5 pb-5 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-zinc-300">
              Canal Oficial @LigaFreestyleVenezuela
            </p>
            <h2 className="mt-1 font-condensed text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-white leading-none">
              JORNADAS TEMPORADA 2
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Selector de jornadas y especiales"
            className="flex flex-wrap items-center gap-x-5 gap-y-1"
          >
            {COMPLETED_JORNADAS.map((j) => {
              const active = selectedTab === j.id;
              return (
                <button
                  key={j.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedTab(j.id)}
                  className={`min-h-[44px] inline-flex items-center font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d20a0a] text-white'
                      : 'border-transparent text-zinc-300 hover:text-white'
                  }`}
                >
                  Jornada {j.number}
                </button>
              );
            })}
            <button
              type="button"
              role="tab"
              aria-selected={isSpecials}
              onClick={() => setSelectedTab('especiales')}
              className={`min-h-[44px] inline-flex items-center font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                isSpecials
                  ? 'border-[#d20a0a] text-white'
                  : 'border-transparent text-zinc-300 hover:text-white'
              }`}
            >
              Especiales y Archivo
            </button>
          </div>
        </div>

        {/* Selected Jornada Venue Info Bar */}
        {!isSpecials && currentJornada && (
          <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 mb-8">
            <div>
              <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white">
                {currentJornada.venue} — {currentJornada.city}
              </h3>
              <p className="text-sm text-zinc-300 mt-0.5">
                {currentJornada.date}
                {mvpName ? ` · MVP de la jornada: ${mvpName}` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {currentJornada.fullStreamYoutubeId && (
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: currentJornada.fullStreamYoutubeId!,
                      title: `${currentJornada.name} · Transmisión Completa`,
                      subtitle: `${currentJornada.venue} · ${currentJornada.fullStreamDuration} · ${currentJornada.fullStreamViews} vistas`,
                    })
                  }
                  className="min-h-[44px] bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">▶ </span>Stream completo ({currentJornada.fullStreamDuration})
                </button>
              )}
              {currentJornada.highlightsYoutubeId && (
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: currentJornada.highlightsYoutubeId!,
                      title: `Mejores Rimas · ${currentJornada.name}`,
                      subtitle: 'Resumen oficial Temporada 2',
                    })
                  }
                  className="min-h-[44px] border border-white/40 hover:border-white text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
                >
                  <span aria-hidden="true">▶ </span>Mejores rimas
                </button>
              )}
            </div>
          </div>
        )}

        {isSpecials && (
          <div className="py-5 border-b border-white/10 mb-8">
            <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white">
              Showcases, Exhibiciones, Play-Off T2 y Archivo T1
            </h3>
            <p className="text-sm text-zinc-300 mt-0.5">
              Encuentros fuera de tabla regular y momentos históricos de la Liga Freestyle Venezuela.
            </p>
          </div>
        )}

        {/* Featured Horizontal Split Card (Eliminates Orphan Cards on J04 & Especiales) */}
        {featuredBattle && (
          <article className="mb-8 bg-[#1c1c21] grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
            <button
              type="button"
              onClick={() =>
                onPlayVideo({
                  youtubeId: featuredBattle.youtubeId,
                  title: featuredBattle.title,
                  subtitle: `${featuredBattle.views} visualizaciones · ${featuredBattle.duration}`,
                  battle: featuredBattle,
                })
              }
              aria-label={`Reproducir ${featuredBattle.title}`}
              className="lg:col-span-7 group relative aspect-video bg-black overflow-hidden cursor-pointer block w-full text-left"
            >
              <YoutubeThumb
                youtubeId={featuredBattle.youtubeId}
                alt={featuredBattle.title}
                variant="card"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 bg-black/85 text-white text-xs font-semibold px-2.5 py-1 tabular-nums">
                {featuredBattle.duration}
              </span>
            </button>

            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="bg-[#d20a0a] text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-0.5">
                    {TAG_LABEL[featuredBattle.category]}
                  </span>
                  <span className="text-xs font-medium text-zinc-300">
                    {getJornadaLabel(featuredBattle.jornadaId)} · {featuredBattle.views} vistas
                  </span>
                </div>
                <h4 className="mt-3 font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-[0.02em] text-white leading-tight">
                  {featuredBattle.mcA} vs. {featuredBattle.mcB}
                </h4>
                {featuredBattle.note && (
                  <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{featuredBattle.note}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: featuredBattle.youtubeId,
                    title: featuredBattle.title,
                    subtitle: `${featuredBattle.views} visualizaciones · ${featuredBattle.duration}`,
                    battle: featuredBattle,
                  })
                }
                className="self-start min-h-[44px] bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-xs font-bold uppercase tracking-[0.06em] px-6 py-3 transition-colors cursor-pointer"
              >
                <span aria-hidden="true">▶ </span>Reproducir ahora
              </button>
            </div>
          </article>
        )}

        {/* Symmetrical Video Grid — Clean Unobstructed Art + Meta Above Title */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            gridBattles.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
          } gap-x-6 gap-y-8`}
        >
          {gridBattles.map((battle) => (
            <article key={battle.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: battle.youtubeId,
                    title: battle.title,
                    subtitle: `${battle.views} visualizaciones · ${battle.duration}`,
                    battle,
                  })
                }
                aria-label={`Reproducir ${battle.title}`}
                className="text-left cursor-pointer flex flex-col w-full"
              >
                <div className="relative aspect-video bg-black overflow-hidden w-full">
                  <YoutubeThumb
                    youtubeId={battle.youtubeId}
                    alt={battle.title}
                    variant="card"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-2 right-2 bg-black/85 text-white text-[11px] font-semibold px-2 py-0.5 tabular-nums">
                    {battle.duration}
                  </span>
                </div>

                <div className="pt-3">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.05em]">
                    <span className="bg-[#d20a0a] text-white font-condensed px-2 py-0.5">
                      {battle.category === 'liga'
                        ? getJornadaLabel(battle.jornadaId)
                        : TAG_LABEL[battle.category]}
                    </span>
                    <span className="text-zinc-300">{battle.views} vistas</span>
                  </div>

                  <h4 className="mt-2 font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white group-hover:text-[#ff4d4d] transition-colors leading-tight">
                    {battle.mcA} vs. {battle.mcB}
                  </h4>
                  {battle.note && <p className="mt-1 text-xs text-zinc-300">{battle.note}</p>}
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
