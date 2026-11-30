import type { Dictionary } from '../dictionaryType';

const it: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Progetti',
    resume: 'Curriculum',
    contact: 'Contatti',
    author: 'Autore',
    toggleTheme: 'Cambia tema',
    toggleMenu: 'Apri menu',
    language: 'Lingua'
  },
  footer: {
    blog: 'Blog',
    projects: 'Progetti',
    resume: 'Curriculum',
    contact: 'Contatti',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Disponibile per progetti',
    readBlog: 'Leggi il Blog',
    viewProjects: 'Vedi Progetti',
    resumeCv: 'Curriculum / CV',
    contact: 'Contatti',
    latestWriting: 'Ultimi articoli',
    allArticles: 'Tutti gli articoli →',
    noPosts: 'Nessun articolo pubblicato al momento.',
    selectedProjects: 'Progetti selezionati',
    allProjects: 'Tutti i progetti →',
    noProjects: 'I progetti in evidenza appariranno qui.',
    technicalStack: 'Stack tecnologico',
    fullResume: 'Curriculum completo →',
    stayUpdated: 'Resta aggiornato',
    stayUpdatedDesc: 'Iscriviti per nuovi articoli tecnici o contattami direttamente.',
    minShort: 'min'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Articoli tecnici, note di architettura, tutorial e riflessioni.',
    searchPlaceholder: 'Cerca articoli...',
    all: 'Tutti',
    noPosts: 'Nessun articolo corrispondente trovato.',
    minRead: 'min di lettura',
    views: 'visualizzazioni',
    previous: '← Precedente',
    next: 'Successivo →',
    pageOf: 'Pagina {page} di {total}',
    backToBlog: 'Torna al Blog',
    contents: 'Indice'
  },
  blogInteractions: {
    likes: 'Mi piace',
    share: 'Condividi',
    linkCopied: 'Link copiato!',
    comments: 'Commenti',
    leaveComment: 'Lascia un commento',
    yourName: 'Il tuo nome *',
    emailOptional: 'Email (opzionale, privata)',
    writeThoughts: 'Scrivi il tuo commento...',
    postComment: 'Pubblica commento',
    submitting: 'Invio...',
    commentSuccess: 'Commento inviato e in attesa di moderazione.',
    commentError: 'Invio del commento non riuscito'
  },
  projects: {
    title: 'Progetti',
    subtitle: 'Applicazioni selezionate, architetture e progetti open-source.',
    noProjects: 'Nessun progetto pubblicato al momento.',
    live: 'Live',
    code: 'Codice',
    allProjects: 'Tutti i progetti',
    liveDemo: 'Demo live',
    sourceCode: 'Codice sorgente',
    keyHighlights: 'Punti chiave',
    overview: 'Panoramica',
    techStack: 'Tecnologie',
    gallery: 'Galleria',
    statusCompleted: 'Completato',
    statusInProgress: 'In corso',
    statusArchived: 'Archiviato'
  },
  resume: {
    title: 'Curriculum',
    downloadPdf: 'Scarica PDF',
    summary: 'Profilo',
    experience: 'Esperienza',
    noExperience: 'Nessuna esperienza inserita.',
    present: 'Presente',
    skills: 'Competenze',
    education: 'Istruzione',
    certifications: 'Certificazioni',
    verifyCredential: 'Verifica credenziale'
  },
  contact: {
    title: 'Contatti',
    subtitle: 'Hai un progetto in mente o vuoi collaborare? Invia un messaggio qui sotto.',
    emailLabel: 'Email:',
    locationLabel: 'Posizione:',
    newsletterTitle: 'Newsletter',
    newsletterDesc: 'Vuoi ricevere aggiornamenti via email quando pubblico nuovi articoli?',
    name: 'Nome *',
    namePlaceholder: 'Il tuo nome',
    email: 'Email *',
    emailPlaceholder: 'tu@esempio.com',
    subject: 'Oggetto',
    subjectPlaceholder: 'Richiesta progetto / Collaborazione',
    company: 'Azienda / Organizzazione (opzionale)',
    companyPlaceholder: "Nome dell'azienda",
    phone: 'Telefono / Telegram (opzionale)',
    phonePlaceholder: '+998 ... o @username',
    budget: 'Budget stimato (opzionale)',
    budgetPlaceholder: 'es. $2k - $5k',
    message: 'Messaggio *',
    messagePlaceholder: 'Parlami del tuo progetto, tempistiche o domanda...',
    send: 'Invia messaggio',
    sending: 'Invio...',
    sentSuccess: 'Messaggio ricevuto! Ti risponderò presto.',
    sentError: 'Invio non riuscito'
  },
  newsletter: {
    placeholder: 'tu@esempio.com',
    ariaLabel: 'Indirizzo email per la newsletter',
    subscribe: 'Iscriviti',
    joining: 'Invio...',
    success: 'Iscritto! Riceverai i nuovi articoli.',
    error: 'Iscrizione non riuscita'
  },
  blockRenderer: {
    copy: 'Copia',
    copied: 'Copiato'
  },
  translation: {
    translateTo: 'Traduci in {lang}',
    translating: 'Traduzione in corso...',
    translatedTo: 'Tradotto in {lang}',
    showOriginal: 'Mostra originale',
    translateBtn: 'Traduci',
    autoTranslate: 'Traduzione automatica',
    translationError: 'Traduzione non riuscita.',
    retry: 'Riprova',
    searchLanguage: 'Cerca lingua...'
  }
};

export default it;
