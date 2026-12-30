import React from 'react';

/**
 * Sensual, low-frequency GPU-accelerated organic mesh / aurora background
 * with an ultra-fine film grain overlay. Non-interactive (pointer-events-none).
 */
export const DyadAmbientBg: React.FC = () => (
  <div
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    aria-hidden="true"
  >
    {/* Warm alabaster silk / midnight-blue nebula gradients */}
    <div
      className="dyad-aurora-a absolute -top-[18%] -left-[10%] h-[62vw] w-[62vw] max-h-[820px] max-w-[820px] rounded-full blur-[110px]"
      style={{
        background:
          'radial-gradient(circle at center, var(--aurora-1) 0%, transparent 68%)',
      }}
    />
    <div
      className="dyad-aurora-b absolute top-[12%] -right-[14%] h-[58vw] w-[58vw] max-h-[780px] max-w-[780px] rounded-full blur-[120px]"
      style={{
        background:
          'radial-gradient(circle at center, var(--aurora-2) 0%, transparent 70%)',
      }}
    />
    <div
      className="dyad-aurora-c absolute -bottom-[22%] left-[22%] h-[54vw] w-[54vw] max-h-[720px] max-w-[720px] rounded-full blur-[115px]"
      style={{
        background:
          'radial-gradient(circle at center, var(--aurora-3) 0%, transparent 68%)',
      }}
    />

    {/* Subtle architectural film grain */}
    <svg
      className="absolute inset-0 h-full w-full"
      style={{ opacity: 'var(--grain-opacity)' }}
    >
      <filter id="dyad-grain">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.82"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#dyad-grain)" />
    </svg>
  </div>
);
