import { ArrowRight } from 'lucide-react';
import { selectedWorks } from '../data/portfolioContent';
import { imagePreviewAssets } from '../data/imagePreviewAssets';
import { Link } from './router';
import { useLanguage } from './LanguageContext';
import AboutReveal from './AboutReveal';

const previewWorks = ['nully-ai', 'designgraphy', 'design-pick'].flatMap((slug) =>
  selectedWorks.filter((work) => work.slug === slug),
);

export default function AboutWorkPreview() {
  const { language, t } = useLanguage();
  return (
    <section id="about-work" tabIndex={-1} className="about-work-preview border-t border-zinc-900 bg-black px-4 py-16 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="about-work-heading">
      <div className="mx-auto max-w-7xl">
        <AboutReveal className="about-work-intro">
          <div>
            <p className="text-xs font-semibold text-zinc-400">{t('이어서 볼 작업', 'Explore the work')}</p>
            <h2 id="about-work-heading" className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">{t('서주원이 만든 프로젝트', 'Projects by Seo Juwon')}</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-300">{t('진행 중인 프로젝트와 공개한 작업을 모았습니다. 각 프로젝트의 화면과 작업 과정을 확인할 수 있습니다.', 'Selected projects in progress and published work, with screens and process details.')}</p>
          </div>
          <Link to="/portfolio#projects" className="about-original-primary about-work-all inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-6 py-3 text-sm font-bold text-white">
            {t('포트폴리오 전체 보기', 'Explore the portfolio')} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </AboutReveal>
        <div className="about-work-grid mt-8">
          {previewWorks.map((work) => {
            const preview = Object.values(imagePreviewAssets).find((asset) => asset.image === work.image);
            return (
              <Link key={work.slug} to={`/portfolio/${work.slug}`} className="about-work-link group block min-w-0 rounded-lg">
                <div className={`about-work-image${work.imagePresentation === 'brand' ? ' about-work-image--brand' : ''} overflow-hidden rounded-lg border border-white/10 bg-zinc-950`}>
                  {work.image ? <img src={work.image} alt={work.imageAlt?.[language] ?? work.title} width={preview?.width ?? 1024} height={preview?.height ?? 1024} loading="lazy" decoding="async" draggable={false} /> : <div className="grid aspect-[16/10] place-items-center bg-[#f4f5f7] text-2xl font-bold text-[#26334a]">Nully AI</div>}
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-white">{work.title}</h3>
                  <ArrowRight size={18} className="text-zinc-400 transition-colors group-hover:text-white" aria-hidden="true" />
                </div>
                <p className="mt-1.5 text-sm leading-6 text-zinc-400">{work.roles[language]}</p>
                <p className="mt-2 text-xs font-semibold text-zinc-300">{work.projectStatus === 'ongoing' ? t('진행 중 · 프로젝트 보기', 'In development · View project') : t('프로토타입 · 작업 과정 보기', 'Prototype · Explore the process')}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
