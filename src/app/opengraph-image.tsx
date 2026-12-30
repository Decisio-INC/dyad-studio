import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const alt = 'Dyad — Comprendre vos relations. Choisir avec clarté.';
export const size = { width: 1200, height: 630 };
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
          backgroundColor: '#FAF9F7',
          backgroundImage:
            'radial-gradient(circle at 85% 20%, rgba(154,91,62,0.14), transparent 46%), radial-gradient(circle at 18% 82%, rgba(45,106,98,0.12), transparent 44%)',
          padding: '72px 80px',
          fontFamily: 'sans-serif',
          color: '#0B1020',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <svg width="44" height="44" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="#0B1020" />
            <path
              d="M14.2 8.4A10.2 10.2 0 0 0 14.2 27.6"
              stroke="#F8FAFC"
              strokeOpacity="0.45"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M21.8 8.4A10.2 10.2 0 0 1 21.8 27.6"
              stroke="#F8FAFC"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <line
              x1="12.6"
              y1="18"
              x2="23.4"
              y2="18"
              stroke="#F8FAFC"
              strokeOpacity="0.72"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="12.2" cy="18" r="3.4" fill="#F8FAFC" />
            <circle cx="23.8" cy="18" r="3.2" stroke="#F8FAFC" strokeWidth="1.8" fill="#0B1020" />
            <circle cx="18" cy="13.2" r="1.4" fill="#D09B7F" />
          </svg>
          <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '0.2em' }}>
            DYAD
          </span>
          <span
            style={{
              fontSize: '14px',
              color: '#64748B',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              marginLeft: '6px',
            }}
          >
            Venture Studio
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 500,
              color: '#0B1020',
              lineHeight: 1.06,
              letterSpacing: '-0.03em',
            }}
          >
            Arrêtez de subir vos relations. Comprenez enfin ce qui se joue entre vous.
          </div>
          <div
            style={{
              fontSize: '23px',
              color: '#475569',
              fontWeight: 400,
              lineHeight: 1.45,
            }}
          >
            171 outils spécialisés pour décoder les signaux, sortir des boucles et décider avec lucidité.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            borderTop: '1px solid rgba(15, 23, 42, 0.1)',
            paddingTop: '28px',
            fontSize: '16px',
            color: '#475569',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <span>171 micro-SaaS</span>
            <span>·</span>
            <span>7 moments relationnels</span>
          </div>
          <span style={{ fontWeight: 600, color: '#0B1020' }}>dyad-studio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
