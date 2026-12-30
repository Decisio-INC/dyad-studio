import React from 'react';

interface DyadMarkProps {
  size?: number;
  className?: string;
}

/**
 * Monochrome dual interacting nodes / arcs symbolizing the Dyad:
 * tension, resonance, and interpersonal asymmetry.
 */
export const DyadMark: React.FC<DyadMarkProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="32" height="32" rx="8" fill="#FAFAFA" />
    <path
      d="M12.5 8.8A8.2 8.2 0 0 0 12.5 23.2"
      stroke="#09090B"
      strokeOpacity="0.42"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M19.5 7.4A9.4 9.4 0 0 1 19.5 24.6"
      stroke="#09090B"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      x1="12"
      y1="16"
      x2="20"
      y2="16"
      stroke="#09090B"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="11.2" cy="16" r="3.4" fill="#09090B" />
    <circle cx="20.8" cy="16" r="3" stroke="#09090B" strokeWidth="1.8" />
  </svg>
);
