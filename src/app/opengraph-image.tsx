import { ImageResponse } from 'next/og';
import { fetchPublicProfile } from '@/lib/api';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const profile = await fetchPublicProfile();

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#09090b',
          color: '#fafafa',
          padding: '72px 80px',
          fontFamily: 'sans-serif'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '20px',
            color: '#a1a1aa'
          }}
        >
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '9999px',
              backgroundColor: '#22c55e'
            }}
          />
          <span>{profile.availabilityLabel || 'Engineering Blog & Portfolio'}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '68px', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            {profile.fullName}
          </div>
          <div style={{ fontSize: '32px', color: '#d4d4d8', maxWidth: '900px', lineHeight: 1.35 }}>
            {profile.headline}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #27272a',
            paddingTop: '28px',
            fontSize: '22px',
            color: '#a1a1aa'
          }}
        >
          <span>Blog · Projects · Resume · Contact</span>
          <span>{profile.location || 'Personal Platform'}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
