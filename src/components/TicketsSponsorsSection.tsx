import React from 'react';
import { TOUR_STOPS, VFL_LINKS } from '../data/jornadas';
import { SPONSORS } from '../data/sponsors';

export const TicketsSponsorsSection: React.FC = () => {
  return (
    <section id="entradas">
      {/* Printed-Poster Contrast Band (Bone Paper + Jet Black Ink) */}
      <div className="bg-[#EFECE6] text-[#0A0A0A] border-b border-black/15">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Poster Callout */}
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D61F2C]">
                04 — GIRA NACIONAL TEMPORADA 02 · EN VIVO
              </p>
              <h2 className="font-display text-5xl sm:text-7xl lg:text-[84px] uppercase leading-[0.88] text-[#0A0A0A]">
                PRÓXIMA
                <span className="block">JORNADA 05.</span>
              </h2>
              <p className="max-w-lg text-sm sm:text-base text-neutral-700 leading-relaxed">
                Venta digital oficial a través de <strong className="text-black">Goliiive</strong> y
                boletería física en sucursales autorizadas de{' '}
                <strong className="text-black">Jagi Caps Venezuela</strong>. Zonas General, VIP y
                Meet &amp; Greet disponibles según aforo de cada sede.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={VFL_LINKS.goliiive}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#0A0A0A] hover:bg-[#D61F2C] text-[#EFECE6] px-7 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-center transition-colors"
                >
                  Comprar en Goliiive ↗
                </a>
                <a
                  href={VFL_LINKS.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-black/30 hover:border-black text-[#0A0A0A] px-6 py-4 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-center transition-colors"
                >
                  Anuncio de Sede · IG ↗
                </a>
              </div>
            </div>

            {/* Right Raw Tour Itinerary Table */}
            <div className="lg:col-span-6 border-t-2 border-black">
              <div className="py-3 flex items-center justify-between font-mono-tech text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500 border-b border-black/15">
                <span>Ruta Temporada 02</span>
                <span>Estado</span>
              </div>

              <div className="divide-y divide-black/15">
                {TOUR_STOPS.map((stop) => {
                  const upcoming = stop.status === 'upcoming';
                  return (
                    <div
                      key={stop.jornada}
                      className={`py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 ${
                        upcoming ? 'bg-black/[0.04] px-3 -mx-3' : ''
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono-tech text-xs font-bold ${
                            upcoming ? 'text-[#D61F2C]' : 'text-neutral-500'
                          }`}
                        >
                          {stop.jornada}
                        </span>
                        <div>
                          <span className="font-display text-2xl sm:text-3xl uppercase text-[#0A0A0A] leading-none">
                            {stop.city}
                          </span>
                          <span className="block font-mono-tech text-[11px] uppercase tracking-[0.12em] text-neutral-600 mt-0.5">
                            {stop.venue}
                          </span>
                        </div>
                      </div>

                      <div className="pl-10 sm:pl-0 sm:text-right font-mono-tech text-[11px] uppercase tracking-[0.14em]">
                        <span
                          className={
                            upcoming
                              ? 'bg-[#D61F2C] text-white px-2 py-0.5 font-bold'
                              : 'text-neutral-600'
                          }
                        >
                          {stop.date}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Typographic Partners Wall */}
      <div className="bg-[#050505] border-b border-white/15">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-8 border-b border-white/15">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Aliados &amp; Producción Oficial
            </p>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="font-mono-tech text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F2EFE9] hover:text-[#D61F2C] transition-colors"
            >
              Patrocinios y Prensa · @ligafreestylevenezuela ↗
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border-b border-white/15">
            {SPONSORS.map((sp) => (
              <div key={sp.id} className="py-7 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-3">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  {sp.category}
                </span>
                {sp.url ? (
                  <a
                    href={sp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-display text-3xl uppercase text-[#F2EFE9] hover:text-[#D61F2C] transition-colors leading-none"
                  >
                    {sp.name} ↗
                  </a>
                ) : (
                  <span className="font-display text-3xl uppercase text-[#F2EFE9] leading-none">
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
