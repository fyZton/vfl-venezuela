import React, { useState } from 'react';
import { Battle, BattleCategory } from '../types/vfl';
import { EXHIBITION_BATTLES, JORNADAS } from '../data/jornadas';
import { YoutubeThumb } from './YoutubeThumb';

interface JornadasSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

const TAG_LABEL: Record<BattleCategory, string> = {
  liga: 'LIGA VFL',
  historico: 'DUELO HISTÓRICO',
  exhibicion: 'EXHIBICIÓN',
  playoff: 'PLAY-OFF',
  resumen: 'MEJORES RIMAS',
};

export const JornadasSection: React.FC<JornadasSectionProps> = ({ onPlayVideo }) => {
  const [selectedTab, setSelectedTab] = useState<string>('j4');

  const isExhibitions = selectedTab === 'exhibiciones';
  const currentJornada = JORNADAS.find((j) => j.id === selectedTab);
  const displayedBattles: Battle[] = isExhibitions ? EXHIBITION_BATTLES : currentJornada?.battles ?? [];

  return (
    <section id="jornadas" className="bg-[#26262b] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Header + Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-5 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-zinc-400">
              Canal Oficial @LigaFreestyleVenezuela
            </p>
            <h2 className="mt-1 font-condensed text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-white leading-none">
              JORNADAS TEMPORADA 2
            </h2>
          </div>

          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {JORNADAS.map((j) => {
              const active = selectedTab === j.id;
              return (
                <button
                  key={j.id}
                  type="button"
                  onClick={() => setSelectedTab(j.id)}
                  className={`shrink-0 pb-2 font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d20a0a] text-white'
                      : 'border-transparent text-zinc-400 hover:text-white'
                  }`}
                >
                  Jornada {j.number}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setSelectedTab('exhibiciones')}
              className={`shrink-0 pb-2 font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                isExhibitions
                  ? 'border-[#d20a0a] text-white'
                  : 'border-transparent text-zinc-400 hover:text-white'
              }`}
            >
              Exhibiciones
            </button>
          </div>
        </div>

        {/* Selected Jornada Venue Info Bar */}
        {!isExhibitions && currentJornada && (
          <div className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 mb-8">
            <div>
              <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white">
                {currentJornada.venue} — {currentJornada.city}
              </h3>
              <p className="text-sm text-zinc-400 mt-0.5">
                {currentJornada.date}
                {currentJornada.mvp ? ` · MVP de la jornada: ${currentJornada.mvp}` : ''}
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
                  className="bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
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
                      subtitle: 'Resumen oficial Temporada 2',
                    })
                  }
                  className="border border-white/30 hover:border-white text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 py-2.5 transition-colors cursor-pointer"
                >
                  ▶ Mejores rimas
                </button>
              )}
            </div>
          </div>
        )}

        {/* UFC-Style Clean Photo Grid with Red Corner Tags */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 ${isExhibitions ? 'mt-8' : ''}`}>
          {displayedBattles.map((battle) => (
            <article
              key={battle.id}
              onClick={() =>
                onPlayVideo({
                  youtubeId: battle.youtubeId,
                  title: battle.title,
                  subtitle: `${battle.views} visualizaciones · ${battle.duration}`,
                })
              }
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-video bg-black overflow-hidden">
                <YoutubeThumb
                  youtubeId={battle.youtubeId}
                  alt={battle.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute top-0 left-0 bg-[#d20a0a] text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1">
                  {battle.category === 'liga' ? `JORNADA ${battle.jornadaId.replace('j', '')}` : TAG_LABEL[battle.category]}
                </span>
                <span className="absolute bottom-2 right-2 bg-black/85 text-white text-[11px] font-semibold px-2 py-0.5 tabular-nums">
                  {battle.duration}
                </span>
              </div>

              <div className="pt-3.5">
                <h4 className="font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white group-hover:text-[#d20a0a] transition-colors leading-tight">
                  {battle.mcA} vs. {battle.mcB}
                </h4>
                <p className="mt-1 text-xs text-zinc-400">
                  {battle.views} vistas{battle.note ? ` · ${battle.note}` : ''}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
