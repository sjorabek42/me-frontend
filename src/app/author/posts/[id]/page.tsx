'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { PostBlockEditor } from '@/components/PostBlockEditor';
import { apiRequest } from '@/lib/api';
import type { BlogPost } from '@/lib/types';

export default function EditBlogPostPage() {
  const params = useParams<{ id: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest<{ data: BlogPost }>(`/api/v1/admin/blog/posts/${params.id}`, {
      auth: true
    })
      .then((res) => setPost(res.data))
      .catch((err) =>
        setError(err instanceof Error ? err.message : 'Failed to load post')
      );
  }, [params.id]);

  if (error) return <p className="text-sm text-red-500">{error}</p>;
  if (!post) return <p className="text-sm text-[var(--text-muted)]">Loading editor...</p>;

  return <PostBlockEditor initialPost={post} />;
}
