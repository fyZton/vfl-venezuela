import React from 'react';
import { VFL_CHANNEL_METRICS, VFL_LINKS } from '../data/jornadas';
import {
  LATEST_COMPLETED_JORNADA,
  NEXT_JORNADA,
  OFFICIAL_STANDINGS,
  getJornadaLabel,
  getTopBattles,
} from '../domain/standings';
import { ActiveVideoState, BattleCategory } from '../types/vfl';
import { YoutubeThumb } from './YoutubeThumb';

interface HeroSectionProps {
  onPlayVideo: (video: ActiveVideoState) => void;
}

const HERO_CATEGORY_TEXT: Record<BattleCategory, string> = {
  liga: 'Batalla Estelar',
  showcase: 'Showcase Estelar',
  exhibicion: 'Exhibición Estelar',
  playoff: 'Play-Off Oficial',
  archivo: 'Archivo Histórico',
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlayVideo }) => {
  const latestJornada = LATEST_COMPLETED_JORNADA;
  const heroBattle = latestJornada.battles[0];
  const topBattles = getTopBattles(6, heroBattle?.youtubeId);
  const leader = OFFICIAL_STANDINGS[0];
  const runnerUp = OFFICIAL_STANDINGS[1];
  const isTiedAtTop = Boolean(runnerUp && runnerUp.pts === leader.pts);
  const bothUnbeaten =
    isTiedAtTop && leader.d === 0 && leader.dr === 0 && runnerUp.d === 0 && runnerUp.dr === 0;
  const leaderUnbeaten = leader.d === 0 && leader.dr === 0;
  const mvpName =
    OFFICIAL_STANDINGS.find((s) => s.mc.id === latestJornada.mvpId)?.mc.name ?? leader.mc.name;

  const cityShort = latestJornada.city.split(',')[0].toUpperCase();
  const headlineText = NEXT_JORNADA
    ? `${cityShort} HIZO HISTORIA: RUMBO A LA JORNADA ${NEXT_JORNADA.number}`
    : `${latestJornada.name.toUpperCase()}: LO MEJOR DE LA TEMPORADA 2`;
  const heroCtaLabel = heroBattle
    ? `Ver ${heroBattle.category === 'showcase' ? 'Showcase' : 'Batalla'} J${latestJornada.number}`
    : `Ver Jornada ${latestJornada.number}`;

  return (
    <section id="inicio" className="bg-[#f5f5f5] text-[#191919]">
      {/* Asymmetric Hero + Dark Top Battles Rail */}
      <div className="mx-auto max-w-[1360px] px-0 sm:px-6 lg:px-8 pt-0 sm:pt-6 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-6 items-stretch">
          {/* Left ~68%: Main Photo + Flush Symmetrical White Headline Card */}
          <div className="lg:col-span-8 flex flex-col bg-[#ffffff]">
            {heroBattle && (
              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: heroBattle.youtubeId,
                    title: heroBattle.title,
                    subtitle: `${heroBattle.views} visualizaciones · ${heroBattle.duration} · ${latestJornada.venue}`,
                    battle: heroBattle,
                  })
                }
                aria-label={`Reproducir ${heroBattle.title}`}
                className="group relative block w-full aspect-[16/10] sm:aspect-[16/9] bg-black overflow-hidden cursor-pointer text-left"
              >
                <YoutubeThumb
                  youtubeId={heroBattle.youtubeId}
                  alt={heroBattle.title}
                  variant="hero"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                />
                <span className="absolute top-4 right-4 bg-black/85 text-white text-xs font-semibold px-2.5 py-1 tabular-nums">
                  <span aria-hidden="true">▶ </span>
                  {heroBattle.duration}
                </span>
              </button>
            )}

            {/* Flush Symmetrical White Headline Card */}
            <div className="relative bg-[#ffffff] px-5 sm:px-8 pt-6 pb-7 sm:-mt-10 sm:mx-6 z-10 shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
              <div className="h-[5px] w-24 bg-[#d20a0a] vfl-slash mb-4" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#595959]">
                Liga Freestyle Venezuela · {latestJornada.name}
                {heroBattle ? ` · ${HERO_CATEGORY_TEXT[heroBattle.category]}` : ''}
              </p>
              <h1 className="mt-1.5 font-condensed text-4xl sm:text-[52px] font-bold uppercase leading-[0.96] tracking-[0.01em] text-[#191919]">
                {headlineText}
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] text-[#404040] leading-relaxed max-w-2xl">
                {isTiedAtTop ? (
                  <>
                    <strong className="text-[#191919]">
                      {leader.mc.name} y {runnerUp.mc.name}
                    </strong>{' '}
                    comparten la cima{bothUnbeaten ? ' invictos' : ''} con {leader.pts} puntos tras
                    la {latestJornada.name} (MVP: {mvpName} en la {latestJornada.venue})
                    {heroBattle ? `, encabezada por ${heroBattle.mcA} vs. ${heroBattle.mcB}.` : '.'}
                  </>
                ) : (
                  <>
                    <strong className="text-[#191919]">{leader.mc.name}</strong> lidera la tabla
                    {leaderUnbeaten ? ' invicto' : ''} con {leader.pts} puntos tras la{' '}
                    {latestJornada.name} en la {latestJornada.venue} (MVP: {mvpName}).
                  </>
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {heroBattle && (
                  <button
                    type="button"
                    onClick={() =>
                      onPlayVideo({
                        youtubeId: heroBattle.youtubeId,
                        title: heroBattle.title,
                        subtitle: `${heroBattle.views} visualizaciones · ${heroBattle.duration}`,
                        battle: heroBattle,
                      })
                    }
                    className="min-h-[44px] bg-[#191919] hover:bg-[#d20a0a] text-white font-condensed text-sm font-semibold uppercase tracking-[0.06em] px-6 py-3 transition-colors cursor-pointer"
                  >
                    <span aria-hidden="true">▶ </span>
                    {heroCtaLabel}
                  </button>
                )}
                <a
                  href="#entradas"
                  className="min-h-[44px] inline-flex items-center border-2 border-[#191919] hover:bg-[#191919] text-[#191919] hover:text-white font-condensed text-sm font-semibold uppercase tracking-[0.06em] px-6 py-2.5 transition-colors"
                >
                  Info de Entradas y Gira
                </a>
              </div>
            </div>
          </div>

          {/* Right ~32%: Matte Charcoal "TOP BATALLAS" Rail */}
          <aside
            aria-labelledby="top-batallas-heading"
            className="vfl-dark lg:col-span-4 bg-[#19191d] text-white p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#d20a0a]">
                <h2
                  id="top-batallas-heading"
                  className="font-condensed text-2xl font-bold uppercase tracking-[0.03em] text-white"
                >
                  TOP BATALLAS T2
                </h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-300">
                  Canal: {VFL_CHANNEL_METRICS.totalViewsLabel}
                </span>
              </div>

              <ol className="divide-y divide-white/10">
                {topBattles.map((item, idx) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() =>
                        onPlayVideo({
                          youtubeId: item.youtubeId,
                          title: item.title,
                          subtitle: `${getJornadaLabel(item.jornadaId)} · ${item.views} vistas · ${item.duration}`,
                          battle: item,
                        })
                      }
                      className="w-full min-h-[60px] py-3 flex items-start gap-3.5 text-left group cursor-pointer"
                    >
                      <span className="shrink-0 mt-0.5 h-7 w-7 bg-[#d20a0a] text-white font-condensed text-base font-bold flex items-center justify-center tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="min-w-0 flex-1 block">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.04em] text-zinc-400">
                          {getJornadaLabel(item.jornadaId)} · {item.views} vistas
                        </span>
                        <span className="mt-0.5 block font-condensed text-[17px] font-semibold uppercase leading-snug tracking-[0.02em] text-white group-hover:text-[#ff4d4d] transition-colors">
                          {item.mcA} vs. {item.mcB}
                        </span>
                        {item.note && (
                          <span className="block text-xs text-zinc-400 mt-0.5 line-clamp-1">
                            {item.note}
                          </span>
                        )}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 self-center text-xs text-zinc-400 group-hover:text-white transition-colors"
                      >
                        ▶
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <a
              href="#jornadas"
              className="mt-4 pt-3 border-t border-white/10 min-h-[44px] flex items-center justify-center font-condensed text-xs font-semibold uppercase tracking-[0.08em] text-zinc-300 hover:text-white transition-colors"
            >
              Ver todas las jornadas <span aria-hidden="true" className="ml-1">→</span>
            </a>
          </aside>
        </div>
      </div>

      {/* 2-Column Dark Charcoal Event Bar */}
      <div className="vfl-dark bg-[#1c1c20] text-white border-t border-white/10">
        <h2 className="sr-only">Resumen de última jornada y próxima fecha</h2>
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-7 md:pr-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-300">
                  Última jornada · {latestJornada.shortDate}
                </span>
                <h3 className="font-condensed text-3xl font-bold uppercase tracking-[0.02em] text-white leading-none">
                  {latestJornada.name}
                </h3>
                <p className="text-sm text-zinc-300">
                  {latestJornada.venue} · MVP: <span className="text-white font-semibold">{mvpName}</span>
                </p>
              </div>

              {latestJornada.fullStreamYoutubeId && (
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: latestJornada.fullStreamYoutubeId!,
                      title: `${latestJornada.name} · Transmisión Completa`,
                      subtitle: `${latestJornada.venue} · ${latestJornada.fullStreamDuration} · ${latestJornada.fullStreamViews} vistas`,
                    })
                  }
                  className="shrink-0 min-h-[44px] bg-white/12 hover:bg-white border border-white/50 text-white hover:text-[#141418] font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-5 py-3 transition-colors cursor-pointer self-start sm:self-center"
                >
                  <span aria-hidden="true">▶ </span>Stream completo ({latestJornada.fullStreamDuration})
                </button>
              )}
            </div>

            <div className="py-7 md:pl-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#ff4d4d]">
                  {NEXT_JORNADA ? `Próxima fecha · ${NEXT_JORNADA.shortDate}` : 'Temporada 2 · Gira Nacional'}
                </span>
                <h3 className="font-condensed text-3xl font-bold uppercase tracking-[0.02em] text-white leading-none">
                  {NEXT_JORNADA
                    ? `JORNADA ${NEXT_JORNADA.number} · TEMPORADA 2`
                    : 'PRÓXIMA FECHA POR ANUNCIAR'}
                </h3>
                <p className="text-sm text-zinc-300">
                  Anuncio oficial de sede y preventa vía Goliiive y tiendas Jagi Caps
                </p>
              </div>

              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noopener"
                className="shrink-0 min-h-[44px] inline-flex items-center bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-5 py-3 transition-colors self-start sm:self-center"
              >
                Eventos en Goliiive
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
