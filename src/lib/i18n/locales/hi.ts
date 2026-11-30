import type { Dictionary } from '../dictionaryType';

const hi: Dictionary = {
  nav: {
    blog: 'ब्लॉग',
    projects: 'प्रोजेक्ट्स',
    resume: 'रिज़्यूमे',
    contact: 'संपर्क',
    author: 'लेखक',
    toggleTheme: 'थीम बदलें',
    toggleMenu: 'मेनू खोलें',
    language: 'भाषा'
  },
  footer: {
    blog: 'ब्लॉग',
    projects: 'प्रोजेक्ट्स',
    resume: 'रिज़्यूमे',
    contact: 'संपर्क',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'प्रोजेक्ट्स के लिए उपलब्ध',
    readBlog: 'ब्लॉग पढ़ें',
    viewProjects: 'प्रोजेक्ट्स देखें',
    resumeCv: 'रिज़्यूमे / CV',
    contact: 'संपर्क करें',
    latestWriting: 'नवीनतम लेख',
    allArticles: 'सभी लेख →',
    noPosts: 'अभी कोई लेख प्रकाशित नहीं हुआ है।',
    selectedProjects: 'प्रमुख प्रोजेक्ट्स',
    allProjects: 'सभी प्रोजेक्ट्स →',
    noProjects: 'प्रमुख प्रोजेक्ट्स यहाँ दिखाई देंगे।',
    technicalStack: 'तकनीकी कौशल',
    fullResume: 'पूरा रिज़्यूमे →',
    stayUpdated: 'अपडेट रहें',
    stayUpdatedDesc: 'नए इंजीनियरिंग लेखों के लिए सब्सक्राइब करें या सीधे संपर्क करें।',
    minShort: 'मि.'
  },
  blog: {
    title: 'ब्लॉग',
    subtitle: 'तकनीकी लेख, सिस्टम आर्किटेक्चर नोट्स, ट्यूटोरियल और विचार।',
    searchPlaceholder: 'लेख खोजें...',
    all: 'सभी',
    noPosts: 'कोई मेल खाने वाला लेख नहीं मिला।',
    minRead: 'मिनट पठन',
    views: 'बार देखा गया',
    previous: '← पिछला',
    next: 'अगला →',
    pageOf: 'पृष्ठ {page} / {total}',
    backToBlog: 'ब्लॉग पर वापस जाएं',
    contents: 'विषय सूची'
  },
  blogInteractions: {
    likes: 'पसंद',
    share: 'शेयर करें',
    linkCopied: 'लिंक कॉपी हो गया!',
    comments: 'टिप्पणियाँ',
    leaveComment: 'टिप्पणी लिखें',
    yourName: 'आपका नाम *',
    emailOptional: 'ईमेल (वैकल्पिक, निजी)',
    writeThoughts: 'अपने विचार लिखें...',
    postComment: 'टिप्पणी भेजें',
    submitting: 'भेजा जा रहा है...',
    commentSuccess: 'टिप्पणी भेज दी गई है और समीक्षा की प्रतीक्षा में है।',
    commentError: 'टिप्पणी भेजने में विफल'
  },
  projects: {
    title: 'प्रोजेक्ट्स',
    subtitle: 'चयनित एप्लिकेशन, आर्किटेक्चर और ओपन-सोर्स कार्य।',
    noProjects: 'अभी कोई प्रोजेक्ट प्रकाशित नहीं है।',
    live: 'लाइव',
    code: 'कोड',
    allProjects: 'सभी प्रोजेक्ट्स',
    liveDemo: 'लाइव डेमो',
    sourceCode: 'सोर्स कोड',
    keyHighlights: 'मुख्य विशेषताएँ',
    overview: 'विवरण',
    techStack: 'टेक स्टैक',
    gallery: 'गैलरी',
    statusCompleted: 'पूर्ण',
    statusInProgress: 'प्रगति पर',
    statusArchived: 'संग्रहीत'
  },
  resume: {
    title: 'रिज़्यूमे',
    downloadPdf: 'PDF डाउनलोड करें',
    summary: 'सारांश',
    experience: 'अनुभव',
    noExperience: 'अभी कोई अनुभव दर्ज नहीं है।',
    present: 'वर्तमान',
    skills: 'कौशल',
    education: 'शिक्षा',
    certifications: 'प्रमाणपत्र',
    verifyCredential: 'प्रमाणपत्र सत्यापित करें'
  },
  contact: {
    title: 'संपर्क',
    subtitle: 'कोई प्रोजेक्ट है या सहयोग करना चाहते हैं? नीचे संदेश भेजें।',
    emailLabel: 'ईमेल:',
    locationLabel: 'स्थान:',
    newsletterTitle: 'न्यूज़लेटर',
    newsletterDesc: 'नए लेख प्रकाशित होने पर ईमेल अपडेट प्राप्त करना चाहते हैं?',
    name: 'नाम *',
    namePlaceholder: 'आपका नाम',
    email: 'ईमेल *',
    emailPlaceholder: 'you@example.com',
    subject: 'विषय',
    subjectPlaceholder: 'प्रोजेक्ट पूछताछ / सहयोग',
    company: 'कंपनी / संस्था (वैकल्पिक)',
    companyPlaceholder: 'कंपनी का नाम',
    phone: 'फ़ोन / Telegram (वैकल्पिक)',
    phonePlaceholder: '+998 ... या @username',
    budget: 'अनुमानित बजट (वैकल्पिक)',
    budgetPlaceholder: 'उदा. $2k - $5k',
    message: 'संदेश *',
    messagePlaceholder: 'अपने प्रोजेक्ट, समय-सीमा या प्रश्न के बारे में बताएं...',
    send: 'संदेश भेजें',
    sending: 'भेजा जा रहा है...',
    sentSuccess: 'संदेश प्राप्त हुआ! मैं जल्द ही उत्तर दूँगा।',
    sentError: 'संदेश भेजने में त्रुटि'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'न्यूज़लेटर के लिए ईमेल',
    subscribe: 'सब्सक्राइब करें',
    joining: 'जुड़ रहा है...',
    success: 'सब्सक्राइब हो गया! आपको नए लेख मिलेंगे।',
    error: 'सब्सक्रिप्शन विफल'
  },
  blockRenderer: {
    copy: 'कॉपी करें',
    copied: 'कॉपी किया गया'
  },
  translation: {
    translateTo: '{lang} में अनुवाद करें',
    translating: 'अनुवाद हो रहा है...',
    translatedTo: '{lang} में अनुवादित',
    showOriginal: 'मूल दिखाएं',
    translateBtn: 'अनुवाद करें',
    autoTranslate: 'स्वतः अनुवाद',
    translationError: 'अनुवाद विफल।',
    retry: 'पुनः प्रयास करें',
    searchLanguage: 'भाषा खोजें...'
  }
};

export default hi;
