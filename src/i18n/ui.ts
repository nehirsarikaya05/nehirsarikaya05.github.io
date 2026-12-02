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
      projects: 'Projects',
      writing: 'Writing',
      about: 'About',
      cv: 'CV (PDF)',
      alt: 'TR',
    },
    home: {
      title: 'Nehir Sarıkaya — Computer Engineering Student',
      description: 'Computer engineering student at Ankara University with an electrical engineering minor. Projects and notes.',
      profileLabel: 'Profile',
      roleTodo: 'Computer Engineering Major | Electrical & Electronics Engineering Minor',
      locationTodo: 'Ankara University',
      emailTodo: 'nehirsarikaya1907@gmail.com',
      introTodo: 'I study Computer Engineering and minor in Electrical and Electronics Engineering. I work on embedded systems, digital design, and hardware.',
      projectsHeading: 'Projects',
      leadLabel: 'MICROCONTROLLER COMPETITION',
      roleLabel: 'Role',
      stackLabel: 'Stack',
      yearLabel: 'Year',
      problemLabel: 'Problem:',
      builtLabel: 'What I built:',
      resultLabel: 'Result / Metric',
      readCaseStudy: 'Read case study →',
      repoLabel: 'Source repository',
      reportLabel: 'Technical report [PDF]',
      writingHeading: 'Writing',
      writingEmpty: '[TODO: Add technical notes under src/content/writing/en/]',
      linksHeading: 'Documents & Links',
      allProjects: 'All Projects',
      cvLabel: 'Curriculum Vitae',
      cvStatus: 'PDF [TODO]',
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
      projects: 'Projeler',
      writing: 'Yazılar',
      about: 'Hakkımda',
      cv: 'Özgeçmiş (PDF)',
      alt: 'EN',
    },
    home: {
      title: 'Nehir Sarıkaya — Portfolyo',
      description: 'Nehir Sarıkaya mühendislik portfolyosu, TEKNOFEST vaka çalışması ve teknik yazılar.',
      profileLabel: '00 / Profil',
      roleTodo: '[TODO: Bölüm / Rol]',
      locationTodo: '[TODO: Şehir / Üniversite]',
      emailTodo: '[TODO: e-posta]',
      introTodo: '[TODO: Kim olduğumu ve hangi sistemleri veya yazılımları geliştirdiğimi anlatan tek net cümle.]',
      projectsHeading: 'Seçili Projeler',
      projectsCount: 'Ana Vaka + 2',
      leadLabel: '01 / Ana Vaka',
      contextLabel: 'Bağlam',
      roleLabel: 'Rolüm',
      stackLabel: 'Teknoloji',
      yearLabel: 'Yıl',
      problemLabel: 'Problem:',
      builtLabel: 'Ne inşa ettim:',
      resultLabel: 'Sonuç / Metrik',
      readCaseStudy: 'Vaka çalışmasını oku →',
      repoLabel: 'Kaynak kodu deposu',
      reportLabel: 'Teknik rapor [PDF]',
      writingHeading: 'Yazılar',
      writingEmpty: '[TODO: src/content/writing/tr/ altına teknik notlar eklenecek]',
      linksHeading: 'Belgeler ve Bağlantılar',
      allProjects: 'Tüm Projeler',
      cvLabel: 'Özgeçmiş',
      cvStatus: 'PDF [TODO]',
    },
    footer: {
      note: 'Nehir Sarıkaya · EN / TR',
      altLabel: 'English (/)',
    },
  },
} as const;
