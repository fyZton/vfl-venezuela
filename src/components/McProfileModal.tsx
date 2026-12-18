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
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Perfil de ${mc.name}`}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#050505] border-t sm:border border-white/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-5 py-3.5 border-b border-white/15 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.18em]">
          <span className="text-zinc-400">
            {mc.rank ? `POSICIÓN #${String(mc.rank).padStart(2, '0')} · ${mc.state}` : `INVITADO · ${mc.state}`}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha"
            className="border border-white/20 hover:bg-[#D61F2C] hover:border-[#D61F2C] px-3 py-1 text-[#F2EFE9] transition-colors cursor-pointer"
          >
            Cerrar ×
          </button>
        </div>

        {/* Cover */}
        <div className="relative aspect-[16/8] bg-black overflow-hidden border-b border-white/15">
          <YoutubeThumb
            youtubeId={mc.accentYoutubeId}
            alt={mc.name}
            className={`h-full w-full object-cover ${mc.thumbPosition || 'object-center'} opacity-60`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              {mc.isChampion && (
                <span className="inline-block bg-[#F2EFE9] text-[#050505] px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-[0.16em] mb-2">
                  Campeón Defensor T1
                </span>
              )}
              <h3 className="font-display text-5xl sm:text-6xl uppercase leading-none text-[#F2EFE9]">
                {mc.name}
              </h3>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-6">
          <p className="text-sm text-zinc-300 leading-relaxed">{mc.bio}</p>

          {mc.stats && (
            <div className="grid grid-cols-4 divide-x divide-white/15 border border-white/15 text-center">
              <div className="py-3">
                <div className="font-display text-3xl text-[#F2EFE9] tabular-nums">{mc.stats.pts}</div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">PTS</div>
              </div>
              <div className="py-3">
                <div className="font-display text-3xl text-[#F2EFE9] tabular-nums">{mc.stats.ptb.toFixed(1)}</div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">PTB</div>
              </div>
              <div className="py-3">
                <div className="font-display text-3xl text-[#F2EFE9] tabular-nums">
                  {mc.stats.v}/{mc.stats.vr}
                </div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">V / VR</div>
              </div>
              <div className="py-3">
                <div className="font-display text-3xl text-[#D61F2C] tabular-nums">{mc.stats.mvp}</div>
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">MVP</div>
              </div>
            </div>
          )}

          {/* Playable Battles */}
          <div>
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500 pb-3 border-b border-white/15">
              Archivo de Batallas ({mcBattles.length})
            </h4>

            <div className="divide-y divide-white/10">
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
                  className="w-full py-3.5 flex items-center justify-between gap-4 text-left hover:bg-white/[0.04] transition-colors cursor-pointer group"
                >
                  <div className="min-w-0">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      {battle.jornadaId.toUpperCase()} · {battle.views} views · {battle.duration}
                    </span>
                    <p className="font-display text-2xl uppercase text-[#F2EFE9] group-hover:text-[#D61F2C] transition-colors truncate">
                      {battle.mcA} <span className="text-zinc-600">vs</span> {battle.mcB}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono-tech text-xs font-bold uppercase tracking-[0.14em] text-zinc-400 group-hover:text-[#F2EFE9]">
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
