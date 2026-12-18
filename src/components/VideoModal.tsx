import React, { useRef } from 'react';
import { VFL_LINKS } from '../data/jornadas';
import { useModalA11y } from '../hooks/useModalA11y';
import { ActiveVideoState, Battle } from '../types/vfl';
import { YoutubeThumb } from './YoutubeThumb';

interface VideoModalProps {
  video: ActiveVideoState | null;
  nextBattle?: Battle | null;
  onSelectNext?: (battle: Battle) => void;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  video,
  nextBattle,
  onSelectNext,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalA11y(Boolean(video), onClose, dialogRef);

  if (!video) return null;

  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}`;
  const whatsappText = encodeURIComponent(
    `Mira "${video.title}" de la Liga Freestyle Venezuela (VFL): ${watchUrl} · Tabla y jornadas: ${VFL_LINKS.site}`
  );

  return (
    <div
      className="vfl-dark fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-4xl bg-[#141418] text-white overflow-hidden shadow-2xl outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/10">
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#ff4d4d]">
              Liga Freestyle Venezuela · YouTube Oficial
            </span>
            <h2
              id="video-modal-title"
              className="font-condensed text-xl sm:text-2xl font-bold uppercase text-white truncate"
            >
              {video.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor"
            className="shrink-0 min-h-[44px] min-w-[44px] bg-white/12 hover:bg-[#d20a0a] px-4 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
          >
            Cerrar <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* 16:9 Privacy-Enhanced YouTube Embed with Cached Card Poster Backdrop */}
        <div className="relative aspect-video bg-black">
          <YoutubeThumb
            youtubeId={video.youtubeId}
            alt=""
            variant="card"
            className="absolute inset-0 h-full w-full object-cover opacity-35 pointer-events-none"
          />
          <iframe
            key={video.youtubeId}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="relative z-10 h-full w-full"
          />
        </div>

        {/* Retention & Viral Sharing Bar (>=44px Hitboxes + Consistent External Link SR Labels) */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#0e0e11] border-t border-white/10 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <span className="text-zinc-300">
              {video.subtitle || '@LigaFreestyleVenezuela'}
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://wa.me/?text=${whatsappText}`}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] inline-flex items-center px-3.5 bg-white/10 hover:bg-emerald-700 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors"
              >
                Compartir WhatsApp
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
              <a
                href={VFL_LINKS.youtubeSubscribe}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] inline-flex items-center px-3.5 bg-[#d20a0a] hover:bg-[#b30808] font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors"
              >
                Suscribirme YT
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
              <a
                href={watchUrl}
                target="_blank"
                rel="noopener"
                className="min-h-[44px] inline-flex items-center px-2.5 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-zinc-200 hover:text-white transition-colors"
              >
                Ver en YouTube <span aria-hidden="true" className="ml-1">→</span>
                <span className="sr-only"> (abre en nueva pestaña)</span>
              </a>
            </div>
          </div>

          {nextBattle && onSelectNext && (
            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                  Siguiente batalla
                </span>
                <span className="block font-condensed text-base font-bold uppercase text-white truncate">
                  {nextBattle.mcA} vs. {nextBattle.mcB} ({nextBattle.duration})
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectNext(nextBattle)}
                className="shrink-0 min-h-[44px] bg-white hover:bg-[#d20a0a] text-[#141418] hover:text-white font-condensed text-xs font-bold uppercase tracking-[0.06em] px-4 transition-colors cursor-pointer"
              >
                <span aria-hidden="true">▶ </span>Siguiente
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
