import React, { useEffect, useMemo } from 'react';
import { McProfile } from '../types/vfl';
import { ALL_BATTLES, EXHIBITION_BATTLES } from '../data/jornadas';
import { YoutubeThumb } from './YoutubeThumb';

interface McProfileModalProps {
  mc: McProfile | null;
  onClose: () => void;
  onPlayVideo: (video: { youtubeId: string; title: string; subtitle?: string }) => void;
}

export const McProfileModal: React.FC<McProfileModalProps> = ({ mc, onClose, onPlayVideo }) => {
  useEffect(() => {
    if (!mc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mc, onClose]);

  const mcBattles = useMemo(() => {
    if (!mc) return [];
    const normalized = mc.name.toLowerCase();
    const unique = new Map<string, (typeof ALL_BATTLES)[number]>();
    [...ALL_BATTLES, ...EXHIBITION_BATTLES].forEach((b) => {
      if (b.mcA.toLowerCase() === normalized || b.mcB.toLowerCase() === normalized) {
        unique.set(b.youtubeId, b);
      }
    });
    return Array.from(unique.values());
  }, [mc]);

  if (!mc) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/85 flex items-end sm:items-center justify-center p-0 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Perfil de ${mc.name}`}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#ffffff] text-[#191919] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Dark Header */}
        <div className="bg-[#141418] text-white px-5 py-4 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#d20a0a]">
              {mc.rank ? `Posición #${mc.rank} · ${mc.state}` : `Invitado · ${mc.state}`}
            </span>
            <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase leading-none mt-0.5">
              {mc.name}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha"
            className="bg-white/10 hover:bg-[#d20a0a] px-3.5 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
          >
            Cerrar ✕
          </button>
        </div>

        {/* Photo Banner */}
        <div className="relative aspect-[16/8] bg-black overflow-hidden">
          <YoutubeThumb
            youtubeId={mc.accentYoutubeId}
            alt={mc.name}
            className={`h-full w-full object-cover ${mc.thumbPosition || 'object-center'}`}
          />
          {mc.isChampion && (
            <span className="absolute top-3 left-3 bg-[#d20a0a] text-white font-condensed text-xs font-semibold uppercase tracking-[0.06em] px-2.5 py-1">
              Campeón Defensor Temporada 1
            </span>
          )}
        </div>

        {/* Details & Battles */}
        <div className="p-5 sm:p-6 space-y-6">
          <p className="text-sm text-[#404040] leading-relaxed">{mc.bio}</p>

          {mc.stats && (
            <div className="grid grid-cols-4 divide-x divide-[#e5e5e5] border-y border-[#e5e5e5] py-3.5 text-center">
              <div>
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                  {mc.stats.pts}
                </div>
                <div className="text-[11px] font-semibold uppercase text-[#737373]">PTS</div>
              </div>
              <div>
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                  {mc.stats.ptb.toFixed(1)}
                </div>
                <div className="text-[11px] font-semibold uppercase text-[#737373]">PTB</div>
              </div>
              <div>
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#191919] tabular-nums">
                  {mc.stats.v}/{mc.stats.vr}
                </div>
                <div className="text-[11px] font-semibold uppercase text-[#737373]">V / VR</div>
              </div>
              <div>
                <div className="font-condensed text-2xl sm:text-3xl font-bold text-[#d20a0a] tabular-nums">
                  {mc.stats.mvp}
                </div>
                <div className="text-[11px] font-semibold uppercase text-[#737373]">MVP</div>
              </div>
            </div>
          )}

          <div>
            <h4 className="font-condensed text-lg font-bold uppercase tracking-[0.03em] text-[#191919] pb-2 border-b border-[#e5e5e5]">
              Batallas en la VFL ({mcBattles.length})
            </h4>

            <div className="divide-y divide-[#e5e5e5]">
              {mcBattles.map((battle) => (
                <button
                  key={battle.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onPlayVideo({
                      youtubeId: battle.youtubeId,
                      title: battle.title,
                      subtitle: `${battle.views} visualizaciones · ${battle.duration}`,
                    });
                  }}
                  className="w-full py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#f5f5f5] transition-colors cursor-pointer group"
                >
                  <div className="min-w-0">
                    <p className="font-condensed text-xl font-bold uppercase text-[#191919] group-hover:text-[#d20a0a] transition-colors truncate">
                      {battle.mcA} vs. {battle.mcB}
                    </p>
                    <p className="text-xs text-[#737373]">
                      {battle.jornadaId.toUpperCase()} · {battle.views} vistas · {battle.duration}
                    </p>
                  </div>
                  <span className="shrink-0 font-condensed text-xs font-bold uppercase tracking-[0.06em] text-[#d20a0a]">
                    ▶ Ver
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
