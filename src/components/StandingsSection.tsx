import React, { useMemo, useState } from 'react';
import { OFFICIAL_MCS } from '../data/mcs';
import { FormResult, McProfile } from '../types/vfl';

type SortKey = 'pts' | 'ptb' | 'v' | 'mvp';

interface StandingsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

const FORM_COLORS: Record<FormResult, string> = {
  V: 'text-[#F2EFE9]',
  VR: 'text-zinc-300',
  DR: 'text-zinc-500',
  D: 'text-[#D61F2C]',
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

  return (
    <section id="clasificacion" className="border-b border-white/15 bg-[#050505]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {/* Editorial Section Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-2">
              01 — TEMPORADA 02 · TRAS JORNADA 04 (MARACAY)
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase leading-[0.9] text-[#F2EFE9]">
              CLASIFICACIÓN
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-5">
            <div className="flex items-center gap-4 font-mono-tech text-xs uppercase tracking-[0.14em]">
              <span className="text-zinc-600 hidden sm:inline">Orden:</span>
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
                  className={`pb-1 transition-colors cursor-pointer ${
                    sortBy === opt.key
                      ? 'text-[#F2EFE9] border-b-2 border-[#D61F2C] font-bold'
                      : 'text-zinc-500 hover:text-zinc-200 border-b-2 border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setCompactMobile((prev) => !prev)}
              className="md:hidden border border-white/20 px-3 py-1.5 font-mono-tech text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-200"
            >
              {compactMobile ? 'Tabla completa' : 'Vista compacta'}
            </button>
          </div>
        </div>

        {!compactMobile && (
          <p className="md:hidden pt-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500 text-right">
            Desliza horizontalmente ↔
          </p>
        )}

        {/* Swiss Broadsheet Standings Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/15 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                <th className="py-4 pr-3 w-12">Pos</th>
                <th className="py-4 px-2">MC</th>
                <th className="py-4 px-2 text-center text-[#F2EFE9]">PTS</th>
                <th className={`py-4 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>V</th>
                <th className={`py-4 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>VR</th>
                <th className={`py-4 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>DR</th>
                <th className={`py-4 px-2 text-center ${compactMobile ? 'hidden md:table-cell' : ''}`}>D</th>
                <th className="py-4 px-2 text-right">PTB</th>
                <th className={`py-4 px-2 text-center ${compactMobile ? 'hidden sm:table-cell' : ''}`}>MVP</th>
                <th className="py-4 pl-2 text-right hidden lg:table-cell">T02</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {sortedMcs.map((mc, index) => {
                const pos = index + 1;
                const stats = mc.stats!;

                const posStyle =
                  pos === 1
                    ? 'bg-[#F2EFE9] text-[#050505]'
                    : pos <= 3
                      ? 'border border-white/35 text-[#F2EFE9]'
                      : pos >= 9
                        ? 'bg-[#D61F2C] text-white'
                        : pos === 8
                          ? 'border border-[#D61F2C]/60 text-[#D61F2C]'
                          : 'text-zinc-500';

                return (
                  <tr
                    key={mc.id}
                    onClick={() => onSelectMc(mc)}
                    className="group hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 pr-3">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center font-mono-tech text-xs font-bold ${posStyle}`}
                      >
                        {String(pos).padStart(2, '0')}
                      </span>
                    </td>

                    <td className="py-3.5 px-2">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-display text-2xl sm:text-[28px] uppercase text-[#F2EFE9] group-hover:text-[#D61F2C] transition-colors leading-none">
                          {mc.name}
                        </span>
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                          {mc.stateCode}
                        </span>
                        {mc.isChampion && (
                          <span className="font-mono-tech text-[9px] font-bold uppercase tracking-[0.16em] border border-[#F2EFE9]/40 px-1.5 py-0.5 text-[#F2EFE9]">
                            Campeón T1
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-2 text-center font-display text-2xl sm:text-3xl text-[#F2EFE9] tabular-nums">
                      {stats.pts}
                    </td>

                    <td className={`py-3.5 px-2 text-center font-mono-tech text-xs text-zinc-200 ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.v}
                    </td>
                    <td className={`py-3.5 px-2 text-center font-mono-tech text-xs text-zinc-400 ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.vr}
                    </td>
                    <td className={`py-3.5 px-2 text-center font-mono-tech text-xs text-zinc-500 ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.dr}
                    </td>
                    <td className={`py-3.5 px-2 text-center font-mono-tech text-xs text-zinc-500 ${compactMobile ? 'hidden md:table-cell' : ''}`}>
                      {stats.d}
                    </td>

                    <td className="py-3.5 px-2 text-right font-mono-tech text-xs sm:text-sm text-zinc-200">
                      {stats.ptb.toFixed(1)}
                    </td>

                    <td className={`py-3.5 px-2 text-center font-mono-tech text-xs ${compactMobile ? 'hidden sm:table-cell' : ''}`}>
                      {stats.mvp > 0 ? (
                        <span className="text-[#F2EFE9] font-bold">{stats.mvp}</span>
                      ) : (
                        <span className="text-zinc-700">—</span>
                      )}
                    </td>

                    <td className="py-3.5 pl-2 text-right hidden lg:table-cell">
                      <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] font-semibold">
                        {stats.form.map((res, i) => (
                          <span key={i} className={FORM_COLORS[res]}>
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

        {/* Minimal Editorial Key */}
        <div className="pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
            <span>
              <strong className="text-[#F2EFE9]">01</strong> Campeón
            </span>
            <span>
              <strong className="text-zinc-300">02–03</strong> Clasificación Internacional
            </span>
            <span>
              <strong className="text-[#D61F2C]">08</strong> Play-Off
            </span>
            <span>
              <strong className="text-[#D61F2C]">09–10</strong> Descenso
            </span>
          </div>
          <span>V: 3 · VR: 2 · DR: 1 · D: 0</span>
        </div>
      </div>
    </section>
  );
};
