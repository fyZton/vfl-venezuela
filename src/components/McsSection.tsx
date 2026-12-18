import React, { useRef, useState } from 'react';
import { LEGEND_MCS } from '../data/mcs';
import { OFFICIAL_STANDINGS, getStandingByMcId } from '../domain/standings';
import { McProfile } from '../types/vfl';

interface McsSectionProps {
  onSelectMc: (mc: McProfile) => void;
}

export const McsSection: React.FC<McsSectionProps> = ({ onSelectMc }) => {
  const orderedOfficials: McProfile[] = OFFICIAL_STANDINGS.map((s) => s.mc);
  const tabs: Array<{ id: 'oficial' | 'leyenda'; label: string }> = [
    { id: 'oficial', label: `${orderedOfficials.length} MCs Oficiales` },
    { id: 'leyenda', label: 'Invitados y Exhibición' },
  ];

  const [filter, setFilter] = useState<'oficial' | 'leyenda'>('oficial');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const list: McProfile[] = filter === 'oficial' ? orderedOfficials : LEGEND_MCS;

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setFilter(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section id="mcs" className="vfl-dark bg-[#141418] text-white">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Header + Complete WAI-ARIA Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-5 border-b border-white/15 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#ff4d4d]">
              Competidores Temporada 2
            </p>
            <h2 className="mt-1 font-condensed text-4xl sm:text-5xl font-bold uppercase tracking-[0.02em] text-white leading-none">
              ROSTER DE MCS
            </h2>
          </div>

          <div role="tablist" aria-label="Filtro de competidores" className="flex items-center gap-6">
            {tabs.map((tab, idx) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  id={`roster-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="roster-tabpanel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setFilter(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-h-[44px] inline-flex items-center font-condensed text-sm sm:text-base font-semibold uppercase tracking-[0.04em] border-b-[3px] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d20a0a] text-white'
                      : 'border-transparent text-zinc-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Linked Tabpanel with Valid Stretched-Button Cards */}
        <div
          id="roster-tabpanel"
          role="tabpanel"
          aria-labelledby={`roster-tab-${filter}`}
          className={`grid gap-x-5 gap-y-7 ${
            filter === 'oficial'
              ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          }`}
        >
          {list.map((mc) => {
            const standing = getStandingByMcId(mc.id);
            const ptsLabel = standing
              ? `${standing.pts} ${standing.pts === 1 ? 'pt' : 'pts'}`
              : 'Invitado especial';

            return (
              <article key={mc.id} className="group relative flex flex-col bg-[#1b1b21]">
                <div className="relative aspect-[4/3] bg-black overflow-hidden w-full">
                  <img
                    src={mc.photo}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={640}
                    height={480}
                    className={`h-full w-full object-cover ${mc.photoPosition || 'object-center'} brightness-95 contrast-105 transition-transform duration-500 group-hover:scale-[1.06] group-hover:brightness-100`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1b1b21] via-black/25 to-black/35"
                  />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <span className="bg-[#141418]/90 text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5">
                      {mc.stateCode}
                    </span>
                    {mc.isChampion ? (
                      <span className="bg-[#d20a0a] text-white font-condensed text-[10px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5">
                        CAMPEÓN T1
                      </span>
                    ) : standing ? (
                      <span className="bg-[#d20a0a] text-white font-condensed text-[11px] font-bold px-2 py-0.5 tabular-nums">
                        #{standing.officialRank}
                      </span>
                    ) : (
                      <span className="bg-[#d20a0a] text-white font-condensed text-[10px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5">
                        ESTELAR
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-3.5 flex-1 flex flex-col justify-between gap-2 border-t border-white/10">
                  <div>
                    <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.02em] text-white group-hover:text-[#ff4d4d] transition-colors leading-none">
                      <button
                        type="button"
                        onClick={() => onSelectMc(mc)}
                        aria-label={`Abrir ficha de ${mc.name}`}
                        className="text-left cursor-pointer after:absolute after:inset-0"
                      >
                        {mc.name}
                      </button>
                    </h3>
                    <p className="mt-1 text-xs text-zinc-300">
                      {mc.state} · <span className="text-white font-semibold">{ptsLabel}</span>
                    </p>
                  </div>
                  <p className="text-[11px] text-zinc-400 line-clamp-1">{mc.styles.join(' · ')}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
