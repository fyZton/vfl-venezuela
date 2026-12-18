import React, { useEffect, useState } from 'react';
import { Play, Ticket, MapPin, Calendar, Flame, Eye, ChevronRight, Radio } from 'lucide-react';
import { Battle } from '../types/vfl';
import { JORNADAS, VFL_LINKS, getYoutubeThumb } from '../data/jornadas';

interface HeroSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

const SPOTLIGHT_BATTLES: Battle[] = [
  JORNADAS[0].battles[0], // Gona vs Reis Bélico (261K)
  JORNADAS[2].battles[0], // Letra vs Sipno (436K)
  JORNADAS[0].battles[1], // Letra vs Blackstter (109K)
];

function computeCountdown(targetMs: number) {
  const diff = Math.max(0, targetMs - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlayVideo }) => {
  const [targetMs] = useState(() => Date.now() + 28 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000);
  const [timeLeft, setTimeLeft] = useState(() => computeCountdown(targetMs));
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeCountdown(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const activeBattle = SPOTLIGHT_BATTLES[spotlightIndex];
  const latestJornada = JORNADAS[0];

  return (
    <section id="inicio" className="relative overflow-hidden border-b border-white/10">
      {/* Original Atmospheric Broadcast Backdrop */}
      <div className="absolute inset-0 vfl-grid-bg opacity-50 pointer-events-none" />
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 scale-105 blur-[2px] pointer-events-none transition-all duration-700"
        style={{ backgroundImage: `url(${getYoutubeThumb(activeBattle.youtubeId, 'hqdefault')})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#08080B]/70 via-[#08080B]/88 to-[#08080B] pointer-events-none" />
      <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#C81E37]/20 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 bottom-10 h-72 w-72 rounded-full bg-[#E5B84B]/12 blur-[120px] pointer-events-none" />

      {/* Background Giant Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-[-3%] top-6 font-[var(--font-display)] text-[140px] sm:text-[230px] font-black uppercase leading-none text-white/[0.025] tracking-tighter"
      >
        VFL T02
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-10 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Stage: Next Matchday Callout */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 bg-[#C81E37]/15 border border-[#C81E37]/50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#ff6b81]">
                <span className="h-2 w-2 rounded-full bg-[#C81E37] animate-pulse" />
                Próxima Fecha · Temporada 2
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#E5B84B]">
                #ElPaísMásHipHop
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-[var(--font-display)] text-5xl sm:text-6xl lg:text-[76px] font-black uppercase leading-[0.92] tracking-tight text-white">
                JORNADA 05{' '}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#E5B84B] via-[#f5d782] to-[#C81E37]">
                  RUMBO A LA RECTA FINAL
                </span>
              </h1>
              <p className="max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed">
                Los 10 mejores MCs del país regresan a la tarima tras una noche histórica en la{' '}
                <span className="text-white font-semibold">Concha Acústica de Maracay</span>. Lou T y
                Letra comandan la cima mientras Luca defiende la corona de la Liga Freestyle Venezuela.
              </p>
            </div>

            {/* Event Meta Strip */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#C81E37]" />
                Gira Nacional Venezuela · Sede J05 por anunciar
              </span>
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#E5B84B]" />
                Temporada 2 · 2026
              </span>
            </div>

            {/* Live Sports Countdown */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-zinc-400 mb-2.5">
                Cuenta regresiva · Próxima Jornada VFL
              </p>
              <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md">
                {[
                  { value: timeLeft.days, label: 'Días' },
                  { value: timeLeft.hours, label: 'Horas' },
                  { value: timeLeft.minutes, label: 'Min' },
                  { value: timeLeft.seconds, label: 'Seg' },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="vfl-cut-sm bg-[#121218]/90 border border-white/10 px-2 py-3 text-center"
                  >
                    <div className="font-[var(--font-display)] text-2xl sm:text-4xl font-black text-white tabular-nums leading-none">
                      {String(unit.value).padStart(2, '0')}
                    </div>
                    <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E5B84B]">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dual Broadcast CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noreferrer"
                className="vfl-cut bg-[#C81E37] hover:bg-[#dc2641] text-white px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2.5 transition-all shadow-[0_10px_30px_rgba(200,30,55,0.35)] active:scale-[0.98]"
              >
                <Ticket className="h-4 w-4" />
                Comprar Entradas · Goliiive
              </a>

              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: latestJornada.fullStreamYoutubeId!,
                    title: 'Jornada 04 Completa · Concha Acústica de Maracay',
                    subtitle: 'Transmisión Oficial · Temporada 2 (3h 18m)',
                  })
                }
                className="vfl-cut bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#E5B84B]/60 text-white px-6 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2.5 transition-all active:scale-[0.98] cursor-pointer"
              >
                <Play className="h-4 w-4 fill-[#E5B84B] text-[#E5B84B]" />
                Revivir Jornada 04
              </button>
            </div>
          </div>

          {/* Right Stage: Interactive Broadcast Spotlight Card */}
          <div className="lg:col-span-5">
            <div className="vfl-cut bg-[#111117]/95 border border-white/12 p-3.5 sm:p-4 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-white/10">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#E5B84B]">
                  <Radio className="h-3.5 w-3.5 text-[#C81E37]" />
                  En Tendencia · VFL TV
                </div>
                <span className="text-[11px] font-semibold text-zinc-400">
                  {spotlightIndex + 1} / {SPOTLIGHT_BATTLES.length}
                </span>
              </div>

              {/* Active Video Card */}
              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: activeBattle.youtubeId,
                    title: activeBattle.title,
                    subtitle: `${activeBattle.views} visualizaciones · ${activeBattle.duration}`,
                  })
                }
                className="group relative block w-full overflow-hidden rounded-lg aspect-video bg-black cursor-pointer text-left"
              >
                <img
                  src={getYoutubeThumb(activeBattle.youtubeId, 'hqdefault')}
                  alt={activeBattle.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                {/* Play Pulse */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-[#C81E37]/95 border-2 border-white/80 flex items-center justify-center shadow-[0_0_35px_rgba(200,30,55,0.75)] transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-6 w-6 fill-white text-white ml-0.5" />
                  </div>
                </div>

                {/* Top badges */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="bg-[#C81E37] text-white text-[10px] font-extrabold uppercase tracking-[0.14em] px-2.5 py-0.5">
                    {activeBattle.category === 'historico' ? 'Duelo Histórico' : 'Top T2'}
                  </span>
                  <span className="bg-black/75 backdrop-blur-sm text-zinc-200 text-[10px] font-bold px-2 py-0.5 inline-flex items-center gap-1">
                    <Eye className="h-3 w-3 text-[#E5B84B]" />
                    {activeBattle.views}
                  </span>
                </div>
                <span className="absolute top-3 right-3 bg-black/80 text-white text-[10px] font-bold px-2 py-0.5 tabular-nums">
                  {activeBattle.duration}
                </span>

                {/* Bottom Overlay Title */}
                <div className="absolute bottom-3 inset-x-3">
                  <p className="font-[var(--font-display)] text-xl sm:text-2xl font-black uppercase tracking-wide text-white leading-tight">
                    {activeBattle.mcA} <span className="text-[#E5B84B]">VS</span> {activeBattle.mcB}
                  </p>
                  <p className="text-[11px] text-zinc-300 line-clamp-1 mt-0.5">
                    {activeBattle.note || activeBattle.title}
                  </p>
                </div>
              </button>

              {/* Quick Switcher List */}
              <div className="mt-3 space-y-1.5">
                {SPOTLIGHT_BATTLES.map((battle, index) => {
                  const selected = index === spotlightIndex;
                  return (
                    <button
                      key={battle.id}
                      type="button"
                      onClick={() => setSpotlightIndex(index)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md text-left transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#C81E37]/20 border border-[#C81E37]/50 text-white'
                          : 'bg-white/[0.03] border border-transparent hover:bg-white/[0.07] text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Flame
                          className={`h-3.5 w-3.5 shrink-0 ${
                            selected ? 'text-[#E5B84B]' : 'text-zinc-600'
                          }`}
                        />
                        <span className="text-xs font-bold uppercase tracking-wide truncate">
                          {battle.mcA} vs {battle.mcB}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold tabular-nums text-[#E5B84B] shrink-0">
                        {battle.views}
                      </span>
                    </button>
                  );
                })}
              </div>

              <a
                href="#jornadas"
                className="mt-3 flex items-center justify-center gap-1.5 py-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-zinc-300 hover:text-[#E5B84B] transition-colors"
              >
                Explorar todas las jornadas
                <ChevronRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Impact Telemetry Strip */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { value: '3.3M+', label: 'Visualizaciones YouTube', accent: 'text-[#E5B84B]' },
            { value: '23.1K', label: 'Suscriptores Oficiales', accent: 'text-white' },
            { value: '10 MCs', label: 'Élite Nacional T2', accent: 'text-[#ff5c74]' },
            { value: '137+', label: 'Batallas y Shows', accent: 'text-white' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="border border-white/10 bg-[#101016]/80 px-4 py-3.5 flex flex-col justify-between relative overflow-hidden"
            >
              <span className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b from-[#C81E37] to-[#E5B84B]" />
              <span className={`font-[var(--font-display)] text-3xl sm:text-4xl font-black tracking-tight tabular-nums ${stat.accent}`}>
                {stat.value}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400 mt-0.5">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
