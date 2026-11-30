import type { Dictionary } from '../dictionaryType';

const de: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Projekte',
    resume: 'Lebenslauf',
    contact: 'Kontakt',
    author: 'Autor',
    toggleTheme: 'Design wechseln',
    toggleMenu: 'Menü öffnen',
    language: 'Sprache'
  },
  footer: {
    blog: 'Blog',
    projects: 'Projekte',
    resume: 'Lebenslauf',
    contact: 'Kontakt',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Verfügbar für Projekte',
    readBlog: 'Blog lesen',
    viewProjects: 'Projekte ansehen',
    resumeCv: 'Lebenslauf / CV',
    contact: 'Kontakt',
    latestWriting: 'Neueste Artikel',
    allArticles: 'Alle Artikel →',
    noPosts: 'Noch keine Artikel veröffentlicht.',
    selectedProjects: 'Ausgewählte Projekte',
    allProjects: 'Alle Projekte →',
    noProjects: 'Ausgewählte Projekte erscheinen hier.',
    technicalStack: 'Tech-Stack',
    fullResume: 'Vollständiger Lebenslauf →',
    stayUpdated: 'Auf dem Laufenden bleiben',
    stayUpdatedDesc: 'Abonnieren Sie neue Engineering-Artikel oder kontaktieren Sie mich direkt.',
    minShort: 'Min'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Technische Artikel, Systemarchitektur-Notizen, Tutorials und Gedanken.',
    searchPlaceholder: 'Artikel suchen...',
    all: 'Alle',
    noPosts: 'Keine passenden Artikel gefunden.',
    minRead: 'Min. Lesezeit',
    views: 'Aufrufe',
    previous: '← Zurück',
    next: 'Weiter →',
    pageOf: 'Seite {page} von {total}',
    backToBlog: 'Zurück zum Blog',
    contents: 'Inhalt'
  },
  blogInteractions: {
    likes: 'Gefällt mir',
    share: 'Teilen',
    linkCopied: 'Link kopiert!',
    comments: 'Kommentare',
    leaveComment: 'Kommentar hinterlassen',
    yourName: 'Ihr Name *',
    emailOptional: 'E-Mail (optional, privat)',
    writeThoughts: 'Schreiben Sie Ihre Gedanken...',
    postComment: 'Kommentar senden',
    submitting: 'Wird gesendet...',
    commentSuccess: 'Kommentar eingereicht und wartet auf Freigabe.',
    commentError: 'Kommentar konnte nicht gesendet werden'
  },
  projects: {
    title: 'Projekte',
    subtitle: 'Ausgewählte Anwendungen, Architekturen und Open-Source-Projekte.',
    noProjects: 'Noch keine Projekte veröffentlicht.',
    live: 'Live',
    code: 'Code',
    allProjects: 'Alle Projekte',
    liveDemo: 'Live-Demo',
    sourceCode: 'Quellcode',
    keyHighlights: 'Highlights',
    overview: 'Überblick',
    techStack: 'Tech-Stack',
    gallery: 'Galerie',
    statusCompleted: 'Abgeschlossen',
    statusInProgress: 'In Arbeit',
    statusArchived: 'Archiviert'
  },
  resume: {
    title: 'Lebenslauf',
    downloadPdf: 'PDF herunterladen',
    summary: 'Zusammenfassung',
    experience: 'Erfahrung',
    noExperience: 'Noch keine Berufserfahrung eingetragen.',
    present: 'Heute',
    skills: 'Fähigkeiten',
    education: 'Ausbildung',
    certifications: 'Zertifikate',
    verifyCredential: 'Zertifikat prüfen'
  },
  contact: {
    title: 'Kontakt',
    subtitle: 'Haben Sie ein Projekt im Sinn? Senden Sie unten direkt eine Nachricht.',
    emailLabel: 'E-Mail:',
    locationLabel: 'Standort:',
    newsletterTitle: 'Newsletter',
    newsletterDesc: 'Möchten Sie bei neuen Artikeln per E-Mail benachrichtigt werden?',
    name: 'Name *',
    namePlaceholder: 'Ihr Name',
    email: 'E-Mail *',
    emailPlaceholder: 'sie@beispiel.de',
    subject: 'Betreff',
    subjectPlaceholder: 'Projektanfrage / Zusammenarbeit',
    company: 'Unternehmen / Organisation (optional)',
    companyPlaceholder: 'Firmenname',
    phone: 'Telefon / Telegram (optional)',
    phonePlaceholder: '+998 ... oder @benutzername',
    budget: 'Geschätztes Budget (optional)',
    budgetPlaceholder: 'z. B. 2k$ - 5k$',
    message: 'Nachricht *',
    messagePlaceholder: 'Erzählen Sie mir von Ihrem Projekt, Zeitplan oder Ihrer Frage...',
    send: 'Nachricht senden',
    sending: 'Wird gesendet...',
    sentSuccess: 'Nachricht erhalten! Ich melde mich bald.',
    sentError: 'Senden fehlgeschlagen'
  },
  newsletter: {
    placeholder: 'sie@beispiel.de',
    ariaLabel: 'E-Mail-Adresse für Newsletter',
    subscribe: 'Abonnieren',
    joining: 'Wird gesendet...',
    success: 'Abonniert! Sie erhalten neue Artikel.',
    error: 'Abonnement fehlgeschlagen'
  },
  blockRenderer: {
    copy: 'Kopieren',
    copied: 'Kopiert'
  },
  translation: {
    translateTo: 'Auf {lang} übersetzen',
    translating: 'Wird übersetzt...',
    translatedTo: 'Auf {lang} übersetzt',
    showOriginal: 'Original anzeigen',
    translateBtn: 'Übersetzen',
    autoTranslate: 'Automatisch übersetzen',
    translationError: 'Übersetzung fehlgeschlagen.',
    retry: 'Erneut versuchen',
    searchLanguage: 'Sprache suchen...'
  }
};

export default de;
