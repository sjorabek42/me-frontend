import type { Dictionary } from '../dictionaryType';

const es: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Proyectos',
    resume: 'Currículum',
    contact: 'Contacto',
    author: 'Autor',
    toggleTheme: 'Cambiar tema',
    toggleMenu: 'Abrir menú',
    language: 'Idioma'
  },
  footer: {
    blog: 'Blog',
    projects: 'Proyectos',
    resume: 'Currículum',
    contact: 'Contacto',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Disponible para proyectos',
    readBlog: 'Leer Blog',
    viewProjects: 'Ver Proyectos',
    resumeCv: 'Currículum / CV',
    contact: 'Contacto',
    latestWriting: 'Últimos artículos',
    allArticles: 'Todos los artículos →',
    noPosts: 'Aún no hay artículos publicados.',
    selectedProjects: 'Proyectos destacados',
    allProjects: 'Todos los proyectos →',
    noProjects: 'Los proyectos destacados aparecerán aquí.',
    technicalStack: 'Stack técnico',
    fullResume: 'Currículum completo →',
    stayUpdated: 'Mantente al día',
    stayUpdatedDesc: 'Suscríbete para recibir nuevos artículos técnicos o contáctame directamente.',
    minShort: 'min'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Artículos técnicos, arquitectura de sistemas, tutoriales y notas de ingeniería.',
    searchPlaceholder: 'Buscar artículos...',
    all: 'Todos',
    noPosts: 'No se encontraron artículos.',
    minRead: 'min de lectura',
    views: 'vistas',
    previous: '← Anterior',
    next: 'Siguiente →',
    pageOf: 'Página {page} de {total}',
    backToBlog: 'Volver al Blog',
    contents: 'Contenido'
  },
  blogInteractions: {
    likes: 'Me gusta',
    share: 'Compartir',
    linkCopied: '¡Enlace copiado!',
    comments: 'Comentarios',
    leaveComment: 'Dejar un comentario',
    yourName: 'Tu nombre *',
    emailOptional: 'Correo (opcional, privado)',
    writeThoughts: 'Escribe tus comentarios...',
    postComment: 'Publicar comentario',
    submitting: 'Enviando...',
    commentSuccess: 'Comentario enviado y pendiente de moderación.',
    commentError: 'Error al enviar el comentario'
  },
  projects: {
    title: 'Proyectos',
    subtitle: 'Aplicaciones seleccionadas, arquitecturas y trabajo de código abierto.',
    noProjects: 'Aún no hay proyectos publicados.',
    live: 'Demo',
    code: 'Código',
    allProjects: 'Todos los proyectos',
    liveDemo: 'Demo en vivo',
    sourceCode: 'Código fuente',
    keyHighlights: 'Puntos clave',
    overview: 'Resumen',
    techStack: 'Tecnologías',
    gallery: 'Galería',
    statusCompleted: 'Completado',
    statusInProgress: 'En progreso',
    statusArchived: 'Archivado'
  },
  resume: {
    title: 'Currículum',
    downloadPdf: 'Descargar PDF',
    summary: 'Resumen',
    experience: 'Experiencia',
    noExperience: 'Aún no hay experiencia registrada.',
    present: 'Actualidad',
    skills: 'Habilidades',
    education: 'Educación',
    certifications: 'Certificaciones',
    verifyCredential: 'Verificar credencial'
  },
  contact: {
    title: 'Contacto',
    subtitle: '¿Tienes un proyecto en mente o quieres colaborar? Envía un mensaje abajo.',
    emailLabel: 'Correo:',
    locationLabel: 'Ubicación:',
    newsletterTitle: 'Boletín',
    newsletterDesc: '¿Prefieres recibir avisos por correo cuando publique nuevos artículos?',
    name: 'Nombre *',
    namePlaceholder: 'Tu nombre',
    email: 'Correo *',
    emailPlaceholder: 'tu@ejemplo.com',
    subject: 'Asunto',
    subjectPlaceholder: 'Consulta de proyecto / Colaboración',
    company: 'Empresa / Organización (opcional)',
    companyPlaceholder: 'Nombre de la empresa',
    phone: 'Teléfono / Telegram (opcional)',
    phonePlaceholder: '+998 ... o @usuario',
    budget: 'Presupuesto estimado (opcional)',
    budgetPlaceholder: 'ej. $2k - $5k',
    message: 'Mensaje *',
    messagePlaceholder: 'Cuéntame sobre tu proyecto, plazos o consulta...',
    send: 'Enviar mensaje',
    sending: 'Enviando...',
    sentSuccess: '¡Mensaje recibido! Te responderé pronto.',
    sentError: 'Error al enviar el mensaje'
  },
  newsletter: {
    placeholder: 'tu@ejemplo.com',
    ariaLabel: 'Correo para el boletín',
    subscribe: 'Suscribirse',
    joining: 'Enviando...',
    success: '¡Suscrito! Recibirás nuevos artículos.',
    error: 'Error al suscribirse'
  },
  blockRenderer: {
    copy: 'Copiar',
    copied: 'Copiado'
  },
  translation: {
    translateTo: 'Traducir al {lang}',
    translating: 'Traduciendo...',
    translatedTo: 'Traducido al {lang}',
    showOriginal: 'Ver original',
    translateBtn: 'Traducir',
    autoTranslate: 'Traducción automática',
    translationError: 'Error de traducción.',
    retry: 'Reintentar',
    searchLanguage: 'Buscar idioma...'
  }
};

export default es;
