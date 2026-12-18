import React, { useState } from 'react';

type ThumbVariant = 'hero' | 'card' | 'thumb';

interface YoutubeThumbProps {
  youtubeId: string;
  alt: string;
  variant?: ThumbVariant;
  className?: string;
  loading?: 'lazy' | 'eager';
}

const DIMENSIONS: Record<ThumbVariant, { width: number; height: number; sizes: string }> = {
  hero: { width: 1280, height: 720, sizes: '(max-width: 1024px) 100vw, 856px' },
  card: { width: 640, height: 360, sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px' },
  thumb: { width: 320, height: 180, sizes: '120px' },
};

export const YoutubeThumb: React.FC<YoutubeThumbProps> = ({
  youtubeId,
  alt,
  variant = 'card',
  className = '',
  loading,
}) => {
  const [fallbackId, setFallbackId] = useState<string | null>(null);
  const useFallback = fallbackId === youtubeId;
  const dims = DIMENSIONS[variant];
  const resolvedLoading = loading ?? (variant === 'hero' ? 'eager' : 'lazy');

  const src = useFallback
    ? variant === 'thumb'
      ? `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`
      : `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
    : variant === 'thumb'
      ? `https://i.ytimg.com/vi_webp/${youtubeId}/mqdefault.webp`
      : variant === 'card'
        ? `https://i.ytimg.com/vi_webp/${youtubeId}/sddefault.webp`
        : `https://i.ytimg.com/vi_webp/${youtubeId}/maxresdefault.webp`;

  const srcSet = useFallback
    ? undefined
    : variant === 'thumb'
      ? `https://i.ytimg.com/vi_webp/${youtubeId}/mqdefault.webp 320w`
      : variant === 'card'
        ? `https://i.ytimg.com/vi_webp/${youtubeId}/mqdefault.webp 320w, https://i.ytimg.com/vi_webp/${youtubeId}/sddefault.webp 640w`
        : `https://i.ytimg.com/vi_webp/${youtubeId}/mqdefault.webp 320w, https://i.ytimg.com/vi_webp/${youtubeId}/sddefault.webp 640w, https://i.ytimg.com/vi_webp/${youtubeId}/maxresdefault.webp 1280w`;

  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? dims.sizes : undefined}
      alt={alt}
      width={dims.width}
      height={dims.height}
      loading={resolvedLoading}
      decoding={variant === 'hero' ? 'sync' : 'async'}
      fetchPriority={variant === 'hero' ? 'high' : 'auto'}
      onError={() => {
        if (!useFallback) setFallbackId(youtubeId);
      }}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth <= 120 && !useFallback) {
          setFallbackId(youtubeId);
        }
      }}
      className={className}
    />
  );
};
