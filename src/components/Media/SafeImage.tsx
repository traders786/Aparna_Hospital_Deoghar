import React, { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FEF7F7] via-[#FDE8EA] to-[#FAD5D9] text-[#C41E2E] p-6 text-center"
      >
        <Activity className="w-8 h-8 opacity-80" aria-hidden="true" />
        <span className="text-xs font-semibold text-[#2B2A2E] max-w-[220px]">{alt}</span>
      </div>
    );
  }

  const portraitPositionClass = src.includes('dr-vijay-kumar')
    ? 'object-[50%_35%]'
    : src.includes('dr-bina-kumari')
      ? 'object-[50%_8%]'
      : '';

  const resolvedClassName = portraitPositionClass
    ? `${className.replace(/\bobject-(?:top|center|bottom|left|right)\b/g, '').trim()} ${portraitPositionClass}`
    : className;

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={resolvedClassName}
    />
  );
};
