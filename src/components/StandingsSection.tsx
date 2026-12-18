import React, { useMemo, useState } from 'react';
import { OFFICIAL_MCS } from '../data/mcs';
import { FormResult, McProfile } from '../types/vfl';
import { YoutubeThumb } from './YoutubeThumb';

type SortKey = 'pts' | 'ptb' | 'v' | 'mvp';

interface StandingsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

const FORM_BADGE: Record<FormResult, string> = {
  V: 'text-emerald-700 font-semibold',
  VR: 'text-sky-700 font-semibold',
  DR: 'text-amber-700 font-semibold',
  D: 'text-[#d20a0a] font-semibold',
};

export const StandingsSection: React.FC<StandingsSectionProps> = ({ onSelectMc }) => {
  const [sortBy, setSortBy] = useState<SortKey>('pts');
  const [compactMobile, setCompactMobile] = useState(true);

  const sortedMcs = useMemo(() => {
    return [...OFFICIAL_MCS].sort((a, b) => {
      const sa = a.stats!;
      const sb = b.stats!;
      if (sb[sortBy] !== sa[sortBy]) return sb[sortBy] - sa[sortBy];
      if (sb.pts !== sa.pts) return sb.pts - sa.pts;
      return sb.ptb - sa.ptb;
    });
  }, [sortBy]);

  const leader = OFFICIAL_MCS[0];
  const champion = OFFICIAL_MCS.find((m) => m.isChampion)!;

  return (
    <section id="clasificacion" className="bg-[#ffffff] text-[#191919]">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Centered Sports Rankings Title (UFC Rankings Style) */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#d20a0a]">
            Temporada 2 · Actualizada tras Jornada 4 (Maracay)
          </p>
          <h2 className="mt-1 font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-[0.02em] text-[#191919] leading-none">
            CLASIFICACIÓN OFICIAL VFL
          </h2>
        </div>

        {/* Top 2 Spotlight Strip: Leader + Defending Champion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-10 mb-8 border-b border-[#e5e5e5]">
          {[
            { label: 'Líder Temporada 2', sub: `${leader.stats!.pts} PTS · ${leader.stats!.ptb.toFixed(1)} PTB · MVP J04`, mc: leader },
            { label: 'Campeón Defensor T1', sub: `${champion.state} · ${champion.stats!.pts} PTS en T2`, mc: champion },
          ].map(({ label, sub, mc }) => (
            <div
              key={mc.id}
              onClick={() => onSelectMc(mc)}
              className="group flex items-center gap-5 bg-[#f7f7f7] hover:bg-[#efefef] p-4 sm:p-5 transition-colors cursor-pointer"
            >
              <div className="w-24 sm:w-28 aspect-[4/3] bg-black overflow-hidden shrink-0">
                <YoutubeThumb
                  youtubeId={mc.accentYoutubeId}
                  alt={mc.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <span className="block font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-[#d20a0a]">
                  {label}
                </span>
                <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase text-[#191919] group-hover:text-[#d20a0a] transition-colors leading-none mt-0.5">
                  {mc.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#525252] mt-1">{sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-5">
            <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[#737373] hidden sm:inline">
              Ordenar por:
            </span>
            {(
              [
                { key: 'pts', label: 'Puntos' },
                { key: 'ptb', label: 'PTB' },
                { key: 'v', label: 'Victorias' },
                { key: 'mvp', label: 'MVP' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setSortBy(opt.key)}
                className={`pb-1 font-condensed text-sm font-semibold uppercase tracking-[0.04em] border-b-2 transition-colors cursor-pointer ${
                  sortBy === opt.key
                    ? 'border-[#d20a0a] text-[#191919]'
                    : 'border-transparent text-[#737373] hover:text-[#191919]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCompactMobile((prev) => !prev)}
            className="md:hidden border border-[#d4d4d4] px-3 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.05em] text-[#191919]"
          >
            {compactMobile ? 'Ver completa' : 'Vista compacta'}
          </button>
        </div>

        {!compactMobile && (
          <p className="md:hidden text-[11px] text-[#737373] text-right mb-2">
            Desliza la tabla horizontalmente ↔
          </p>
        )}

        {/* Borderless Clean Rankings Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-y-2 border-[#191919] font-condensed text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#525252]">
                <th className="py-3 pr-3 w-12">Pos</th>
                <th className="py-3 px-2">Competidor</th>
                <th className="py-3 px-2 text-center text-[#191919]">PTS</th>
                <th className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>V</th>
                <th className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>VR</th>
                <th className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>DR</th>
                <th className={`py-3 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>D</th>
                <th className="py-3 px-2 text-right">PTB</th>
                <th className={`py-3 px-2 text-center ${compactMobile ? 'hidden sm:table-cell' : ''}`}>MVP</th>
                <th className="py-3 pl-2 text-right hidden lg:table-cell">Racha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e5e5]">
              {sortedMcs.map((mc, index) => {
                const pos = index + 1;
                const stats = mc.stats!;
                const rowZone =
                  pos === 1
                    ? 'border-l-[3px] border-l-[#191919]'
                    : pos <= 3
                      ? 'border-l-[3px] border-l-emerald-600'
                      : pos === 8
                        ? 'border-l-[3px] border-l-amber-500'
                        : pos >= 9
                          ? 'border-l-[3px] border-l-[#d20a0a]'
                          : 'border-l-[3px] border-l-transparent';

                return (
                  <tr
                    key={mc.id}
                    onClick={() => onSelectMc(mc)}
                    className={`group hover:bg-[#f5f5f5] transition-colors cursor-pointer ${rowZone}`}
                  >
                    <td className="py-3.5 pl-3 pr-2 font-condensed text-lg font-bold tabular-nums text-[#191919]">
                      {pos}
                    </td>

                    <td className="py-3.5 px-2">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-[15px] sm:text-base font-bold text-[#191919] group-hover:text-[#d20a0a] transition-colors">
                          {mc.name}
                        </span>
                        <span className="text-xs text-[#737373]">{mc.state}</span>
                        {mc.isChampion && (
                          <span className="bg-[#191919] text-white font-condensed text-[10px] font-semibold uppercase tracking-[0.06em] px-1.5 py-0.5">
                            Campeón T1
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-2 text-center font-condensed text-xl font-bold text-[#191919] tabular-nums">
                      {stats.pts}
                    </td>

                    <td className={`py-3.5 px-2 text-center text-sm text-[#404040] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.v}
                    </td>
                    <td className={`py-3.5 px-2 text-center text-sm text-[#525252] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.vr}
                    </td>
                    <td className={`py-3.5 px-2 text-center text-sm text-[#737373] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.dr}
                    </td>
                    <td className={`py-3.5 px-2 text-center text-sm text-[#737373] tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.d}
                    </td>

                    <td className="py-3.5 px-2 text-right text-sm font-semibold text-[#191919] tabular-nums">
                      {stats.ptb.toFixed(1)}
                    </td>

                    <td className={`py-3.5 px-2 text-center text-sm font-semibold tabular-nums ${compactMobile ? 'hidden sm:table-cell' : ''}`}>
                      {stats.mvp > 0 ? (
                        <span className="text-[#d20a0a]">{stats.mvp}</span>
                      ) : (
                        <span className="text-[#a3a3a3]">—</span>
                      )}
                    </td>

                    <td className="py-3.5 pl-2 text-right hidden lg:table-cell">
                      <div className="inline-flex items-center gap-2 text-xs">
                        {stats.form.map((res, i) => (
                          <span key={i} className={FORM_BADGE[res]}>
                            {res}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Clean Key */}
        <div className="mt-5 pt-4 border-t border-[#e5e5e5] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#666666]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-[#191919]" />
              Campeón Nacional
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-emerald-600" />
              Clasificación Internacional
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-amber-500" />
              Play-Off Permanencia
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-[#d20a0a]" />
              Descenso
            </span>
          </div>
          <span>Victoria: 3 pts · Réplica: 2/1 pts · Derrota: 0 pts</span>
        </div>
      </div>
    </section>
  );
};
