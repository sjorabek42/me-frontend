import type { Dictionary } from '../dictionaryType';

const id: Dictionary = {
  nav: {
    blog: 'Blog',
    projects: 'Proyek',
    resume: 'Resume',
    contact: 'Kontak',
    author: 'Penulis',
    toggleTheme: 'Ubah tema',
    toggleMenu: 'Buka menu',
    language: 'Bahasa'
  },
  footer: {
    blog: 'Blog',
    projects: 'Proyek',
    resume: 'Resume',
    contact: 'Kontak',
    rss: 'RSS'
  },
  home: {
    availableDefault: 'Tersedia untuk proyek',
    readBlog: 'Baca Blog',
    viewProjects: 'Lihat Proyek',
    resumeCv: 'Resume / CV',
    contact: 'Kontak',
    latestWriting: 'Tulisan Terbaru',
    allArticles: 'Semua artikel →',
    noPosts: 'Belum ada artikel yang dipublikasikan.',
    selectedProjects: 'Proyek Pilihan',
    allProjects: 'Semua proyek →',
    noProjects: 'Proyek unggulan akan muncul di sini.',
    technicalStack: 'Teknologi',
    fullResume: 'Resume Lengkap →',
    stayUpdated: 'Tetap terhubung',
    stayUpdatedDesc: 'Berlangganan artikel teknik terbaru atau hubungi saya langsung.',
    minShort: 'mnt'
  },
  blog: {
    title: 'Blog',
    subtitle: 'Artikel teknis, catatan arsitektur sistem, tutorial, dan pemikiran.',
    searchPlaceholder: 'Cari artikel...',
    all: 'Semua',
    noPosts: 'Tidak ada artikel yang cocok.',
    minRead: 'mnt baca',
    views: 'dilihat',
    previous: '← Sebelumnya',
    next: 'Berikutnya →',
    pageOf: 'Halaman {page} dari {total}',
    backToBlog: 'Kembali ke Blog',
    contents: 'Daftar Isi'
  },
  blogInteractions: {
    likes: 'Suka',
    share: 'Bagikan',
    linkCopied: 'Tautan disalin!',
    comments: 'Komentar',
    leaveComment: 'Tinggalkan komentar',
    yourName: 'Nama Anda *',
    emailOptional: 'Email (opsional, dirahasiakan)',
    writeThoughts: 'Tulis pendapat Anda...',
    postComment: 'Kirim Komentar',
    submitting: 'Mengirim...',
    commentSuccess: 'Komentar terkirim dan menunggu moderasi.',
    commentError: 'Gagal mengirim komentar'
  },
  projects: {
    title: 'Proyek',
    subtitle: 'Aplikasi pilihan, arsitektur sistem, dan karya open-source.',
    noProjects: 'Belum ada proyek yang dipublikasikan.',
    live: 'Live',
    code: 'Kode',
    allProjects: 'Semua Proyek',
    liveDemo: 'Demo Langsung',
    sourceCode: 'Kode Sumber',
    keyHighlights: 'Poin Utama',
    overview: 'Ringkasan',
    techStack: 'Teknologi',
    gallery: 'Galeri',
    statusCompleted: 'Selesai',
    statusInProgress: 'Sedang Dikerjakan',
    statusArchived: 'Diarsipkan'
  },
  resume: {
    title: 'Resume',
    downloadPdf: 'Unduh PDF',
    summary: 'Ringkasan',
    experience: 'Pengalaman',
    noExperience: 'Belum ada riwayat pengalaman.',
    present: 'Sekarang',
    skills: 'Keahlian',
    education: 'Pendidikan',
    certifications: 'Sertifikasi',
    verifyCredential: 'Verifikasi Sertifikat'
  },
  contact: {
    title: 'Kontak',
    subtitle: 'Punya proyek atau ingin berkolaborasi? Kirim pesan langsung di bawah.',
    emailLabel: 'Email:',
    locationLabel: 'Lokasi:',
    newsletterTitle: 'Buletin',
    newsletterDesc: 'Ingin menerima pembaruan email saat artikel baru terbit?',
    name: 'Nama *',
    namePlaceholder: 'Nama Anda',
    email: 'Email *',
    emailPlaceholder: 'anda@contoh.com',
    subject: 'Subjek',
    subjectPlaceholder: 'Pertanyaan proyek / Kolaborasi',
    company: 'Perusahaan / Organisasi (opsional)',
    companyPlaceholder: 'Nama perusahaan',
    phone: 'Telepon / Telegram (opsional)',
    phonePlaceholder: '+998 ... atau @username',
    budget: 'Perkiraan Anggaran (opsional)',
    budgetPlaceholder: 'mis. $2k - $5k',
    message: 'Pesan *',
    messagePlaceholder: 'Ceritakan tentang proyek, jadwal, atau pertanyaan Anda...',
    send: 'Kirim Pesan',
    sending: 'Mengirim...',
    sentSuccess: 'Pesan diterima! Saya akan segera membalas.',
    sentError: 'Gagal mengirim pesan'
  },
  newsletter: {
    placeholder: 'anda@contoh.com',
    ariaLabel: 'Alamat email untuk buletin',
    subscribe: 'Berlangganan',
    joining: 'Mengirim...',
    success: 'Berhasil berlangganan! Anda akan menerima artikel baru.',
    error: 'Gagal berlangganan'
  },
  blockRenderer: {
    copy: 'Salin',
    copied: 'Disalin'
  },
  translation: {
    translateTo: 'Terjemahkan ke {lang}',
    translating: 'Menerjemahkan...',
    translatedTo: 'Diterjemahkan ke {lang}',
    showOriginal: 'Tampilkan asli',
    translateBtn: 'Terjemahkan',
    autoTranslate: 'Terjemahan otomatis',
    translationError: 'Terjemahan gagal.',
    retry: 'Coba lagi',
    searchLanguage: 'Cari bahasa...'
  }
};

export default id;
