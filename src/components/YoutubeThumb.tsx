import React, { useState } from 'react';

type ThumbVariant = 'hero' | 'card' | 'thumb';

interface YoutubeThumbProps {
  youtubeId: string;
  alt: string;
  variant?: ThumbVariant;
  className?: string;
  loading?: 'lazy' | 'eager';
}

function getThumbUrl(youtubeId: string, variant: ThumbVariant, fallback: boolean): string {
  if (variant === 'thumb') {
    return fallback
      ? `https://i.ytimg.com/vi/${youtubeId}/mqdefault.jpg`
      : `https://i.ytimg.com/vi_webp/${youtubeId}/mqdefault.webp`;
  }
  if (variant === 'card') {
    return fallback
      ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
      : `https://i.ytimg.com/vi_webp/${youtubeId}/sddefault.webp`;
  }
  return fallback
    ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
    : `https://i.ytimg.com/vi_webp/${youtubeId}/maxresdefault.webp`;
}

const DIMENSIONS: Record<ThumbVariant, { width: number; height: number }> = {
  hero: { width: 1280, height: 720 },
  card: { width: 640, height: 360 },
  thumb: { width: 320, height: 180 },
};

export const YoutubeThumb: React.FC<YoutubeThumbProps> = ({
  youtubeId,
  alt,
  variant = 'card',
  className = '',
  loading,
}) => {
  // Track which youtubeId needed fallback so switching youtubeId resets immediately on render
  const [fallbackId, setFallbackId] = useState<string | null>(null);
  const useFallback = fallbackId === youtubeId;
  const src = getThumbUrl(youtubeId, variant, useFallback);
  const dims = DIMENSIONS[variant];
  const resolvedLoading = loading ?? (variant === 'hero' ? 'eager' : 'lazy');

  return (
    <img
      src={src}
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
        // YouTube serves a 120x90 grey placeholder when maxres/sddefault does not exist
        if (e.currentTarget.naturalWidth <= 120 && !useFallback) {
          setFallbackId(youtubeId);
        }
      }}
      className={className}
    />
  );
};
