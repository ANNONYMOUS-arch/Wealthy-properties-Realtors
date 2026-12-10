import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  illustrativeLabel?: string;
}

export function ArchitecturalImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Architectural Visual',
  illustrativeLabel,
}: ArchitecturalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[200px] bg-gradient-to-br from-[#0B1B34] via-[#13294B] to-[#1E242B] flex flex-col items-center justify-center p-6 text-center text-white"
      >
        <Building2 className="w-8 h-8 text-[#C69736] mb-3" strokeWidth={1.5} />
        <span className="font-editorial text-lg font-semibold tracking-wide text-white/95">
          {fallbackTitle}
        </span>
        {illustrativeLabel && (
          <span className="mt-1 text-xs text-white/65">{illustrativeLabel}</span>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#0B1B34]">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={className}
      />
      {illustrativeLabel && (
        <span className="pointer-events-none absolute bottom-2.5 left-2.5 bg-[#0B1B34]/80 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium tracking-wide text-white/90">
          {illustrativeLabel}
        </span>
      )}
    </div>
  );
}
