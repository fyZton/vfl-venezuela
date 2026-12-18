import React, { useEffect } from 'react';
import { X, ExternalLink, Radio } from 'lucide-react';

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
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="w-full max-w-4xl bg-[#0E0E14] border border-white/15 shadow-[0_25px_90px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/10 bg-[#13131B]">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#E5B84B]">
              <Radio className="h-3 w-3 text-[#C81E37]" />
              VFL Broadcast · YouTube Oficial
            </div>
            <h3 className="font-[var(--font-display)] text-lg sm:text-xl font-black uppercase text-white truncate">
              {video.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar reproductor"
            className="h-9 w-9 shrink-0 rounded-md bg-white/5 hover:bg-[#C81E37] border border-white/10 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Responsive 16:9 YouTube Player */}
        <div className="relative aspect-video bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>

        {/* Bottom Info */}
        <div className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#0B0B10]">
          <span className="text-xs text-zinc-400">
            {video.subtitle || 'Liga Freestyle Venezuela · @LigaFreestyleVenezuela'}
          </span>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#E5B84B] hover:text-white transition-colors"
          >
            Abrir en YouTube
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
