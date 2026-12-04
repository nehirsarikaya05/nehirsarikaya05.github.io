export type Locale = 'en' | 'tr';

export function getLocalePath(lang: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'en') return clean;
  return clean === '/' ? '/tr/' : `/tr${clean}`;
}

export function getAltHref(currentPath: string, currentLang: Locale): string {
  if (currentLang === 'tr') {
    const stripped = currentPath.replace(/^\/tr(?=\/|$)/, '');
    return stripped === '' ? '/' : stripped;
  }
  return currentPath === '/' ? '/tr/' : `/tr${currentPath}`;
}

export const uiCopy = {
  en: {
    siteName: 'Nehir Sarıkaya',
    nav: {
      index: 'Index',
      projects: 'Projects and Participations',
      about: 'About',
      cv: 'CV (PDF)',
      alt: 'TR',
    },
    home: {
      title: 'Nehir Sarıkaya — Computer Engineering Student',
      description: 'Computer engineering student at Ankara University with an electrical engineering minor. Projects and participations.',
      profileLabel: 'Profile',
      roleText: 'Computer Engineering Major | Electrical & Electronics Engineering Minor',
      locationText: 'Ankara University',
      emailText: 'nehirsarikaya1907@gmail.com',
      introText: 'I work on embedded systems, digital design, and hardware.',
      projectsHeading: 'Projects and Participations',
      leadLabel: 'MICROCONTROLLER COMPETITION',
      contextLabel: 'Context',
      roleLabel: 'Role',
      stackLabel: 'Stack',
      yearLabel: 'Year',
      resultLabel: 'Result / Metric',
      readCaseStudy: 'View →',
      repoLabel: 'Repository',
      reportLabel: 'Report',
      linksHeading: 'Documents & Links',
      allProjects: 'All Projects and Participations',
      cvLabel: 'Curriculum Vitae',
      cvStatus: 'PDF',
    },
    footer: {
      note: 'Nehir Sarıkaya · EN / TR',
      altLabel: 'Türkçe (/tr/)',
    },
  },
  tr: {
    siteName: 'Nehir Sarıkaya',
    nav: {
      index: 'Dizin',
      projects: 'Projeler ve Katılımlar',
      about: 'Hakkımda',
      cv: 'Özgeçmiş (PDF)',
      alt: 'EN',
    },
    home: {
      title: 'Nehir Sarıkaya — Bilgisayar Mühendisliği Öğrencisi',
      description: 'Ankara Üniversitesi Bilgisayar Mühendisliği öğrencisi, Elektrik-Elektronik Mühendisliği yandal. Projeler ve katılımlar.',
      profileLabel: 'Profil',
      roleText: 'Bilgisayar Mühendisliği (İngilizce) | Elektrik-Elektronik Mühendisliği Yandalı',
      locationText: 'Ankara Üniversitesi',
      emailText: 'nehirsarikaya1907@gmail.com',
      introText: 'Gömülü sistemler, sayısal tasarım ve donanım üzerinde çalışıyorum.',
      projectsHeading: 'Projeler ve Katılımlar',
      projectsCount: 'Ana Proje',
      leadLabel: 'MİKRODENETLEYİCİ YARIŞMASI',
      contextLabel: 'Bağlam',
      roleLabel: 'Rol',
      stackLabel: 'Teknoloji',
      yearLabel: 'Yıl',
      resultLabel: 'Sonuç / Metrik',
      readCaseStudy: 'Görüntüle →',
      repoLabel: 'Depo',
      reportLabel: 'Rapor',
      linksHeading: 'Belgeler ve Bağlantılar',
      allProjects: 'Tüm Projeler ve Katılımlar',
      cvLabel: 'Özgeçmiş',
      cvStatus: 'PDF',
    },
    footer: {
      note: 'Nehir Sarıkaya · EN / TR',
      altLabel: 'English (/)',
    },
  },
} as const;
