import type { Dictionary } from '../dictionaryType';

const ar: Dictionary = {
  nav: {
    blog: 'المدونة',
    projects: 'المشاريع',
    resume: 'السيرة الذاتية',
    contact: 'تواصل',
    author: 'المؤلف',
    toggleTheme: 'تغيير المظهر',
    toggleMenu: 'فتح القائمة',
    language: 'اللغة'
  },
  footer: {
    blog: 'المدونة',
    projects: 'المشاريع',
    resume: 'السيرة الذاتية',
    contact: 'تواصل',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'متاح للمشاريع',
    readBlog: 'اقرأ المدونة',
    viewProjects: 'عرض المشاريع',
    resumeCv: 'السيرة الذاتية',
    contact: 'تواصل معي',
    latestWriting: 'أحدث المقالات',
    allArticles: 'كل المقالات ←',
    noPosts: 'لم يتم نشر مقالات بعد.',
    selectedProjects: 'مشاريع مختارة',
    allProjects: 'كل المشاريع ←',
    noProjects: 'ستظهر المشاريع المميزة هنا.',
    technicalStack: 'المهارات التقنية',
    fullResume: 'السيرة الكاملة ←',
    stayUpdated: 'ابقَ على اطلاع',
    stayUpdatedDesc: 'اشترك للحصول على المقالات الجديدة أو تواصل معي مباشرة.',
    minShort: 'د'
  },
  blog: {
    title: 'المدونة',
    subtitle: 'مقالات تقنية، ملاحظات حول معمارية الأنظمة، شروحات وأفكار برمجية.',
    searchPlaceholder: 'ابحث في المقالات...',
    all: 'الكل',
    noPosts: 'لم يتم العثور على مقالات مطابقة.',
    minRead: 'دقيقة قراءة',
    views: 'مشاهدة',
    previous: '→ السابق',
    next: 'التالي ←',
    pageOf: 'صفحة {page} من {total}',
    backToBlog: 'العودة للمدونة',
    contents: 'المحتويات'
  },
  blogInteractions: {
    likes: 'إعجاب',
    share: 'مشاركة',
    linkCopied: 'تم نسخ الرابط!',
    comments: 'التعليقات',
    leaveComment: 'اترك تعليقاً',
    yourName: 'اسمك *',
    emailOptional: 'البريد الإلكتروني (اختياري، خاص)',
    writeThoughts: 'اكتب أفكارك...',
    postComment: 'نشر التعليق',
    submitting: 'جارٍ الإرسال...',
    commentSuccess: 'تم إرسال التعليق وهو بانتظار المراجعة.',
    commentError: 'فشل إرسال التعليق'
  },
  projects: {
    title: 'المشاريع',
    subtitle: 'تطبيقات مختارة، معماريات أنظمة وأعمال مفتوحة المصدر.',
    noProjects: 'لا توجد مشاريع منشورة بعد.',
    live: 'معاينة',
    code: 'الكود',
    allProjects: 'كل المشاريع',
    liveDemo: 'عرض حي',
    sourceCode: 'الكود المصدري',
    keyHighlights: 'أبرز الميزات',
    overview: 'نظرة عامة',
    techStack: 'التقنيات المستخدمة',
    gallery: 'المعرض',
    statusCompleted: 'مكتمل',
    statusInProgress: 'قيد التطوير',
    statusArchived: 'مؤرشف'
  },
  resume: {
    title: 'السيرة الذاتية',
    downloadPdf: 'تحميل PDF',
    summary: 'ملخص',
    experience: 'الخبرة العملية',
    noExperience: 'لا توجد خبرات مضافة بعد.',
    present: 'حتى الآن',
    skills: 'المهارات',
    education: 'التعليم',
    certifications: 'الشهادات',
    verifyCredential: 'التحقق من الشهادة'
  },
  contact: {
    title: 'تواصل معي',
    subtitle: 'هل لديك مشروع أو ترغب في التعاون؟ أرسل رسالة مباشرة أدناه.',
    emailLabel: 'البريد:',
    locationLabel: 'الموقع:',
    newsletterTitle: 'النشرة البريدية',
    newsletterDesc: 'هل ترغب في تلقي إشعارات عند نشر مقالات جديدة؟',
    name: 'الاسم *',
    namePlaceholder: 'اسمك',
    email: 'البريد الإلكتروني *',
    emailPlaceholder: 'you@example.com',
    subject: 'الموضوع',
    subjectPlaceholder: 'استفسار مشروع / تعاون',
    company: 'الشركة / المؤسسة (اختياري)',
    companyPlaceholder: 'اسم الشركة',
    phone: 'الهاتف / تيليجرام (اختياري)',
    phonePlaceholder: '+998 ... أو @username',
    budget: 'الميزانية التقديرية (اختياري)',
    budgetPlaceholder: 'مثال: $2k - $5k',
    message: 'الرسالة *',
    messagePlaceholder: 'أخبرني عن مشروعك أو سؤالك...',
    send: 'إرسال الرسالة',
    sending: 'جارٍ الإرسال...',
    sentSuccess: 'تم استلام رسالتك! سأرد عليك قريباً.',
    sentError: 'فشل إرسال الرسالة'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'البريد الإلكتروني للنشرة',
    subscribe: 'اشتراك',
    joining: 'جارٍ الاشتراك...',
    success: 'تم الاشتراك! ستصلك المقالات الجديدة.',
    error: 'فشل الاشتراك'
  },
  blockRenderer: {
    copy: 'نسخ',
    copied: 'تم النسخ'
  },
  translation: {
    translateTo: 'ترجمة إلى {lang}',
    translating: 'جارٍ الترجمة...',
    translatedTo: 'تمت الترجمة إلى {lang}',
    showOriginal: 'عرض النص الأصلي',
    translateBtn: 'ترجمة',
    autoTranslate: 'ترجمة تلقائية',
    translationError: 'فشلت الترجمة.',
    retry: 'إعادة المحاولة',
    searchLanguage: 'ابحث عن لغة...'
  }
};

export default ar;
