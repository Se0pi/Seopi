import { ArrowRight } from 'lucide-react';
import { selectedWorks } from '../data/portfolioContent';
import { aboutPublicWorkSlugs } from '../data/aboutContent';
import { Link } from './router';
import { useLanguage } from './LanguageContext';
import AboutReveal from './AboutReveal';

const previewWorks = ['nully-ai', 'designgraphy', 'design-pick'].flatMap((slug) =>
  selectedWorks.filter((work) => work.slug === slug),
);

export default function AboutWorkPreview() {
  const { language, t } = useLanguage();
  const projectLinks = aboutPublicWorkSlugs.map((slug) => selectedWorks.find((work) => work.slug === slug)).filter((work) => work !== undefined);
  const projectLink = 'font-semibold text-[var(--brand-accent)] underline underline-offset-4 hover:text-[var(--brand-accent-hover)]';
  return (
    <section id="about-work" tabIndex={-1} className="about-work-preview border-t border-[var(--line)] bg-[var(--site-surface)] px-4 py-12 sm:px-6 sm:py-14 lg:px-8" aria-labelledby="about-work-heading">
      <div className="mx-auto max-w-7xl">
        <AboutReveal className="about-work-intro">
          <div>
            <p className="text-xs font-semibold text-[var(--muted-copy)]">{t('대표 프로젝트', 'Selected projects')}</p>
            <h2 id="about-work-heading" className="mt-3 text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl">{t('생각을 프로토타입으로', 'Ideas into prototypes')}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-[var(--body-copy)]">
              {t('진행 중인 프로젝트와 공개한 디자인 도구를 함께 정리했습니다. ', 'Here are projects in development alongside a published design tool. ')}
              {projectLinks.map((work, index) => <span key={work.slug}>{index > 0 && ' · '}<Link to={`/portfolio/${work.slug}/`} className={projectLink}>{work.title}</Link></span>)}
              {t('에서 만든 선택과 작업 과정을 확인할 수 있습니다.', ' show the decisions and process behind each project.')}
            </p>
          </div>
          <Link to="/portfolio#projects" className="about-original-primary about-work-all inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-bold text-white">
            {t('포트폴리오 전체 보기', 'Explore the portfolio')} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </AboutReveal>
        <div className="about-work-grid mt-8">
          {previewWorks.map((work) => (
            <Link key={work.slug} to={`/portfolio/${work.slug}`} className="about-work-link group block min-w-0 rounded-lg">
              <div className={`about-work-image${work.imagePresentation === 'brand' ? ' about-work-image--brand' : ''} overflow-hidden rounded-lg border border-[var(--line)] bg-white`}>
                {work.image ? <img src={work.image} alt={work.imageAlt?.[language] ?? work.title} loading="lazy" decoding="async" draggable={false} /> : <div className="grid aspect-[16/10] place-items-center bg-[#f4f5f7] text-2xl font-bold text-[#26334a]">Nully AI</div>}
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <h3 className="text-lg font-bold text-[var(--ink)]">{work.title}</h3>
                <ArrowRight size={18} className="text-[var(--muted-copy)] transition-colors group-hover:text-[var(--brand-accent)]" aria-hidden="true" />
              </div>
              <p className="mt-1.5 text-sm leading-6 text-[var(--muted-copy)]">{work.roles[language]}</p>
              <p className="mt-2 text-xs font-semibold text-[var(--body-copy)]">{work.projectStatus === 'ongoing' ? t('진행 중 · 프로젝트 보기', 'In development · View project') : t('프로토타입 · 작업 과정 보기', 'Prototype · Explore the process')}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
