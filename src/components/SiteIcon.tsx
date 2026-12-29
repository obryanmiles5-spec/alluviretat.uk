import React from "react";

interface SiteIconProps {
  className?: string;
  size?: number;
}

export const SiteIcon: React.FC<SiteIconProps> = ({ className = "h-8 w-8", size }) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={size ? { width: size, height: size } : undefined}
    >
      <defs>
        {/* Teal Gradient */}
        <linearGradient id="reactTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0d9488" />
          <stop offset="100%" stopColor="#0f766e" />
        </linearGradient>
        {/* Gold Gradient */}
        <linearGradient id="reactGoldGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fbbf24" />
        </linearGradient>
        {/* Drop Shadow for depth */}
        <filter id="reactIconShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#0f172a" floodOpacity="0.12" />
        </filter>
      </defs>

      <g filter="url(#reactIconShadow)">
        {/* Outer Hexagonal boundary */}
        <polygon
          points="50,6 88,28 88,72 50,94 12,72 12,28"
          stroke="url(#reactTealGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.25"
        />

        {/* Inner Peptide Ring Hexagon */}
        <polygon
          points="50,15 80,32 80,68 50,85 20,68 20,32"
          stroke="url(#reactTealGrad)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Golden Helix / Letter A Interlocking path */}
        <path
          d="M25 55 L50 35 L75 55"
          stroke="url(#reactGoldGrad)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Central bond cross line */}
        <line
          x1="50"
          y1="15"
          x2="50"
          y2="85"
          stroke="url(#reactGoldGrad)"
          strokeWidth="3.5"
          strokeDasharray="5 5"
          strokeLinecap="round"
        />

        {/* Molecular nodes */}
        {/* Top Gold */}
        <circle cx="50" cy="15" r="5.5" fill="url(#reactGoldGrad)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Bottom Gold */}
        <circle cx="50" cy="85" r="5.5" fill="url(#reactGoldGrad)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Top Right Teal */}
        <circle cx="80" cy="32" r="5" fill="url(#reactTealGrad)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Bottom Right Teal */}
        <circle cx="80" cy="68" r="5" fill="url(#reactTealGrad)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Top Left Teal */}
        <circle cx="20" cy="32" r="5" fill="url(#reactTealGrad)" stroke="#ffffff" strokeWidth="1.5" />
        {/* Bottom Left Teal */}
        <circle cx="20" cy="68" r="5" fill="url(#reactTealGrad)" stroke="#ffffff" strokeWidth="1.5" />

        {/* Central Active Core Node */}
        <circle cx="50" cy="50" r="7.5" fill="url(#reactGoldGrad)" stroke="url(#reactTealGrad)" strokeWidth="2.5" />
      </g>
    </svg>
  );
};
