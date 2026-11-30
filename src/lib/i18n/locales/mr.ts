import type { Dictionary } from '../dictionaryType';

const mr: Dictionary = {
  nav: {
    blog: 'ब्लॉग',
    projects: 'प्रकल्प',
    resume: 'बायोडेटा',
    contact: 'संपर्क',
    author: 'लेखक',
    toggleTheme: 'थीम बदला',
    toggleMenu: 'मेनू उघडा',
    language: 'भाषा'
  },
  footer: {
    blog: 'ब्लॉग',
    projects: 'प्रकल्प',
    resume: 'बायोडेटा',
    contact: 'संपर्क',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'प्रकल्पांसाठी उपलब्ध',
    readBlog: 'ब्लॉग वाचा',
    viewProjects: 'प्रकल्प पहा',
    resumeCv: 'बायोडेटा / CV',
    contact: 'संपर्क',
    latestWriting: 'ताजे लेख',
    allArticles: 'सर्व लेख →',
    noPosts: 'अद्याप कोणतेही लेख प्रकाशित नाहीत.',
    selectedProjects: 'निवडक प्रकल्प',
    allProjects: 'सर्व प्रकल्प →',
    noProjects: 'निवडक प्रकल्प येथे दिसतील.',
    technicalStack: 'तांत्रिक कौशल्ये',
    fullResume: 'संपूर्ण बायोडेटा →',
    stayUpdated: 'अपडेट रहा',
    stayUpdatedDesc: 'नवीन लेखांसाठी सदस्यता घ्या किंवा थेट संपर्क साधा.',
    minShort: 'मि.'
  },
  blog: {
    title: 'ब्लॉग',
    subtitle: 'तांत्रिक लेख, सिस्टम आर्किटेक्चर नोट्स, मार्गदर्शक आणि विचार.',
    searchPlaceholder: 'लेख शोधा...',
    all: 'सर्व',
    noPosts: 'जुळणारे लेख सापडले नाहीत.',
    minRead: 'मिनिटे वाचन',
    views: 'पाहिले',
    previous: '← मागील',
    next: 'पुढील →',
    pageOf: 'पान {page} / {total}',
    backToBlog: 'ब्लॉगकडे परत',
    contents: 'अनुक्रमणिका'
  },
  blogInteractions: {
    likes: 'आवडले',
    share: 'शेअर करा',
    linkCopied: 'लिंक कॉपी झाली!',
    comments: 'प्रतिक्रिया',
    leaveComment: 'प्रतिक्रिया द्या',
    yourName: 'तुमचे नाव *',
    emailOptional: 'ईमेल (ऐच्छिक, खाजगी)',
    writeThoughts: 'तुमचे विचार लिहा...',
    postComment: 'प्रतिक्रिया पाठवा',
    submitting: 'पाठवत आहे...',
    commentSuccess: 'प्रतिक्रिया पाठवली असून मंजुरीची प्रतीक्षा आहे.',
    commentError: 'प्रतिक्रिया पाठवण्यात अयशस्वी'
  },
  projects: {
    title: 'प्रकल्प',
    subtitle: 'निवडक अ‍ॅप्स, आर्किटेक्चर आणि ओपन-सोर्स कार्य.',
    noProjects: 'अद्याप कोणतेही प्रकल्प प्रकाशित नाहीत.',
    live: 'लाइव्ह',
    code: 'कोड',
    allProjects: 'सर्व प्रकल्प',
    liveDemo: 'लाइव्ह डेमो',
    sourceCode: 'सोर्स कोड',
    keyHighlights: 'मुख्य वैशिष्ट्ये',
    overview: 'सारांश',
    techStack: 'तंत्रज्ञान',
    gallery: 'गॅलरी',
    statusCompleted: 'पूर्ण',
    statusInProgress: 'सुरू आहे',
    statusArchived: 'संग्रहित'
  },
  resume: {
    title: 'बायोडेटा',
    downloadPdf: 'PDF डाउनलोड करा',
    summary: 'सारांश',
    experience: 'अनुभव',
    noExperience: 'अद्याप अनुभव नोंदवलेला नाही.',
    present: 'सध्या',
    skills: 'कौशल्ये',
    education: 'शिक्षण',
    certifications: 'प्रमाणपत्रे',
    verifyCredential: 'प्रमाणपत्र तपासा'
  },
  contact: {
    title: 'संपर्क',
    subtitle: 'प्रकल्प किंवा सहकार्यासाठी खाली थेट संदेश पाठवा.',
    emailLabel: 'ईमेल:',
    locationLabel: 'ठिकाण:',
    newsletterTitle: 'वृत्तपत्र',
    newsletterDesc: 'नवीन लेख प्रकाशित झाल्यावर ईमेलद्वारे माहिती हवी का?',
    name: 'नाव *',
    namePlaceholder: 'तुमचे नाव',
    email: 'ईमेल *',
    emailPlaceholder: 'you@example.com',
    subject: 'विषय',
    subjectPlaceholder: 'प्रकल्प चौकशी / सहकार्य',
    company: 'कंपनी / संस्था (ऐच्छिक)',
    companyPlaceholder: 'कंपनीचे नाव',
    phone: 'फोन / Telegram (ऐच्छिक)',
    phonePlaceholder: '+998 ... किंवा @username',
    budget: 'अंदाजे बजेट (ऐच्छिक)',
    budgetPlaceholder: 'उदा. $2k - $5k',
    message: 'संदेश *',
    messagePlaceholder: 'तुमच्या प्रकल्पाबद्दल किंवा प्रश्नाबद्दल लिहा...',
    send: 'संदेश पाठवा',
    sending: 'पाठवत आहे...',
    sentSuccess: 'संदेश मिळाला! लवकरच उत्तर देईन.',
    sentError: 'संदेश पाठवण्यात त्रुटी'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'वृत्तपत्रासाठी ईमेल',
    subscribe: 'सदस्यता घ्या',
    joining: 'नोंदणी सुरू...',
    success: 'सदस्यता पूर्ण! तुम्हाला नवीन लेख मिळतील.',
    error: 'सदस्यता अयशस्वी'
  },
  blockRenderer: {
    copy: 'कॉपी',
    copied: 'कॉपी झाले'
  },
  translation: {
    translateTo: '{lang} मध्ये भाषांतर करा',
    translating: 'भाषांतर सुरू आहे...',
    translatedTo: '{lang} मध्ये भाषांतरित',
    showOriginal: 'मूळ मजकूर पहा',
    translateBtn: 'भाषांतर करा',
    autoTranslate: 'स्वयंचलित भाषांतर',
    translationError: 'भाषांतर अयशस्वी.',
    retry: 'पुन्हा प्रयत्न करा',
    searchLanguage: 'भाषा शोधा...'
  }
};

export default mr;
