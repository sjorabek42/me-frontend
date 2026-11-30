import type {
  AnalyticsOverview,
  BlogComment,
  BlogPost,
  ContactMessage,
  MediaAsset,
  PaginationMeta,
  PortfolioOverview,
  PostAnalyticsDetail,
  Project,
  ResumeData,
  SiteProfile,
  Skill,
  Subscriber
} from './types';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || "https://api.sjorabek42.uz";

const DEFAULT_PROFILE: SiteProfile = {
  key: 'primary',
  fullName: "Sattorov Jo'rabek",
  headline: 'Software Engineer & Systems Architect',
  shortBio: 'Building fast, minimal, reliable web systems and sharing engineering notes.',
  bio: '',
  avatarUrl: '',
  coverImageUrl: '',
  location: '',
  email: '',
  phone: '',
  availableForHire: true,
  availabilityLabel: 'Available for select projects',
  resumeUrl: '',
  socialLinks: {},
  seo: {
    siteTitle: 'Personal Blog & Engineering Portfolio',
    siteDescription: 'Minimalist personal blog, projects portfolio, resume, and contact.',
    keywords: ['Engineering', 'Blog', 'Portfolio', 'Node.js', 'TypeScript'],
    ogImageUrl: ''
  }
};

async function safeServerGet<T>(
  path: string,
  revalidate = 60
): Promise<T | null> {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      next: { revalidate },
      headers: { Accept: 'application/json' }
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function fetchPublicProfile(): Promise<SiteProfile> {
  const json = await safeServerGet<{ success: boolean; data: SiteProfile }>(
    '/api/v1/profile',
    60
  );
  return json?.data ?? DEFAULT_PROFILE;
}

export async function fetchPortfolioOverview(): Promise<PortfolioOverview> {
  const json = await safeServerGet<{ success: boolean; data: PortfolioOverview }>(
    '/api/v1/portfolio',
    60
  );
  return (
    json?.data ?? {
      profile: DEFAULT_PROFILE,
      featuredProjects: [],
      skills: [],
      experience: [],
      education: [],
      certifications: []
    }
  );
}

export async function fetchBlogPosts(params?: {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  search?: string;
  featured?: boolean;
}): Promise<{ items: BlogPost[]; meta: PaginationMeta }> {
  const qs = new URLSearchParams();
  if (params?.page) qs.set('page', String(params.page));
  if (params?.limit) qs.set('limit', String(params.limit));
  if (params?.category) qs.set('category', params.category);
  if (params?.tag) qs.set('tag', params.tag);
  if (params?.search) qs.set('search', params.search);
  if (params?.featured !== undefined) qs.set('featured', String(params.featured));

  const query = qs.toString() ? `?${qs.toString()}` : '';
  const json = await safeServerGet<{
    success: boolean;
    items: BlogPost[];
    meta: PaginationMeta;
  }>(`/api/v1/blog/posts${query}`, 30);

  return (
    json ?? {
      items: [],
      meta: { page: 1, limit: 12, total: 0, totalPages: 1, hasNext: false, hasPrev: false }
    }
  );
}

export async function fetchBlogMeta(): Promise<{
  categories: Array<{ name: string; count: number }>;
  tags: Array<{ name: string; count: number }>;
}> {
  const json = await safeServerGet<{
    success: boolean;
    data: {
      categories: Array<{ name: string; count: number }>;
      tags: Array<{ name: string; count: number }>;
    };
  }>('/api/v1/blog/meta', 60);
  return json?.data ?? { categories: [], tags: [] };
}

export async function fetchBlogPostBySlug(
  slug: string,
  track = false
): Promise<BlogPost | null> {
  try {
    const res = await fetch(
      `${API_URL}/api/v1/blog/posts/${encodeURIComponent(slug)}?track=${track ? 'true' : 'false'}`,
      track ? { cache: 'no-store' } : { next: { revalidate: 30 } }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { success: boolean; data: BlogPost };
    return json.data;
  } catch {
    return null;
  }
}

export async function fetchPostComments(slug: string): Promise<BlogComment[]> {
  const json = await safeServerGet<{ success: boolean; data: BlogComment[] }>(
    `/api/v1/blog/posts/${encodeURIComponent(slug)}/comments`,
    15
  );
  return json?.data ?? [];
}

export async function fetchProjects(params?: {
  page?: number;
  limit?: number;
  category?: string;
  tech?: string;
}): Promise<{ items: Project[]; meta: PaginationMeta }> {
  const qs = new URLSearchParams();
  if (params?.page) qs.set('page', String(params.page));
  if (params?.limit) qs.set('limit', String(params.limit));
  if (params?.category) qs.set('category', params.category);
  if (params?.tech) qs.set('tech', params.tech);
  const query = qs.toString() ? `?${qs.toString()}` : '';

  const json = await safeServerGet<{
    success: boolean;
    items: Project[];
    meta: PaginationMeta;
  }>(`/api/v1/portfolio/projects${query}`, 60);

  return (
    json ?? {
      items: [],
      meta: { page: 1, limit: 12, total: 0, totalPages: 1, hasNext: false, hasPrev: false }
    }
  );
}

export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  const json = await safeServerGet<{ success: boolean; data: Project }>(
    `/api/v1/portfolio/projects/${encodeURIComponent(slug)}`,
    60
  );
  return json?.data ?? null;
}

export async function fetchSkills(): Promise<{
  items: Skill[];
  grouped: Record<string, Skill[]>;
}> {
  const json = await safeServerGet<{
    success: boolean;
    data: { items: Skill[]; grouped: Record<string, Skill[]> };
  }>('/api/v1/portfolio/skills', 60);
  return json?.data ?? { items: [], grouped: {} };
}

export async function fetchResume(): Promise<ResumeData> {
  const json = await safeServerGet<{ success: boolean; data: ResumeData }>(
    '/api/v1/portfolio/resume',
    60
  );
  return (
    json?.data ?? {
      profile: DEFAULT_PROFILE,
      resumePdfUrl: '',
      experience: [],
      education: [],
      certifications: [],
      skills: []
    }
  );
}

// ---------- Client-side Authenticated & Interactive API Helpers ----------

const ACCESS_KEY = 'pf_access_token';
const REFRESH_KEY = 'pf_refresh_token';

export function getStoredTokens() {
  if (typeof window === 'undefined') return { accessToken: '', refreshToken: '' };
  return {
    accessToken: localStorage.getItem(ACCESS_KEY) || '',
    refreshToken: localStorage.getItem(REFRESH_KEY) || ''
  };
}

export function setStoredTokens(accessToken: string, refreshToken?: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ACCESS_KEY, accessToken);
  if (refreshToken) {
    localStorage.setItem(REFRESH_KEY, refreshToken);
  }
}

