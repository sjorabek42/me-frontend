import type { Dictionary } from '../dictionaryType';

const fa: Dictionary = {
  nav: {
    blog: 'وبلاگ',
    projects: 'پروژه‌ها',
    resume: 'رزومه',
    contact: 'تماس',
    author: 'نویسنده',
    toggleTheme: 'تغییر پوسته',
    toggleMenu: 'باز کردن منو',
    language: 'زبان'
  },
  footer: {
    blog: 'وبلاگ',
    projects: 'پروژه‌ها',
    resume: 'رزومه',
    contact: 'تماس',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'آماده همکاری در پروژه‌ها',
    readBlog: 'خواندن وبلاگ',
    viewProjects: 'مشاهده پروژه‌ها',
    resumeCv: 'رزومه / CV',
    contact: 'تماس با من',
    latestWriting: 'آخرین نوشته‌ها',
    allArticles: 'همه مقالات ←',
    noPosts: 'هنوز مقاله‌ای منتشر نشده است.',
    selectedProjects: 'پروژه‌های برگزیده',
    allProjects: 'همه پروژه‌ها ←',
    noProjects: 'پروژه‌های برگزیده اینجا نمایش داده می‌شوند.',
    technicalStack: 'مهارت‌های فنی',
    fullResume: 'رزومه کامل ←',
    stayUpdated: 'به‌روز بمانید',
    stayUpdatedDesc: 'برای دریافت مقالات جدید عضو شوید یا مستقیماً پیام بفرستید.',
    minShort: 'دقیقه'
  },
  blog: {
    title: 'وبلاگ',
    subtitle: 'مقالات فنی، یادداشت‌های معماری سیستم، آموزش‌ها و دیدگاه‌ها.',
    searchPlaceholder: 'جستجوی مقالات...',
    all: 'همه',
    noPosts: 'مقاله‌ای یافت نشد.',
    minRead: 'دقیقه مطالعه',
    views: 'بازدید',
    previous: '→ قبلی',
    next: 'بعدی ←',
    pageOf: 'صفحه {page} از {total}',
    backToBlog: 'بازگشت به وبلاگ',
    contents: 'فهرست مطالب'
  },
  blogInteractions: {
    likes: 'پسند',
    share: 'اشتراک‌گذاری',
    linkCopied: 'لینک کپی شد!',
    comments: 'نظرات',
    leaveComment: 'ارسال نظر',
    yourName: 'نام شما *',
    emailOptional: 'ایمیل (اختیاری، محرمانه)',
    writeThoughts: 'دیدگاه خود را بنویسید...',
    postComment: 'ثبت نظر',
    submitting: 'در حال ارسال...',
    commentSuccess: 'نظر شما ثبت شد و در انتظار تأیید است.',
    commentError: 'ارسال نظر ناموفق بود'
  },
  projects: {
    title: 'پروژه‌ها',
    subtitle: 'برنامه‌های منتخب، معماری‌ها و پروژه‌های متن‌باز.',
    noProjects: 'هنوز پروژه‌ای منتشر نشده است.',
    live: 'نمایش',
    code: 'کد',
    allProjects: 'همه پروژه‌ها',
    liveDemo: 'دموی زنده',
    sourceCode: 'کد منبع',
    keyHighlights: 'نکات کلیدی',
    overview: 'نمای کلی',
    techStack: 'فناوری‌ها',
    gallery: 'گالری',
    statusCompleted: 'تکمیل شده',
    statusInProgress: 'در حال انجام',
    statusArchived: 'بایگانی شده'
  },
  resume: {
    title: 'رزومه',
    downloadPdf: 'دانلود PDF',
    summary: 'خلاصه',
    experience: 'سوابق کاری',
    noExperience: 'هنوز سابقه کاری ثبت نشده است.',
    present: 'اکنون',
    skills: 'مهارت‌ها',
    education: 'تحصیلات',
    certifications: 'گواهینامه‌ها',
    verifyCredential: 'تأیید گواهینامه'
  },
  contact: {
    title: 'تماس با من',
    subtitle: 'پروژه‌ای در ذهن دارید یا مایل به همکاری هستید؟ پیام خود را ارسال کنید.',
    emailLabel: 'ایمیل:',
    locationLabel: 'موقعیت:',
    newsletterTitle: 'خبرنامه',
    newsletterDesc: 'مایلید هنگام انتشار مقالات جدید ایمیل دریافت کنید؟',
    name: 'نام *',
    namePlaceholder: 'نام شما',
    email: 'ایمیل *',
    emailPlaceholder: 'you@example.com',
    subject: 'موضوع',
    subjectPlaceholder: 'درخواست پروژه / همکاری',
    company: 'شرکت / سازمان (اختیاری)',
    companyPlaceholder: 'نام شرکت',
    phone: 'تلفن / تلگرام (اختیاری)',
    phonePlaceholder: '+998 ... یا @username',
    budget: 'بودجه تقریبی (اختیاری)',
    budgetPlaceholder: 'مثلاً $2k - $5k',
    message: 'پیام *',
    messagePlaceholder: 'درباره پروژه، زمان‌بندی یا سوال خود بنویسید...',
    send: 'ارسال پیام',
    sending: 'در حال ارسال...',
    sentSuccess: 'پیام دریافت شد! به زودی پاسخ می‌دهم.',
    sentError: 'ارسال پیام ناموفق بود'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'ایمیل برای خبرنامه',
    subscribe: 'عضویت',
    joining: 'در حال ثبت...',
    success: 'عضو شدید! مقالات جدید برایتان ارسال می‌شود.',
    error: 'عضویت ناموفق بود'
  },
  blockRenderer: {
    copy: 'کپی',
    copied: 'کپی شد'
  },
  translation: {
    translateTo: 'ترجمه به {lang}',
    translating: 'در حال ترجمه...',
    translatedTo: 'ترجمه شده به {lang}',
    showOriginal: 'نمایش متن اصلی',
    translateBtn: 'ترجمه',
    autoTranslate: 'ترجمه خودکار',
    translationError: 'ترجمه ناموفق بود.',
    retry: 'تلاش مجدد',
    searchLanguage: 'جستجوی زبان...'
  }
};

export default fa;
