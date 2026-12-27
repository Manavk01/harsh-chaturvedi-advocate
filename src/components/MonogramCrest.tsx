import React from 'react';

interface MonogramCrestProps {
  className?: string;
}

export const MonogramCrest: React.FC<MonogramCrestProps> = ({ className = 'w-11 h-11' }) => {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke="#C8A253" strokeWidth="1.25" strokeOpacity="0.65" />
      <circle cx="32" cy="32" r="25.5" stroke="#C8A253" strokeWidth="0.75" strokeOpacity="0.3" />
      {/* Subtle Scales Beam at top */}
      <path
        d="M21 18.5H43M32 14V20.5"
        stroke="#E5C882"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="32" cy="14" r="1.4" fill="#E5C882" />
      {/* Editorial HC Monogram */}
      <text
        x="32"
        y="40.5"
        textAnchor="middle"
        fill="#F6F3EB"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="700"
        fontSize="21"
        letterSpacing="1.5"
      >
        HC
      </text>
      <path d="M22 46.5H42" stroke="#C8A253" strokeWidth="1" strokeOpacity="0.55" />
    </svg>
  );
};
