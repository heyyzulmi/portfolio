import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

export function ResilientImage({ src, alt, title, className = '' }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141414] via-[#0F0F10] to-[#1E1E1E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="mb-3 h-7 w-7 text-[#EC5B2B]/70 stroke-[1.5]" aria-hidden="true" />
        <span className="font-display text-sm font-bold tracking-[-0.02em] text-[#EEEEEE]">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
