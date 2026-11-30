import type { Dictionary } from '../dictionaryType';

const sw: Dictionary = {
  nav: {
    blog: 'Blogu',
    projects: 'Miradi',
    resume: 'Wasifu',
    contact: 'Mawasiliano',
    author: 'Mwandishi',
    toggleTheme: 'Badilisha mandhari',
    toggleMenu: 'Fungua menyu',
    language: 'Lugha'
  },
  footer: {
    blog: 'Blogu',
    projects: 'Miradi',
    resume: 'Wasifu',
    contact: 'Mawasiliano',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Tayari kwa miradi',
    readBlog: 'Soma Blogu',
    viewProjects: 'Tazama Miradi',
    resumeCv: 'Wasifu / CV',
    contact: 'Mawasiliano',
    latestWriting: 'Makala za Hivi Karibuni',
    allArticles: 'Makala zote →',
    noPosts: 'Bado hakuna makala zilizochapishwa.',
    selectedProjects: 'Miradi Teule',
    allProjects: 'Miradi yote →',
    noProjects: 'Miradi teule itaonekana hapa.',
    technicalStack: 'Teknolojia',
    fullResume: 'Wasifu Kamili →',
    stayUpdated: 'Pata taarifa mpya',
    stayUpdatedDesc: 'Jiandikishe kupata makala mpya za uhandisi au wasiliana nami moja kwa moja.',
    minShort: 'dk'
  },
  blog: {
    title: 'Blogu',
    subtitle: 'Makala za kiufundi, usanifu wa mifumo, mafunzo na mawazo.',
    searchPlaceholder: 'Tafuta makala...',
    all: 'Zote',
    noPosts: 'Hakuna makala zinazolingana zilizopatikana.',
    minRead: 'dk kusoma',
    views: 'mitazamo',
    previous: '← Iliyotangulia',
    next: 'Inayofuata →',
    pageOf: 'Ukurasa {page} kati ya {total}',
    backToBlog: 'Rudi kwenye Blogu',
    contents: 'Yaliyomo'
  },
  blogInteractions: {
    likes: 'Vipendwa',
    share: 'Shiriki',
    linkCopied: 'Kiungo kimenakiliwa!',
    comments: 'Maoni',
    leaveComment: 'Acha maoni',
    yourName: 'Jina lako *',
    emailOptional: 'Barua pepe (hiari, siri)',
    writeThoughts: 'Andika mawazo yako...',
    postComment: 'Tuma Maoni',
    submitting: 'Inatuma...',
    commentSuccess: 'Maoni yametumwa na yanasubiri idhini.',
    commentError: 'Imeshindwa kutuma maoni'
  },
  projects: {
    title: 'Miradi',
    subtitle: 'Programu teule, mifumo na kazi za chanzo huria.',
    noProjects: 'Bado hakuna miradi iliyochapishwa.',
    live: 'Moja kwa moja',
    code: 'Msimbo',
    allProjects: 'Miradi Yote',
    liveDemo: 'Onyesho la Moja kwa Moja',
    sourceCode: 'Msimbo Chanzo',
    keyHighlights: 'Mambo Muhimu',
    overview: 'Muhtasari',
    techStack: 'Teknolojia',
    gallery: 'Picha',
    statusCompleted: 'Imekamilika',
    statusInProgress: 'Inaendelea',
    statusArchived: 'Imehifadhiwa'
  },
  resume: {
    title: 'Wasifu',
    downloadPdf: 'Pakua PDF',
    summary: 'Muhtasari',
    experience: 'Uzoefu',
    noExperience: 'Hakuna uzoefu uliowekwa bado.',
    present: 'Sasa',
    skills: 'Ujuzi',
    education: 'Elimu',
    certifications: 'Vyeti',
    verifyCredential: 'Thibitisha Cheti'
  },
  contact: {
    title: 'Mawasiliano',
    subtitle: 'Una mradi au unataka kushirikiana? Tuma ujumbe moja kwa moja hapa chini.',
    emailLabel: 'Barua pepe:',
    locationLabel: 'Mahali:',
    newsletterTitle: 'Jarida',
    newsletterDesc: 'Ungependa kupata taarifa kwa barua pepe makala mpya zinapochapishwa?',
    name: 'Jina *',
    namePlaceholder: 'Jina lako',
    email: 'Barua pepe *',
    emailPlaceholder: 'wewe@mfano.com',
    subject: 'Mada',
    subjectPlaceholder: 'Ombi la mradi / Ushirikiano',
    company: 'Kampuni / Shirika (hiari)',
    companyPlaceholder: 'Jina la kampuni',
    phone: 'Simu / Telegram (hiari)',
    phonePlaceholder: '+998 ... au @username',
    budget: 'Bajeti inayokadiriwa (hiari)',
    budgetPlaceholder: 'mf. $2k - $5k',
    message: 'Ujumbe *',
    messagePlaceholder: 'Niambie kuhusu mradi wako, muda au swali...',
    send: 'Tuma Ujumbe',
    sending: 'Inatuma...',
    sentSuccess: 'Ujumbe umepokelewa! Nitakujibu hivi karibuni.',
    sentError: 'Imeshindwa kutuma ujumbe'
  },
  newsletter: {
    placeholder: 'wewe@mfano.com',
    ariaLabel: 'Barua pepe kwa jarida',
    subscribe: 'Jiandikishe',
    joining: 'Inajiunga...',
    success: 'Umejiandikisha! Utapokea makala mpya.',
    error: 'Usajili umeshindikana'
  },
  blockRenderer: {
    copy: 'Nakili',
    copied: 'Imenakiliwa'
  },
  translation: {
    translateTo: 'Tafsiri kwa {lang}',
    translating: 'Inatafsiri...',
    translatedTo: 'Imetafsiriwa kwa {lang}',
    showOriginal: 'Onyesha asili',
    translateBtn: 'Tafsiri',
    autoTranslate: 'Tafsiri otomatiki',
    translationError: 'Tafsiri imeshindwa.',
    retry: 'Jaribu tena',
    searchLanguage: 'Tafuta lugha...'
  }
};

export default sw;
