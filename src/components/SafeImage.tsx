import React, { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
  loading,
  decoding,
  fetchPriority,
  width,
  height,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  const isDecorative = alt === '';

  if (failed || !src) {
    return (
      <div
        role={isDecorative ? undefined : 'img'}
        aria-label={isDecorative ? undefined : alt}
        aria-hidden={isDecorative ? true : undefined}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container to-sand-beige/70 text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <Leaf className="w-8 h-8 mb-2 opacity-60 text-light-primary" strokeWidth={1.25} />
        {fallbackLabel && !isDecorative && (
          <span className="font-headline text-body-sm text-light-on-surface/80">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      decoding={decoding ?? (priority ? 'sync' : 'async')}
      fetchPriority={fetchPriority ?? (priority ? 'high' : 'auto')}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
