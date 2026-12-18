import React from 'react';
import { Youtube, Instagram, Ticket, ArrowUp } from 'lucide-react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-[#060609] pb-24 md:pb-12">
      {/* Original Vinotinto-to-Gold Kinetic Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#C81E37] to-[#E5B84B]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand Block */}
          <div className="md:col-span-5 space-y-4">
            <VflLogo className="h-12 w-12" showText />
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
              La competición profesional de freestyle rap más importante de Venezuela.
              Temporada 2 en gira nacional. <span className="text-white font-semibold">#ElPaísMásHipHop</span>.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E5B84B]">
              Secciones
            </h4>
            <ul className="space-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Próxima Jornada
                </a>
              </li>
              <li>
                <a href="#clasificacion" className="hover:text-white transition-colors">
                  Tabla de Clasificación
                </a>
              </li>
              <li>
                <a href="#jornadas" className="hover:text-white transition-colors">
                  Arena de Jornadas
                </a>
              </li>
              <li>
                <a href="#mcs" className="hover:text-white transition-colors">
                  Roster Temporada 2
                </a>
              </li>
              <li>
                <a href="#entradas" className="hover:text-white transition-colors">
                  Entradas & Sponsors
                </a>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E5B84B]">
              Canales Oficiales
            </h4>
            <div className="flex flex-col gap-2.5">
              <a
                href={VFL_LINKS.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 bg-white/[0.04] hover:bg-[#C81E37]/20 border border-white/10 hover:border-[#C81E37]/50 text-xs font-bold text-zinc-200 transition-colors"
              >
                <Youtube className="h-4 w-4 text-[#C81E37]" />
                @LigaFreestyleVenezuela
              </a>
              <a
                href={VFL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-bold text-zinc-200 transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#E5B84B]" />
                @ligafreestylevenezuela
              </a>
              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 px-3.5 py-2.5 bg-white/[0.04] hover:bg-white/10 border border-white/10 text-xs font-bold text-zinc-200 transition-colors"
              >
                <Ticket className="h-4 w-4 text-[#E5B84B]" />
                Boletería Oficial · Goliiive
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© 2026 Liga Freestyle Venezuela (VFL). Todos los derechos reservados.</p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 uppercase font-bold tracking-[0.16em] text-zinc-400 hover:text-[#E5B84B] transition-colors"
          >
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
