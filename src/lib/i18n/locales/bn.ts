import type { Dictionary } from '../dictionaryType';

const bn: Dictionary = {
  nav: {
    blog: 'ব্লগ',
    projects: 'প্রজেক্ট',
    resume: 'জীবনবৃত্তান্ত',
    contact: 'যোগাযোগ',
    author: 'লেখক',
    toggleTheme: 'থিম পরিবর্তন করুন',
    toggleMenu: 'মেনু খুলুন',
    language: 'ভাষা'
  },
  footer: {
    blog: 'ব্লগ',
    projects: 'প্রজেক্ট',
    resume: 'জীবনবৃত্তান্ত',
    contact: 'যোগাযোগ',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'প্রজেক্টের জন্য উন্মুক্ত',
    readBlog: 'ব্লগ পড়ুন',
    viewProjects: 'প্রজেক্ট দেখুন',
    resumeCv: 'জীবনবৃত্তান্ত / CV',
    contact: 'যোগাযোগ',
    latestWriting: 'সর্বশেষ লেখা',
    allArticles: 'সব লেখা →',
    noPosts: 'এখনো কোনো লেখা প্রকাশিত হয়নি।',
    selectedProjects: 'নির্বাচিত প্রজেক্ট',
    allProjects: 'সব প্রজেক্ট →',
    noProjects: 'নির্বাচিত প্রজেক্ট এখানে দেখা যাবে।',
    technicalStack: 'প্রযুক্তিগত দক্ষতা',
    fullResume: 'সম্পূর্ণ জীবনবৃত্তান্ত →',
    stayUpdated: 'আপডেট থাকুন',
    stayUpdatedDesc: 'নতুন প্রবন্ধ পেতে সাবস্ক্রাইব করুন অথবা সরাসরি যোগাযোগ করুন।',
    minShort: 'মি.'
  },
  blog: {
    title: 'ব্লগ',
    subtitle: 'প্রযুক্তিগত প্রবন্ধ, সিস্টেম আর্কিটেকচার নোট, টিউটোরিয়াল ও মতামত।',
    searchPlaceholder: 'প্রবন্ধ খুঁজুন...',
    all: 'সব',
    noPosts: 'কোনো মিল থাকা প্রবন্ধ পাওয়া যায়নি।',
    minRead: 'মিনিট পড়া',
    views: 'বার দেখা হয়েছে',
    previous: '← পূর্ববর্তী',
    next: 'পরবর্তী →',
    pageOf: 'পৃষ্ঠা {page} / {total}',
    backToBlog: 'ব্লগে ফিরে যান',
    contents: 'সূচিপত্র'
  },
  blogInteractions: {
    likes: 'পছন্দ',
    share: 'শেয়ার',
    linkCopied: 'লিঙ্ক কপি হয়েছে!',
    comments: 'মন্তব্য',
    leaveComment: 'মন্তব্য লিখুন',
    yourName: 'আপনার নাম *',
    emailOptional: 'ইমেইল (ঐচ্ছিক, গোপন থাকবে)',
    writeThoughts: 'আপনার মতামত লিখুন...',
    postComment: 'মন্তব্য পাঠান',
    submitting: 'পাঠানো হচ্ছে...',
    commentSuccess: 'মন্তব্য পাঠানো হয়েছে, অনুমোদনের অপেক্ষায়।',
    commentError: 'মন্তব্য পাঠাতে ব্যর্থ'
  },
  projects: {
    title: 'প্রজেক্ট',
    subtitle: 'নির্বাচিত অ্যাপ্লিকেশন, আর্কিটেকচার এবং ওপেন-সোর্স কাজ।',
    noProjects: 'এখনো কোনো প্রজেক্ট প্রকাশিত হয়নি।',
    live: 'লাইভ',
    code: 'কোড',
    allProjects: 'সব প্রজেক্ট',
    liveDemo: 'লাইভ ডেমো',
    sourceCode: 'সোর্স কোড',
    keyHighlights: 'মূল বৈশিষ্ট্য',
    overview: 'সংক্ষিপ্ত বিবরণ',
    techStack: 'প্রযুক্তি',
    gallery: 'গ্যালারি',
    statusCompleted: 'সম্পন্ন',
    statusInProgress: 'চলমান',
    statusArchived: 'আর্কাইভ'
  },
  resume: {
    title: 'জীবনবৃত্তান্ত',
    downloadPdf: 'PDF ডাউনলোড',
    summary: 'সারসংক্ষেপ',
    experience: 'অভিজ্ঞতা',
    noExperience: 'এখনো কোনো অভিজ্ঞতা যোগ করা হয়নি।',
    present: 'বর্তমান',
    skills: 'দক্ষতা',
    education: 'শিক্ষা',
    certifications: 'সার্টিফিকেট',
    verifyCredential: 'সার্টিফিকেট যাচাই করুন'
  },
  contact: {
    title: 'যোগাযোগ',
    subtitle: 'কোনো প্রজেক্ট বা সহযোগিতার বিষয়ে কথা বলতে চান? নিচে বার্তা পাঠান।',
    emailLabel: 'ইমেইল:',
    locationLabel: 'অবস্থান:',
    newsletterTitle: 'নিউজলেটার',
    newsletterDesc: 'নতুন লেখা প্রকাশিত হলে ইমেইলে জানতে চান?',
    name: 'নাম *',
    namePlaceholder: 'আপনার নাম',
    email: 'ইমেইল *',
    emailPlaceholder: 'you@example.com',
    subject: 'বিষয়',
    subjectPlaceholder: 'প্রজেক্ট / সহযোগিতা',
    company: 'প্রতিষ্ঠান (ঐচ্ছিক)',
    companyPlaceholder: 'প্রতিষ্ঠানের নাম',
    phone: 'ফোন / Telegram (ঐচ্ছিক)',
    phonePlaceholder: '+998 ... বা @username',
    budget: 'আনুমানিক বাজেট (ঐচ্ছিক)',
    budgetPlaceholder: 'যেমন: $2k - $5k',
    message: 'বার্তা *',
    messagePlaceholder: 'আপনার প্রজেক্ট বা প্রশ্ন সম্পর্কে লিখুন...',
    send: 'বার্তা পাঠান',
    sending: 'পাঠানো হচ্ছে...',
    sentSuccess: 'বার্তা পাওয়া গেছে! শীঘ্রই উত্তর দেব।',
    sentError: 'বার্তা পাঠাতে ব্যর্থ'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'নিউজলেটারের জন্য ইমেইল',
    subscribe: 'সাবস্ক্রাইব',
    joining: 'যুক্ত হচ্ছে...',
    success: 'সাবস্ক্রাইব সম্পন্ন! নতুন লেখা পাবেন।',
    error: 'সাবস্ক্রিপশন ব্যর্থ'
  },
  blockRenderer: {
    copy: 'কপি',
    copied: 'কপি হয়েছে'
  },
  translation: {
    translateTo: '{lang} ভাষায় অনুবাদ করুন',
    translating: 'অনুবাদ হচ্ছে...',
    translatedTo: '{lang} ভাষায় অনূদিত',
    showOriginal: 'মূল লেখা দেখুন',
    translateBtn: 'অনুবাদ করুন',
    autoTranslate: 'স্বয়ংক্রিয় অনুবাদ',
    translationError: 'অনুবাদ ব্যর্থ হয়েছে।',
    retry: 'আবার চেষ্টা করুন',
    searchLanguage: 'ভাষা খুঁজুন...'
  }
};

export default bn;
