import { ImageResponse } from 'next/og';
import { fetchBlogPostBySlug, fetchPublicProfile } from '@/lib/api';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function BlogPostOgImage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, profile] = await Promise.all([
    fetchBlogPostBySlug(slug, false),
    fetchPublicProfile()
  ]);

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
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '22px', color: '#a1a1aa' }}>
          <span>{post?.category || 'Article'}</span>
          <span>·</span>
          <span>{post?.readingTimeMinutes || 2} min read</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ fontSize: '56px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            {post?.title || 'Blog Article'}
          </div>
          {post?.excerpt && (
            <div style={{ fontSize: '26px', color: '#a1a1aa', lineHeight: 1.4, maxWidth: '960px' }}>
              {post.excerpt.slice(0, 140)}
            </div>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid #27272a',
            paddingTop: '28px',
            fontSize: '24px',
            color: '#d4d4d8'
          }}
        >
          <span>{profile.fullName}</span>
          <span style={{ color: '#a1a1aa' }}>{profile.headline}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
