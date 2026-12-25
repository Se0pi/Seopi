import type { Locale } from './portfolioContent.ts';
import { careerEntries, selectedWorks } from './portfolioContent.ts';
import { projectEvidence } from './projectEvidence.ts';
import { aboutContentModifiedAt, aboutHeroIntro, aboutPublicWorkSlugs } from './aboutContent.ts';
import { SITE_NAME, SEARCH_SITE_NAME, SEARCH_SITE_ALIASES, getSitePageTitle } from './siteIdentity.ts';
import { resolvePublicPage } from './publicPages.ts';
import { SITE_ORIGIN, normalizeAppPath, toCanonicalUrl } from './siteUrl.ts';
import { sharingGreeting } from './sharingIntroduction.ts';

export type PageMetadata = {
  language: Locale; title: string; description: string;
  socialTitle: string; socialDescription: string; imageAlt: string;
  robots: 'index, follow' | 'noindex, follow'; canonicalUrl: string | null;
  imageUrl: string; imageWidth: number; imageHeight: number;
  structuredData: Record<string, unknown>;
};

export function getPageMetadata(pathname: string, language: Locale): PageMetadata {
  const page = resolvePublicPage(pathname);
  const path = normalizeAppPath(page?.canonicalPath ?? pathname) ?? '/404';
  const project = selectedWorks.find(work => path === `/portfolio/${work.slug}`);
  const career = careerEntries.find(entry => path === (entry.slug === 'company-work' ? '/portfolio/company-work' : `/career/${entry.slug}`));
  const isAbout = path === '/';
  const careerDescription = career?.slug === 'freelance-design'
    ? (language === 'ko' ? '서주원의 프리랜서 디자인 작업을 정리했습니다. 작업별 목표와 디자인 선택, 전달한 결과물의 범위를 확인할 수 있습니다.' : 'Explore Seo Juwon’s freelance design work, including the goals, design decisions and scope of each delivered project.')
    : career?.slug === 'function-factory'
      ? (language === 'ko' ? '학교 IT 동아리 F(x) Factory의 운영과 활동을 소개합니다. 맡은 역할과 구성원과 함께 진행한 일, 그 과정에서 배운 점을 살펴볼 수 있습니다.' : 'Learn about Seo Juwon’s work operating the F(x) Factory IT club, including shared activities, responsibilities and lessons learned.')
      : career?.summary[language];
  const projectDescription = project && (language === 'ko'
    ? project.slug === 'nully-ai'
      ? '서주원의 진행 중인 Nully AI 프로젝트입니다. 현재 개발 중이며, 상세 작업 기록은 구현 내용을 정리한 뒤 추가할 예정입니다.'
      : `서주원의 ${project.title} 프로젝트. ${project.summary.ko} 기획과 구현 과정, 주요 결정을 확인하세요.`
    : project.slug === 'nully-ai'
      ? 'Nully AI is Seo Juwon’s personal project in development. A detailed case study will be added after the current work is ready to document.'
      : `Seo Juwon’s ${project.title} project. ${project.summary.en} Explore the planning, implementation and key decisions.`);
  const description = projectDescription ?? careerDescription ?? (language === 'ko' ? {
    '/': '서주원(Seopi)의 포트폴리오입니다. 창업가를 지향하며 진행 중인 Nully AI와 디자인그래피, Design Pick 등 대표 프로젝트를 소개합니다. 각 작업의 현재 상태와 확인된 내용을 구분해 기록했습니다.',
    '/portfolio': '서주원의 프로필과 프로젝트 포트폴리오입니다. Nully AI, 진행 중인 디자인그래피, Design Pick의 작업 화면과 기획 의도, 맡은 역할과 확인된 범위를 살펴볼 수 있습니다.',
    '/contact': '서주원의 작업에 관한 질문과 생각, 경험을 나누는 연락 페이지입니다. Email, GitHub, LinkedIn으로 연결됩니다.',
    '/career': '회사 업무, 프리랜서 디자인, 사업 운영, 동아리 활동에서 서주원이 맡았던 역할과 배운 점을 분야별로 확인합니다.',
    '/brand-history': '서주원의 이름과 로고 변천을 기록했습니다. 메타버스 관련 플랫폼 활동 당시 지인이 만들어 준 캐릭터, 직접 기획하고 토론을 거쳐 만든 첫 로고 Seoharo, 현재 사용하는 Seopi를 구분해 소개합니다.',
  } : {
    '/': 'Seo Juwon (Seopi) is an aspiring entrepreneur. Explore projects including Nully AI in development, the ongoing Designgraphy archive and Design Pick, with their current status and confirmed scope.',
    '/portfolio': 'Explore Seo Juwon’s profile and projects: Nully AI, the ongoing Designgraphy reference archive, and Design Pick. Each entry explains its purpose, planning decisions and confirmed scope.',
    '/contact': 'Exchange ideas, experiences or questions about Seo Juwon’s work through Email, GitHub or LinkedIn.',
    '/career': 'Explore Seo Juwon’s roles and learning across company work, freelance design, business operations and club activities.',
    '/brand-history': 'Seo Juwon’s name and logo history: a character made by a friend for a metaverse platform, his first planned and discussed logo Seoharo, and the current Seopi identity.',
  })[path] ?? (career?.slug === 'freelance-design'
    ? (language === 'ko' ? '서주원의 프리랜서 디자인 작업을 정리했습니다. 작업별 목표와 디자인 선택, 전달한 결과물의 범위를 확인할 수 있습니다.' : 'Explore Seo Juwon’s freelance design work, including the goals, design decisions and scope of each delivered project.')
    : career?.slug === 'function-factory'
      ? (language === 'ko' ? '학교 IT 동아리 F(x) Factory의 운영과 활동을 소개합니다. 맡은 역할과 구성원과 함께 진행한 일, 그 과정에서 배운 점을 살펴볼 수 있습니다.' : 'Learn about Seo Juwon’s work operating the F(x) Factory IT club, including shared activities, responsibilities and lessons learned.')
      : (language === 'ko' ? '요청한 페이지를 찾을 수 없습니다.' : 'The requested page could not be found.'));
  const title = !page ? `${language === 'ko' ? '페이지를 찾을 수 없습니다.' : 'Page not found.'} | ${SITE_NAME}`
    : project ? `${project.title} | ${SITE_NAME}`
    : career ? `${career.title[language]} | ${SITE_NAME}` : getSitePageTitle(path, language);
  const canonicalUrl = page ? toCanonicalUrl(page.canonicalPath) : null;
  const personName = language === 'ko' ? '서주원' : 'Seo Juwon';
  const socialTitle = isAbout && language === 'ko' ? sharingGreeting.ko
    : isAbout || path === '/portfolio'
    ? (language === 'ko' ? '서주원 | 생각을 시도하고 현실로 만듭니다' : 'Seo Juwon | I try ideas. Then make them real.')
    : project ? `${project.title} | ${personName}`
    : career ? `${career.title[language]} | ${personName}`
    : `${title.split(' | ')[0]} | ${personName}`;
  const socialDescription = isAbout
    ? (language === 'ko' ? '서주원은 생각을 기획하고 직접 현실로 만듭니다. Nully AI, 디자인그래피, Design Pick의 아이디어와 작업 과정을 소개합니다.' : 'Seo Juwon plans ideas and puts them into practice. Explore Nully AI, Designgraphy and Design Pick, with the thinking and work behind each.')
    : path === '/portfolio'
      ? (language === 'ko' ? 'Nully AI, 디자인그래피, Design Pick의 목적과 기획 과정, 작업 범위를 확인해 보세요. 실제 화면과 프로젝트별 역할도 함께 살펴볼 수 있습니다.' : 'Explore the purpose, planning and confirmed scope of Nully AI, Designgraphy and Design Pick, with project screens and individual roles.')
      : description;
  const personId = `${SITE_ORIGIN}/#person`;
  const websiteId = `${SITE_ORIGIN}/#website`;
  const pageId = canonicalUrl + '#page';
  const projectId = canonicalUrl + '#project';
  const graph: Record<string, unknown>[] = [{
    '@type': 'WebSite', '@id': websiteId, name: SEARCH_SITE_NAME, alternateName: [...SEARCH_SITE_ALIASES],
    url: `${SITE_ORIGIN}/`, inLanguage: ['ko', 'en'], publisher: { '@id': personId },
  }];
  if (page) {
    const pageType = isAbout ? 'ProfilePage' : path === '/portfolio' ? 'CollectionPage' : path === '/contact' ? 'ContactPage' : 'WebPage';
    const mainEntity = isAbout ? personId : project ? projectId : path === '/portfolio' ? canonicalUrl + '#projects' : personId;
    graph.push({
      '@type': pageType, '@id': pageId, url: canonicalUrl, name: title, description, inLanguage: language,
      isPartOf: { '@id': websiteId }, author: { '@id': personId }, about: { '@id': personId },
      mainEntity: { '@id': mainEntity },
      ...(isAbout ? { dateModified: aboutContentModifiedAt, mentions: aboutPublicWorkSlugs.map(slug => ({ '@id': toCanonicalUrl(`/portfolio/${slug}`) + '#project' })) } : {}),
    });
    graph.push({
      '@type': 'Person', '@id': personId, name: '서주원', alternateName: ['Seopi', 'Seo Juwon'],
      description: aboutHeroIntro[language], url: `${SITE_ORIGIN}/`, mainEntityOfPage: { '@id': `${SITE_ORIGIN}/#page` },
      sameAs: ['https://github.com/haroseo', 'https://www.linkedin.com/in/seoharo/'],
    });
    if (project) {
      const evidence = projectEvidence.find(item => item.slug === project.slug);
      graph.push({
        '@type': 'CreativeWork', '@id': projectId, name: project.title, description: project.summary[language],
        url: project.href ?? canonicalUrl, creator: { '@id': personId }, mainEntityOfPage: { '@id': pageId },
        inLanguage: language, text: project.notes.map(note => `${note.title[language]}\n${note.body[language]}`).join('\n\n'),
        ...(evidence ? { image: { '@type': 'ImageObject', contentUrl: SITE_ORIGIN + evidence.image,
          width: evidence.width, height: evidence.height, caption: evidence.description[language] } } : {}),
      });
    }
    if (path === '/portfolio') {
      graph.push({
        '@type': 'ItemList', '@id': canonicalUrl + '#projects', name: language === 'ko' ? '서주원의 프로젝트' : 'Seo Juwon’s projects',
        numberOfItems: selectedWorks.length,
        itemListElement: selectedWorks.map((work, index) => ({
          '@type': 'ListItem', position: index + 1, name: work.title, url: toCanonicalUrl(`/portfolio/${work.slug}`),
        })),
      });
    }
    if (!isAbout) {
      const crumbs = [{ name: language === 'ko' ? '소개' : 'About', url: `${SITE_ORIGIN}/` }];
      if (project || career) crumbs.push({ name: language === 'ko' ? '포트폴리오' : 'Portfolio', url: `${SITE_ORIGIN}/portfolio/` });
      crumbs.push({ name: project?.title ?? career?.title[language] ?? title.split(' | ')[0], url: canonicalUrl! });
      graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })) });
    }
  }
  return { language, title, description, socialTitle, socialDescription,
    imageAlt: language === 'ko' ? '서주원 Seopi 로고와 창업가 소개, 대표 프로젝트를 담은 미리보기 카드' : 'A preview card featuring Seo Juwon, the Seopi logo, entrepreneurship and selected projects.',
    robots: page ? 'index, follow' : 'noindex, follow', canonicalUrl,
    imageUrl: `${SITE_ORIGIN}/assets/share/seopi-${language}-v1.png`, imageWidth: 1200, imageHeight: 630, structuredData: { '@context': 'https://schema.org', '@graph': graph } };
}
