import type { Dictionary } from '../dictionaryType';

const ta: Dictionary = {
  nav: {
    blog: 'வலைப்பதிவு',
    projects: 'திட்டங்கள்',
    resume: 'சுயவிவரம்',
    contact: 'தொடர்பு',
    author: 'ஆசிரியர்',
    toggleTheme: 'தீம் மாற்று',
    toggleMenu: 'பட்டியலைத் திற',
    language: 'மொழி'
  },
  footer: {
    blog: 'வலைப்பதிவு',
    projects: 'திட்டங்கள்',
    resume: 'சுயவிவரம்',
    contact: 'தொடர்பு',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'திட்டங்களுக்குத் தயாராக உள்ளார்',
    readBlog: 'வலைப்பதிவைப் படி',
    viewProjects: 'திட்டங்களைப் பார்',
    resumeCv: 'சுயவிவரம் / CV',
    contact: 'தொடர்பு',
    latestWriting: 'சமீபத்திய கட்டுரைகள்',
    allArticles: 'அனைத்து கட்டுரைகளும் →',
    noPosts: 'இன்னும் கட்டுரைகள் வெளியிடப்படவில்லை.',
    selectedProjects: 'தேர்ந்தெடுக்கப்பட்ட திட்டங்கள்',
    allProjects: 'அனைத்து திட்டங்களும் →',
    noProjects: 'முக்கிய திட்டங்கள் இங்கே தோன்றும்.',
    technicalStack: 'தொழில்நுட்பத் திறன்கள்',
    fullResume: 'முழு சுயவிவரம் →',
    stayUpdated: 'தொடர்ந்து இணைந்திருங்கள்',
    stayUpdatedDesc: 'புதிய கட்டுரைகளுக்கு குழுசேரவும் அல்லது நேரடியாகத் தொடர்பு கொள்ளவும்.',
    minShort: 'நிமி'
  },
  blog: {
    title: 'வலைப்பதிவு',
    subtitle: 'தொழில்நுட்பக் கட்டுரைகள், கணினி வடிவமைப்பு குறிப்புகள் மற்றும் வழிகாட்டிகள்.',
    searchPlaceholder: 'கட்டுரைகளைத் தேடு...',
    all: 'அனைத்தும்',
    noPosts: 'பொருத்தமான கட்டுரைகள் இல்லை.',
    minRead: 'நிமிட வாசிப்பு',
    views: 'பார்வைகள்',
    previous: '← முந்தைய',
    next: 'அடுத்தது →',
    pageOf: 'பக்கம் {page} / {total}',
    backToBlog: 'வலைப்பதிவுக்குத் திரும்பு',
    contents: 'உள்ளடக்கம்'
  },
  blogInteractions: {
    likes: 'விருப்பங்கள்',
    share: 'பகிர்',
    linkCopied: 'இணைப்பு நகலெடுக்கப்பட்டது!',
    comments: 'கருத்துகள்',
    leaveComment: 'கருத்து தெரிவிக்கவும்',
    yourName: 'உங்கள் பெயர் *',
    emailOptional: 'மின்னஞ்சல் (விருப்பம், ரகசியம்)',
    writeThoughts: 'உங்கள் கருத்துகளை எழுதுங்கள்...',
    postComment: 'கருத்தை இடுக',
    submitting: 'அனுப்புகிறது...',
    commentSuccess: 'கருத்து அனுப்பப்பட்டது, மதிப்பாய்வுக்காகக் காத்திருக்கிறது.',
    commentError: 'கருத்தை அனுப்ப முடியவில்லை'
  },
  projects: {
    title: 'திட்டங்கள்',
    subtitle: 'தேர்ந்தெடுக்கப்பட்ட பயன்பாடுகள் மற்றும் திறந்த மூலப் பணிகள்.',
    noProjects: 'இன்னும் திட்டங்கள் வெளியிடப்படவில்லை.',
    live: 'நேரலை',
    code: 'குறியீடு',
    allProjects: 'அனைத்து திட்டங்களும்',
    liveDemo: 'நேரலை டெமோ',
    sourceCode: 'மூலக் குறியீடு',
    keyHighlights: 'முக்கிய அம்சங்கள்',
    overview: 'கண்ணோட்டம்',
    techStack: 'தொழில்நுட்பம்',
    gallery: 'படத்தொகுப்பு',
    statusCompleted: 'முடிந்தது',
    statusInProgress: 'நடைபெறுகிறது',
    statusArchived: 'காப்பகப்படுத்தப்பட்டது'
  },
  resume: {
    title: 'சுயவிவரம்',
    downloadPdf: 'PDF பதிவிறக்கம்',
    summary: 'சுருக்கம்',
    experience: 'அனுபவம்',
    noExperience: 'இன்னும் அனுபவம் சேர்க்கப்படவில்லை.',
    present: 'தற்போது',
    skills: 'திறன்கள்',
    education: 'கல்வி',
    certifications: 'சான்றிதழ்கள்',
    verifyCredential: 'சான்றிதழை சரிபார்'
  },
  contact: {
    title: 'தொடர்பு',
    subtitle: 'திட்டம் அல்லது ஒத்துழைப்பு குறித்து கீழே நேரடியாகச் செய்தி அனுப்பவும்.',
    emailLabel: 'மின்னஞ்சல்:',
    locationLabel: 'இடம்:',
    newsletterTitle: 'செய்திமடல்',
    newsletterDesc: 'புதிய கட்டுரைகள் வெளியிடப்படும்போது மின்னஞ்சல் பெற விரும்புகிறீர்களா?',
    name: 'பெயர் *',
    namePlaceholder: 'உங்கள் பெயர்',
    email: 'மின்னஞ்சல் *',
    emailPlaceholder: 'you@example.com',
    subject: 'பொருள்',
    subjectPlaceholder: 'திட்ட விசாரணை / ஒத்துழைப்பு',
    company: 'நிறுவனம் (விருப்பம்)',
    companyPlaceholder: 'நிறுவனத்தின் பெயர்',
    phone: 'தொலைபேசி / Telegram (விருப்பம்)',
    phonePlaceholder: '+998 ... அல்லது @username',
    budget: 'மதிப்பிடப்பட்ட பட்ஜெட் (விருப்பம்)',
    budgetPlaceholder: 'எ.கா. $2k - $5k',
    message: 'செய்தி *',
    messagePlaceholder: 'உங்கள் திட்டம் அல்லது கேள்வி பற்றி எழுதுங்கள்...',
    send: 'செய்தி அனுப்பு',
    sending: 'அனுப்புகிறது...',
    sentSuccess: 'செய்தி பெறப்பட்டது! விரைவில் பதிலளிக்கிறேன்.',
    sentError: 'செய்தி அனுப்ப முடியவில்லை'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'செய்திமடலுக்கான மின்னஞ்சல்',
    subscribe: 'குழுசேர்',
    joining: 'இணைகிறது...',
    success: 'குழுசேர்ந்தீர்கள்! புதிய கட்டுரைகள் கிடைக்கும்.',
    error: 'குழுசேர்வதில் பிழை'
  },
  blockRenderer: {
    copy: 'நகலெடு',
    copied: 'நகலெடுக்கப்பட்டது'
  },
  translation: {
    translateTo: '{lang} மொழியில் மொழிபெயர்',
    translating: 'மொழிபெயர்க்கிறது...',
    translatedTo: '{lang} மொழியில் மொழிபெயர்க்கப்பட்டது',
    showOriginal: 'அசலைக் காட்டு',
    translateBtn: 'மொழிபெயர்',
    autoTranslate: 'தானியங்கி மொழிபெயர்ப்பு',
    translationError: 'மொழிபெயர்ப்பு தோல்வியடைந்தது.',
    retry: 'மீண்டும் முயற்சி',
    searchLanguage: 'மொழியைத் தேடு...'
  }
};

export default ta;
