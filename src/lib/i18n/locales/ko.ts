import type { Dictionary } from '../dictionaryType';

const ko: Dictionary = {
  nav: {
    blog: '블로그',
    projects: '프로젝트',
    resume: '이력서',
    contact: '연락처',
    author: '작성자',
    toggleTheme: '테마 전환',
    toggleMenu: '메뉴 열기',
    language: '언어'
  },
  footer: {
    blog: '블로그',
    projects: '프로젝트',
    resume: '이력서',
    contact: '연락처',
    rss: 'RSS'
  },
  home: {
    availableDefault: '프로젝트 문의 가능',
    readBlog: '블로그 읽기',
    viewProjects: '프로젝트 보기',
    resumeCv: '이력서 / CV',
    contact: '연락하기',
    latestWriting: '최신 글',
    allArticles: '모든 글 →',
    noPosts: '아직 게시된 글이 없습니다.',
    selectedProjects: '주요 프로젝트',
    allProjects: '모든 프로젝트 →',
    noProjects: '주요 프로젝트가 여기에 표시됩니다.',
    technicalStack: '기술 스택',
    fullResume: '전체 이력서 →',
    stayUpdated: '소식 받기',
    stayUpdatedDesc: '새 엔지니어링 아티클을 구독하거나 직접 문의해 주세요.',
    minShort: '분'
  },
  blog: {
    title: '블로그',
    subtitle: '기술 아티클, 시스템 아키텍처 노트, 튜토리얼 및 생각들.',
    searchPlaceholder: '글 검색...',
    all: '전체',
    noPosts: '일치하는 글이 없습니다.',
    minRead: '분 소요',
    views: '조회',
    previous: '← 이전',
    next: '다음 →',
    pageOf: '{page} / {total} 페이지',
    backToBlog: '블로그로 돌아가기',
    contents: '목차'
  },
  blogInteractions: {
    likes: '좋아요',
    share: '공유',
    linkCopied: '링크가 복사되었습니다!',
    comments: '댓글',
    leaveComment: '댓글 남기기',
    yourName: '이름 *',
    emailOptional: '이메일 (선택, 비공개)',
    writeThoughts: '의견을 작성해 주세요...',
    postComment: '댓글 등록',
    submitting: '등록 중...',
    commentSuccess: '댓글이 등록되었으며 승인 대기 중입니다.',
    commentError: '댓글 등록에 실패했습니다'
  },
  projects: {
    title: '프로젝트',
    subtitle: '선별된 애플리케이션, 아키텍처 및 오픈소스 작업.',
    noProjects: '아직 게시된 프로젝트가 없습니다.',
    live: '라이브',
    code: '코드',
    allProjects: '모든 프로젝트',
    liveDemo: '라이브 데모',
    sourceCode: '소스 코드',
    keyHighlights: '주요 특징',
    overview: '개요',
    techStack: '기술 스택',
    gallery: '갤러리',
    statusCompleted: '완료',
    statusInProgress: '진행 중',
    statusArchived: '보관됨'
  },
  resume: {
    title: '이력서',
    downloadPdf: 'PDF 다운로드',
    summary: '요약',
    experience: '경력',
    noExperience: '등록된 경력이 없습니다.',
    present: '현재',
    skills: '기술',
    education: '학력',
    certifications: '자격증',
    verifyCredential: '자격증 확인'
  },
  contact: {
    title: '연락처',
    subtitle: '프로젝트 문의나 협업 제안이 있으신가요? 아래로 메시지를 보내주세요.',
    emailLabel: '이메일:',
    locationLabel: '위치:',
    newsletterTitle: '뉴스레터',
    newsletterDesc: '새 글이 올라올 때 이메일로 받아보시겠어요?',
    name: '이름 *',
    namePlaceholder: '성함',
    email: '이메일 *',
    emailPlaceholder: 'you@example.com',
    subject: '제목',
    subjectPlaceholder: '프로젝트 문의 / 협업',
    company: '회사 / 소속 (선택)',
    companyPlaceholder: '회사명',
    phone: '전화번호 / Telegram (선택)',
    phonePlaceholder: '+998 ... 또는 @username',
    budget: '예상 예산 (선택)',
    budgetPlaceholder: '예: $2k - $5k',
    message: '메시지 *',
    messagePlaceholder: '프로젝트, 일정 또는 문의 사항을 알려주세요...',
    send: '메시지 보내기',
    sending: '전송 중...',
    sentSuccess: '메시지를 받았습니다! 곧 답변드리겠습니다.',
    sentError: '메시지 전송 실패'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: '뉴스레터 이메일 주소',
    subscribe: '구독하기',
    joining: '가입 중...',
    success: '구독 완료! 새 글 알림을 받게 됩니다.',
    error: '구독 실패'
  },
  blockRenderer: {
    copy: '복사',
    copied: '복사됨'
  },
  translation: {
    translateTo: '{lang}로 번역',
    translating: '번역 중...',
    translatedTo: '{lang}로 번역됨',
    showOriginal: '원문 보기',
    translateBtn: '번역',
    autoTranslate: '자동 번역',
    translationError: '번역에 실패했습니다.',
    retry: '다시 시도',
    searchLanguage: '언어 검색...'
  }
};

export default ko;
