import React, { useEffect, useRef, useState } from 'react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';
import { NEXT_JORNADA } from '../domain/standings';
import { useActiveSection } from '../hooks/useActiveSection';
import { useModalA11y } from '../hooks/useModalA11y';

const SECTION_IDS = ['inicio', 'jornadas', 'clasificacion', 'mcs', 'entradas'];

const LEFT_LINKS = [
  { id: 'jornadas', label: 'Jornadas', href: '#jornadas' },
  { id: 'clasificacion', label: 'Clasificación', href: '#clasificacion' },
  { id: 'mcs', label: 'MCs', href: '#mcs' },
];

const RIGHT_LINKS = [
  { id: 'entradas', label: 'Gira y Sponsors', href: '#entradas', external: false },
  { id: 'youtube', label: 'YouTube', href: VFL_LINKS.youtube, external: true },
  { id: 'instagram', label: 'Instagram', href: VFL_LINKS.instagram, external: true },
];

interface NavbarProps {
  onMenuOpenChange?: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onMenuOpenChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const drawerRef = useRef<HTMLDivElement>(null);

  useModalA11y(menuOpen, () => setMenuOpen(false), drawerRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Prevent scroll lock from getting trapped if viewport resizes from mobile to desktop while drawer is open
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onMatch = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', onMatch);
    return () => mq.removeEventListener('change', onMatch);
  }, []);

  useEffect(() => {
    onMenuOpenChange?.(menuOpen);
  }, [menuOpen, onMenuOpenChange]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
          scrolled
            ? 'vfl-dark bg-[#000000] text-white border-white/10 shadow-lg'
            : 'bg-[#ffffff] text-[#191919] border-black/10'
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] grid grid-cols-3 items-center">
          {/* Left Navigation (Desktop) / Menu Trigger (Mobile) */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu-drawer"
              aria-label={menuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
              className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center font-condensed text-sm font-semibold uppercase tracking-[0.06em] pr-3 cursor-pointer"
            >
              {menuOpen ? (
                <>
                  Cerrar <span aria-hidden="true" className="ml-1">✕</span>
                </>
              ) : (
                'Menú'
              )}
            </button>

            <nav className="hidden md:flex items-center gap-7" aria-label="Secciones principales">
              {LEFT_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`min-h-[44px] inline-flex items-center whitespace-nowrap font-condensed text-[15px] font-semibold uppercase tracking-[0.04em] transition-colors border-b-2 ${
                      isActive
                        ? scrolled
                          ? 'border-[#d20a0a] text-[#ff4d4d]'
                          : 'border-[#d20a0a] text-[#d20a0a]'
                        : scrolled
                          ? 'border-transparent text-white hover:text-[#ff4d4d]'
                          : 'border-transparent text-[#191919] hover:text-[#d20a0a]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <div className="flex justify-center">
            <a
              href="#inicio"
              aria-label="Inicio Liga Freestyle Venezuela"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center px-1"
            >
              <VflLogo inverted={scrolled} />
            </a>
          </div>

          {/* Right Links / Unified Entradas CTA */}
          <div className="flex items-center justify-end gap-5 lg:gap-6">
            <nav className="hidden md:flex items-center gap-6" aria-label="Gira y redes oficiales">
              {RIGHT_LINKS.map((item) => {
                const isActive = !item.external && activeSection === item.id;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener' : undefined}
                    aria-current={isActive ? 'location' : undefined}
                    className={`min-h-[44px] inline-flex items-center whitespace-nowrap font-condensed text-[15px] font-semibold uppercase tracking-[0.04em] transition-colors border-b-2 ${
                      isActive
                        ? scrolled
                          ? 'border-[#d20a0a] text-[#ff4d4d]'
                          : 'border-[#d20a0a] text-[#d20a0a]'
                        : scrolled
                          ? 'border-transparent text-white hover:text-[#ff4d4d]'
                          : 'border-transparent text-[#191919] hover:text-[#d20a0a]'
                    }`}
                  >
                    {item.label}
                    {item.external && <span className="sr-only"> (abre en nueva pestaña)</span>}
                  </a>
                );
              })}
            </nav>

            {NEXT_JORNADA?.status === 'proxima' ? (
              <a
                href="#entradas"
                className="min-h-[44px] inline-flex items-center bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] px-4 transition-colors"
              >
                Entradas
              </a>
            ) : (
              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] inline-flex items-center bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] px-4 transition-colors"
              >
                Entradas
                <span className="sr-only"> en Goliiive (abre en nueva pestaña)</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer with Internal Close Button for Full Focus Trap */}
      {menuOpen && (
        <div
          ref={drawerRef}
          tabIndex={-1}
          id="mobile-menu-drawer"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-menu-title"
          className="vfl-dark fixed inset-0 z-50 bg-[#141418] text-white flex flex-col justify-between p-6 md:hidden outline-none overflow-y-auto"
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-white/15">
              <h2 id="mobile-menu-title" className="font-condensed text-lg font-bold uppercase tracking-[0.06em] text-zinc-300">
                Navegación VFL
              </h2>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú de navegación"
                className="min-h-[44px] min-w-[44px] bg-white/12 hover:bg-[#d20a0a] px-4 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
              >
                Cerrar <span aria-hidden="true">✕</span>
              </button>
            </div>

            <nav aria-label="Navegación móvil" className="flex flex-col divide-y divide-white/10 mt-2">
              {[
                { label: 'Inicio', href: '#inicio' },
                { label: 'Jornadas Temporada 2', href: '#jornadas' },
                { label: 'Clasificación Oficial', href: '#clasificacion' },
                { label: 'Roster de MCs', href: '#mcs' },
                { label: 'Entradas, Gira y Sponsors', href: '#entradas' },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[54px] flex items-center font-condensed text-2xl font-semibold uppercase tracking-[0.03em] text-white active:text-[#ff4d4d]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            {NEXT_JORNADA?.status === 'proxima' ? (
              <a
                href="#entradas"
                onClick={() => setMenuOpen(false)}
                className="min-h-[48px] flex items-center justify-center w-full bg-[#d20a0a] font-condensed text-base font-semibold uppercase tracking-[0.06em] text-white"
              >
                Info de Entradas y J{NEXT_JORNADA.number}
              </a>
            ) : (
              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noopener"
                className="min-h-[48px] flex items-center justify-center w-full bg-[#d20a0a] font-condensed text-base font-semibold uppercase tracking-[0.06em] text-white"
              >
                Ver entradas en Goliiive
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
            )}
            <div className="flex items-center justify-center gap-6 text-sm text-zinc-300">
              <a
                href={VFL_LINKS.youtube}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] inline-flex items-center px-3 hover:text-white"
              >
                YouTube
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
              <a
                href={VFL_LINKS.instagram}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] inline-flex items-center px-3 hover:text-white"
              >
                Instagram
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
