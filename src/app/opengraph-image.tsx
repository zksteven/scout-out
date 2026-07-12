import { ImageResponse } from 'next/og';

export const alt = 'Scout Out — Your city, freshly scouted';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F4EFE2',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            border: '4px solid #B5502A',
            color: '#B5502A',
            borderRadius: 12,
            padding: '8px 26px',
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 8,
            transform: 'rotate(-2deg)',
            marginBottom: 42,
          }}
        >
          SCOUTED &amp; VERIFIED · BY AI
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 132,
            fontWeight: 800,
            color: '#2E3A2C',
            letterSpacing: 2,
            lineHeight: 1,
          }}
        >
          SCOUT OUT
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            margin: '38px 0',
            width: 420,
          }}
        >
          <div style={{ display: 'flex', flex: 1, height: 4, background: '#2E3A2C' }} />
          <div
            style={{
              display: 'flex',
              width: 18,
              height: 18,
              background: '#E0A426',
              transform: 'rotate(45deg)',
            }}
          />
          <div style={{ display: 'flex', flex: 1, height: 4, background: '#2E3A2C' }} />
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 38,
            color: '#4c5545',
            fontStyle: 'italic',
          }}
        >
          We scout the sources so you can get out.
        </div>
      </div>
    ),
    { ...size }
  );
}
