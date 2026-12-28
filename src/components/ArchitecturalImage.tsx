import { useState, CSSProperties } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  loading?: 'eager' | 'lazy';
  fallbackLabel?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = '',
  style,
  loading = 'eager',
  fallbackLabel = 'ELQAVERE',
}: ArchitecturalImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#23262B] via-[#17181A] to-[#0D0D0C] text-[#C9B28B]/80 ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <Building2 className="h-8 w-8 stroke-[1.25]" />
        <span className="mt-3 font-wide text-xs tracking-[0.25em] uppercase text-[#F5F2EB]/60">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
