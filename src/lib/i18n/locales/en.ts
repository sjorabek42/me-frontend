import type { Dictionary } from '../dictionaryType';

const en: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Projects',
    resume: 'Resume',
    contact: 'Contact',
    author: 'Author',
    toggleTheme: 'Toggle color theme',
    toggleMenu: 'Toggle menu',
    language: 'Language'
  },
  footer: {
    blog: 'Blog',
    projects: 'Projects',
    resume: 'Resume',
    contact: 'Contact',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Available for projects',
    readBlog: 'Read Blog',
    viewProjects: 'View Projects',
    resumeCv: 'Resume / CV',
    contact: 'Contact',
    latestWriting: 'Latest Writing',
    allArticles: 'All articles →',
    noPosts: 'No articles published yet. Sign in to Admin to publish your first post.',
    selectedProjects: 'Selected Projects',
    allProjects: 'All projects →',
    noProjects: 'Featured projects will appear here once added in Admin.',
    technicalStack: 'Technical Stack',
    fullResume: 'Full Resume →',
    stayUpdated: 'Stay updated',
    stayUpdatedDesc:
      'Subscribe for new engineering articles, or reach out directly via the contact page.',
    minShort: 'm'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Technical articles, notes, tutorials, and thoughts on building software.',
    searchPlaceholder: 'Search articles...',
    all: 'All',
    noPosts: 'No matching blog posts found.',
    minRead: 'min read',
    views: 'views',
    previous: '← Previous',
    next: 'Next →',
    pageOf: 'Page {page} of {total}',
    backToBlog: 'Back to Blog',
    contents: 'Contents'
  },
  blogInteractions: {
    likes: 'Likes',
    share: 'Share',
    linkCopied: 'Link copied!',
    comments: 'Comments',
    leaveComment: 'Leave a comment',
    yourName: 'Your name *',
    emailOptional: 'Email (optional, kept private)',
    writeThoughts: 'Write your thoughts...',
    postComment: 'Post Comment',
    submitting: 'Submitting...',
    commentSuccess: 'Comment submitted and awaiting moderation.',
    commentError: 'Failed to submit comment'
  },
  projects: {
    title: 'Projects',
    subtitle: 'Selected applications, architectures, and open-source work.',
    noProjects: 'No projects published yet.',
    live: 'Live',
    code: 'Code',
    allProjects: 'All Projects',
    liveDemo: 'Live Demo',
    sourceCode: 'Source Code',
    keyHighlights: 'Key Highlights',
    overview: 'Overview',
    techStack: 'Tech Stack',
    gallery: 'Gallery',
    statusCompleted: 'Completed',
    statusInProgress: 'In Progress',
    statusArchived: 'Archived'
  },
  resume: {
    title: 'Resume',
    downloadPdf: 'Download PDF',
    summary: 'Summary',
    experience: 'Experience',
    noExperience: 'No experience entries yet.',
    present: 'Present',
    skills: 'Skills',
    education: 'Education',
    certifications: 'Certifications',
    verifyCredential: 'Verify Credential'
  },
  contact: {
    title: 'Contact',
    subtitle: 'Have a project in mind or want to collaborate? Send a message directly below.',
    emailLabel: 'Email:',
    locationLabel: 'Location:',
    newsletterTitle: 'Newsletter',
    newsletterDesc: 'Prefer occasional email updates when I publish new articles?',
    name: 'Name *',
    namePlaceholder: 'Your name',
    email: 'Email *',
    emailPlaceholder: 'you@example.com',
    subject: 'Subject',
    subjectPlaceholder: 'Project inquiry / Collaboration',
    company: 'Company / Organization (optional)',
    companyPlaceholder: 'Company name',
    phone: 'Phone / Telegram (optional)',
    phonePlaceholder: '+998 ... or @username',
    budget: 'Estimated Budget (optional)',
    budgetPlaceholder: 'e.g. $2k - $5k',
    message: 'Message *',
    messagePlaceholder: 'Tell me about your project, timeline, or question...',
    send: 'Send Message',
    sending: 'Sending...',
    sentSuccess: 'Message received! I will get back to you soon.',
    sentError: 'Failed to send message'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'Email address for newsletter',
    subscribe: 'Subscribe',
    joining: 'Joining...',
    success: 'Subscribed! You will receive new articles.',
    error: 'Subscription failed'
  },
  blockRenderer: {
    copy: 'Copy',
    copied: 'Copied'
  },
  translation: {
    translateTo: 'Translate to {lang}',
    translating: 'Translating...',
    translatedTo: 'Translated to {lang}',
    showOriginal: 'Show original',
    translateBtn: 'Translate',
    autoTranslate: 'Auto-translate',
    translationError: 'Translation failed.',
    retry: 'Retry',
    searchLanguage: 'Search language...'
  }
};

export default en;
