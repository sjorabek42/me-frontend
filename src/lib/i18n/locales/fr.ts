import type { Dictionary } from '../dictionaryType';

const fr: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Projets',
    resume: 'CV',
    contact: 'Contact',
    author: 'Auteur',
    toggleTheme: 'Changer le thème',
    toggleMenu: 'Ouvrir le menu',
    language: 'Langue'
  },
  footer: {
    blog: 'Blog',
    projects: 'Projets',
    resume: 'CV',
    contact: 'Contact',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Disponible pour des projets',
    readBlog: 'Lire le Blog',
    viewProjects: 'Voir les Projets',
    resumeCv: 'CV / Parcours',
    contact: 'Contact',
    latestWriting: 'Derniers articles',
    allArticles: 'Tous les articles →',
    noPosts: 'Aucun article publié pour le moment.',
    selectedProjects: 'Projets sélectionnés',
    allProjects: 'Tous les projets →',
    noProjects: 'Les projets sélectionnés apparaîtront ici.',
    technicalStack: 'Stack technique',
    fullResume: 'CV complet →',
    stayUpdated: 'Restez informé',
    stayUpdatedDesc: 'Abonnez-vous pour recevoir les nouveaux articles ou contactez-moi directement.',
    minShort: 'min'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Articles techniques, notes d’architecture, tutoriels et réflexions.',
    searchPlaceholder: 'Rechercher des articles...',
    all: 'Tous',
    noPosts: 'Aucun article correspondant trouvé.',
    minRead: 'min de lecture',
    views: 'vues',
    previous: '← Précédent',
    next: 'Suivant →',
    pageOf: 'Page {page} sur {total}',
    backToBlog: 'Retour au Blog',
    contents: 'Sommaire'
  },
  blogInteractions: {
    likes: "J'aime",
    share: 'Partager',
    linkCopied: 'Lien copié !',
    comments: 'Commentaires',
    leaveComment: 'Laisser un commentaire',
    yourName: 'Votre nom *',
    emailOptional: 'E-mail (optionnel, privé)',
    writeThoughts: 'Écrivez votre commentaire...',
    postComment: 'Publier',
    submitting: 'Envoi...',
    commentSuccess: 'Commentaire envoyé, en attente de modération.',
    commentError: "Échec de l'envoi du commentaire"
  },
  projects: {
    title: 'Projets',
    subtitle: 'Applications sélectionnées, architectures et projets open-source.',
    noProjects: 'Aucun projet publié pour le moment.',
    live: 'Démo',
    code: 'Code',
    allProjects: 'Tous les projets',
    liveDemo: 'Démo en ligne',
    sourceCode: 'Code source',
    keyHighlights: 'Points clés',
    overview: 'Aperçu',
    techStack: 'Technologies',
    gallery: 'Galerie',
    statusCompleted: 'Terminé',
    statusInProgress: 'En cours',
    statusArchived: 'Archivé'
  },
  resume: {
    title: 'CV',
    downloadPdf: 'Télécharger PDF',
    summary: 'Profil',
    experience: 'Expérience',
    noExperience: 'Aucune expérience ajoutée.',
    present: 'Présent',
    skills: 'Compétences',
    education: 'Formation',
    certifications: 'Certifications',
    verifyCredential: 'Vérifier le certificat'
  },
  contact: {
    title: 'Contact',
    subtitle: 'Un projet en tête ou envie de collaborer ? Envoyez un message ci-dessous.',
    emailLabel: 'E-mail :',
    locationLabel: 'Lieu :',
    newsletterTitle: 'Infolettre',
    newsletterDesc: 'Recevoir un e-mail lors de la publication de nouveaux articles ?',
    name: 'Nom *',
    namePlaceholder: 'Votre nom',
    email: 'E-mail *',
    emailPlaceholder: 'vous@exemple.com',
    subject: 'Sujet',
    subjectPlaceholder: 'Demande de projet / Collaboration',
    company: 'Entreprise / Organisation (optionnel)',
    companyPlaceholder: "Nom de l'entreprise",
    phone: 'Téléphone / Telegram (optionnel)',
    phonePlaceholder: '+998 ... ou @pseudo',
    budget: 'Budget estimé (optionnel)',
    budgetPlaceholder: 'ex. 2k$ - 5k$',
    message: 'Message *',
    messagePlaceholder: 'Parlez-moi de votre projet, des délais ou de votre question...',
    send: 'Envoyer',
    sending: 'Envoi...',
    sentSuccess: 'Message reçu ! Je vous répondrai bientôt.',
    sentError: "Échec de l'envoi"
  },
  newsletter: {
    placeholder: 'vous@exemple.com',
    ariaLabel: "Adresse e-mail pour l'infolettre",
    subscribe: "S'abonner",
    joining: 'Envoi...',
    success: 'Abonné ! Vous recevrez les nouveaux articles.',
    error: "Échec de l'abonnement"
  },
  blockRenderer: {
    copy: 'Copier',
    copied: 'Copié'
  },
  translation: {
    translateTo: 'Traduire en {lang}',
    translating: 'Traduction...',
    translatedTo: 'Traduit en {lang}',
    showOriginal: "Afficher l'original",
    translateBtn: 'Traduire',
    autoTranslate: 'Traduction auto',
    translationError: 'Échec de la traduction.',
    retry: 'Réessayer',
    searchLanguage: 'Rechercher une langue...'
  }
};

export default fr;
