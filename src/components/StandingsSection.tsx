import React, { useMemo, useState } from 'react';
import { FORMAT_ROUNDS } from '../data/sponsors';
import { LATEST_COMPLETED_JORNADA, OFFICIAL_STANDINGS, getStandingByMcId } from '../domain/standings';
import { ComputedStanding, FORM_BADGE_CLASS, FORM_LABELS, McProfile } from '../types/vfl';

type SortKey = 'pts' | 'ptb' | 'v' | 'mvp';

interface StandingsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

function getZoneMeta(officialRank: number) {
  if (officialRank === 1) return { border: 'border-l-[#191919]', sr: 'Zona de Campeonato' };
  if (officialRank <= 3) return { border: 'border-l-emerald-600', sr: 'Zona de Podio' };
  if (officialRank === 8) return { border: 'border-l-amber-500', sr: 'Zona de Play-Off de Permanencia' };
  if (officialRank >= 9) return { border: 'border-l-[#d20a0a]', sr: 'Zona de Descenso Directo' };
  return { border: 'border-l-transparent', sr: 'Zona de Permanencia' };
}

export const StandingsSection: React.FC<StandingsSectionProps> = ({ onSelectMc }) => {
  const [sortBy, setSortBy] = useState<SortKey>('pts');
  const [compactMobile, setCompactMobile] = useState(true);

  const sortedRows: ComputedStanding[] = useMemo(() => {
    return [...OFFICIAL_STANDINGS].sort((a, b) => {
      if (b[sortBy] !== a[sortBy]) return b[sortBy] - a[sortBy];
      if (b.pts !== a.pts) return b.pts - a.pts;
      return b.ptb - a.ptb;
    });
  }, [sortBy]);

  const leader = OFFICIAL_STANDINGS[0];
  const rawChampion = OFFICIAL_STANDINGS.find((row) => row.mc.isChampion);
  // Prevent duplicate card & duplicate key if defending champion is also #1
  const secondSpotlight =
    rawChampion && rawChampion.mc.id !== leader.mc.id
      ? {
          id: 'champion',
          label: 'Campeón Defensor T1',
          sub: `${rawChampion.mc.state} · #${rawChampion.officialRank} en T2 (${rawChampion.pts} pts)`,
          row: rawChampion,
        }
      : {
          id: 'runner-up',
          label: `Escolta Temporada 2 · #${OFFICIAL_STANDINGS[1].officialRank}`,
          sub: `${OFFICIAL_STANDINGS[1].pts} pts · ${OFFICIAL_STANDINGS[1].ptb.toFixed(1)} PTB`,
          row: OFFICIAL_STANDINGS[1],
        };

  const spotlightCards = [
    {
      id: 'leader',
      label: leader.mc.isChampion
        ? `Líder y Campeón T1 · #${leader.officialRank}`
        : `Líder actual · #${leader.officialRank}`,
      sub: `${leader.pts} pts · ${leader.ptb.toFixed(1)} PTB · ${leader.v} victorias directas`,
      row: leader,
    },
    secondSpotlight,
  ];

  const brossPj = getStandingByMcId('bross')?.pj ?? 3;

  return (
    <section id="clasificacion" className="bg-[#ffffff] text-[#191919]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Left-Aligned Section Masthead */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b30808]">
            Temporada 2 · Actualizada tras {LATEST_COMPLETED_JORNADA.name} ({LATEST_COMPLETED_JORNADA.shortDate})
          </p>
          <h2 className="mt-1 font-condensed text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-[#191919] leading-none">
            CLASIFICACIÓN OFICIAL VFL
          </h2>
        </div>

        {/* Leader + Defending Champion Spotlight (Valid Stretched-Button Headings) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-10 mb-8 border-b border-[#e5e5e5]">
          {spotlightCards.map(({ id, label, sub, row }) => (
            <article
              key={id}
              className="group relative flex items-center gap-4 sm:gap-5 bg-[#f7f7f7] hover:bg-[#efefef] p-4 sm:p-5 transition-colors"
            >
              <div className="w-24 sm:w-28 aspect-[4/3] bg-black overflow-hidden shrink-0">
                <img
                  src={row.mc.photo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={640}
                  height={480}
                  className={`h-full w-full object-cover ${row.mc.photoPosition || 'object-center'}`}
                />
              </div>
              <div className="min-w-0">
                <span className="block font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-[#b30808]">
                  {label}
                </span>
                <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase text-[#191919] group-hover:text-[#d20a0a] transition-colors leading-none mt-0.5">
                  <button
                    type="button"
                    onClick={() => onSelectMc(row.mc)}
                    aria-label={`Ver ficha de ${row.mc.name} (${label})`}
                    className="text-left cursor-pointer after:absolute after:inset-0"
                  >
                    {row.mc.name}
                  </button>
                </h3>
                <p className="text-xs sm:text-sm text-[#4a4a52] mt-1">{sub}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Accessible Controls Bar (>=44px Hitboxes + WCAG 1.4.11 Borders) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2 sm:gap-4" role="group" aria-label="Ordenar clasificación">
            <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[#595959] hidden sm:inline">
              Ordenar por:
            </span>
            {(
              [
                { key: 'pts', label: 'Puntos' },
                { key: 'ptb', label: 'PTB' },
                { key: 'v', label: 'Victorias' },
                { key: 'mvp', label: 'MVP' },
              ] as const
            ).map((opt) => {
              const active = sortBy === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSortBy(opt.key)}
                  className={`min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center font-condensed text-sm font-semibold uppercase tracking-[0.04em] border-b-2 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d20a0a] text-[#191919]'
                      : 'border-transparent text-[#595959] hover:text-[#191919]'
                  }`}
                >
                  {opt.label}
                  {active && <span aria-hidden="true" className="ml-1 text-[#d20a0a]">↓</span>}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-expanded={!compactMobile}
            aria-controls="standings-table-wrap"
            onClick={() => setCompactMobile((prev) => !prev)}
            className="md:hidden min-h-[44px] border border-[#767676] px-4 font-condensed text-xs font-semibold uppercase tracking-[0.05em] text-[#191919] cursor-pointer"
          >
            {compactMobile ? 'Ver tabla completa' : 'Vista compacta'}
          </button>
        </div>

        <div aria-live="polite">
          {sortBy !== 'pts' && (
            <p className="text-xs text-[#525252] mb-3">
              Ordenado por <strong>{sortBy.toUpperCase()}</strong>. La columna <strong>Pos</strong> y las
              zonas conservan el ranking oficial de la liga por puntos.
            </p>
          )}
        </div>

        {!compactMobile && (
          <p className="md:hidden text-xs font-semibold text-[#525252] text-right mb-2">
            Desliza horizontalmente para ver V, VR, DR, D, PTB, MVP y Racha ↔
          </p>
        )}

        {/* Clean Borderless Rankings Table */}
        <div id="standings-table-wrap" className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">
              Clasificación oficial Temporada 2 de la Liga Freestyle Venezuela tras la {LATEST_COMPLETED_JORNADA.name}
            </caption>
            <thead>
              <tr className="border-y-2 border-[#191919] font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#4a4a52]">
                <th
                  scope="col"
                  className={`py-3 pl-3 pr-2 w-[48px] min-w-[48px] max-w-[48px] ${
                    !compactMobile ? 'sticky left-0 z-10 bg-white' : ''
                  }`}
                >
                  Pos
                </th>
                <th
                  scope="col"
                  className={`py-3 px-2 min-w-[140px] ${
                    !compactMobile
                      ? 'sticky left-[48px] z-10 bg-white shadow-[2px_0_6px_rgba(0,0,0,0.06)] md:static md:shadow-none'
                      : ''
                  }`}
                >
                  Competidor
                </th>
                <th scope="col" className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                  <abbr title="Batallas jugadas" className="no-underline">PJ</abbr>
                </th>
                <th
                  scope="col"
                  aria-sort={sortBy === 'pts' ? 'descending' : 'none'}
                  className={`py-3 px-2 text-center ${sortBy === 'pts' ? 'text-[#b30808]' : 'text-[#191919]'}`}
                >
                  <abbr title="Puntos totales" className="no-underline">PTS</abbr>
                  {sortBy === 'pts' && <span aria-hidden="true"> ↓</span>}
                </th>
                <th
                  scope="col"
                  aria-sort={sortBy === 'v' ? 'descending' : 'none'}
                  className={`py-3 px-2 text-center ${sortBy === 'v' ? 'text-[#b30808]' : ''} ${compactMobile ? 'hidden md:table-cell' : ''}`}
                >
                  <abbr title="Victorias directas (3 pts)" className="no-underline">V</abbr>
                  {sortBy === 'v' && <span aria-hidden="true"> ↓</span>}
                </th>
                <th scope="col" className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                  <abbr title="Victorias tras réplica (2 pts)" className="no-underline">VR</abbr>
                </th>
                <th scope="col" className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                  <abbr title="Derrotas tras réplica (1 pt)" className="no-underline">DR</abbr>
                </th>
                <th scope="col" className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                  <abbr title="Derrotas directas (0 pts)" className="no-underline">D</abbr>
                </th>
                <th
                  scope="col"
                  aria-sort={sortBy === 'ptb' ? 'descending' : 'none'}
                  className={`py-3 px-2 text-right ${sortBy === 'ptb' ? 'text-[#b30808]' : ''}`}
                >
                  <abbr title="Puntos de Batalla acumulados del jurado" className="no-underline">PTB</abbr>
                  {sortBy === 'ptb' && <span aria-hidden="true"> ↓</span>}
                </th>
                <th
                  scope="col"
                  aria-sort={sortBy === 'mvp' ? 'descending' : 'none'}
                  className={`py-3 px-2 text-center ${sortBy === 'mvp' ? 'text-[#b30808]' : ''} ${compactMobile ? 'hidden sm:table-cell' : ''}`}
                >
                  MVP{sortBy === 'mvp' && <span aria-hidden="true"> ↓</span>}
                </th>
                <th scope="col" className={`py-3 pl-2 text-right ${compactMobile ? 'hidden lg:table-cell' : ''}`}>
                  Racha
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e5e5]">
              {sortedRows.map((row) => {
                const { mc, officialRank } = row;
                const zone = getZoneMeta(officialRank);

                return (
                  <tr key={mc.id} className={`group hover:bg-[#f5f5f5] transition-colors border-l-[3px] ${zone.border}`}>
                    <td
                      className={`py-3.5 pl-3 pr-2 w-[48px] min-w-[48px] max-w-[48px] font-condensed text-lg font-bold tabular-nums text-[#191919] ${
                        !compactMobile ? 'sticky left-0 z-10 bg-white group-hover:bg-[#f5f5f5]' : ''
                      }`}
                    >
                      {officialRank}
                      <span className="sr-only"> ({zone.sr})</span>
                    </td>

                    <td
                      className={`px-2 ${
                        !compactMobile
                          ? 'sticky left-[48px] z-10 bg-white group-hover:bg-[#f5f5f5] shadow-[2px_0_6px_rgba(0,0,0,0.06)] md:static md:shadow-none'
                          : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectMc(mc)}
                        className="text-left w-full min-h-[48px] py-3 flex flex-wrap items-baseline gap-x-2 cursor-pointer"
                      >
                        <span className="text-[15px] sm:text-base font-bold text-[#191919] group-hover:text-[#d20a0a] transition-colors">
                          {mc.name}
                        </span>
                        <span className="text-xs text-[#595959] whitespace-nowrap">{mc.stateCode}</span>
                        {mc.isChampion && (
                          <span className="bg-[#191919] text-white font-condensed text-[10px] font-semibold uppercase tracking-[0.06em] px-1.5 py-0.5">
                            Campeón T1
                          </span>
                        )}
                      </button>
                    </td>

                    <td className={`py-3.5 px-2 text-center text-sm text-[#525252] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {row.pj}
                    </td>

                    <td className="py-3.5 px-2 text-center font-condensed text-xl font-bold text-[#191919] tabular-nums">
                      {row.pts}
                    </td>

                    <td className={`py-3.5 px-2 text-center text-sm text-[#262626] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {row.v}
                    </td>
                    <td className={`py-3.5 px-2 text-center text-sm text-[#525252] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {row.vr}
                    </td>
                    <td className={`py-3.5 px-2 text-center text-sm text-[#595959] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {row.dr}
                    </td>
                    <td className={`py-3.5 px-2 text-center text-sm text-[#595959] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {row.d}
                    </td>

                    <td className="py-3.5 px-2 text-right text-sm font-semibold text-[#191919] tabular-nums">
                      {row.ptb.toFixed(1)}
                    </td>

                    <td className={`py-3.5 px-2 text-center text-sm font-semibold tabular-nums ${compactMobile ? 'hidden sm:table-cell' : ''}`}>
                      {row.mvp > 0 ? (
                        <span className="text-[#b30808]">{row.mvp}</span>
                      ) : (
                        <span className="text-[#595959]" aria-label="Sin MVPs">—</span>
                      )}
                    </td>

                    <td className={`py-3.5 pl-2 text-right whitespace-nowrap ${compactMobile ? 'hidden lg:table-cell' : ''}`}>
                      <div className="inline-flex items-center gap-1">
                        {row.form.map((res, i) => (
                          <abbr
                            key={i}
                            title={FORM_LABELS[res]}
                            className={`no-underline inline-flex h-6 min-w-[26px] items-center justify-center px-1 border text-[11px] font-semibold ${FORM_BADGE_CLASS[res]}`}
                          >
                            {res}
                          </abbr>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* High-Contrast Legend & Glossary */}
        <div className="mt-5 pt-4 border-t border-[#e5e5e5] space-y-2 text-xs text-[#4a4a52]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2.5 w-2.5 bg-[#191919]" />
                Campeón Nacional
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2.5 w-2.5 bg-emerald-600" />
                Podio / Zona Alta
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2.5 w-2.5 bg-amber-500" />
                Play-Off Permanencia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="h-2.5 w-2.5 bg-[#d20a0a]" />
                Descenso Directo
              </span>
            </div>
            <span className="font-semibold">V: 3 pts · VR: 2 pts · DR: 1 pt · D: 0 pts</span>
          </div>
          <p className="text-[#595959]">
            <strong>PTB:</strong> Puntos de Batalla referenciales sujetos a validación con actas
            oficiales del jurado VFL. <strong>Nota T2:</strong> Bross se incorporó desde la Jornada
            02 en relevo de Kechu ({brossPj} PJ).
          </p>
        </div>

        {/* Compact Official Format Strip */}
        <div className="mt-12 pt-10 border-t border-[#e5e5e5]">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#b30808]">
              Reglamento en Tarima · Jurado, DJ y Host Oficial
            </p>
            <h3 className="mt-1 font-condensed text-3xl font-bold uppercase tracking-[0.02em] text-[#191919] leading-none">
              FORMATO DE BATALLA VFL
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FORMAT_ROUNDS.map((round) => (
              <div key={round.num} className="bg-[#f7f7f7] p-5 border-t-2 border-[#191919]">
                <span className="font-condensed text-2xl font-bold text-[#b30808] tabular-nums">
                  {round.num}
                </span>
                <h4 className="mt-1 font-condensed text-xl font-bold uppercase text-[#191919]">
                  {round.name}
                </h4>
                <p className="mt-1.5 text-xs sm:text-sm text-[#4a4a52] leading-relaxed">{round.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
