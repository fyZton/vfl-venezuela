import React, { useEffect, useState } from 'react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';

const NAV_LINKS = [
  { num: '01', label: 'Tabla', href: '#clasificacion' },
  { num: '02', label: 'Jornadas', href: '#jornadas' },
  { num: '03', label: 'Roster', href: '#mcs' },
  { num: '04', label: 'Entradas', href: '#entradas' },
];

const MARQUEE_LINES = [
  'TEMPORADA 02 EN CURSO',
  'J04 MARACAY COMPLETADA — CONCHA ACÚSTICA',
  'MVP J04: LOU T (12 PTS / 1294.5 PTB)',
  'GONA VS REIS BÉLICO +261K VIEWS',
  '+3.3M VISUALIZACIONES EN YOUTUBE',
  '#ELPAÍSMÁSHIPHOP',
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      {/* Raw Typographic Marquee Strip */}
      <div className="border-b border-white/15 bg-[#050505] overflow-hidden">
        <div className="flex items-center">
          <span className="shrink-0 bg-[#D61F2C] px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-white">
            VFL / T02
          </span>
          <div className="overflow-hidden flex-1 py-1.5">
            <div className="animate-marquee flex items-center gap-6 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-zinc-400">
              {[...MARQUEE_LINES, ...MARQUEE_LINES].map((text, idx) => (
                <span key={idx} className="inline-flex items-center gap-6 whitespace-nowrap">
                  <span>{text}</span>
                  <span className="text-[#D61F2C]">/</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Architectural Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#050505]/95 backdrop-blur-md border-b border-white/15">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <a href="#inicio" className="focus:outline-none">
            <VflLogo />
          </a>

          {/* Desktop Editorial Nav */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Navegación principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group inline-flex items-baseline gap-1.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-zinc-400 hover:text-[#F2EFE9] transition-colors"
              >
                <span className="text-[10px] text-zinc-600 group-hover:text-[#D61F2C] transition-colors">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#F2EFE9] hover:bg-[#D61F2C] text-[#050505] hover:text-white px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] transition-colors"
            >
              Entradas ↗
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden border border-white/20 px-3 py-1.5 font-mono-tech text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE9] active:bg-white/10"
            >
              {menuOpen ? 'Cerrar ×' : 'Menú'}
            </button>
          </div>
        </div>

        {/* Mobile Quick Jump Strip (Zero Icons, Pure Typographic Index) */}
        <div className="md:hidden border-t border-white/10 bg-[#080808]">
          <div className="grid grid-cols-4 divide-x divide-white/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-2.5 text-center font-mono-tech text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-300 active:bg-white/10 active:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Index */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#050505] flex flex-col justify-between p-6 md:hidden">
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <VflLogo compact />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="border border-white/25 px-3 py-1.5 font-mono-tech text-xs uppercase tracking-[0.18em] text-[#F2EFE9]"
            >
              Cerrar ×
            </button>
          </div>

          <nav className="my-auto flex flex-col divide-y divide-white/15 border-y border-white/15">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-5 active:bg-white/5"
              >
                <span className="font-display text-4xl uppercase text-[#F2EFE9]">{item.label}</span>
                <span className="font-mono-tech text-xs text-[#D61F2C]">{item.num}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="block w-full bg-[#F2EFE9] text-[#050505] py-4 text-center font-mono-tech text-xs font-bold uppercase tracking-[0.18em]"
            >
              Comprar entradas en Goliiive ↗
            </a>
            <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-500">
              <a href={VFL_LINKS.youtube} target="_blank" rel="noreferrer" className="hover:text-white">
                YouTube ↗
              </a>
              <a href={VFL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
