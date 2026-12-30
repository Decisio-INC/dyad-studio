import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'Dyad — Venture Studio en dynamiques sociales & systèmes relationnels';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          backgroundColor: '#09090B',
          padding: '76px',
          fontFamily: 'sans-serif',
          color: '#FAFAFA',
        }}
      >
        {/* Top brand bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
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
          <span style={{ fontSize: '28px', fontWeight: 600, letterSpacing: '0.18em' }}>
            DYAD
          </span>
          <span
            style={{
              fontSize: '14px',
              color: '#71717A',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              marginLeft: '8px',
            }}
          >
            VENTURE STUDIO
          </span>
        </div>

        {/* Center editorial thesis */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 500,
              color: '#FAFAFA',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Dynamiques sociales, psychologie relationnelle & systèmes comportementaux.
          </div>
          <div
            style={{
              fontSize: '22px',
              color: '#A1A1AA',
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            Portefeuille vivant de 171 SaaS structurés en 7 catégories — lecture directe depuis l’onglet Dyad.
          </div>
        </div>

        {/* Footer telemetry bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(255,255,255,0.1)',
            paddingTop: '28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '28px', fontSize: '15px', color: '#A1A1AA' }}>
            <span>171 SaaS</span>
            <span style={{ color: '#3F3F46' }}>·</span>
            <span>7 Catégories</span>
            <span style={{ color: '#3F3F46' }}>·</span>
            <span>Read-only Live Sync</span>
          </div>
          <span style={{ fontSize: '15px', color: '#71717A', letterSpacing: '0.04em' }}>
            dyad-vert.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
