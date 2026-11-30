import type { Dictionary } from '../dictionaryType';

const ru: Dictionary = {
  nav: {
    blog: 'Блог',
    projects: 'Проекты',
    resume: 'Резюме',
    contact: 'Контакты',
    author: 'Автор',
    toggleTheme: 'Переключить тему',
    toggleMenu: 'Открыть меню',
    language: 'Язык'
  },
  footer: {
    blog: 'Блог',
    projects: 'Проекты',
    resume: 'Резюме',
    contact: 'Контакты',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Открыт для проектов',
    readBlog: 'Читать блог',
    viewProjects: 'Смотреть проекты',
    resumeCv: 'Резюме / CV',
    contact: 'Контакты',
    latestWriting: 'Последние статьи',
    allArticles: 'Все статьи →',
    noPosts: 'Статьи пока не опубликованы. Войдите в панель автора, чтобы добавить первую запись.',
    selectedProjects: 'Избранные проекты',
    allProjects: 'Все проекты →',
    noProjects: 'Избранные проекты появятся здесь после добавления в панели автора.',
    technicalStack: 'Технический стек',
    fullResume: 'Полное резюме →',
    stayUpdated: 'Будьте в курсе',
    stayUpdatedDesc:
      'Подпишитесь на новые инженерные статьи или свяжитесь напрямую через страницу контактов.',
    minShort: 'мин'
  },
  blog: {
    title: 'Блог',
    subtitle:
      'Технические статьи, заметки об архитектуре систем, руководства и мысли о разработке.',
    searchPlaceholder: 'Поиск статей...',
    all: 'Все',
    noPosts: 'Подходящие статьи не найдены.',
    minRead: 'мин чтения',
    views: 'просм.',
    previous: '← Назад',
    next: 'Далее →',
    pageOf: 'Страница {page} из {total}',
    backToBlog: 'Назад в блог',
    contents: 'Содержание'
  },
  blogInteractions: {
    likes: 'Нравится',
    share: 'Поделиться',
    linkCopied: 'Ссылка скопирована!',
    comments: 'Комментарии',
    leaveComment: 'Оставить комментарий',
    yourName: 'Ваше имя *',
    emailOptional: 'Email (необязательно, скрыт)',
    writeThoughts: 'Напишите ваши мысли...',
    postComment: 'Отправить',
    submitting: 'Отправка...',
    commentSuccess: 'Комментарий отправлен и ожидает модерации.',
    commentError: 'Не удалось отправить комментарий'
  },
  projects: {
    title: 'Проекты',
    subtitle: 'Избранные приложения, архитектуры и open-source разработки.',
    noProjects: 'Проекты пока не опубликованы.',
    live: 'Сайт',
    code: 'Код',
    allProjects: 'Все проекты',
    liveDemo: 'Демо',
    sourceCode: 'Исходный код',
    keyHighlights: 'Ключевые особенности',
    overview: 'Обзор',
    techStack: 'Технологии',
    gallery: 'Галерея',
    statusCompleted: 'Завершён',
    statusInProgress: 'В разработке',
    statusArchived: 'В архиве'
  },
  resume: {
    title: 'Резюме',
    downloadPdf: 'Скачать PDF',
    summary: 'О себе',
    experience: 'Опыт работы',
    noExperience: 'Записи об опыте пока отсутствуют.',
    present: 'По настоящее время',
    skills: 'Навыки',
    education: 'Образование',
    certifications: 'Сертификаты',
    verifyCredential: 'Проверить сертификат'
  },
  contact: {
    title: 'Контакты',
    subtitle: 'Есть проект или хотите сотрудничать? Отправьте сообщение напрямую ниже.',
    emailLabel: 'Email:',
    locationLabel: 'Локация:',
    newsletterTitle: 'Рассылка',
    newsletterDesc: 'Хотите получать редкие уведомления на почту при выходе новых статей?',
    name: 'Имя *',
    namePlaceholder: 'Ваше имя',
    email: 'Email *',
    emailPlaceholder: 'you@example.com',
    subject: 'Тема',
    subjectPlaceholder: 'Запрос по проекту / Сотрудничество',
    company: 'Компания / Организация (необязательно)',
    companyPlaceholder: 'Название компании',
    phone: 'Телефон / Telegram (необязательно)',
    phonePlaceholder: '+998 ... или @username',
    budget: 'Ориентировочный бюджет (необязательно)',
    budgetPlaceholder: 'напр., $2k - $5k',
    message: 'Сообщение *',
    messagePlaceholder: 'Расскажите о проекте, сроках или вашем вопросе...',
    send: 'Отправить сообщение',
    sending: 'Отправка...',
    sentSuccess: 'Сообщение получено! Я скоро отвечу вам.',
    sentError: 'Не удалось отправить сообщение'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'Email для рассылки',
    subscribe: 'Подписаться',
    joining: 'Отправка...',
    success: 'Вы подписаны! Новые статьи будут приходить на почту.',
    error: 'Ошибка подписки'
  },
  blockRenderer: {
    copy: 'Копировать',
    copied: 'Скопировано'
  },
  translation: {
    translateTo: 'Перевести на {lang}',
    translating: 'Переводится...',
    translatedTo: 'Переведено на {lang}',
    showOriginal: 'Показать оригинал',
    translateBtn: 'Перевести',
    autoTranslate: 'Автоперевод',
    translationError: 'Ошибка перевода.',
    retry: 'Повторить',
    searchLanguage: 'Поиск языка...'
  }
};

export default ru;
