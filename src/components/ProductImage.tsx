import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
}

export function ProductImage({ src, alt, label, className = '' }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAE3D2] text-[#464F3E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full border border-[#B5C0A8] flex items-center justify-center mb-3 bg-[#F4F0E6]">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M8 14l3-3 3 3 3-2 3 2" />
          </svg>
        </div>
        <span className="text-sm font-bold text-[#23291E]">{label}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="eager"
    />
  );
}
