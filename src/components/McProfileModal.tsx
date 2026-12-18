import React, { useEffect, useMemo } from 'react';
import { X, Crown, MapPin, Play, Eye, Trophy } from 'lucide-react';
import { McProfile } from '../types/vfl';
import { ALL_BATTLES, EXHIBITION_BATTLES, getYoutubeThumb } from '../data/jornadas';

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
      if (
        b.mcA.toLowerCase() === normalized ||
        b.mcB.toLowerCase() === normalized
      ) {
        unique.set(b.youtubeId, b);
      }
    });
    return Array.from(unique.values());
  }, [mc]);

  if (!mc) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Perfil de ${mc.name}`}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0F0F15] border-t sm:border border-white/15 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Hero */}
        <div className="relative h-44 sm:h-52 overflow-hidden bg-black">
          <img
            src={getYoutubeThumb(mc.accentYoutubeId, 'hqdefault')}
            alt={mc.name}
            className="h-full w-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F15] via-[#0F0F15]/60 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha"
            className="absolute top-3.5 right-3.5 h-9 w-9 rounded-md bg-black/70 hover:bg-[#C81E37] border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="bg-black/75 border border-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-zinc-200 inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[#C81E37]" />
                  {mc.state}
                </span>
                {mc.isChampion && (
                  <span className="bg-[#E5B84B] text-[#09090B] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] inline-flex items-center gap-1">
                    <Crown className="h-3 w-3" />
                    Campeón T1
                  </span>
                )}
              </div>
              <h3 className="font-[var(--font-display)] text-4xl sm:text-5xl font-black uppercase tracking-wide text-white leading-none">
                {mc.name}
              </h3>
            </div>

            {mc.rank && (
              <div className="text-right shrink-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-zinc-400">
                  Ranking T2
                </span>
                <span className="font-[var(--font-display)] text-4xl font-black text-[#E5B84B] tabular-nums leading-none">
                  #{mc.rank}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-6">
          <div className="space-y-3">
            <p className="text-sm text-zinc-300 leading-relaxed">{mc.bio}</p>
            <div className="flex flex-wrap gap-1.5">
              {mc.styles.map((tag) => (
                <span
                  key={tag}
                  className="bg-white/[0.06] border border-white/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-zinc-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Stats Bar */}
          {mc.stats && (
            <div className="grid grid-cols-4 gap-2.5 bg-[#15151E] border border-white/10 p-3.5 text-center">
              <div>
                <div className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-white tabular-nums">
                  {mc.stats.pts}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Puntos</div>
              </div>
              <div>
                <div className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-[#E5B84B] tabular-nums">
                  {mc.stats.ptb.toFixed(1)}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">PTB</div>
              </div>
              <div>
                <div className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-emerald-400 tabular-nums">
                  {mc.stats.v}/{mc.stats.vr}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">V / VR</div>
              </div>
              <div>
                <div className="font-[var(--font-display)] text-2xl sm:text-3xl font-black text-cyan-300 tabular-nums">
                  {mc.stats.mvp}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">MVPs</div>
              </div>
            </div>
          )}

          {/* Real YouTube Battles of this MC */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E5B84B]">
                <Trophy className="h-3.5 w-3.5 text-[#C81E37]" />
                Batallas en VFL ({mcBattles.length})
              </h4>
            </div>

            <div className="space-y-2.5">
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
                  className="w-full group flex items-center gap-3.5 p-2.5 bg-[#14141D] hover:bg-[#1B1B26] border border-white/10 hover:border-[#C81E37]/50 text-left transition-colors cursor-pointer"
                >
                  <div className="relative w-24 sm:w-28 aspect-video shrink-0 overflow-hidden bg-black">
                    <img
                      src={getYoutubeThumb(battle.youtubeId, 'mqdefault')}
                      alt={battle.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                      <Play className="h-5 w-5 fill-white text-white" />
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-[var(--font-display)] text-lg font-black uppercase text-white group-hover:text-[#E5B84B] transition-colors truncate">
                      {battle.mcA} <span className="text-[#C81E37]">VS</span> {battle.mcB}
                    </p>
                    <div className="flex items-center gap-3 text-[11px] text-zinc-400 mt-0.5">
                      <span className="uppercase font-bold text-zinc-500">
                        {battle.jornadaId.toUpperCase()}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Eye className="h-3 w-3 text-[#E5B84B]" />
                        {battle.views}
                      </span>
                      <span className="tabular-nums">{battle.duration}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