export function clearStoredTokens() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
}

async function tryRefreshAccessToken(): Promise<string | null> {
  const { refreshToken } = getStoredTokens();
  if (!refreshToken) return null;

  try {
    const res = await fetch(`${API_URL}/api/v1/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ refreshToken })
    });
    if (!res.ok) {
      clearStoredTokens();
      return null;
    }
    const json = (await res.json()) as {
      data: { accessToken: string; refreshToken: string };
    };
    setStoredTokens(json.data.accessToken, json.data.refreshToken);
    return json.data.accessToken;
  } catch {
    return null;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const { auth = false, headers, ...rest } = options;
  const tokens = getStoredTokens();
  const mergedHeaders = new Headers(headers);

  if (!mergedHeaders.has('Content-Type') && !(rest.body instanceof FormData)) {
    if (rest.body !== undefined && rest.body !== null) {
      mergedHeaders.set('Content-Type', 'application/json');
    }
  }
  if (auth && tokens.accessToken) {
    mergedHeaders.set('Authorization', `Bearer ${tokens.accessToken}`);
  }

  let res = await fetch(`${API_URL}${path}`, {
    ...rest,
    headers: mergedHeaders,
    credentials: 'include'
  });

  if (res.status === 401 && auth) {
    const freshToken = await tryRefreshAccessToken();
    if (freshToken) {
      mergedHeaders.set('Authorization', `Bearer ${freshToken}`);
      res = await fetch(`${API_URL}${path}`, {
        ...rest,
        headers: mergedHeaders,
        credentials: 'include'
      });
    }
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || data?.message || `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return data as T;
}

export async function clientUploadMedia(files: File[]): Promise<MediaAsset[]> {
  const form = new FormData();
  for (const file of files) {
    form.append('file', file);
  }
  const res = await apiRequest<{ success: boolean; data: MediaAsset | MediaAsset[] }>(
    '/api/v1/admin/media/upload',
    {
      method: 'POST',
      body: form,
      auth: true
    }
  );
  return Array.isArray(res.data) ? res.data : [res.data];
}

export type AdminApiTypes = {
  AnalyticsOverview: AnalyticsOverview;
  PostAnalyticsDetail: PostAnalyticsDetail;
  ContactMessage: ContactMessage;
  Subscriber: Subscriber;
};
