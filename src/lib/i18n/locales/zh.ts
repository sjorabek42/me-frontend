import type { Dictionary } from '../dictionaryType';

const zh: Dictionary = {
  nav: {
    blog: '博客',
    projects: '项目',
    resume: '简历',
    contact: '联系',
    author: '作者',
    toggleTheme: '切换主题',
    toggleMenu: '切换菜单',
    language: '语言'
  },
  footer: {
    blog: '博客',
    projects: '项目',
    resume: '简历',
    contact: '联系',
    rss: 'RSS'
  },
  home: {
    availableDefault: '可承接项目',
    readBlog: '阅读博客',
    viewProjects: '查看项目',
    resumeCv: '个人简历',
    contact: '联系我',
    latestWriting: '最新文章',
    allArticles: '全部文章 →',
    noPosts: '暂无已发布文章。请登录后台发布第一篇文章。',
    selectedProjects: '精选项目',
    allProjects: '全部项目 →',
    noProjects: '在后台添加精选项目后将显示在此处。',
    technicalStack: '技术栈',
    fullResume: '完整简历 →',
    stayUpdated: '订阅更新',
    stayUpdatedDesc: '订阅最新工程技术文章，或通过联系页面直接与我取得联系。',
    minShort: '分钟'
  },
  blog: {
    title: '博客',
    subtitle: '技术文章、系统架构笔记、教程以及软件工程思考。',
    searchPlaceholder: '搜索文章...',
    all: '全部',
    noPosts: '未找到匹配的文章。',
    minRead: '分钟阅读',
    views: '次浏览',
    previous: '← 上一页',
    next: '下一页 →',
    pageOf: '第 {page} / {total} 页',
    backToBlog: '返回博客',
    contents: '目录'
  },
  blogInteractions: {
    likes: '点赞',
    share: '分享',
    linkCopied: '链接已复制！',
    comments: '评论',
    leaveComment: '发表评论',
    yourName: '您的姓名 *',
    emailOptional: '邮箱（选填，仅作者可见）',
    writeThoughts: '写下您的想法...',
    postComment: '提交评论',
    submitting: '提交中...',
    commentSuccess: '评论已提交，等待审核。',
    commentError: '评论提交失败'
  },
  projects: {
    title: '项目',
    subtitle: '精选应用、系统架构与开源作品。',
    noProjects: '暂无已发布项目。',
    live: '演示',
    code: '源码',
    allProjects: '全部项目',
    liveDemo: '在线演示',
    sourceCode: '源代码',
    keyHighlights: '核心亮点',
    overview: '项目概述',
    techStack: '技术栈',
    gallery: '项目图库',
    statusCompleted: '已完成',
    statusInProgress: '进行中',
    statusArchived: '已归档'
  },
  resume: {
    title: '简历',
    downloadPdf: '下载 PDF',
    summary: '个人简介',
    experience: '工作经历',
    noExperience: '暂无工作经历。',
    present: '至今',
    skills: '专业技能',
    education: '教育背景',
    certifications: '证书认证',
    verifyCredential: '验证证书'
  },
  contact: {
    title: '联系我',
    subtitle: '有项目需求或合作意向？请直接在下方发送消息。',
    emailLabel: '邮箱：',
    locationLabel: '所在地：',
    newsletterTitle: '邮件订阅',
    newsletterDesc: '希望在发布新文章时收到邮件通知吗？',
    name: '姓名 *',
    namePlaceholder: '您的姓名',
    email: '邮箱 *',
    emailPlaceholder: 'you@example.com',
    subject: '主题',
    subjectPlaceholder: '项目咨询 / 合作',
    company: '公司 / 组织（选填）',
    companyPlaceholder: '公司名称',
    phone: '电话 / Telegram（选填）',
    phonePlaceholder: '+998 ... 或 @username',
    budget: '预计预算（选填）',
    budgetPlaceholder: '例如：$2k - $5k',
    message: '留言内容 *',
    messagePlaceholder: '请介绍您的项目需求、时间安排或问题...',
    send: '发送消息',
    sending: '发送中...',
    sentSuccess: '消息已收到！我会尽快回复您。',
    sentError: '消息发送失败'
  },
  newsletter: {
    placeholder: 'you@example.com',
    ariaLabel: '订阅邮箱地址',
    subscribe: '订阅',
    joining: '提交中...',
    success: '订阅成功！您将收到新文章通知。',
    error: '订阅失败'
  },
  blockRenderer: {
    copy: '复制',
    copied: '已复制'
  },
  translation: {
    translateTo: '翻译为{lang}',
    translating: '正在翻译...',
    translatedTo: '已翻译为{lang}',
    showOriginal: '显示原文',
    translateBtn: '翻译',
    autoTranslate: '自动翻译',
    translationError: '翻译失败。',
    retry: '重试',
    searchLanguage: '搜索语言...'
  }
};

export default zh;
