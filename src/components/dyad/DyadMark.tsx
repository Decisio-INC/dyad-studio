import React from 'react';

interface DyadMarkProps {
  size?: number;
  animated?: boolean;
  className?: string;
}

/**
 * Editorial DYAD master mark: two counter-facing poles & resonance arcs
 * symbolizing interpersonal tension, mirror, and attraction.
 * Automatically adapts to White Mode (#0B1020) and Midnight Dark Mode (#F1F5F9).
 */
export const DyadMark: React.FC<DyadMarkProps> = ({
  size = 28,
  animated = false,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`dyad-mark ${animated ? 'dyad-mark-animated' : ''} ${className}`}
    aria-hidden="true"
  >
    <rect
      x="1"
      y="1"
      width="34"
      height="34"
      rx="10"
      className="dyad-mark-tile"
    />
    {/* Subtle outer counter-orbiting resonance arcs */}
    <path
      d="M14.2 8.4A10.2 10.2 0 0 0 14.2 27.6"
      className="dyad-mark-arc-left"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M21.8 8.4A10.2 10.2 0 0 1 21.8 27.6"
      className="dyad-mark-arc-right"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Asymmetric tension bridge */}
    <line
      x1="12.6"
      y1="18"
      x2="23.4"
      y2="18"
      className="dyad-mark-axis"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
    {/* Pole A — grounded solid node */}
    <circle cx="12.2" cy="18" r="3.2" className="dyad-mark-pole-a" />
    {/* Pole B — open mirrored orbital node */}
    <circle
      cx="23.8"
      cy="18"
      r="3.2"
      className="dyad-mark-pole-b"
      strokeWidth="1.75"
    />
    {/* Micro resonance spark */}
    <circle cx="18" cy="13.2" r="1.15" className="dyad-mark-spark" />
  </svg>
);
