import React, { useRef, useState } from 'react';
import { ActiveVideoState, Battle, BattleCategory } from '../types/vfl';
import { SPECIAL_BATTLES } from '../data/jornadas';
import { COMPLETED_JORNADAS, OFFICIAL_STANDINGS, getJornadaLabel } from '../domain/standings';
import { YoutubeThumb } from './YoutubeThumb';

interface JornadasSectionProps {
  onPlayVideo: (video: ActiveVideoState) => void;
}

const TAG_LABEL: Record<BattleCategory, string> = {
  liga: 'LIGA REGULAR',
  showcase: 'SHOWCASE · CANCIONES',
  exhibicion: 'EXHIBICIÓN',
  playoff: 'PLAY-OFF T2',
  archivo: 'ARCHIVO T1',
};

export const JornadasSection: React.FC<JornadasSectionProps> = ({ onPlayVideo }) => {
  const tabs = [
    ...COMPLETED_JORNADAS.map((j) => ({ id: j.id, label: `Jornada ${j.number}` })),
    { id: 'especiales', label: 'Especiales y Archivo' },
  ];

  const [selectedTab, setSelectedTab] = useState<string>(tabs[0]?.id ?? 'j4');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedTab(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  const isSpecials = selectedTab === 'especiales';
  const currentJornada = COMPLETED_JORNADAS.find((j) => j.id === selectedTab);
  const displayedBattles: Battle[] = isSpecials ? SPECIAL_BATTLES : currentJornada?.battles ?? [];

  const useFeaturedLayout = displayedBattles.length === 7 || displayedBattles.length === 5;
  const featuredBattle = useFeaturedLayout ? displayedBattles[0] : undefined;
  const gridBattles = useFeaturedLayout ? displayedBattles.slice(1) : displayedBattles;

  const mvpName = currentJornada?.mvpId
    ? OFFICIAL_STANDINGS.find((s) => s.mc.id === currentJornada.mvpId)?.mc.name
    : undefined;

  return (
    <section id="jornadas" className="vfl-dark bg-[#26262b] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header + Complete WAI-ARIA Tabs (Roving TabIndex + Arrow/Home/End) */}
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
            {tabs.map((tab, idx) => {
              const active = selectedTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`jornadas-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="jornadas-tabpanel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setSelectedTab(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-[44px] inline-flex items-center font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d20a0a] text-white'
                      : 'border-transparent text-zinc-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Linked Tabpanel */}
        <div
          id="jornadas-tabpanel"
          role="tabpanel"
          aria-labelledby={`jornadas-tab-${selectedTab}`}
        >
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

          {/* Featured Horizontal Split Card */}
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
                  alt=""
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
                    <span className="text-xs font-semibold text-zinc-300">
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

          {/* Symmetrical Grid Using Stretched-Button Pattern (Valid Semantic HTML, Accessible Headings) */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              gridBattles.length === 4 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            } gap-x-6 gap-y-8`}
          >
            {gridBattles.map((battle) => (
              <article key={battle.id} className="group relative flex flex-col">
                <div className="relative aspect-video bg-black overflow-hidden w-full">
                  <YoutubeThumb
                    youtubeId={battle.youtubeId}
                    alt=""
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
                      className="text-left cursor-pointer after:absolute after:inset-0"
                    >
                      {battle.mcA} vs. {battle.mcB}
                    </button>
                  </h4>
                  {battle.note && <p className="mt-1 text-xs text-zinc-300">{battle.note}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
