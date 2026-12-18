import React, { useState, useEffect } from 'react';
import { Menu, X, Ticket, Trophy, PlaySquare, Users, Home, Flame, ExternalLink } from 'lucide-react';
import { VflLogo } from './VflLogo';
import { VFL_LINKS } from '../data/jornadas';

const NAV_ITEMS = [
  { label: 'Inicio', mobileLabel: 'Inicio', href: '#inicio', icon: Home },
  { label: 'Clasificación', mobileLabel: 'Tabla', href: '#clasificacion', icon: Trophy },
  { label: 'Jornadas', mobileLabel: 'Jornadas', href: '#jornadas', icon: PlaySquare },
  { label: 'Roster', mobileLabel: 'Roster', href: '#mcs', icon: Users },
  { label: 'Entradas', mobileLabel: 'Entradas', href: '#entradas', icon: Ticket },
];

const TICKER_ITEMS = [
  'TEMPORADA 2 EN CURSO',
  'JORNADA 04 · CONCHA ACÚSTICA DE MARACAY COMPLETADA',
  'MVP J04: LOU T · 12 PTS · 1294.5 PTB',
  'DUELO HISTÓRICO: GONA VS REIS BÉLICO · +261K VIEWS',
  '+3.3 MILLONES DE VISUALIZACIONES EN YOUTUBE',
  '#ELPAÍSMÁSHIPHOP · GIRA NACIONAL 2026',
];

export const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#inicio');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const ids = ['entradas', 'mcs', 'jornadas', 'clasificacion', 'inicio'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            setActiveSection(`#${id}`);
            break;
          }
        }
      }
    };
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
      {/* Live Sports Broadcast Ticker */}
      <div className="relative z-40 border-b border-white/10 bg-[#0E0A0D] overflow-hidden">
        <div className="flex items-center">
          <div className="shrink-0 bg-[#C81E37] px-3 py-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.18em] text-white flex items-center gap-1.5 z-10">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
            VFL LIVE
          </div>
          <div className="overflow-hidden flex-1 py-1.5">
            <div className="animate-vfl-ticker flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <span key={idx} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <Flame className="h-3 w-3 text-[#E5B84B] shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08080B]/92 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)]'
            : 'bg-[#08080B]/70 backdrop-blur-md border-b border-white/5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          <a href="#inicio" className="focus:outline-none">
            <VflLogo className="h-10 w-10 sm:h-11 sm:w-11" showText />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-white' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-[#C81E37] to-[#E5B84B]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-2 vfl-cut-sm bg-[#E5B84B] hover:bg-[#f0c762] text-[#09090B] px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] transition-transform active:scale-95"
            >
              <Ticket className="h-3.5 w-3.5" />
              Entradas
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#C81E37] transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-[#08080B]/98 backdrop-blur-2xl flex flex-col justify-between p-6 md:hidden">
          <div className="flex items-center justify-between">
            <VflLogo className="h-10 w-10" showText />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Cerrar menú"
              className="h-10 w-10 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="group flex items-center justify-between border-b border-white/10 py-3.5"
              >
                <div className="flex items-center gap-4">
                  <span className="text-xs font-bold text-[#E5B84B] tabular-nums">0{idx + 1}</span>
                  <span className="font-[var(--font-display)] text-3xl font-extrabold uppercase tracking-wider text-white group-hover:text-[#E5B84B] transition-colors">
                    {item.label}
                  </span>
                </div>
                <item.icon className="h-5 w-5 text-zinc-500 group-hover:text-[#C81E37]" />
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="w-full vfl-cut-sm bg-[#C81E37] text-white py-3.5 px-5 font-extrabold text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2"
            >
              <Ticket className="h-4 w-4" />
              Comprar entradas en Goliiive
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <div className="flex items-center justify-center gap-6 pt-2 text-xs font-bold uppercase tracking-widest text-zinc-400">
              <a href={VFL_LINKS.youtube} target="_blank" rel="noreferrer" className="hover:text-white">
                YouTube
              </a>
              <span className="text-zinc-700">•</span>
              <a href={VFL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-white">
                Instagram
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Sports-App Dock */}
      <nav
        aria-label="Navegación rápida móvil"
        className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-white/10 bg-[#0A0A0E]/95 backdrop-blur-xl pb-safe"
      >
        <div className="grid grid-cols-5 px-1 pt-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold uppercase tracking-normal transition-colors ${
                  isActive ? 'text-[#E5B84B]' : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-[#C81E37]' : ''}`} />
                <span>{item.mobileLabel}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
};
