import React from 'react';
import { VFL_LINKS } from '../data/jornadas';
import { SPONSORS } from '../data/sponsors';
import { NEXT_JORNADA, TOUR_JORNADAS, getSponsorKpis } from '../domain/standings';

interface TicketsSponsorsSectionProps {
  onOpenMediaKit: () => void;
}

export const TicketsSponsorsSection: React.FC<TicketsSponsorsSectionProps> = ({
  onOpenMediaKit,
}) => {
  const comercialSponsors = SPONSORS.filter((s) => s.group === 'comercial');
  const productionPartners = SPONSORS.filter((s) => s.group === 'produccion');
  const sponsorKpis = getSponsorKpis();

  return (
    <section id="entradas">
      {/* Dark Crimson/Charcoal Events Banner — Next Matchday & Tour */}
      <div className="vfl-dark relative bg-[#111114] text-white overflow-hidden border-t border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(210,10,10,0.28)_0%,rgba(17,17,20,0.92)_48%,rgba(210,10,10,0.18)_100%)]"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="h-[5px] w-20 bg-[#d20a0a] vfl-slash mx-auto mb-5" aria-hidden="true" />
          <p className="font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.1em] text-zinc-300">
            Liga Freestyle Venezuela · Gira Nacional Temporada 2
          </p>
          <h2 className="mt-2 font-condensed text-5xl sm:text-7xl font-bold uppercase tracking-[0.02em] text-white leading-[0.94]">
            {NEXT_JORNADA
              ? `JORNADA ${NEXT_JORNADA.number} · PRÓXIMAMENTE`
              : 'PRÓXIMA FECHA · POR ANUNCIAR'}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-zinc-200 max-w-2xl mx-auto leading-relaxed">
            Sede y preventa oficial por anunciar. Entradas digitales en{' '}
            <strong className="text-white">Goliiive</strong> (Pago Móvil, tarjeta y divisas) y puntos
            físicos autorizados en tiendas <strong className="text-white">Jagi Caps Venezuela</strong>{' '}
            en Caracas y sedes de gira.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noopener"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-sm sm:text-base font-bold uppercase tracking-[0.06em] px-8 py-3.5 transition-colors"
            >
              Activar aviso de sede · Instagram
              <span className="sr-only"> (abre en nueva pestaña)</span>
            </a>
            <a
              href={VFL_LINKS.goliiive}
              target="_blank"
              rel="noopener"
              className="w-full sm:w-auto min-h-[50px] inline-flex items-center justify-center border-2 border-white hover:bg-white text-white hover:text-[#141418] font-condensed text-sm sm:text-base font-bold uppercase tracking-[0.06em] px-8 py-3.5 transition-colors"
            >
              Ver eventos en Goliiive
              <span className="sr-only"> (abre en nueva pestaña)</span>
            </a>
          </div>

          {/* Tour Stops Row */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-[repeat(auto-fit,minmax(165px,1fr))] gap-5 text-left sm:text-center">
            {TOUR_JORNADAS.map((stop) => {
              const upcoming = stop.status === 'proxima';
              return (
                <div key={stop.id}>
                  <span
                    className={`font-condensed text-xs font-semibold uppercase tracking-[0.08em] ${
                      upcoming ? 'text-[#ff4d4d]' : 'text-zinc-300'
                    }`}
                  >
                    J{stop.number} · {stop.shortDate}
                  </span>
                  <p className="font-condensed text-xl font-bold uppercase text-white mt-0.5">
                    {stop.city}
                  </p>
                  <p className="text-xs text-zinc-300">{stop.venue}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Commercial Sponsors & Production Partners on Crisp Light Surface */}
      <div className="bg-[#f5f5f5] text-[#191919] border-t border-black/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
          {/* Commercial Pitch Block for Brands & Sponsors */}
          <div className="vfl-dark bg-[#141418] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="block font-condensed text-xs font-semibold uppercase tracking-[0.08em] text-[#ff4d4d]">
                Alianzas Comerciales · Temporada 2
              </span>
              <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase text-white leading-tight">
                PATROCINA LA LIGA DE FREESTYLE MÁS VISTA DE VENEZUELA
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed max-w-xl">
                Espacios de marca integrados en tarima, transmisiones en vivo, tabla oficial de
                clasificación, premio MVP de cada jornada y activaciones presenciales en todo el país.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenMediaKit}
                  className="min-h-[44px] inline-flex items-center bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] px-6 transition-colors cursor-pointer"
                >
                  Solicitar Media Kit y Tarifas
                </button>
                <a
                  href={VFL_LINKS.youtube}
                  target="_blank"
                  rel="noopener"
                  className="min-h-[44px] inline-flex items-center border border-white/35 hover:border-white text-white font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] px-5 transition-colors"
                >
                  Ver métricas en YouTube
                  <span className="sr-only"> (abre en nueva pestaña)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {sponsorKpis.map((kpi) => (
                <div key={kpi.label} className="bg-[#1e1e24] p-4 border-l-2 border-[#d20a0a]">
                  <div className="font-condensed text-3xl sm:text-4xl font-bold text-white tabular-nums leading-none">
                    {kpi.value}
                  </div>
                  <div className="mt-1.5 text-xs text-zinc-300 leading-snug">{kpi.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Separated Tiers with Equal Card Heights Across Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="flex flex-col">
              <h3 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#191919] mb-4">
                Boletería y Streetwear Oficial
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {comercialSponsors.map((sp) => (
                  <div
                    key={sp.id}
                    className="bg-white p-5 border border-black/15 flex flex-col justify-between gap-2 min-w-0 h-full"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.04em] text-[#b30808]">
                        {sp.category}
                      </span>
                      {sp.url ? (
                        <a
                          href={sp.url}
                          target="_blank"
                          rel="noopener"
                          className="mt-1 min-h-[44px] inline-flex items-center font-condensed text-2xl font-bold uppercase text-[#191919] hover:text-[#d20a0a] transition-colors break-words leading-tight"
                        >
                          {sp.name}
                          <span className="sr-only"> (abre en nueva pestaña)</span>
                        </a>
                      ) : (
                        <span className="mt-1 min-h-[44px] inline-flex items-center font-condensed text-2xl font-bold uppercase text-[#191919] break-words leading-tight">
                          {sp.name}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#4a4a52] leading-relaxed">{sp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#191919] mb-4">
                Producción y Realización
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {productionPartners.map((sp) => (
                  <div
                    key={sp.id}
                    className="bg-white p-5 border border-black/15 flex flex-col justify-between gap-2 min-w-0 h-full"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.04em] text-[#595959]">
                        {sp.category}
                      </span>
                      <span className="mt-1 min-h-[44px] inline-flex items-center font-condensed text-[21px] sm:text-2xl font-bold uppercase text-[#191919] break-words leading-tight">
                        {sp.name}
                      </span>
                    </div>
                    <p className="text-xs text-[#4a4a52] leading-relaxed">{sp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
