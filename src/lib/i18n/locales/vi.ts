import type { Dictionary } from '../dictionaryType';

const vi: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Dự án',
    resume: 'Hồ sơ',
    contact: 'Liên hệ',
    author: 'Tác giả',
    toggleTheme: 'Đổi giao diện',
    toggleMenu: 'Mở menu',
    language: 'Ngôn ngữ'
  },
  footer: {
    blog: 'Blog',
    projects: 'Dự án',
    resume: 'Hồ sơ',
    contact: 'Liên hệ',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Sẵn sàng nhận dự án',
    readBlog: 'Đọc Blog',
    viewProjects: 'Xem Dự án',
    resumeCv: 'Hồ sơ / CV',
    contact: 'Liên hệ',
    latestWriting: 'Bài viết mới nhất',
    allArticles: 'Tất cả bài viết →',
    noPosts: 'Chưa có bài viết nào được xuất bản.',
    selectedProjects: 'Dự án nổi bật',
    allProjects: 'Tất cả dự án →',
    noProjects: 'Các dự án nổi bật sẽ hiển thị tại đây.',
    technicalStack: 'Công nghệ sử dụng',
    fullResume: 'Xem hồ sơ đầy đủ →',
    stayUpdated: 'Cập nhật tin mới',
    stayUpdatedDesc: 'Đăng ký nhận bài viết kỹ thuật mới hoặc liên hệ trực tiếp.',
    minShort: 'ph'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Bài viết kỹ thuật, kiến trúc hệ thống, hướng dẫn và chia sẻ kinh nghiệm.',
    searchPlaceholder: 'Tìm kiếm bài viết...',
    all: 'Tất cả',
    noPosts: 'Không tìm thấy bài viết phù hợp.',
    minRead: 'phút đọc',
    views: 'lượt xem',
    previous: '← Trước',
    next: 'Tiếp →',
    pageOf: 'Trang {page} / {total}',
    backToBlog: 'Quay lại Blog',
    contents: 'Mục lục'
  },
  blogInteractions: {
    likes: 'Thích',
    share: 'Chia sẻ',
    linkCopied: 'Đã sao chép liên kết!',
    comments: 'Bình luận',
    leaveComment: 'Để lại bình luận',
    yourName: 'Tên của bạn *',
    emailOptional: 'Email (tùy chọn, bảo mật)',
    writeThoughts: 'Viết suy nghĩ của bạn...',
    postComment: 'Gửi bình luận',
    submitting: 'Đang gửi...',
    commentSuccess: 'Bình luận đã được gửi và đang chờ duyệt.',
    commentError: 'Gửi bình luận thất bại'
  },
  projects: {
    title: 'Dự án',
    subtitle: 'Các ứng dụng tiêu biểu, kiến trúc và dự án mã nguồn mở.',
    noProjects: 'Chưa có dự án nào được xuất bản.',
    live: 'Live',
    code: 'Mã nguồn',
    allProjects: 'Tất cả dự án',
    liveDemo: 'Xem Demo',
    sourceCode: 'Mã nguồn',
    keyHighlights: 'Điểm nổi bật',
    overview: 'Tổng quan',
    techStack: 'Công nghệ',
    gallery: 'Thư viện ảnh',
    statusCompleted: 'Hoàn thành',
    statusInProgress: 'Đang phát triển',
    statusArchived: 'Lưu trữ'
  },
  resume: {
    title: 'Hồ sơ',
    downloadPdf: 'Tải PDF',
    summary: 'Tóm tắt',
    experience: 'Kinh nghiệm',
    noExperience: 'Chưa có thông tin kinh nghiệm.',
    present: 'Hiện tại',
    skills: 'Kỹ năng',
    education: 'Học vấn',
    certifications: 'Chứng chỉ',
    verifyCredential: 'Xác minh chứng chỉ'
  },
  contact: {
    title: 'Liên hệ',
    subtitle: 'Bạn có dự án hoặc muốn hợp tác? Hãy gửi tin nhắn trực tiếp bên dưới.',
    emailLabel: 'Email:',
    locationLabel: 'Địa điểm:',
    newsletterTitle: 'Bản tin',
    newsletterDesc: 'Nhận thông báo qua email khi có bài viết mới?',
    name: 'Tên *',
    namePlaceholder: 'Tên của bạn',
    email: 'Email *',
    emailPlaceholder: 'ban@example.com',
    subject: 'Tiêu đề',
    subjectPlaceholder: 'Yêu cầu dự án / Hợp tác',
    company: 'Công ty / Tổ chức (tùy chọn)',
    companyPlaceholder: 'Tên công ty',
    phone: 'Điện thoại / Telegram (tùy chọn)',
    phonePlaceholder: '+998 ... hoặc @username',
    budget: 'Ngân sách dự kiến (tùy chọn)',
    budgetPlaceholder: 'vd: $2k - $5k',
    message: 'Nội dung *',
    messagePlaceholder: 'Chia sẻ về dự án, thời gian hoặc câu hỏi của bạn...',
    send: 'Gửi tin nhắn',
    sending: 'Đang gửi...',
    sentSuccess: 'Đã nhận tin nhắn! Tôi sẽ phản hồi sớm.',
    sentError: 'Gửi tin nhắn thất bại'
  },
  newsletter: {
    placeholder: 'ban@example.com',
    ariaLabel: 'Email nhận bản tin',
    subscribe: 'Đăng ký',
    joining: 'Đang gửi...',
    success: 'Đăng ký thành công! Bạn sẽ nhận được bài viết mới.',
    error: 'Đăng ký thất bại'
  },
  blockRenderer: {
    copy: 'Sao chép',
    copied: 'Đã sao chép'
  },
  translation: {
    translateTo: 'Dịch sang {lang}',
    translating: 'Đang dịch...',
    translatedTo: 'Đã dịch sang {lang}',
    showOriginal: 'Xem bản gốc',
    translateBtn: 'Dịch',
    autoTranslate: 'Tự động dịch',
    translationError: 'Dịch thất bại.',
    retry: 'Thử lại',
    searchLanguage: 'Tìm ngôn ngữ...'
  }
};

export default vi;
