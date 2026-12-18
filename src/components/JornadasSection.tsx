import React, { useState } from 'react';
import { Battle, BattleCategory } from '../types/vfl';
import { EXHIBITION_BATTLES, JORNADAS } from '../data/jornadas';
import { YoutubeThumb } from './YoutubeThumb';

interface JornadasSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

const CATEGORY_LABEL: Record<BattleCategory, string> = {
  liga: 'LIGA REGULAR',
  historico: 'DUELO HISTÓRICO',
  exhibicion: 'EXHIBICIÓN',
  playoff: 'PLAY-OFF T2',
  resumen: 'MEJORES RIMAS',
};

export const JornadasSection: React.FC<JornadasSectionProps> = ({ onPlayVideo }) => {
  const [selectedTab, setSelectedTab] = useState<string>('j4');

  const isExhibitions = selectedTab === 'exhibiciones';
  const currentJornada = JORNADAS.find((j) => j.id === selectedTab);
  const displayedBattles: Battle[] = isExhibitions ? EXHIBITION_BATTLES : currentJornada?.battles ?? [];

  const [leadBattle, ...restBattles] = displayedBattles;

  return (
    <section id="jornadas" className="border-b border-white/15 bg-[#050505]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {/* Header */}
        <div className="pb-6 border-b border-white/15">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
            02 — ARCHIVO OFICIAL YOUTUBE · @LIGAFREESTYLEVENEZUELA
          </p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.9] text-[#F2EFE9]">
            JORNADAS T02
          </h2>

          {/* Clean Editorial Underline Tabs */}
          <div className="mt-7 flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar">
            {JORNADAS.map((j) => {
              const active = selectedTab === j.id;
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => setSelectedTab(j.id)}
                  className={`shrink-0 pb-3 font-mono-tech text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer border-b-2 ${
                    active
                      ? 'border-[#D61F2C] text-[#F2EFE9] font-bold'
                      : 'border-transparent text-zinc-500 hover:text-zinc-200'
                  }`}
                >
                  {j.shortLabel}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedTab('exhibiciones')}
              className={`shrink-0 pb-3 font-mono-tech text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer border-b-2 ${
                isExhibitions
                  ? 'border-[#D61F2C] text-[#F2EFE9] font-bold'
                  : 'border-transparent text-zinc-500 hover:text-zinc-200'
              }`}
            >
              Exhibiciones
            </button>
          </div>
        </div>

        {/* Venue & Full Stream Metadata Strip */}
        {!isExhibitions && currentJornada && (
          <div className="py-5 border-b border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#F2EFE9]">
                {currentJornada.venue}
              </h3>
              <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-zinc-400">
                {currentJornada.city} · {currentJornada.date}
              </span>
              {currentJornada.mvp && (
                <span className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#D61F2C] font-semibold">
                  MVP: {currentJornada.mvp}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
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
                  className="bg-[#F2EFE9] hover:bg-[#D61F2C] text-[#050505] hover:text-white px-4 py-2.5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  ▶ Stream completo ({currentJornada.fullStreamDuration})
                </button>
              )}
              {currentJornada.highlightsYoutubeId && (
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: currentJornada.highlightsYoutubeId!,
                      title: `Mejores Rimas · ${currentJornada.name}`,
                      subtitle: 'Resumen Oficial Temporada 2',
                    })
                  }
                  className="border border-white/20 hover:border-white text-[#F2EFE9] px-4 py-2.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                >
                  ▶ Mejores rimas
                </button>
              )}
            </div>
          </div>
        )}

        {/* Editorial Asymmetric Archive Grid (Lead Cinema Battle + Hairline Grid) */}
        <div className="mt-8 space-y-6">
          {/* Featured Lead Battle */}
          {leadBattle && (
            <article
              onClick={() =>
                onPlayVideo({
                  youtubeId: leadBattle.youtubeId,
                  title: leadBattle.title,
                  subtitle: `${leadBattle.views} visualizaciones · ${leadBattle.duration}`,
                })
              }
              className="group grid grid-cols-1 lg:grid-cols-12 border border-white/15 bg-[#080808] cursor-pointer overflow-hidden"
            >
              <div className="lg:col-span-8 relative aspect-video bg-black overflow-hidden">
                <YoutubeThumb
                  youtubeId={leadBattle.youtubeId}
                  alt={leadBattle.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors" />
                <span className="absolute top-3 left-3 bg-[#D61F2C] px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                  Destacada · {CATEGORY_LABEL[leadBattle.category]}
                </span>
                <span className="absolute bottom-3 right-3 bg-[#050505]/90 px-2.5 py-1 font-mono-tech text-[11px] text-[#F2EFE9]">
                  {leadBattle.duration}
                </span>
              </div>

              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-white/15">
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    {leadBattle.views} visualizaciones
                  </span>
                  <h4 className="mt-3 font-display text-4xl sm:text-5xl uppercase leading-[0.92] text-[#F2EFE9] group-hover:text-[#D61F2C] transition-colors">
                    {leadBattle.mcA}
                    <span className="block text-zinc-600 text-2xl my-1">VS</span>
                    {leadBattle.mcB}
                  </h4>
                  {leadBattle.note && (
                    <p className="mt-4 text-sm text-zinc-400 leading-relaxed">{leadBattle.note}</p>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between font-mono-tech text-xs font-bold uppercase tracking-[0.16em] text-[#F2EFE9]">
                  <span>▶ Ver batalla</span>
                  <span className="text-zinc-500 group-hover:text-[#D61F2C] transition-colors">↗</span>
                </div>
              </div>
            </article>
          )}

          {/* Hairline Grid for Remaining Battles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/15 bg-[#050505]">
            {restBattles.map((battle) => (
              <article
                key={battle.id}
                onClick={() =>
                  onPlayVideo({
                    youtubeId: battle.youtubeId,
                    title: battle.title,
                    subtitle: `${battle.views} visualizaciones · ${battle.duration}`,
                  })
                }
                className="group bg-[#050505] hover:bg-[#0B0B0D] border-r border-b border-white/15 transition-colors cursor-pointer flex flex-col"
              >
                <div className="relative aspect-video bg-black overflow-hidden">
                  <YoutubeThumb
                    youtubeId={battle.youtubeId}
                    alt={battle.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute bottom-2.5 right-2.5 bg-[#050505]/90 px-2 py-0.5 font-mono-tech text-[10px] text-[#F2EFE9]">
                    {battle.duration}
                  </span>
                  <span className="absolute top-2.5 left-2.5 bg-[#050505]/85 border border-white/15 px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.16em] text-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity">
                    ▶ Ver
                  </span>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      {CATEGORY_LABEL[battle.category]} · {battle.views} views
                    </p>
                    <h4 className="mt-1.5 font-display text-2xl sm:text-[26px] uppercase leading-tight text-[#F2EFE9] group-hover:text-[#D61F2C] transition-colors">
                      {battle.mcA} <span className="text-zinc-600">vs</span> {battle.mcB}
                    </h4>
                  </div>
                  {battle.note && (
                    <p className="text-xs text-zinc-400">{battle.note}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
