import React, { useRef, useState } from 'react';
import { VFL_LINKS } from '../data/jornadas';
import { SPONSORS, SPONSOR_INVENTORY, SPONSOR_KPIS } from '../data/sponsors';
import { NEXT_JORNADA, TOUR_JORNADAS } from '../domain/standings';
import { useModalA11y } from '../hooks/useModalA11y';

interface TicketsSponsorsSectionProps {
  onMediaKitOpenChange?: (open: boolean) => void;
}

export const TicketsSponsorsSection: React.FC<TicketsSponsorsSectionProps> = ({
  onMediaKitOpenChange,
}) => {
  const comercialSponsors = SPONSORS.filter((s) => s.group === 'comercial');
  const productionPartners = SPONSORS.filter((s) => s.group === 'produccion');

  const [mediaKitOpen, setMediaKitOpen] = useState(false);
  const [brandName, setBrandName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [interest, setInterest] = useState(SPONSOR_INVENTORY[0]);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  const closeMediaKit = () => {
    setMediaKitOpen(false);
    setSubmitted(false);
    setCopied(false);
    onMediaKitOpenChange?.(false);
  };

  const openMediaKit = () => {
    setMediaKitOpen(true);
    onMediaKitOpenChange?.(true);
  };

  useModalA11y(mediaKitOpen, closeMediaKit, modalRef);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const rawBrief = `Hola equipo comercial de la VFL, soy de ${brandName || 'mi marca'} (${contactEmail || 'contacto comercial'}). Nos interesa recibir el Media Kit y tarifas para: ${interest}.`;
  const whatsappBrief = encodeURIComponent(rawBrief);

  const handleCopyBrief = () => {
    navigator.clipboard?.writeText(rawBrief).then(() => setCopied(true)).catch(() => {});
  };

  return (
    <section id="entradas">
      {/* Dark Crimson/Charcoal Events Banner — Next Matchday & Tour */}
      <div className="relative bg-[#111114] text-white overflow-hidden border-t border-white/10">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(125deg,rgba(210,10,10,0.28)_0%,rgba(17,17,20,0.92)_48%,rgba(210,10,10,0.18)_100%)]"
        />

        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <div className="h-[5px] w-20 bg-[#d20a0a] vfl-slash mx-auto mb-5" />
          <p className="font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.1em] text-zinc-300">
            Liga Freestyle Venezuela · Gira Nacional Temporada 2
          </p>
          <h2 className="mt-2 font-condensed text-5xl sm:text-7xl font-bold uppercase tracking-[0.02em] text-white leading-[0.94]">
            JORNADA {NEXT_JORNADA?.number ?? '05'} · PRÓXIMAMENTE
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

          {/* Tour Stops Row — Dynamically Driven from JORNADAS */}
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
          <div className="bg-[#141418] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
                  onClick={openMediaKit}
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
              {SPONSOR_KPIS.map((kpi) => (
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
                    className="bg-white p-5 border border-black/10 flex flex-col justify-between gap-2 min-w-0 h-full"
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
                          className="mt-1.5 block font-condensed text-2xl font-bold uppercase text-[#191919] hover:text-[#d20a0a] transition-colors break-words leading-tight"
                        >
                          {sp.name}
                          <span className="sr-only"> (abre en nueva pestaña)</span>
                        </a>
                      ) : (
                        <span className="mt-1.5 block font-condensed text-2xl font-bold uppercase text-[#191919] break-words leading-tight">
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
                    className="bg-white p-5 border border-black/10 flex flex-col justify-between gap-2 min-w-0 h-full"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.04em] text-[#595959]">
                        {sp.category}
                      </span>
                      <span className="mt-1.5 block font-condensed text-[21px] sm:text-2xl font-bold uppercase text-[#191919] break-words leading-tight">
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

      {/* B2B Media Kit & Sponsorship Inquiry Modal */}
      {mediaKitOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-5"
          onClick={closeMediaKit}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mediakit-modal-title"
        >
          <div
            ref={modalRef}
            tabIndex={-1}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white text-[#191919] shadow-2xl outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#141418] text-white px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#ff4d4d]">
                  Alianzas Comerciales · VFL Temporada 2
                </span>
                <h3
                  id="mediakit-modal-title"
                  className="font-condensed text-2xl sm:text-3xl font-bold uppercase leading-none mt-0.5"
                >
                  SOLICITAR MEDIA KIT Y TARIFAS
                </h3>
              </div>
              <button
                type="button"
                onClick={closeMediaKit}
                aria-label="Cerrar solicitud de Media Kit"
                className="shrink-0 min-h-[44px] min-w-[44px] bg-white/12 hover:bg-[#d20a0a] px-4 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
              >
                Cerrar <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div>
                <h4 className="font-condensed text-sm font-bold uppercase tracking-[0.05em] text-[#595959] mb-2">
                  Inventario patrocinable disponible
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[#404040]">
                  {SPONSOR_INVENTORY.map((slot) => (
                    <li key={slot} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[#d20a0a] font-bold">▪</span>
                      <span>{slot}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-3.5 pt-2 border-t border-[#e5e5e5]">
                  <div>
                    <label htmlFor="vfl-brand" className="block text-xs font-semibold uppercase text-[#404040] mb-1">
                      Marca o Empresa
                    </label>
                    <input
                      id="vfl-brand"
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="Ej. Tu Marca Venezuela"
                      className="w-full min-h-[44px] border border-[#bdbdbd] px-3 text-sm text-[#191919] focus:border-[#d20a0a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="vfl-email" className="block text-xs font-semibold uppercase text-[#404040] mb-1">
                      Correo Corporativo o Teléfono
                    </label>
                    <input
                      id="vfl-email"
                      type="text"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="mercadeo@empresa.com / +58 ..."
                      className="w-full min-h-[44px] border border-[#bdbdbd] px-3 text-sm text-[#191919] focus:border-[#d20a0a] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="vfl-interest" className="block text-xs font-semibold uppercase text-[#404040] mb-1">
                      Espacio de interés
                    </label>
                    <select
                      id="vfl-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full min-h-[44px] border border-[#bdbdbd] px-3 text-sm text-[#191919] bg-white focus:border-[#d20a0a] focus:outline-none"
                    >
                      {SPONSOR_INVENTORY.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[46px] bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-sm font-bold uppercase tracking-[0.06em] transition-colors cursor-pointer"
                  >
                    Preparar solicitud comercial
                  </button>
                </form>
              ) : (
                <div className="bg-[#f5f5f5] p-4 border-l-4 border-[#d20a0a] space-y-3">
                  <p className="font-condensed text-lg font-bold uppercase text-[#191919]">
                    Brief listo para enviar al equipo VFL
                  </p>
                  <p className="text-xs text-[#404040] leading-relaxed">
                    Envía tu solicitud directamente por WhatsApp o por mensaje directo oficial a{' '}
                    <strong>@ligafreestylevenezuela</strong> con los datos de{' '}
                    <strong>{brandName}</strong>.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="min-h-[44px] inline-flex items-center bg-[#d20a0a] hover:bg-[#b30808] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 transition-colors cursor-pointer"
                    >
                      {copied ? 'Brief copiado ✓' : 'Copiar brief'}
                    </button>
                    <a
                      href={`https://wa.me/?text=${whatsappBrief}`}
                      target="_blank"
                      rel="noopener"
                      className="min-h-[44px] inline-flex items-center bg-[#191919] hover:bg-[#d20a0a] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 transition-colors"
                    >
                      Enviar por WhatsApp
                    </a>
                    <a
                      href={VFL_LINKS.instagram}
                      target="_blank"
                      rel="noopener"
                      className="min-h-[44px] inline-flex items-center border border-[#191919] text-[#191919] hover:bg-[#191919] hover:text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-4 transition-colors"
                    >
                      DM @ligafreestylevenezuela
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
