import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface ShikImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ShikImage: React.FC<ShikImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'ШИК Акустика',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#131B29] via-[#0F172A] to-[#0B0F17] text-[#8E9BAE] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="w-8 h-8 mb-2 text-[#38BDF8]/70" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
