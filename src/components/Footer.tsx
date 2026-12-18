import React from 'react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
          <div className="md:col-span-6 space-y-4">
            <VflLogo />
            <p className="text-xs sm:text-sm text-zinc-500 max-w-sm leading-relaxed">
              Competición profesional de freestyle rap en Venezuela. Temporada 02 en gira nacional.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
            <p className="text-zinc-600 mb-3">Índice</p>
            <a href="#clasificacion" className="block text-zinc-400 hover:text-white">
              01 · Clasificación
            </a>
            <a href="#jornadas" className="block text-zinc-400 hover:text-white">
              02 · Jornadas
            </a>
            <a href="#mcs" className="block text-zinc-400 hover:text-white">
              03 · Roster
            </a>
            <a href="#entradas" className="block text-zinc-400 hover:text-white">
              04 · Entradas
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5 font-mono-tech text-[11px] uppercase tracking-[0.16em]">
            <p className="text-zinc-600 mb-3">Oficial</p>
            <a
              href={VFL_LINKS.youtube}
              target="_blank"
              rel="noreferrer"
              className="block text-zinc-400 hover:text-[#D61F2C]"
            >
              YouTube ↗
            </a>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="block text-zinc-400 hover:text-[#D61F2C]"
            >
              Instagram ↗
            </a>
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="block text-zinc-400 hover:text-[#D61F2C]"
            >
              Goliiive ↗
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-600">
          <span>© 2026 Liga Freestyle Venezuela (VFL)</span>
          <a href="#inicio" className="text-zinc-400 hover:text-white">
            Arriba ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
