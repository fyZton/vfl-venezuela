import React, { useMemo, useState } from 'react';
import { Trophy, Crown, ArrowUpDown, ChevronRight, Flame } from 'lucide-react';
import { OFFICIAL_MCS } from '../data/mcs';
import { FormResult, McProfile } from '../types/vfl';

type SortKey = 'pts' | 'ptb' | 'v' | 'mvp';

interface StandingsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

const FORM_STYLES: Record<FormResult, string> = {
  V: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  VR: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  DR: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
  D: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
};

function getZoneAccent(rank: number) {
  if (rank === 1) return { bar: 'bg-[#E5B84B]', badge: 'bg-[#E5B84B] text-[#09090B]', label: 'Campeón' };
  if (rank <= 3) return { bar: 'bg-cyan-400', badge: 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40', label: 'Podio' };
  if (rank === 8) return { bar: 'bg-amber-500', badge: 'bg-amber-500/15 text-amber-300 border border-amber-500/30', label: 'Play-Off' };
  if (rank >= 9) return { bar: 'bg-[#C81E37]', badge: 'bg-[#C81E37]/25 text-rose-300 border border-[#C81E37]/50', label: 'Descenso' };
  return { bar: 'bg-zinc-700', badge: 'bg-white/5 text-zinc-300 border border-white/10', label: 'Permanencia' };
}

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

  return (
    <section id="clasificacion" className="relative py-14 sm:py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#E5B84B] mb-2">
              <Trophy className="h-3.5 w-3.5 text-[#C81E37]" />
              Temporada 2 · Tabla General
            </div>
            <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
              CLASIFICACIÓN <span className="text-[#C81E37]">OFICIAL</span>
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-zinc-400">
              Actualizada tras la Jornada 04 en Maracay. Toca cualquier MC para ver su ficha y batallas.
            </p>
          </div>

          {/* Sort & View Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 bg-[#111117] border border-white/10 p-1 rounded-md">
              <span className="px-2 text-[10px] font-bold uppercase tracking-wider text-zinc-500 hidden sm:inline-flex items-center gap-1">
                <ArrowUpDown className="h-3 w-3" />
                Ordenar:
              </span>
              {(
                [
                  { key: 'pts', label: 'PTS' },
                  { key: 'ptb', label: 'PTB' },
                  { key: 'v', label: 'VIC' },
                  { key: 'mvp', label: 'MVP' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSortBy(opt.key)}
                  className={`px-2.5 py-1.5 text-[11px] font-extrabold uppercase tracking-wider rounded transition-colors cursor-pointer ${
                    sortBy === opt.key
                      ? 'bg-[#C81E37] text-white'
                      : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCompactMobile((prev) => !prev)}
              className="md:hidden px-3 py-2 text-[11px] font-bold uppercase tracking-wider rounded-md border border-white/15 bg-white/5 text-zinc-200 cursor-pointer"
            >
              {compactMobile ? 'Ver completa' : 'Vista compacta'}
            </button>
          </div>
        </div>

        {/* Table Container */}
        {!compactMobile && (
          <div className="md:hidden mb-2 flex items-center justify-end text-[10px] font-bold uppercase tracking-[0.14em] text-[#E5B84B]">
            Desliza horizontalmente para ver todas las columnas ↔
          </div>
        )}
        <div className="vfl-cut-tr bg-[#101016] border border-white/10 overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#15151E] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-zinc-400">
                  <th className="py-3.5 pl-4 pr-2 w-14">Pos</th>
                  <th className="py-3.5 px-3">Competidor</th>
                  <th className="py-3.5 px-2.5 text-center text-white">PTS</th>
                  <th className={`py-3.5 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>V</th>
                  <th className={`py-3.5 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>VR</th>
                  <th className={`py-3.5 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>DR</th>
                  <th className={`py-3.5 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>D</th>
                  <th className="py-3.5 px-2.5 text-right">PTB</th>
                  <th className={`py-3.5 px-2.5 text-center ${compactMobile ? 'hidden sm:table-cell' : ''}`}>MVP</th>
                  <th className="py-3.5 pl-2 pr-4 text-right hidden lg:table-cell">Racha T2</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {sortedMcs.map((mc, index) => {
                  const pos = index + 1;
                  const stats = mc.stats!;
                  const zone = getZoneAccent(pos);

                  return (
                    <tr
                      key={mc.id}
                      onClick={() => onSelectMc(mc)}
                      className="group hover:bg-white/[0.04] transition-colors cursor-pointer relative"
                    >
                      {/* Rank + Zone Bar */}
                      <td className="py-3.5 pl-4 pr-2 relative">
                        <span className={`absolute left-0 top-1 bottom-1 w-1 ${zone.bar}`} />
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded text-xs font-black tabular-nums ${zone.badge}`}
                        >
                          {pos}
                        </span>
                      </td>

                      {/* MC Identity */}
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-2.5">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-[var(--font-display)] text-lg sm:text-xl font-extrabold uppercase tracking-wide text-white group-hover:text-[#E5B84B] transition-colors">
                                {mc.name}
                              </span>
                              {mc.isChampion && (
                                <span
                                  title="Campeón Defensor Temporada 1"
                                  className="inline-flex items-center gap-1 bg-[#E5B84B]/15 border border-[#E5B84B]/40 text-[#E5B84B] px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider rounded-sm"
                                >
                                  <Crown className="h-2.5 w-2.5" />
                                  T1
                                </span>
                              )}
                              {pos === 1 && (
                                <Flame className="h-3.5 w-3.5 text-[#C81E37] hidden sm:inline" />
                              )}
                            </div>
                            <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                              {mc.state}
                            </span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity ml-auto hidden sm:block" />
                        </div>
                      </td>

                      {/* PTS */}
                      <td className="py-3.5 px-2.5 text-center">
                        <span className="inline-block font-[var(--font-display)] text-2xl font-black text-white tabular-nums">
                          {stats.pts}
                        </span>
                      </td>

                      {/* V / VR / DR / D */}
                      <td className={`py-3.5 px-2 text-center text-xs font-bold text-emerald-400 tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                        {stats.v}
                      </td>
                      <td className={`py-3.5 px-2 text-center text-xs font-bold text-cyan-300 tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                        {stats.vr}
                      </td>
                      <td className={`py-3.5 px-2 text-center text-xs font-bold text-amber-300 tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                        {stats.dr}
                      </td>
                      <td className={`py-3.5 px-2 text-center text-xs font-bold text-zinc-400 tabular-nums ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                        {stats.d}
                      </td>

                      {/* PTB */}
                      <td className="py-3.5 px-2.5 text-right text-xs sm:text-sm font-bold text-zinc-200 tabular-nums">
                        {stats.ptb.toFixed(1)}
                      </td>

                      {/* MVP */}
                      <td className={`py-3.5 px-2.5 text-center ${compactMobile ? 'hidden sm:table-cell' : ''}`}>
                        {stats.mvp > 0 ? (
                          <span className="inline-flex items-center justify-center bg-[#E5B84B]/15 border border-[#E5B84B]/40 text-[#E5B84B] px-2 py-0.5 text-xs font-black rounded tabular-nums">
                            {stats.mvp}
                          </span>
                        ) : (
                          <span className="text-xs text-zinc-600">—</span>
                        )}
                      </td>

                      {/* Form Streak */}
                      <td className="py-3.5 pl-2 pr-4 hidden lg:table-cell">
                        <div className="flex items-center justify-end gap-1">
                          {stats.form.map((res, i) => (
                            <span
                              key={i}
                              className={`inline-flex h-6 w-7 items-center justify-center rounded border text-[10px] font-extrabold ${FORM_STYLES[res]}`}
                            >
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

          {/* Table Legend Footer */}
          <div className="border-t border-white/10 bg-[#0C0C11] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] text-zinc-400">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#E5B84B]" />
                Campeón Nacional
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-cyan-400" />
                Clasificación Internacional
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-500" />
                Play-Off Permanencia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#C81E37]" />
                Descenso Directo
              </span>
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
              V: 3 pts · VR: 2 pts · DR: 1 pt · D: 0 pts
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
