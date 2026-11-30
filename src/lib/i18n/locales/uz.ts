import type { Dictionary } from '../dictionaryType';

const uz: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Loyihalar',
    resume: 'Rezyume',
    contact: 'Aloqa',
    author: 'Muallif',
    toggleTheme: 'Mavzuni almashtirish',
    toggleMenu: 'Menyuni ochish',
    language: 'Til'
  },
  footer: {
    blog: 'Blog',
    projects: 'Loyihalar',
    resume: 'Rezyume',
    contact: 'Aloqa',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Loyihalar uchun ochiq',
    readBlog: "Blogni o'qish",
    viewProjects: "Loyihalarni ko'rish",
    resumeCv: 'Rezyume / CV',
    contact: 'Aloqa',
    latestWriting: "So'nggi maqolalar",
    allArticles: 'Barcha maqolalar →',
    noPosts: "Hozircha maqolalar chop etilmagan. Birinchi maqolani muallif panelidan qo'shing.",
    selectedProjects: 'Tanlangan loyihalar',
    allProjects: 'Barcha loyihalar →',
    noProjects: "Tanlangan loyihalar muallif panelidan qo'shilgandan so'ng bu yerda ko'rinadi.",
    technicalStack: 'Texnik bilimlar',
    fullResume: "To'liq rezyume →",
    stayUpdated: 'Yangiliklardan xabardor bo‘ling',
    stayUpdatedDesc:
      "Yangi muhandislik maqolalariga obuna bo'ling yoki aloqa sahifasi orqali bog'laning.",
    minShort: 'daq'
  },
  blog: {
    title: 'Blog',
    subtitle:
      "Texnik maqolalar, tizim arxitekturasi bo'yicha qaydlar, qo'llanmalar va dasturlash haqida fikrlar.",
    searchPlaceholder: 'Maqolalarni qidirish...',
    all: 'Barchasi',
    noPosts: 'Mos keladigan maqolalar topilmadi.',
    minRead: "daq o'qish",
    views: "ko'rish",
    previous: '← Oldingi',
    next: 'Keyingi →',
    pageOf: '{page} / {total}-sahifa',
    backToBlog: 'Blogga qaytish',
    contents: 'Mundarija'
  },
  blogInteractions: {
    likes: 'Yoqdi',
    share: 'Ulashish',
    linkCopied: 'Havola nusxalandi!',
    comments: 'Izohlar',
    leaveComment: 'Izoh qoldirish',
    yourName: 'Ismingiz *',
    emailOptional: 'Email (ixtiyoriy, maxfiy saqlanadi)',
    writeThoughts: 'Fikringizni yozing...',
    postComment: 'Izoh yuborish',
    submitting: 'Yuborilmoqda...',
    commentSuccess: 'Izoh yuborildi va moderatsiyani kutmoqda.',
    commentError: 'Izoh yuborishda xatolik yuz berdi'
  },
  projects: {
    title: 'Loyihalar',
    subtitle: 'Tanlangan ilovalar, tizim arxitekturalari va ochiq kodli ishlanmalar.',
    noProjects: "Hozircha loyihalar chop etilmagan.",
    live: 'Sayt',
    code: 'Kod',
    allProjects: 'Barcha loyihalar',
    liveDemo: 'Jonli demo',
    sourceCode: 'Manba kodi',
    keyHighlights: 'Asosiy yutuqlar',
    overview: 'Umumiy tavsif',
    techStack: 'Texnologiyalar',
    gallery: 'Galereya',
    statusCompleted: 'Tugallangan',
    statusInProgress: 'Jarayonda',
    statusArchived: 'Arxivlangan'
  },
  resume: {
    title: 'Rezyume',
    downloadPdf: 'PDF yuklab olish',
    summary: 'Qisqacha ma’lumot',
    experience: 'Ish tajribasi',
    noExperience: "Hozircha ish tajribasi qo'shilmagan.",
    present: 'Hozirgacha',
    skills: "Ko'nikmalar",
    education: "Ta'lim",
    certifications: 'Sertifikatlar',
    verifyCredential: 'Sertifikatni tekshirish'
  },
  contact: {
    title: 'Aloqa',
    subtitle:
      'Loyihangiz bormi yoki hamkorlik qilmoqchimisiz? Quyida bevosita xabar yuboring.',
    emailLabel: 'Email:',
    locationLabel: 'Manzil:',
    newsletterTitle: 'Axborot byulleteni',
    newsletterDesc:
      'Yangi maqolalar chop etilganda email orqali xabardor bo‘lishni xohlaysizmi?',
    name: 'Ism *',
    namePlaceholder: 'Ismingiz',
    email: 'Email *',
    emailPlaceholder: 'siz@example.com',
    subject: 'Mavzu',
    subjectPlaceholder: 'Loyiha / Hamkorlik masalasi',
    company: 'Kompaniya / Tashkilot (ixtiyoriy)',
    companyPlaceholder: 'Kompaniya nomi',
    phone: 'Telefon / Telegram (ixtiyoriy)',
    phonePlaceholder: '+998 ... yoki @username',
    budget: 'Taxminiy byudjet (ixtiyoriy)',
    budgetPlaceholder: 'masalan, $2k - $5k',
    message: 'Xabar *',
    messagePlaceholder: 'Loyihangiz, muddatlar yoki savolingiz haqida yozing...',
    send: 'Xabar yuborish',
    sending: 'Yuborilmoqda...',
    sentSuccess: 'Xabaringiz qabul qilindi! Tez orada javob beraman.',
    sentError: 'Xabar yuborishda xatolik yuz berdi'
  },
  newsletter: {
    placeholder: 'siz@example.com',
    ariaLabel: 'Yangiliklar uchun email manzili',
    subscribe: 'Obuna bo‘lish',
    joining: 'Yuborilmoqda...',
    success: 'Obuna bo‘ldingiz! Yangi maqolalarni olasiz.',
    error: 'Obuna bo‘lishda xatolik'
  },
  blockRenderer: {
    copy: 'Nusxalash',
    copied: 'Nusxalandi'
  },
  translation: {
    translateTo: "{lang} tiliga tarjima qilish",
    translating: 'Tarjima qilinmoqda...',
    translatedTo: "{lang} tiliga tarjima qilindi",
    showOriginal: "Asl matnni ko'rsatish",
    translateBtn: 'Tarjima qilish',
    autoTranslate: 'Avtomatik tarjima',
    translationError: 'Tarjima qilishda xatolik yuz berdi.',
    retry: 'Qayta urinish',
    searchLanguage: 'Tilni qidirish...'
  }
};

export default uz;
