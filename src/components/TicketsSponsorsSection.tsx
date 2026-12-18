import React from 'react';
import {
  Ticket,
  MapPin,
  Store,
  CheckCircle2,
  Clock,
  ExternalLink,
  Handshake,
  Mic2,
  Instagram,
} from 'lucide-react';
import { TOUR_STOPS, VFL_LINKS } from '../data/jornadas';
import { FORMAT_ROUNDS, SPONSORS } from '../data/sponsors';

export const TicketsSponsorsSection: React.FC = () => {
  return (
    <section id="entradas" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">
        {/* 1. National Tour Timeline + Tickets Hub */}
        <div>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E5B84B] mb-2">
              <Ticket className="h-3.5 w-3.5 text-[#C81E37]" />
              Gira Nacional & Boletería Oficial
            </div>
            <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
              VIVE LA LIGA <span className="text-[#E5B84B]">EN VIVO</span>
            </h2>
          </div>

          {/* Tour Route Tracker */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-7">
            {TOUR_STOPS.map((stop) => {
              const isUpcoming = stop.status === 'upcoming';
              return (
                <div
                  key={stop.jornada}
                  className={`p-4 border relative overflow-hidden ${
                    isUpcoming
                      ? 'bg-[#C81E37]/15 border-[#C81E37]/60'
                      : 'bg-[#101016] border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-[var(--font-display)] text-lg font-black uppercase ${
                        isUpcoming ? 'text-[#E5B84B]' : 'text-zinc-400'
                      }`}
                    >
                      {stop.jornada}
                    </span>
                    {isUpcoming ? (
                      <Clock className="h-4 w-4 text-[#E5B84B] animate-pulse" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    )}
                  </div>
                  <p className="font-[var(--font-display)] text-xl font-extrabold uppercase text-white leading-tight">
                    {stop.city}
                  </p>
                  <p className="text-xs text-zinc-400 mt-0.5 line-clamp-1">{stop.venue}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-500 mt-2">
                    {stop.date}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Official Ticketing Split Banner */}
          <div className="vfl-cut bg-gradient-to-br from-[#1A0D12] via-[#121017] to-[#111118] border border-[#C81E37]/40 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <span className="inline-flex items-center gap-2 bg-[#E5B84B]/15 border border-[#E5B84B]/40 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#E5B84B]">
                Venta Autorizada · Entradas Oficiales
              </span>
              <h3 className="font-[var(--font-display)] text-3xl sm:text-4xl font-black uppercase text-white leading-tight">
                ASEGURA TU ENTRADA PARA LA PRÓXIMA JORNADA
              </h3>
              <p className="text-sm text-zinc-300 max-w-xl leading-relaxed">
                Adquiere tus boletos digitales de forma inmediata en{' '}
                <span className="text-white font-semibold">Goliiive</span> o en los puntos físicos
                autorizados en tiendas <span className="text-white font-semibold">Jagi Caps Venezuela</span>.
                Localidades General, VIP y Meet & Greet sujetas a disponibilidad por sede.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noreferrer"
                className="vfl-cut-sm bg-[#E5B84B] hover:bg-[#f2ca65] text-[#09090B] py-4 px-6 font-black text-xs sm:text-sm uppercase tracking-[0.16em] flex items-center justify-between transition-all shadow-[0_10px_30px_rgba(229,184,75,0.25)]"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Ticket className="h-4 w-4" />
                  Comprar Online · Goliiive
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <div className="bg-black/45 border border-white/10 px-4 py-3 flex items-center gap-3">
                <Store className="h-5 w-5 text-[#C81E37] shrink-0" />
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-white">
                    Puntos Físicos · Jagi Caps
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Sucursales autorizadas en Caracas y sedes de la gira nacional
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Official Competition Format */}
        <div className="border-t border-white/10 pt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E5B84B] mb-2">
                <Mic2 className="h-3.5 w-3.5 text-[#C81E37]" />
                Reglamento en Tarima
              </div>
              <h3 className="font-[var(--font-display)] text-3xl sm:text-4xl font-black uppercase text-white leading-none">
                FORMATO DE <span className="text-[#C81E37]">BATALLA</span>
              </h3>
            </div>
            <p className="text-xs text-zinc-400 max-w-md">
              Evaluado por panel de jurados especializados bajo criterios de técnicas, flow,
              puesta en escena y punchline, respaldado por los mejores DJs y hosts del país.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {FORMAT_ROUNDS.map((round) => (
              <div
                key={round.code}
                className="bg-[#101016] border border-white/10 p-5 hover:border-[#E5B84B]/40 transition-colors"
              >
                <span className="font-[var(--font-display)] text-3xl font-black text-[#C81E37] tabular-nums">
                  {round.code}
                </span>
                <h4 className="mt-2 font-[var(--font-display)] text-xl font-extrabold uppercase tracking-wide text-white">
                  {round.name}
                </h4>
                <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">{round.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Sponsors & Official Partners */}
        <div className="border-t border-white/10 pt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E5B84B] mb-2">
                <Handshake className="h-3.5 w-3.5 text-[#C81E37]" />
                Ecosistema Comercial
              </div>
              <h3 className="font-[var(--font-display)] text-3xl sm:text-4xl font-black uppercase text-white leading-none">
                ALIADOS Y <span className="text-[#E5B84B]">SPONSORS</span>
              </h3>
            </div>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-zinc-300 hover:text-[#E5B84B] transition-colors"
            >
              <MapPin className="h-3.5 w-3.5 text-[#C81E37]" />
              Patrocinios y Prensa · @ligafreestylevenezuela
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPONSORS.map((sp) => (
              <div
                key={sp.id}
                className="bg-[#101016] border border-white/10 hover:border-white/25 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div>
                  <span
                    className={`inline-block text-[10px] font-extrabold uppercase tracking-[0.18em] px-2 py-0.5 mb-3 ${
                      sp.tier === 'principal'
                        ? 'bg-[#E5B84B]/15 text-[#E5B84B]'
                        : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    {sp.category}
                  </span>
                  <h4 className="font-[var(--font-display)] text-2xl font-black uppercase tracking-wider text-white">
                    {sp.name}
                  </h4>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{sp.description}</p>
                </div>

                {sp.url && (
                  <a
                    href={sp.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#E5B84B] hover:text-white transition-colors"
                  >
                    Visitar plataforma
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Commercial Partner CTA Banner */}
          <div className="mt-5 border border-dashed border-white/20 bg-[#0D0D13] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-[var(--font-display)] text-2xl font-black uppercase tracking-wide text-white">
                ¿QUIERES SUMAR TU MARCA A LA TEMPORADA 2?
              </p>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Presencia en tarima, transmisiones en vivo (+3.3M vistas) y activaciones presenciales en todo el país.
              </p>
            </div>
            <a
              href={VFL_LINKS.instagram}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 vfl-cut-sm bg-white/10 hover:bg-[#C81E37] border border-white/15 hover:border-[#C81E37] text-white px-5 py-3 text-xs font-extrabold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Instagram className="h-4 w-4" />
              Contacto Comercial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
