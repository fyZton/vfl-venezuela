import React from 'react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="vfl-dark bg-[#000000] text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <VflLogo inverted size="lg" />
            <p className="text-sm text-zinc-300 max-w-sm leading-relaxed">
              Liga Freestyle Venezuela (VFL). Temporada 2 en gira nacional. #ElPaísMásHipHop.
            </p>
          </div>

          <div className="md:col-span-3 space-y-0.5">
            <h2 className="font-condensed text-sm font-semibold uppercase tracking-[0.06em] text-zinc-400 mb-2">
              La Liga
            </h2>
            <a href="#jornadas" className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-white">
              Jornadas Temporada 2
            </a>
            <a href="#clasificacion" className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-white">
              Clasificación Oficial
            </a>
            <a href="#mcs" className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-white">
              Roster de MCs
            </a>
            <a href="#entradas" className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-white">
              Entradas, Gira y Sponsors
            </a>
          </div>

          <div className="md:col-span-4 space-y-0.5">
            <h2 className="font-condensed text-sm font-semibold uppercase tracking-[0.06em] text-zinc-400 mb-2">
              Canales Oficiales
            </h2>
            <a
              href={VFL_LINKS.youtube}
              target="_blank"
              rel="noopener"
              className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-[#ff4d4d]"
            >
              YouTube — @LigaFreestyleVenezuela
              <span className="sr-only"> (abre en nueva pestaña)</span>
            </a>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noopener"
              className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-[#ff4d4d]"
            >
              Instagram — @ligafreestylevenezuela
              <span className="sr-only"> (abre en nueva pestaña)</span>
            </a>
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noopener"
              className="min-h-[44px] flex items-center text-sm text-zinc-300 hover:text-[#ff4d4d]"
            >
              Entradas — Goliiive Venezuela
              <span className="sr-only"> (abre en nueva pestaña)</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-400">
          <span>© {year} Liga Freestyle Venezuela (VFL). Todos los derechos reservados.</span>
          <a
            href="#inicio"
            className="min-h-[44px] inline-flex items-center font-condensed uppercase tracking-[0.06em] text-zinc-300 hover:text-white"
          >
            Volver arriba <span aria-hidden="true" className="ml-1">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
