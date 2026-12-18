import React, { useState } from 'react';
import { JORNADAS, VFL_LINKS } from '../data/jornadas';
import { YoutubeThumb } from './YoutubeThumb';

interface HeroSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

const HERO_FRAMES = [
  {
    code: '01',
    tag: 'J04 · CONCHA ACÚSTICA DE MARACAY',
    title: 'GONA VS REIS BÉLICO',
    meta: 'DUELO HISTÓRICO · 261K VIEWS · 35:40',
    youtubeId: 'YpmJ6lg_Ejg',
  },
  {
    code: '02',
    tag: 'J04 · STREAM COMPLETO',
    title: 'JORNADA 04 MARACAY',
    meta: 'TRANSMISIÓN OFICIAL · 85K VIEWS · 3:18:55',
    youtubeId: 'WAFgzqTakfg',
  },
  {
    code: '03',
    tag: 'MÁS VISTA DE LA TEMPORADA',
    title: 'LETRA VS SIPNO',
    meta: 'JORNADA 02 · 436K VIEWS · 15:51',
    youtubeId: 'TAcMcQBhLQY',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlayVideo }) => {
  const [frameIdx, setFrameIdx] = useState(0);
  const activeFrame = HERO_FRAMES[frameIdx];
  const latestJornada = JORNADAS[0];

  return (
    <section id="inicio" className="relative border-b border-white/15 bg-[#050505] overflow-hidden">
      {/* Full-Bleed Real Stage Photograph */}
      <div className="relative min-h-[78svh] sm:min-h-[84svh] flex flex-col justify-between">
        <div className="absolute inset-0">
          <YoutubeThumb
            key={activeFrame.youtubeId}
            youtubeId={activeFrame.youtubeId}
            alt={activeFrame.title}
            loading="eager"
            className="h-full w-full object-cover object-center opacity-50 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/65 to-[#050505]/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/90 via-[#050505]/35 to-transparent" />
        </div>

        {/* Top Editorial Meta Row */}
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 pt-6 sm:pt-10 flex items-start justify-between gap-4">
          <div className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-[0.2em] text-zinc-300 space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-[#D61F2C]" />
              <span>TEMPORADA 02 / 2026</span>
            </div>
            <p className="text-zinc-500">CARACAS · MARACAY · GIRA NACIONAL</p>
          </div>

          {/* Minimal Photographic Frame Switcher */}
          <div className="flex items-center border border-white/20 bg-[#050505]/80 backdrop-blur-sm">
            {HERO_FRAMES.map((frame, i) => (
              <button
                key={frame.code}
                type="button"
                onClick={() => setFrameIdx(i)}
                className={`px-3 py-1.5 font-mono-tech text-[11px] font-semibold transition-colors cursor-pointer ${
                  i === frameIdx
                    ? 'bg-[#F2EFE9] text-[#050505]'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {frame.code}
              </button>
            ))}
          </div>
        </div>

        {/* Main Poster Headline Area */}
        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14 mt-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D61F2C] font-semibold mb-3">
                PRÓXIMA FECHA · JORNADA 05 — PRÓXIMAMENTE
              </p>
              <h1 className="font-display text-[56px] sm:text-[88px] lg:text-[116px] uppercase leading-[0.88] text-[#F2EFE9]">
                EL PAÍS MÁS
                <span className="block">HIP HOP.</span>
              </h1>
            </div>

            {/* Active Backdrop Video Caption & Play Trigger */}
            <div className="lg:col-span-4 lg:text-right space-y-3 border-l-2 lg:border-l-0 lg:border-r-2 border-[#D61F2C] pl-4 lg:pl-0 lg:pr-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                {activeFrame.tag}
              </p>
              <p className="font-display text-2xl sm:text-3xl uppercase text-[#F2EFE9] leading-none">
                {activeFrame.title}
              </p>
              <p className="font-mono-tech text-[11px] text-zinc-400">{activeFrame.meta}</p>
              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: activeFrame.youtubeId,
                    title: activeFrame.title,
                    subtitle: activeFrame.meta,
                  })
                }
                className="inline-flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#F2EFE9] border-b border-[#D61F2C] pb-1 hover:text-[#D61F2C] transition-colors cursor-pointer"
              >
                ▶ Reproducir ahora
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Action Bar */}
        <div className="relative z-10 border-t border-white/15 bg-[#050505]/95">
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/15">
            <div className="md:col-span-3 px-4 sm:px-6 lg:px-10 py-4 flex flex-col justify-center">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Última Jornada
              </span>
              <span className="font-mono-tech text-xs sm:text-sm font-semibold text-[#F2EFE9] mt-0.5">
                J04 · Concha Acústica de Maracay
              </span>
            </div>

            <div className="md:col-span-3 px-4 sm:px-6 py-4 flex flex-col justify-center">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Alcance Oficial
              </span>
              <span className="font-mono-tech text-xs sm:text-sm font-semibold text-[#F2EFE9] mt-0.5">
                3.3M+ Views · 23.1K Subs · 10 MCs
              </span>
            </div>

            <div className="md:col-span-6 grid grid-cols-2 divide-x divide-white/15">
              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: latestJornada.fullStreamYoutubeId!,
                    title: 'Jornada 04 Completa · Concha Acústica de Maracay',
                    subtitle: 'Transmisión Oficial · Temporada 2 (3:18:55)',
                  })
                }
                className="px-4 sm:px-6 py-4 sm:py-5 text-left hover:bg-white/[0.06] transition-colors cursor-pointer flex flex-col justify-center"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                  Stream Completo
                </span>
                <span className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#F2EFE9] mt-0.5">
                  ▶ Ver J04 (3:18:55)
                </span>
              </button>

              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noreferrer"
                className="bg-[#D61F2C] hover:bg-[#e52735] px-4 sm:px-6 py-4 sm:py-5 text-left transition-colors flex flex-col justify-center"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/75">
                  Boletería Oficial
                </span>
                <span className="font-mono-tech text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-white mt-0.5">
                  Entradas Goliiive ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
