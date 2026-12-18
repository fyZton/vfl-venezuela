import React, { useMemo, useRef } from 'react';
import {
  LATEST_COMPLETED_JORNADA,
  getBattleOutcomeForMc,
  getBattlesForMc,
  getJornadaLabel,
  getStandingByMcId,
} from '../domain/standings';
import { useModalA11y } from '../hooks/useModalA11y';
import { ActiveVideoState, FORM_BADGE_CLASS, FORM_LABELS, McProfile } from '../types/vfl';
import { YoutubeThumb } from './YoutubeThumb';

interface McProfileModalProps {
  mc: McProfile | null;
  isTopMost?: boolean;
  onClose: () => void;
  onPlayVideo: (video: ActiveVideoState) => void;
}

export const McProfileModal: React.FC<McProfileModalProps> = ({
  mc,
  isTopMost = true,
  onClose,
  onPlayVideo,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalA11y(Boolean(mc), onClose, dialogRef, isTopMost);

  const mcBattles = useMemo(() => (mc ? getBattlesForMc(mc.id) : []), [mc]);
  const standing = useMemo(() => (mc ? getStandingByMcId(mc.id) : undefined), [mc]);

  if (!mc) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mc-modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#ffffff] text-[#191919] shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Header */}
        <div className="vfl-dark bg-[#141418] text-white px-5 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#ff4d4d]">
              {standing
                ? `Posición #${standing.officialRank} · ${mc.state}`
                : `Invitado Estelar · ${mc.state}`}
            </span>
            <h2
              id="mc-modal-title"
              className="font-condensed text-3xl sm:text-4xl font-bold uppercase leading-none mt-0.5 truncate"
            >
              {mc.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha de MC"
            className="shrink-0 min-h-[44px] min-w-[44px] bg-white/12 hover:bg-[#d20a0a] px-4 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
          >
            Cerrar <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Focused Stage Banner */}
        <div className="relative aspect-[16/8] bg-black overflow-hidden">
          <YoutubeThumb
            youtubeId={mc.accentYoutubeId}
            alt=""
            variant="card"
            className={`h-full w-full object-cover ${mc.thumbPosition || 'object-center'} scale-[1.08]`}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
          {mc.isChampion && (
            <span className="absolute top-3 left-3 bg-[#d20a0a] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-2.5 py-1">
              Campeón Defensor Temporada 1
            </span>
          )}
          <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-semibold text-white">
            {mc.tagline}
          </p>
        </div>

        {/* Details, Styles, Stats, Form & Playable Battles */}
        <div className="p-5 sm:p-6 space-y-6">
          <div className="space-y-3">
            <p className="text-sm text-[#404040] leading-relaxed">{mc.bio}</p>
            <div className="flex flex-wrap gap-2">
              {mc.styles.map((style) => (
                <span
                  key={style}
                  className="bg-[#f3f3f5] border border-[#d4d4d8] px-2.5 py-1 font-condensed text-xs font-semibold uppercase tracking-[0.05em] text-[#191919]"
                >
                  {style}
                </span>
              ))}
            </div>
          </div>

          {standing && (
            <div className="space-y-3">
              <div className="grid grid-cols-5 divide-x divide-[#e5e5e5] border-y border-[#e5e5e5] py-3.5 text-center">
                <div>
                  <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                    {standing.pj}
                  </div>
                  <div className="text-[11px] font-semibold uppercase text-[#595959]">
                    <abbr title="Batallas jugadas" className="no-underline">PJ</abbr>
                  </div>
                </div>
                <div>
                  <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                    {standing.pts}
                  </div>
                  <div className="text-[11px] font-semibold uppercase text-[#595959]">
                    <abbr title="Puntos totales" className="no-underline">PTS</abbr>
                  </div>
                </div>
                <div>
                  <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                    {standing.ptb.toFixed(1)}
                  </div>
                  <div className="text-[11px] font-semibold uppercase text-[#595959]">
                    <abbr title="Puntos de Batalla" className="no-underline">PTB</abbr>
                  </div>
                </div>
                <div>
                  <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                    {standing.v + standing.vr}-{standing.dr + standing.d}
                  </div>
                  <div className="text-[11px] font-semibold uppercase text-[#595959]">
                    <abbr title="Ganadas - Perdidas" className="no-underline">G-P</abbr>
                  </div>
                </div>
                <div>
                  <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#b30808] tabular-nums">
                    {standing.mvp}
                  </div>
                  <div className="text-[11px] font-semibold uppercase text-[#595959]">
                    <abbr title="Veces MVP de la jornada" className="no-underline">MVP</abbr>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.05em] text-[#595959]">
                  Racha Temporada 2 (J01 → J{LATEST_COMPLETED_JORNADA.number})
                </span>
                <div className="inline-flex items-center gap-1.5">
                  {standing.form.map((res, i) => (
                    <abbr
                      key={i}
                      title={FORM_LABELS[res]}
                      className={`no-underline inline-flex h-6 min-w-[28px] items-center justify-center px-1.5 border text-xs font-semibold ${FORM_BADGE_CLASS[res]}`}
                    >
                      {res}
                    </abbr>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div>
            <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.03em] text-[#191919] pb-2 border-b border-[#e5e5e5]">
              Batallas en la VFL ({mcBattles.length})
            </h3>

            <div className="divide-y divide-[#e5e5e5]">
              {mcBattles.map((battle) => {
                const outcome = getBattleOutcomeForMc(battle, mc.id);
                return (
                  <button
                    key={battle.id}
                    type="button"
                    onClick={() =>
                      onPlayVideo({
                        youtubeId: battle.youtubeId,
                        title: battle.title,
                        subtitle: `${getJornadaLabel(battle.jornadaId)} · ${battle.views} visualizaciones · ${battle.duration}`,
                        battle,
                      })
                    }
                    className="w-full min-h-[60px] py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#f5f5f5] transition-colors cursor-pointer group"
                  >
                    <span className="min-w-0 block">
                      <span className="flex items-center gap-2">
                        <span className="font-condensed text-xl font-bold uppercase text-[#191919] group-hover:text-[#d20a0a] transition-colors truncate">
                          {battle.mcA} vs. {battle.mcB}
                        </span>
                        {outcome && (
                          <span
                            title={FORM_LABELS[outcome]}
                            className={`shrink-0 inline-flex h-5 min-w-[24px] items-center justify-center px-1 border text-[10px] font-semibold ${FORM_BADGE_CLASS[outcome]}`}
                          >
                            {outcome}
                          </span>
                        )}
                      </span>
                      <span className="block text-xs text-[#595959] mt-0.5">
                        {getJornadaLabel(battle.jornadaId)} · {battle.views} vistas · {battle.duration}
                      </span>
                    </span>
                    <span className="shrink-0 font-condensed text-xs font-bold uppercase tracking-[0.06em] text-[#b30808]">
                      <span aria-hidden="true">▶ </span>Ver
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
