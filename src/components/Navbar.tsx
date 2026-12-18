import React, { useEffect, useState } from 'react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';

const LEFT_LINKS = [
  { label: 'Jornadas', href: '#jornadas' },
  { label: 'Clasificación', href: '#clasificacion' },
  { label: 'MCs', href: '#mcs' },
];

const RIGHT_LINKS = [
  { label: 'YouTube', href: VFL_LINKS.youtube, external: true },
  { label: 'Instagram', href: VFL_LINKS.instagram, external: true },
  { label: 'Entradas', href: '#entradas', external: false },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#000000] text-white border-white/10 shadow-lg'
            : 'bg-[#ffffff] text-[#191919] border-black/10'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] grid grid-cols-3 items-center">
          {/* Left Navigation (Desktop) / Menu Trigger (Mobile) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden font-condensed text-sm font-semibold uppercase tracking-[0.06em] py-2 pr-3 cursor-pointer"
            >
              {menuOpen ? 'Cerrar ✕' : 'Menú'}
            </button>

            <nav className="hidden md:flex items-center gap-7" aria-label="Secciones principales">
              {LEFT_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`font-condensed text-[15px] font-semibold uppercase tracking-[0.04em] transition-colors relative py-1 hover:text-[#d20a0a] ${
                    scrolled ? 'text-white' : 'text-[#191919]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <div className="flex justify-center">
            <a href="#inicio" aria-label="Inicio Liga Freestyle Venezuela" className="py-1">
              <VflLogo inverted={scrolled} />
            </a>
          </div>

          {/* Right Links / Ticket CTA */}
          <div className="flex items-center justify-end gap-6">
            <nav className="hidden md:flex items-center gap-7" aria-label="Redes y entradas">
              {RIGHT_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  className={`font-condensed text-[15px] font-semibold uppercase tracking-[0.04em] transition-colors hover:text-[#d20a0a] ${
                    scrolled ? 'text-white' : 'text-[#191919]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] px-3.5 sm:px-4 py-2 transition-colors"
            >
              Boletos
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 top-16 z-50 bg-[#141418] text-white flex flex-col justify-between p-6 md:hidden">
          <nav className="flex flex-col divide-y divide-white/10">
            {[
              { label: 'Inicio', href: '#inicio' },
              { label: 'Jornadas Temporada 2', href: '#jornadas' },
              { label: 'Clasificación', href: '#clasificacion' },
              { label: 'Roster de MCs', href: '#mcs' },
              { label: 'Entradas y Gira', href: '#entradas' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-4 font-condensed text-2xl font-semibold uppercase tracking-[0.03em] text-white active:text-[#d20a0a]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-6 border-t border-white/10">
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="block w-full bg-[#d20a0a] py-3.5 text-center font-condensed text-base font-semibold uppercase tracking-[0.06em] text-white"
            >
              Comprar boletos en Goliiive
            </a>
            <div className="flex items-center justify-center gap-6 pt-2 text-sm text-zinc-400">
              <a href={VFL_LINKS.youtube} target="_blank" rel="noreferrer" className="hover:text-white">
                YouTube
              </a>
              <a href={VFL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
