import { ImageResponse } from 'next/og';

export const runtime = 'nodejs';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0B1020',
          borderRadius: '40px',
        }}
      >
        <svg width="132" height="132" viewBox="0 0 36 36" fill="none">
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
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <circle cx="12.2" cy="18" r="3.4" fill="#F8FAFC" />
          <circle cx="23.8" cy="18" r="3.2" stroke="#F8FAFC" strokeWidth="1.8" fill="#0B1020" />
          <circle cx="18" cy="13.2" r="1.4" fill="#D09B7F" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
