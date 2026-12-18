import React, { useEffect } from 'react';

interface VideoModalProps {
  video: { youtubeId: string; title: string; subtitle?: string } | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/88 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="w-full max-w-4xl bg-[#141418] text-white overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10">
          <div className="min-w-0">
            <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#d20a0a]">
              Liga Freestyle Venezuela · YouTube Oficial
            </span>
            <h3 className="font-condensed text-xl sm:text-2xl font-bold uppercase text-white truncate">
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor"
            className="shrink-0 bg-white/10 hover:bg-[#d20a0a] px-3.5 py-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors cursor-pointer"
          >
            Cerrar ✕
          </button>
        </div>

        <div className="relative aspect-video bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>

        <div className="px-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0e0e11] text-xs">
          <span className="text-zinc-400">
            {video.subtitle || '@LigaFreestyleVenezuela'}
          </span>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="font-condensed font-semibold uppercase tracking-[0.06em] text-white hover:text-[#d20a0a] transition-colors"
          >
            Abrir en YouTube →
          </a>
        </div>
      </div>
    </div>
  );
};
