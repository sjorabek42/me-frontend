export interface SocialLinks {
  github?: string;
  linkedin?: string;
  telegram?: string;
  twitter?: string;
  youtube?: string;
  instagram?: string;
  website?: string;
}

export interface SiteProfile {
  _id?: string;
  key: string;
  fullName: string;
  headline: string;
  shortBio: string;
  bio: string;
  avatarUrl: string;
  coverImageUrl: string;
  location: string;
  email: string;
  phone: string;
  availableForHire: boolean;
  availabilityLabel: string;
  resumeUrl: string;
  socialLinks: SocialLinks;
  seo: {
    siteTitle: string;
    siteDescription: string;
    keywords: string[];
    ogImageUrl: string;
  };
}

export interface TextSpan {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strike?: boolean;
  code?: boolean;
  href?: string;
}

export type ContentBlock =
  | { id: string; type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; text: string }
  | {
      id: string;
      type: 'paragraph';
      text?: string;
      format?: 'plain' | 'markdown' | 'rich';
      spans?: TextSpan[];
    }
  | {
      id: string;
      type: 'image';
      url: string;
      alt?: string;
      caption?: string;
      width?: number;
      height?: number;
    }
  | {
      id: string;
      type: 'video';
      url: string;
      posterUrl?: string;
      caption?: string;
      provider?: 'upload' | 'youtube' | 'vimeo' | 'external';
    }
  | {
      id: string;
      type: 'link';
      url: string;
      title?: string;
      description?: string;
      imageUrl?: string;
    }
  | {
      id: string;
      type: 'code';
      language?: string;
      filename?: string;
      code: string;
    }
  | { id: string; type: 'quote'; text: string; author?: string }
  | {
      id: string;
      type: 'callout';
      variant?: 'info' | 'warning' | 'tip' | 'danger';
      title?: string;
      text: string;
    }
  | {
      id: string;
      type: 'list';
      style: 'ordered' | 'unordered' | 'checklist';
      items: Array<{ text: string; checked?: boolean }>;
    }
  | { id: string; type: 'divider' }
  | {
      id: string;
      type: 'table';
      headers: string[];
      rows: string[][];
    };

export interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string;
  contentBlocks?: ContentBlock[];
  markdownContent?: string;
  htmlContent?: string;
  toc?: Array<{ id: string; level: number; text: string }>;
  category: string;
  tags: string[];
  status: 'draft' | 'published' | 'archived';
  featured: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  viewsCount: number;
  uniqueViewsCount: number;
  likesCount: number;
  commentsCount: number;
  allowComments: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImageUrl?: string;
    canonicalUrl?: string;
  };
}

export interface BlogComment {
  _id: string;
  postId: string;
  parentId?: string | null;
  authorName: string;
  authorEmail?: string;
  content: string;
  status: 'pending' | 'approved' | 'spam';
  createdAt: string;
}

export interface Project {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  description: string;
  coverImageUrl: string;
  gallery: Array<{ type: 'image' | 'video'; url: string; caption?: string }>;
  liveUrl: string;
  repoUrl: string;
  techStack: string[];
  category: string;
  highlights: string[];
  metrics: Record<string, string>;
  status: 'completed' | 'in_progress' | 'archived';
  featured: boolean;
  published: boolean;
  order: number;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  _id: string;
  name: string;
  category: 'backend' | 'frontend' | 'database' | 'devops' | 'mobile' | 'tools' | 'other';
  proficiency: number;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  iconUrl?: string;
  yearsOfExperience: number;
  featured: boolean;
  order: number;
}

export interface Experience {
  _id: string;
  company: string;
  role: string;
  location: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship';
  startDate: string;
  endDate?: string | null;
  current: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
  companyUrl: string;
  order: number;
}

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate?: string | null;
  current: boolean;
  grade: string;
  description: string;
  order: number;
}

export interface Certification {
  _id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string | null;
  credentialId: string;
  credentialUrl: string;
  order: number;
}

export interface MediaAsset {
  _id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  kind: 'image' | 'video' | 'document';
  sizeBytes: number;
  relativePath: string;
  url: string;
  alt: string;
  caption: string;
  createdAt: string;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
  company?: string;
  budget?: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
  adminNotes?: string;
  createdAt: string;
}

export interface Subscriber {
  _id: string;
  email: string;
  name: string;
  active: boolean;
  createdAt: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface AnalyticsOverview {
  periodDays: number;
  summary: {
    totalPosts: number;
    publishedPosts: number;
    totalBlogViews: number;
    totalUniqueBlogViews: number;
    totalLikes: number;
    periodViews: number;
    periodUniqueVisitors: number;
    unreadContacts: number;
    activeSubscribers: number;
  };
  dailyTrend: Array<{ date: string; views: number; uniqueVisitors: number }>;
  deviceBreakdown: Array<{ device: string; count: number }>;
  browserBreakdown: Array<{ browser: string; count: number }>;
  topReferrers: Array<{ referrer: string; count: number }>;
  topPosts: Array<{
    _id: string;
    title: string;
    slug: string;
    viewsCount: number;
    uniqueViewsCount: number;
    likesCount: number;
    publishedAt?: string;
  }>;
}

export interface PostAnalyticsDetail {
  post: {
    _id: string;
    title: string;
    slug: string;
    viewsCount: number;
    uniqueViewsCount: number;
    likesCount: number;
    commentsCount: number;
  };
  periodDays: number;
  periodUniqueVisitors: number;
  dailyTrend: Array<{ date: string; views: number; uniqueVisitors: number }>;
  devices: Array<{ device: string; count: number }>;
  referrers: Array<{ referrer: string; count: number }>;
  recentViewers: Array<{
    _id: string;
    visitorHash: string;
    deviceType: string;
    browser: string;
    os: string;
    referrer: string;
    country: string;
    isUniqueDaily: boolean;
    createdAt: string;
  }>;
}

export interface PortfolioOverview {
  profile: SiteProfile;
  featuredProjects: Project[];
  skills: Skill[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
}

export interface ResumeData {
  profile: SiteProfile;
  resumePdfUrl: string;
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: Skill[];
}
