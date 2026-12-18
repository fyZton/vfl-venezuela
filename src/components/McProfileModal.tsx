import React, { useMemo, useRef } from 'react';
import { VFL_LINKS } from '../data/jornadas';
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

  const { featuredBattle, otherBattles } = useMemo(() => {
    if (!mc || mcBattles.length === 0) return { featuredBattle: null, otherBattles: [] };
    const found =
      mcBattles.find((b) => b.id === mc.featuredBattleId) ??
      [...mcBattles].sort((a, b) => b.viewsCount - a.viewsCount)[0];
    return {
      featuredBattle: found,
      otherBattles: mcBattles.filter((b) => b.id !== found.id),
    };
  }, [mc, mcBattles]);

  if (!mc) return null;

  const featuredOutcome = featuredBattle ? getBattleOutcomeForMc(featuredBattle, mc.id) : null;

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
        className="w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#ffffff] text-[#191919] shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Broadcast Header */}
        <div className="vfl-dark sticky top-0 z-20 bg-[#141418] text-white px-5 py-4 flex items-center justify-between gap-4 border-b border-white/10">
          <div className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-[0.06em] text-[#ff4d4d]">
              {standing
                ? `Posición #${standing.officialRank} · ${mc.hometown}`
                : `Invitado Estelar · ${mc.hometown}`}
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 mt-0.5">
              <h2
                id="mc-modal-title"
                className="font-condensed text-3xl sm:text-4xl font-bold uppercase leading-none"
              >
                {mc.name}
              </h2>
              {mc.realName && (
                <span className="text-xs sm:text-sm font-medium text-zinc-300">
                  {mc.realName}
                </span>
              )}
            </div>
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

        {/* Original VFL Stage Photo */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-[#0e0e11] overflow-hidden">
          <img
            src={mc.photo}
            alt={`Foto oficial de ${mc.name} en tarima de la Liga Freestyle Venezuela`}
            width={640}
            height={480}
            decoding="async"
            className={`h-full w-full object-cover ${mc.photoPosition || 'object-center'}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25"
          />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="bg-[#141418]/90 text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.07em] px-2.5 py-1">
              Tarima Oficial VFL
            </span>
            {mc.isChampion && (
              <span className="bg-[#d20a0a] text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-1">
                Campeón Defensor T1
              </span>
            )}
          </div>
          <p className="absolute bottom-3 left-4 right-4 text-xs sm:text-sm font-semibold text-white drop-shadow-sm">
            {mc.tagline}
          </p>
        </div>

        {/* Dossier Body: Origin + Socials + Editorial Bio + Stats + Featured Battle + Archive */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Origin & Verified Socials Bar */}
          <div className="bg-[#f6f6f8] border border-[#e5e5e5] p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-semibold uppercase tracking-[0.06em] text-[#595959]">
                  Procedencia:{' '}
                </span>
                <span className="font-bold text-[#191919]">{mc.hometown}</span>
              </div>
              <span className="bg-[#191919] text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2 py-0.5">
                {mc.stateCode} · Venezuela
              </span>
            </div>

            {mc.highlights && mc.highlights.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {mc.highlights.map((item) => (
                  <span
                    key={item}
                    className="bg-white border border-[#d4d4d8] px-2.5 py-0.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.05em] text-[#b30808]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              {mc.socials.instagramUrl && mc.socials.instagramHandle ? (
                <a
                  href={mc.socials.instagramUrl}
                  target="_blank"
                  rel="noopener"
                  className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#d20a0a] text-white px-4 font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.05em] transition-colors"
                >
                  <span>Instagram · {mc.socials.instagramHandle}</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (abre en nueva pestaña)</span>
                </a>
              ) : (
                <a
                  href={VFL_LINKS.instagram}
                  target="_blank"
                  rel="noopener"
                  className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#141418] hover:bg-[#d20a0a] text-white px-4 font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.05em] transition-colors"
                >
                  <span>IG Oficial VFL · @ligafreestylevenezuela</span>
                  <span aria-hidden="true">↗</span>
                  <span className="sr-only"> (abre en nueva pestaña)</span>
                </a>
              )}

              <a
                href={mc.socials.youtubeUrl}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] flex-1 sm:flex-none inline-flex items-center justify-center gap-2 border border-[#191919] bg-white hover:bg-[#191919] hover:text-white text-[#191919] px-4 font-condensed text-xs sm:text-sm font-semibold uppercase tracking-[0.05em] transition-colors"
              >
                <span>YouTube VFL · {mc.name}</span>
                <span aria-hidden="true">↗</span>
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
            </div>
          </div>

          {/* Editorial Bio & Styles */}
          <div className="space-y-3">
            <h3 className="font-condensed text-base font-bold uppercase tracking-[0.04em] text-[#191919]">
              Sobre {mc.name}
            </h3>
            <p className="text-sm text-[#36363c] leading-relaxed">{mc.bio}</p>
            <div className="flex flex-wrap gap-2 pt-0.5">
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

          {/* Official Season 2 Stats & Form */}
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

              <div className="flex flex-wrap items-center justify-between gap-3">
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

          {/* Featured / Best Playable Battle */}
          {featuredBattle && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#e5e5e5]">
                <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.03em] text-[#191919]">
                  Batalla Destacada
                </h3>
                <span className="text-xs font-semibold text-[#b30808] uppercase tracking-[0.04em]">
                  {getJornadaLabel(featuredBattle.jornadaId)} · {featuredBattle.views} vistas
                </span>
              </div>

              <article className="group relative bg-[#141418] text-white overflow-hidden">
                <div className="relative aspect-video bg-black overflow-hidden">
                  <YoutubeThumb
                    youtubeId={featuredBattle.youtubeId}
                    alt=""
                    variant="card"
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#141418] via-black/25 to-black/20"
                  />
                  <span className="absolute top-3 left-3 bg-[#d20a0a] text-white font-condensed text-[11px] font-semibold uppercase tracking-[0.06em] px-2.5 py-0.5">
                    Recomendada
                  </span>
                  <span className="absolute top-3 right-3 bg-black/80 text-white text-xs font-semibold px-2 py-0.5 tabular-nums">
                    {featuredBattle.duration}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="inline-flex items-center gap-2 bg-[#d20a0a] group-hover:bg-[#b30808] text-white font-condensed text-sm font-bold uppercase tracking-[0.08em] px-5 py-2.5 shadow-lg transition-colors">
                      ▶ Reproducir batalla
                    </span>
                  </span>
                </div>

                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="font-condensed text-2xl font-bold uppercase leading-none text-white group-hover:text-[#ff4d4d] transition-colors">
                      <button
                        type="button"
                        onClick={() =>
                          onPlayVideo({
                            youtubeId: featuredBattle.youtubeId,
                            title: featuredBattle.title,
                            subtitle: `${getJornadaLabel(featuredBattle.jornadaId)} · ${featuredBattle.views} visualizaciones · ${featuredBattle.duration}`,
                            battle: featuredBattle,
                          })
                        }
                        className="text-left cursor-pointer after:absolute after:inset-0"
                      >
                        {featuredBattle.mcA} vs. {featuredBattle.mcB}
                      </button>
                    </h4>
                    <p className="mt-1 text-xs text-zinc-300">
                      {featuredBattle.note ||
                        `${getJornadaLabel(featuredBattle.jornadaId)} · ${featuredBattle.views} visualizaciones`}
                    </p>
                  </div>
                  {featuredOutcome && (
                    <span
                      title={FORM_LABELS[featuredOutcome]}
                      className={`shrink-0 inline-flex h-6 min-w-[28px] items-center justify-center px-1.5 border text-xs font-semibold ${FORM_BADGE_CLASS[featuredOutcome]}`}
                    >
                      {featuredOutcome}
                    </span>
                  )}
                </div>
              </article>
            </div>
          )}

          {/* Remaining Battles List */}
          {otherBattles.length > 0 && (
            <div>
              <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.03em] text-[#191919] pb-2 border-b border-[#e5e5e5]">
                Más Batallas en la VFL ({otherBattles.length})
              </h3>

              <div className="divide-y divide-[#e5e5e5]">
                {otherBattles.map((battle) => {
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
          )}
        </div>
      </div>
    </div>
  );
};
