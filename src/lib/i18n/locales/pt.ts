import type { Dictionary } from '../dictionaryType';

const pt: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Projetos',
    resume: 'Currículo',
    contact: 'Contato',
    author: 'Autor',
    toggleTheme: 'Alternar tema',
    toggleMenu: 'Abrir menu',
    language: 'Idioma'
  },
  footer: {
    blog: 'Blog',
    projects: 'Projetos',
    resume: 'Currículo',
    contact: 'Contato',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Disponível para projetos',
    readBlog: 'Ler Blog',
    viewProjects: 'Ver Projetos',
    resumeCv: 'Currículo / CV',
    contact: 'Contato',
    latestWriting: 'Últimos artigos',
    allArticles: 'Todos os artigos →',
    noPosts: 'Nenhum artigo publicado ainda.',
    selectedProjects: 'Projetos selecionados',
    allProjects: 'Todos os projetos →',
    noProjects: 'Os projetos em destaque aparecerão aqui.',
    technicalStack: 'Stack técnica',
    fullResume: 'Currículo completo →',
    stayUpdated: 'Fique atualizado',
    stayUpdatedDesc: 'Inscreva-se para novos artigos de engenharia ou entre em contato.',
    minShort: 'min'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Artigos técnicos, arquitetura de sistemas, tutoriais e notas.',
    searchPlaceholder: 'Pesquisar artigos...',
    all: 'Todos',
    noPosts: 'Nenhum artigo encontrado.',
    minRead: 'min de leitura',
    views: 'visualizações',
    previous: '← Anterior',
    next: 'Próximo →',
    pageOf: 'Página {page} de {total}',
    backToBlog: 'Voltar ao Blog',
    contents: 'Índice'
  },
  blogInteractions: {
    likes: 'Curtidas',
    share: 'Compartilhar',
    linkCopied: 'Link copiado!',
    comments: 'Comentários',
    leaveComment: 'Deixar um comentário',
    yourName: 'Seu nome *',
    emailOptional: 'E-mail (opcional, privado)',
    writeThoughts: 'Escreva seus comentários...',
    postComment: 'Enviar comentário',
    submitting: 'Enviando...',
    commentSuccess: 'Comentário enviado e aguardando moderação.',
    commentError: 'Falha ao enviar comentário'
  },
  projects: {
    title: 'Projetos',
    subtitle: 'Aplicações selecionadas, arquiteturas e código aberto.',
    noProjects: 'Nenhum projeto publicado ainda.',
    live: 'Demo',
    code: 'Código',
    allProjects: 'Todos os projetos',
    liveDemo: 'Demo ao vivo',
    sourceCode: 'Código-fonte',
    keyHighlights: 'Destaques',
    overview: 'Visão geral',
    techStack: 'Tecnologias',
    gallery: 'Galeria',
    statusCompleted: 'Concluído',
    statusInProgress: 'Em andamento',
    statusArchived: 'Arquivado'
  },
  resume: {
    title: 'Currículo',
    downloadPdf: 'Baixar PDF',
    summary: 'Resumo',
    experience: 'Experiência',
    noExperience: 'Nenhuma experiência registrada.',
    present: 'Atual',
    skills: 'Habilidades',
    education: 'Educação',
    certifications: 'Certificações',
    verifyCredential: 'Verificar credencial'
  },
  contact: {
    title: 'Contato',
    subtitle: 'Tem um projeto em mente ou quer colaborar? Envie uma mensagem abaixo.',
    emailLabel: 'E-mail:',
    locationLabel: 'Local:',
    newsletterTitle: 'Newsletter',
    newsletterDesc: 'Deseja receber avisos por e-mail quando novos artigos forem publicados?',
    name: 'Nome *',
    namePlaceholder: 'Seu nome',
    email: 'E-mail *',
    emailPlaceholder: 'voce@exemplo.com',
    subject: 'Assunto',
    subjectPlaceholder: 'Consulta de projeto / Colaboração',
    company: 'Empresa / Organização (opcional)',
    companyPlaceholder: 'Nome da empresa',
    phone: 'Telefone / Telegram (opcional)',
    phonePlaceholder: '+998 ... ou @usuario',
    budget: 'Orçamento estimado (opcional)',
    budgetPlaceholder: 'ex. $2k - $5k',
    message: 'Mensagem *',
    messagePlaceholder: 'Conte sobre seu projeto, prazo ou dúvida...',
    send: 'Enviar mensagem',
    sending: 'Enviando...',
    sentSuccess: 'Mensagem recebida! Responderei em breve.',
    sentError: 'Falha ao enviar mensagem'
  },
  newsletter: {
    placeholder: 'voce@exemplo.com',
    ariaLabel: 'E-mail para newsletter',
    subscribe: 'Inscrever-se',
    joining: 'Enviando...',
    success: 'Inscrito! Você receberá novos artigos.',
    error: 'Falha na inscrição'
  },
  blockRenderer: {
    copy: 'Copiar',
    copied: 'Copiado'
  },
  translation: {
    translateTo: 'Traduzir para {lang}',
    translating: 'Traduzindo...',
    translatedTo: 'Traduzido para {lang}',
    showOriginal: 'Mostrar original',
    translateBtn: 'Traduzir',
    autoTranslate: 'Tradução automática',
    translationError: 'Falha na tradução.',
    retry: 'Tentar novamente',
    searchLanguage: 'Buscar idioma...'
  }
};

export default pt;
