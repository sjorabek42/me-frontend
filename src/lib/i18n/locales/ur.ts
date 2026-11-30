import type { Dictionary } from '../dictionaryType';

const ur: Dictionary = {
  nav: {
    blog: 'بلاگ',
    projects: 'پروجیکٹس',
    resume: 'ریزیومے',
    contact: 'رابطہ',
    author: 'مصنف',
    toggleTheme: 'تھیم تبدیل کریں',
    toggleMenu: 'مینو کھولیں',
    language: 'زبان'
  },
  footer: {
    blog: 'بلاگ',
    projects: 'پروجیکٹس',
    resume: 'ریزیومے',
    contact: 'رابطہ',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'پروجیکٹس کے لیے دستیاب',
    readBlog: 'بلاگ پڑھیں',
    viewProjects: 'پروجیکٹس دیکھیں',
    resumeCv: 'ریزیومے / CV',
    contact: 'رابطہ کریں',
    latestWriting: 'تازہ ترین مضامین',
    allArticles: 'تمام مضامین ←',
    noPosts: 'ابھی کوئی مضمون شائع نہیں ہوا۔',
    selectedProjects: 'منتخب پروجیکٹس',
    allProjects: 'تمام پروجیکٹس ←',
    noProjects: 'منتخب پروجیکٹس یہاں نظر آئیں گے۔',
    technicalStack: 'تکنیکی مہارتیں',
    fullResume: 'مکمل ریزیومے ←',
    stayUpdated: 'باخبر رہیں',
    stayUpdatedDesc: 'نئے مضامین کے لیے سبسکرائب کریں یا براہِ راست رابطہ کریں۔',
    minShort: 'منٹ'
  },
  blog: {
    title: 'بلاگ',
    subtitle: 'تکنیکی مضامین، سسٹم آرکیٹیکچر نوٹس، ٹیوٹوریلز اور خیالات۔',
    searchPlaceholder: 'مضامین تلاش کریں...',
    all: 'سب',
    noPosts: 'کوئی مماثل مضمون نہیں ملا۔',
    minRead: 'منٹ مطالعہ',
    views: 'مناظر',
    previous: '→ پچھلا',
    next: 'اگلا ←',
    pageOf: 'صفحہ {page} از {total}',
    backToBlog: 'بلاگ پر واپس جائیں',
    contents: 'فہرست'
  },
  blogInteractions: {
    likes: 'پسند',
    share: 'شیئر کریں',
    linkCopied: 'لنک کاپی ہو گیا!',
    comments: 'تبصرے',
    leaveComment: 'تبصرہ لکھیں',
    yourName: 'آپ کا نام *',
    emailOptional: 'ای میل (اختیاری، خفیہ)',
    writeThoughts: 'اپنے خیالات لکھیں...',
    postComment: 'تبصرہ بھیجیں',
    submitting: 'بھیجا جا رہا ہے...',
    commentSuccess: 'تبصرہ موصول ہو گیا اور منظوری کا منتظر ہے۔',
    commentError: 'تبصرہ بھیجنے میں ناکامی'
  },
  projects: {
    title: 'پروجیکٹس',
    subtitle: 'منتخب ایپلیکیشنز، آرکیٹیکچرز اور اوپن سورس کام۔',
    noProjects: 'ابھی کوئی پروجیکٹ شائع نہیں ہوا۔',
    live: 'لائیو',
    code: 'کوڈ',
    allProjects: 'تمام پروجیکٹس',
    liveDemo: 'لائیو ڈیمو',
    sourceCode: 'سورس کوڈ',
    keyHighlights: 'اہم نکات',
    overview: 'جائزہ',
    techStack: 'ٹیکنالوجیز',
    gallery: 'گیلری',
    statusCompleted: 'مکمل',
    statusInProgress: 'جاری ہے',
    statusArchived: 'آرکائیو'
  },
  resume: {
    title: 'ریزیومے',
    downloadPdf: 'PDF ڈاؤن لوڈ کریں',
    summary: 'خلاصہ',
    experience: 'تجربہ',
    noExperience: 'ابھی کوئی تجربہ درج نہیں ہے۔',
    present: 'موجودہ',
    skills: 'مہارتیں',
    education: 'تعلیم',
    certifications: 'سرٹیفکیٹس',
    verifyCredential: 'سرٹیفکیٹ کی تصدیق کریں'
  },
  contact: {
    title: 'رابطہ',
    subtitle: 'کوئی پروجیکٹ ہے یا تعاون کرنا چاہتے ہیں؟ نیچے پیغام بھیجیں۔',
    emailLabel: 'ای میل:',
    locationLabel: 'مقام:',
    newsletterTitle: 'نیوز لیٹر',
    newsletterDesc: 'نئے مضامین شائع ہونے پر ای میل حاصل کرنا چاہتے ہیں؟',
    name: 'نام *',
    namePlaceholder: 'آپ کا نام',
    email: 'ای میل *',
    emailPlaceholder: 'you@example.com',
    subject: 'موضوع',
    subjectPlaceholder: 'پروجیکٹ / تعاون',
    company: 'کمپنی / ادارہ (اختیاری)',
    companyPlaceholder: 'کمپنی کا نام',
    phone: 'فون / ٹیلیگرام (اختیاری)',
    phonePlaceholder: '+998 ... یا @username',
    budget: 'متوقع بجٹ (اختیاری)',
    budgetPlaceholder: 'مثلاً $2k - $5k',
    message: 'پیغام *',
    messagePlaceholder: 'اپنے پروجیکٹ یا سوال کے بارے میں لکھیں...',
    send: 'پیغام بھیجیں',
    sending: 'بھیجا جا رہا ہے...',
    sentSuccess: 'پیغام موصول ہو گیا! جلد جواب دوں گا۔',
    sentError: 'پیغام بھیجنے میں خرابی'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'نیوز لیٹر کے لیے ای میل',
    subscribe: 'سبسکرائب کریں',
    joining: 'شامل ہو رہا ہے...',
    success: 'سبسکرائب ہو گیا! آپ کو نئے مضامین ملیں گے۔',
    error: 'سبسکرپشن ناکام'
  },
  blockRenderer: {
    copy: 'کاپی',
    copied: 'کاپی ہو گیا'
  },
  translation: {
    translateTo: '{lang} میں ترجمہ کریں',
    translating: 'ترجمہ ہو رہا ہے...',
    translatedTo: '{lang} میں ترجمہ شدہ',
    showOriginal: 'اصل دکھائیں',
    translateBtn: 'ترجمہ کریں',
    autoTranslate: 'خودکار ترجمہ',
    translationError: 'ترجمہ ناکام ہو گیا۔',
    retry: 'دوبارہ کوشش کریں',
    searchLanguage: 'زبان تلاش کریں...'
  }
};

export default ur;
