import React from 'react';
import { TOUR_STOPS, VFL_LINKS } from '../data/jornadas';
import { SPONSORS } from '../data/sponsors';

export const TicketsSponsorsSection: React.FC = () => {
  return (
    <section id="entradas">
      {/* UFC Events-Style Centered Dark Crimson/Charcoal Arena Banner */}
      <div className="relative bg-[#111114] text-white overflow-hidden border-t border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(210,10,10,0.28)_0%,rgba(17,17,20,0.92)_48%,rgba(210,10,10,0.18)_100%)]"
        />

        <div className="relative mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
          <div className="h-[5px] w-20 bg-[#d20a0a] vfl-slash mx-auto mb-5" />
          <p className="font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.1em] text-zinc-300">
            Liga Freestyle Venezuela · Gira Nacional 2026
          </p>
          <h2 className="mt-2 font-condensed text-5xl sm:text-7xl font-bold uppercase tracking-[0.02em] text-white leading-[0.94]">
            JORNADA 05 · PRÓXIMAMENTE
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Entradas oficiales disponibles online a través de{' '}
            <strong className="text-white">Goliiive</strong> y puntos físicos autorizados en tiendas{' '}
            <strong className="text-white">Jagi Caps Venezuela</strong>.
          </p>

          {/* Sharp Solid White Rectangular CTAs (UFC Events Style) */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-sm sm:text-base font-bold uppercase tracking-[0.06em] px-8 py-4 transition-colors"
            >
              Comprar boletos en Goliiive
            </a>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto border-2 border-white hover:bg-white text-white hover:text-[#141418] font-condensed text-sm sm:text-base font-bold uppercase tracking-[0.06em] px-8 py-3.5 transition-colors"
            >
              Seguir anuncios en Instagram
            </a>
          </div>

          {/* Clean Tour Stops Row */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-5 gap-4 text-left sm:text-center">
            {TOUR_STOPS.map((stop) => (
              <div key={stop.jornada}>
                <span
                  className={`font-condensed text-xs font-semibold uppercase tracking-[0.08em] ${
                    stop.status === 'upcoming' ? 'text-[#d20a0a]' : 'text-zinc-400'
                  }`}
                >
                  {stop.jornada} · {stop.date}
                </span>
                <p className="font-condensed text-xl font-bold uppercase text-white mt-0.5">
                  {stop.city}
                </p>
                <p className="text-xs text-zinc-400">{stop.venue}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Partners Strip on White */}
      <div className="bg-[#f5f5f5] text-[#191919] border-t border-black/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8">
            <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.03em] text-[#191919]">
              Aliados y Sponsors Oficiales
            </h3>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold uppercase tracking-[0.05em] text-[#d20a0a] hover:underline"
            >
              Contacto comercial y prensa →
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {SPONSORS.map((sp) => (
              <div key={sp.id} className="bg-white p-5 border border-black/8 flex flex-col justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#737373]">
                  {sp.category}
                </span>
                {sp.url ? (
                  <a
                    href={sp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 font-condensed text-2xl font-bold uppercase text-[#191919] hover:text-[#d20a0a] transition-colors"
                  >
                    {sp.name}
                  </a>
                ) : (
                  <span className="mt-2 font-condensed text-2xl font-bold uppercase text-[#191919]">
                    {sp.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
