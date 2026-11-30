import type { Dictionary } from '../dictionaryType';

const tr: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Projeler',
    resume: 'Özgeçmiş',
    contact: 'İletişim',
    author: 'Yazar',
    toggleTheme: 'Temayı değiştir',
    toggleMenu: 'Menüyü aç',
    language: 'Dil'
  },
  footer: {
    blog: 'Blog',
    projects: 'Projeler',
    resume: 'Özgeçmiş',
    contact: 'İletişim',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Projeler için uygun',
    readBlog: 'Blogu Oku',
    viewProjects: 'Projeleri Gör',
    resumeCv: 'Özgeçmiş / CV',
    contact: 'İletişim',
    latestWriting: 'Son Yazılar',
    allArticles: 'Tüm yazılar →',
    noPosts: 'Henüz yayınlanmış yazı yok.',
    selectedProjects: 'Seçili Projeler',
    allProjects: 'Tüm projeler →',
    noProjects: 'Öne çıkan projeler burada görünecek.',
    technicalStack: 'Teknik Yığın',
    fullResume: 'Tam Özgeçmiş →',
    stayUpdated: 'Güncel kalın',
    stayUpdatedDesc: 'Yeni mühendislik yazıları için abone olun veya doğrudan iletişime geçin.',
    minShort: 'dk'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Teknik makaleler, sistem mimarisi notları, rehberler ve düşünceler.',
    searchPlaceholder: 'Yazılarda ara...',
    all: 'Tümü',
    noPosts: 'Eşleşen yazı bulunamadı.',
    minRead: 'dk okuma',
    views: 'görüntüleme',
    previous: '← Önceki',
    next: 'Sonraki →',
    pageOf: 'Sayfa {page} / {total}',
    backToBlog: 'Bloga Dön',
    contents: 'İçindekiler'
  },
  blogInteractions: {
    likes: 'Beğeni',
    share: 'Paylaş',
    linkCopied: 'Bağlantı kopyalandı!',
    comments: 'Yorumlar',
    leaveComment: 'Yorum bırak',
    yourName: 'Adınız *',
    emailOptional: 'E-posta (isteğe bağlı, gizli)',
    writeThoughts: 'Düşüncelerinizi yazın...',
    postComment: 'Yorum Gönder',
    submitting: 'Gönderiliyor...',
    commentSuccess: 'Yorumunuz gönderildi ve onay bekliyor.',
    commentError: 'Yorum gönderilemedi'
  },
  projects: {
    title: 'Projeler',
    subtitle: 'Seçili uygulamalar, mimariler ve açık kaynak çalışmalar.',
    noProjects: 'Henüz yayınlanmış proje yok.',
    live: 'Canlı',
    code: 'Kod',
    allProjects: 'Tüm Projeler',
    liveDemo: 'Canlı Demo',
    sourceCode: 'Kaynak Kodu',
    keyHighlights: 'Öne Çıkanlar',
    overview: 'Genel Bakış',
    techStack: 'Teknolojiler',
    gallery: 'Galeri',
    statusCompleted: 'Tamamlandı',
    statusInProgress: 'Devam Ediyor',
    statusArchived: 'Arşivlendi'
  },
  resume: {
    title: 'Özgeçmiş',
    downloadPdf: 'PDF İndir',
    summary: 'Özet',
    experience: 'Deneyim',
    noExperience: 'Henüz deneyim eklenmedi.',
    present: 'Günümüz',
    skills: 'Yetenekler',
    education: 'Eğitim',
    certifications: 'Sertifikalar',
    verifyCredential: 'Sertifikayı Doğrula'
  },
  contact: {
    title: 'İletişim',
    subtitle: 'Aklınızda bir proje mi var? Aşağıdan doğrudan mesaj gönderin.',
    emailLabel: 'E-posta:',
    locationLabel: 'Konum:',
    newsletterTitle: 'Bülten',
    newsletterDesc: 'Yeni yazılar yayınlandığında e-posta almak ister misiniz?',
    name: 'Ad *',
    namePlaceholder: 'Adınız',
    email: 'E-posta *',
    emailPlaceholder: 'siz@ornek.com',
    subject: 'Konu',
    subjectPlaceholder: 'Proje talebi / İş birliği',
    company: 'Şirket / Kurum (isteğe bağlı)',
    companyPlaceholder: 'Şirket adı',
    phone: 'Telefon / Telegram (isteğe bağlı)',
    phonePlaceholder: '+998 ... veya @kullanici',
    budget: 'Tahmini Bütçe (isteğe bağlı)',
    budgetPlaceholder: 'örn. $2k - $5k',
    message: 'Mesaj *',
    messagePlaceholder: 'Projeniz, zaman planınız veya sorunuz hakkında yazın...',
    send: 'Mesaj Gönder',
    sending: 'Gönderiliyor...',
    sentSuccess: 'Mesajınız alındı! En kısa sürede dönüş yapacağım.',
    sentError: 'Mesaj gönderilemedi'
  },
  newsletter: {
    placeholder: 'siz@ornek.com',
    ariaLabel: 'Bülten için e-posta adresi',
    subscribe: 'Abone Ol',
    joining: 'Kaydediliyor...',
    success: 'Abone olundu! Yeni yazıları alacaksınız.',
    error: 'Abonelik başarısız'
  },
  blockRenderer: {
    copy: 'Kopyala',
    copied: 'Kopyalandı'
  },
  translation: {
    translateTo: '{lang} diline çevir',
    translating: 'Çevriliyor...',
    translatedTo: '{lang} diline çevrildi',
    showOriginal: 'Orijinali göster',
    translateBtn: 'Çevir',
    autoTranslate: 'Otomatik çeviri',
    translationError: 'Çeviri başarısız oldu.',
    retry: 'Tekrar dene',
    searchLanguage: 'Dil ara...'
  }
};

export default tr;
