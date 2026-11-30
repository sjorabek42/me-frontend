import type { Dictionary } from '../dictionaryType';

const ja: Dictionary = {
  nav: {
    blog: 'ブログ',
    projects: 'プロジェクト',
    resume: '履歴書',
    contact: 'お問い合わせ',
    author: '著者',
    toggleTheme: 'テーマ切替',
    toggleMenu: 'メニュー',
    language: '言語'
  },
  footer: {
    blog: 'ブログ',
    projects: 'プロジェクト',
    resume: '履歴書',
    contact: 'お問い合わせ',
    rss: 'RSS'
  },
  home: {
    availableDefault: '案件のご相談可能',
    readBlog: 'ブログを読む',
    viewProjects: 'プロジェクトを見る',
    resumeCv: '履歴書 / CV',
    contact: 'お問い合わせ',
    latestWriting: '最新記事',
    allArticles: 'すべての記事 →',
    noPosts: '公開された記事はまだありません。',
    selectedProjects: '注目プロジェクト',
    allProjects: 'すべてのプロジェクト →',
    noProjects: '注目プロジェクトがここに表示されます。',
    technicalStack: '技術スタック',
    fullResume: '履歴書の詳細 →',
    stayUpdated: '最新情報を受け取る',
    stayUpdatedDesc: '新しい技術記事を購読するか、お問い合わせページからご連絡ください。',
    minShort: '分'
  },
  blog: {
    title: 'ブログ',
    subtitle: '技術記事、システム設計ノート、チュートリアル、開発の考察。',
    searchPlaceholder: '記事を検索...',
    all: 'すべて',
    noPosts: '一致する記事が見つかりませんでした。',
    minRead: '分で読めます',
    views: '閲覧',
    previous: '← 前へ',
    next: '次へ →',
    pageOf: '{page} / {total} ページ',
    backToBlog: 'ブログに戻る',
    contents: '目次'
  },
  blogInteractions: {
    likes: 'いいね',
    share: '共有',
    linkCopied: 'リンクをコピーしました！',
    comments: 'コメント',
    leaveComment: 'コメントを残す',
    yourName: 'お名前 *',
    emailOptional: 'メール（任意・非公開）',
    writeThoughts: 'コメントを書く...',
    postComment: 'コメントを投稿',
    submitting: '送信中...',
    commentSuccess: 'コメントが送信されました（承認待ち）。',
    commentError: 'コメントの送信に失敗しました'
  },
  projects: {
    title: 'プロジェクト',
    subtitle: '厳選されたアプリケーション、アーキテクチャ、OSS作品。',
    noProjects: '公開されたプロジェクトはまだありません。',
    live: 'デモ',
    code: 'コード',
    allProjects: 'すべてのプロジェクト',
    liveDemo: 'ライブデモ',
    sourceCode: 'ソースコード',
    keyHighlights: '主なポイント',
    overview: '概要',
    techStack: '技術スタック',
    gallery: 'ギャラリー',
    statusCompleted: '完了',
    statusInProgress: '開発中',
    statusArchived: 'アーカイブ'
  },
  resume: {
    title: '履歴書',
    downloadPdf: 'PDFをダウンロード',
    summary: '概要',
    experience: '職務経歴',
    noExperience: '職務経歴はまだ登録されていません。',
    present: '現在',
    skills: 'スキル',
    education: '学歴',
    certifications: '資格',
    verifyCredential: '資格を確認'
  },
  contact: {
    title: 'お問い合わせ',
    subtitle: 'プロジェクトのご相談や協業について、以下から直接メッセージをお送りください。',
    emailLabel: 'メール:',
    locationLabel: '所在地:',
    newsletterTitle: 'ニュースレター',
    newsletterDesc: '新しい記事が公開されたときにメール通知を受け取りますか？',
    name: 'お名前 *',
    namePlaceholder: 'お名前',
    email: 'メール *',
    emailPlaceholder: 'you@example.com',
    subject: '件名',
    subjectPlaceholder: 'プロジェクト相談 / 協業',
    company: '会社・組織名（任意）',
    companyPlaceholder: '会社名',
    phone: '電話 / Telegram（任意）',
    phonePlaceholder: '+998 ... または @username',
    budget: 'ご予算（任意）',
    budgetPlaceholder: '例: $2k - $5k',
    message: 'メッセージ *',
    messagePlaceholder: 'プロジェクトの概要、スケジュール、ご質問など...',
    send: '送信する',
    sending: '送信中...',
    sentSuccess: '受信しました！追ってご連絡いたします。',
    sentError: '送信に失敗しました'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: 'ニュースレター用メールアドレス',
    subscribe: '購読する',
    joining: '登録中...',
    success: '登録完了！新着記事をお届けします。',
    error: '登録に失敗しました'
  },
  blockRenderer: {
    copy: 'コピー',
    copied: 'コピーしました'
  },
  translation: {
    translateTo: '{lang}に翻訳',
    translating: '翻訳中...',
    translatedTo: '{lang}に翻訳済み',
    showOriginal: '原文を表示',
    translateBtn: '翻訳',
    autoTranslate: '自動翻訳',
    translationError: '翻訳に失敗しました。',
    retry: '再試行',
    searchLanguage: '言語を検索...'
  }
};

export default ja;
