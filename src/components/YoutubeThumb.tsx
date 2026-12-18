import React, { useState } from 'react';

interface YoutubeThumbProps {
  youtubeId: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const YoutubeThumb: React.FC<YoutubeThumbProps> = ({
  youtubeId,
  alt,
  className = '',
  loading = 'lazy',
}) => {
  const [src, setSrc] = useState(`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`);

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => {
        if (!src.includes('hqdefault.jpg')) {
          setSrc(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
        }
      }}
      onLoad={(e) => {
        // YouTube returns a 120x90 grey placeholder when maxresdefault doesn't exist
        const img = e.currentTarget;
        if (img.naturalWidth <= 120 && !src.includes('hqdefault.jpg')) {
          setSrc(`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`);
        }
      }}
      className={className}
    />
  );
};
