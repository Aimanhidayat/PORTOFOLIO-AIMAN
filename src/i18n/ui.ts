import type { Lang } from '../data/site';
export type { Lang };

export const languages: Record<Lang, { label: string; short: string; locale: string }> = {
  id: { label: 'Bahasa Indonesia', short: 'ID', locale: 'id_ID' },
  en: { label: 'English', short: 'EN', locale: 'en_US' },
};

/** Rute halaman inti per bahasa (F-02: URL terpisah /id/ dan /en/). */
export const routes = {
  home: { id: '/id/', en: '/en/' },
  projects: { id: '/id/proyek/', en: '/en/projects/' },
  research: { id: '/id/riset/', en: '/en/research/' },
  about: { id: '/id/tentang/', en: '/en/about/' },
  contact: { id: '/id/kontak/', en: '/en/contact/' },
} as const;

export type RouteKey = keyof typeof routes;
export const navKeys: RouteKey[] = ['projects', 'research', 'about', 'contact'];

/** Menambahkan base path (untuk GitHub project pages). */
export function url(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

export const route = (key: RouteKey, lang: Lang) => url(routes[key][lang]);
export const projectPath = (slug: string, lang: Lang) => `${routes.projects[lang]}${slug}/`;
export const projectUrl = (slug: string, lang: Lang) => url(projectPath(slug, lang));
export const alternatesFor = (key: RouteKey) => ({ id: routes[key].id, en: routes[key].en });

export const ui = {
  id: {
    skip: 'Langsung ke konten utama',
    menu: 'Menu',
    navLabel: 'Navigasi utama',
    langLabel: 'Pilih bahasa',
    nav: { home: 'Beranda', projects: 'Proyek', research: 'Riset', about: 'Tentang', contact: 'Kontak' },
    positioning: 'Information Systems & Digital Government Analyst',
    value:
      'Saya menerjemahkan regulasi dan kebutuhan organisasi menjadi rancangan sistem informasi yang bisa dijalankan, dari analisis kesenjangan SPBE sampai arsitektur microservices.',
    ctaCv: 'Unduh CV (PDF)',
    ctaProjects: 'Lihat studi kasus',
    homeProjectsTitle: 'Studi kasus',
    homeProjectsLead: 'Setiap studi kasus memuat konteks, peran, metode, hasil, dan refleksi.',
    allProjects: 'Semua proyek',
    homeResearchTitle: 'Riset saat ini',
    homeResearchLink: 'Baca ringkasan riset',
    homeContactTitle: 'Mari berdiskusi',
    homeContactLead: 'Terbuka untuk posisi analis sistem informasi, proyek GovTech, dan kolaborasi riset.',
    readCase: 'Baca studi kasus',
    readCaseOf: 'Baca studi kasus:',
    role: 'Peran',
    year: 'Periode',
    status: 'Status',
    statusWip: 'Sedang berjalan',
    statusDone: 'Selesai',
    wip: 'Sedang berjalan',
    draftNotice:
      'Draf: isi halaman ini belum diverifikasi pemiliknya dan dapat berubah.',
    summaryNotice: 'Ringkasan berbahasa Indonesia. Versi lengkap tersedia dalam bahasa Inggris:',
    fullVersion: 'Baca versi lengkap (English)',
    backToProjects: 'Kembali ke daftar proyek',
    otherCases: 'Studi kasus lain',
    filterLabel: 'Saring berdasarkan tag',
    filterAll: 'Semua',
    filterStatus: (n: number) => `${n} proyek ditampilkan`,
    projectsTitle: 'Proyek',
    projectsLead:
      'Tiga studi kasus yang menunjukkan cara saya menganalisis kebutuhan, menimbang keputusan, dan merancang sistem.',
    footerContact: 'Kontak',
    footerCv: 'CV',
    copyEmail: 'Salin email',
    copied: 'Email tersalin ke papan klip',
    copyFailed: 'Gagal menyalin. Silakan salin manual.',
    langOf: { id: 'Bahasa Indonesia', en: 'English' },
    caseLanguage: 'Bahasa halaman ini',
    notFoundTitle: 'Halaman tidak ditemukan',
    toc: 'Di halaman ini',
    projectSummary: 'Ringkasan proyek',
    interested: 'Tertarik berdiskusi?',
  },
  en: {
    skip: 'Skip to main content',
    menu: 'Menu',
    navLabel: 'Main navigation',
    langLabel: 'Choose language',
    nav: { home: 'Home', projects: 'Projects', research: 'Research', about: 'About', contact: 'Contact' },
    positioning: 'Information Systems & Digital Government Analyst',
    value:
      'I turn regulations and organisational needs into information system designs that can actually run, from e-government gap analysis to microservice architecture.',
    ctaCv: 'Download CV (PDF)',
    ctaProjects: 'View case studies',
    homeProjectsTitle: 'Case studies',
    homeProjectsLead: 'Each case study covers context, role, method, outcome, and reflection.',
    allProjects: 'All projects',
    homeResearchTitle: 'Current research',
    homeResearchLink: 'Read the research summary',
    homeContactTitle: "Let's talk",
    homeContactLead: 'Open to information systems analyst roles, GovTech projects, and research collaboration.',
    readCase: 'Read case study',
    readCaseOf: 'Read case study:',
    role: 'Role',
    year: 'Period',
    status: 'Status',
    statusWip: 'In progress',
    statusDone: 'Completed',
    wip: 'Work in progress',
    draftNotice: 'Draft: the content of this page has not yet been verified by its owner and may change.',
    summaryNotice: 'English summary. The full version is available in Indonesian:',
    fullVersion: 'Read the full version (Bahasa Indonesia)',
    backToProjects: 'Back to all projects',
    otherCases: 'Other case studies',
    filterLabel: 'Filter by tag',
    filterAll: 'All',
    filterStatus: (n: number) => `${n} project${n === 1 ? '' : 's'} shown`,
    projectsTitle: 'Projects',
    projectsLead:
      'Three case studies showing how I analyse requirements, weigh decisions, and design systems.',
    footerContact: 'Contact',
    footerCv: 'CV',
    copyEmail: 'Copy email',
    copied: 'Email copied to clipboard',
    copyFailed: 'Copy failed. Please copy it manually.',
    langOf: { id: 'Bahasa Indonesia', en: 'English' },
    caseLanguage: 'Page language',
    notFoundTitle: 'Page not found',
    toc: 'On this page',
    projectSummary: 'Project summary',
    interested: 'Want to talk?',
  },
} as const;

export type UI = (typeof ui)[Lang];
