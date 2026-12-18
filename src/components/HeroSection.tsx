import React from 'react';
import { JORNADAS, VFL_LINKS } from '../data/jornadas';
import { YoutubeThumb } from './YoutubeThumb';

interface HeroSectionProps {
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

const TOP_BATTLES = [
  {
    rank: 1,
    tag: 'JORNADA 2 · 436K VISTAS',
    title: 'LETRA VS SIPNO: LA BATALLA MÁS VISTA DE LA TEMPORADA 2',
    youtubeId: 'TAcMcQBhLQY',
    duration: '15:51',
  },
  {
    rank: 2,
    tag: 'JORNADA 3 · 392K VISTAS',
    title: 'LETRA VS BROSS EN EL ANFITEATRO DEL SAMBIL CHACAO',
    youtubeId: 'Bp4XTyBGXfE',
    duration: '14:24',
  },
  {
    rank: 3,
    tag: 'EXHIBICIÓN · 286K VISTAS',
    title: 'LANCER LIRICAL VS DAFP ENCIENDEN CARACAS EN LA J3',
    youtubeId: 'lPgYllB2t0Y',
    duration: '16:29',
  },
  {
    rank: 4,
    tag: 'DUELO HISTÓRICO · 261K VISTAS',
    title: 'GONA VS REIS BÉLICO: 35 MINUTOS DE HISTORIA EN MARACAY',
    youtubeId: 'YpmJ6lg_Ejg',
    duration: '35:40',
  },
  {
    rank: 5,
    tag: 'JORNADA 1 · 183K VISTAS',
    title: 'LETRA VS BLACKIT EN EL ARRANQUE DE TEATREX EL BOSQUE',
    youtubeId: 'dyJSgJ1WFrc',
    duration: '15:14',
  },
  {
    rank: 6,
    tag: 'JORNADA 1 · 155K VISTAS',
    title: 'IMIGRANTE VS REILLY: CHOQUE DE ESCUELAS EN LA JORNADA 1',
    youtubeId: '_hLlPKekV40',
    duration: '18:18',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlayVideo }) => {
  const latestJornada = JORNADAS[0];

  return (
    <section id="inicio" className="bg-[#f5f5f5]">
      {/* UFC-Style Asymmetric Hero + Dark Top Battles Rail */}
      <div className="mx-auto max-w-[1360px] px-0 sm:px-6 lg:px-8 pt-0 sm:pt-6 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-6 items-stretch">
          {/* Left ~68%: Main Photo + Overlapping White Editorial Headline Card */}
          <div className="lg:col-span-8 flex flex-col bg-[#ffffff]">
            <div
              onClick={() =>
                onPlayVideo({
                  youtubeId: 'YpmJ6lg_Ejg',
                  title: 'GONA VS REIS BÉLICO | DUELO HISTÓRICO · JORNADA 4 MARACAY',
                  subtitle: '261K visualizaciones · 35:40 · Concha Acústica de Maracay',
                })
              }
              className="group relative aspect-[16/10] sm:aspect-[16/9] bg-black overflow-hidden cursor-pointer"
            >
              <YoutubeThumb
                youtubeId="YpmJ6lg_Ejg"
                alt="Gona vs Reis Bélico — Jornada 4 Maracay"
                loading="eager"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              <span className="absolute top-4 left-4 bg-[#d20a0a] text-white font-condensed text-xs font-semibold uppercase tracking-[0.08em] px-3 py-1">
                Jornada 4 · Maracay
              </span>
              <span className="absolute bottom-4 right-4 bg-black/85 text-white text-xs font-semibold px-2.5 py-1 tabular-nums">
                ▶ 35:40
              </span>
            </div>

            {/* Overlapping White Card with Skewed Red Slash */}
            <div className="relative bg-[#ffffff] px-5 sm:px-8 pt-6 pb-7 sm:-mt-12 sm:mr-10 z-10">
              <div className="h-[5px] w-24 bg-[#d20a0a] vfl-slash mb-4" />
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#737373]">
                Liga Freestyle Venezuela · Temporada 2
              </p>
              <h1 className="mt-1.5 font-condensed text-4xl sm:text-[54px] font-bold uppercase leading-[0.96] tracking-[0.01em] text-[#191919]">
                MARACAY HIZO HISTORIA: RUMBO A LA JORNADA 5
              </h1>
              <p className="mt-3 text-sm sm:text-[15px] text-[#525252] leading-relaxed max-w-2xl">
                Lou T se coronó MVP en la Concha Acústica para tomar la punta junto a Letra, mientras
                Gona y Reis Bélico paralizaron a Venezuela en el duelo más esperado del año.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      youtubeId: 'YpmJ6lg_Ejg',
                      title: 'GONA VS REIS BÉLICO | DUELO HISTÓRICO · JORNADA 4',
                      subtitle: '261K visualizaciones · 35:40',
                    })
                  }
                  className="bg-[#191919] hover:bg-[#d20a0a] text-white font-condensed text-sm font-semibold uppercase tracking-[0.06em] px-6 py-3 transition-colors cursor-pointer"
                >
                  ▶ Ver duelo histórico
                </button>
                <a
                  href={VFL_LINKS.goliiive}
                  target="_blank"
                  rel="noreferrer"
                  className="border-2 border-[#191919] hover:bg-[#191919] text-[#191919] hover:text-white font-condensed text-sm font-semibold uppercase tracking-[0.06em] px-6 py-2.5 transition-colors"
                >
                  Entradas en Goliiive
                </a>
              </div>
            </div>
          </div>

          {/* Right ~32%: Matte Charcoal "TOP BATALLAS" Numbered Rail */}
          <aside className="lg:col-span-4 bg-[#19191d] text-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#d20a0a]">
                <h2 className="font-condensed text-2xl font-bold uppercase tracking-[0.03em] text-white">
                  TOP BATALLAS
                </h2>
                <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-zinc-400">
                  3.3M+ vistas
                </span>
              </div>

              <ol className="divide-y divide-[#d20a0a]/45">
                {TOP_BATTLES.map((item) => (
                  <li key={item.youtubeId}>
                    <button
                      type="button"
                      onClick={() =>
                        onPlayVideo({
                          youtubeId: item.youtubeId,
                          title: item.title,
                          subtitle: `${item.tag} · Duración ${item.duration}`,
                        })
                      }
                      className="w-full py-3.5 flex items-start gap-3.5 text-left group cursor-pointer"
                    >
                      <span className="shrink-0 mt-0.5 h-7 w-7 bg-[#d20a0a] text-white font-condensed text-base font-bold flex items-center justify-center tabular-nums">
                        {item.rank}
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-medium uppercase tracking-[0.04em] text-zinc-400">
                          {item.tag}
                        </span>
                        <span className="mt-0.5 block font-condensed text-[16px] font-semibold uppercase leading-snug tracking-[0.02em] text-white group-hover:text-[#d20a0a] transition-colors">
                          {item.title}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <a
              href="#jornadas"
              className="mt-4 pt-3 border-t border-white/10 block text-center font-condensed text-xs font-semibold uppercase tracking-[0.08em] text-zinc-300 hover:text-white transition-colors"
            >
              Ver todas las jornadas →
            </a>
          </aside>
        </div>
      </div>

      {/* UFC-Style 2-Column Dark Charcoal Event Bar: ACABA DE SUCEDER / PRÓXIMA FECHA */}
      <div className="bg-[#1c1c20] text-white border-t border-white/10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {/* Left: Last Completed Matchday */}
            <div className="py-7 md:pr-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                  Acaba de suceder
                </span>
                <h3 className="font-condensed text-3xl font-bold uppercase tracking-[0.02em] text-white leading-none">
                  JORNADA 04 · MARACAY
                </h3>
                <p className="text-sm text-zinc-400">
                  Concha Acústica de Maracay · MVP: <span className="text-white font-medium">Lou T</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onPlayVideo({
                    youtubeId: latestJornada.fullStreamYoutubeId!,
                    title: 'Jornada 04 Completa · Concha Acústica de Maracay',
                    subtitle: 'Transmisión Oficial · 3:18:55 · 85K vistas',
                  })
                }
                className="shrink-0 border border-white/30 hover:bg-white hover:text-[#141418] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-5 py-3 transition-colors cursor-pointer self-start sm:self-center"
              >
                ▶ Stream completo (3:18:55)
              </button>
            </div>

            {/* Right: Next Event */}
            <div className="py-7 md:pl-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d20a0a]">
                  Próxima fecha
                </span>
                <h3 className="font-condensed text-3xl font-bold uppercase tracking-[0.02em] text-white leading-none">
                  JORNADA 05 · TEMPORADA 2
                </h3>
                <p className="text-sm text-zinc-400">
                  Gira Nacional Venezuela · Boletos online y tiendas Jagi Caps
                </p>
              </div>

              <a
                href={VFL_LINKS.goliiive}
                target="_blank"
                rel="noreferrer"
                className="shrink-0 bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-5 py-3 transition-colors self-start sm:self-center"
              >
                Entradas Goliiive
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
