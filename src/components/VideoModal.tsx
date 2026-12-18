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
      className="fixed inset-0 z-50 bg-black/92 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="w-full max-w-4xl bg-[#050505] border border-white/20 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/15">
          <div className="min-w-0">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D61F2C]">
              VFL / YouTube Oficial
            </p>
            <h3 className="font-display text-xl sm:text-2xl uppercase text-[#F2EFE9] truncate">
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor"
            className="shrink-0 border border-white/20 hover:bg-[#D61F2C] hover:border-[#D61F2C] px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#F2EFE9] transition-colors cursor-pointer"
          >
            Cerrar ×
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

        <div className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-white/15 font-mono-tech text-[11px]">
          <span className="text-zinc-500">
            {video.subtitle || '@LigaFreestyleVenezuela'}
          </span>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="uppercase tracking-[0.16em] text-[#F2EFE9] hover:text-[#D61F2C] transition-colors"
          >
            Ver en YouTube ↗
          </a>
        </div>
      </div>
    </div>
  );
};
