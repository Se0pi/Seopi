import { ArrowRight } from 'lucide-react';
import { Link } from './router';
import { useLanguage } from './LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="hero" aria-labelledby="hero-title" className="bg-[var(--site-surface)] px-5 pb-12 pt-20 text-[var(--ink)] sm:px-8 sm:pb-14 sm:pt-24 lg:px-10">
      <div className="mx-auto grid min-h-[min(620px,calc(100svh-3.5rem))] max-w-7xl items-center gap-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--muted-copy)]">{t('소개', 'About')}</p>
          <h1 id="hero-title" className="mt-5 text-[clamp(3.5rem,7.6vw,6.25rem)] font-bold leading-[1.08]">
            {t('서주원', 'Seo Juwon')}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-8 text-[var(--body-copy)] sm:text-lg">
            {t(
              '창업가를 지향하며, 기획한 아이디어를 디자인과 웹 프로토타입으로 시험합니다. 만들고 확인한 내용을 다음 시도에 반영합니다.',
              'Working toward entrepreneurship, I test planned ideas through design and web prototypes, then carry what I learn into the next attempt.'
            )}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/portfolio"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--brand-accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {t('프로젝트 목록', 'Projects')}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/career"
              className="inline-flex min-h-11 items-center rounded-lg px-4 py-2.5 text-sm font-semibold text-[var(--body-copy)] transition-colors hover:bg-black/5 hover:text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
            >
              {t('경력 보기', 'Career')}
            </Link>
          </div>
        </div>

        <aside className="border-t border-[var(--line)] pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0" aria-label={t('소개 요약', 'Profile summary')}>
          <div className="flex items-center gap-5">
            <span className="relative block h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-black sm:h-24 sm:w-24">
              <img src="/assets/juwon-mark.svg" alt="" className="size-full object-contain" draggable={false} />
            </span>
            <p className="max-w-xs text-base font-semibold leading-7 sm:text-lg">{t('창업가', 'Entrepreneur')}</p>
          </div>

          <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            <div className="grid grid-cols-[5.25rem_1fr] gap-4 py-4 sm:grid-cols-[6rem_1fr]">
              <dt className="text-sm font-medium text-[var(--muted-copy)]">{t('하는 일', 'Focus')}</dt>
              <dd className="text-sm leading-6 text-[var(--body-copy)]">{t('기획 · 프로토타입 · 팀 리딩', 'Planning · Prototyping · Team leadership')}</dd>
            </div>
            <div className="grid grid-cols-[5.25rem_1fr] gap-4 py-4 sm:grid-cols-[6rem_1fr]">
              <dt className="text-sm font-medium text-[var(--muted-copy)]">{t('강점', 'Strengths')}</dt>
              <dd className="text-sm leading-6 text-[var(--body-copy)]">{t('기획 · 글쓰기 · 의견 조율', 'Planning · Writing · Team communication')}</dd>
            </div>
            <div className="grid grid-cols-[5.25rem_1fr] gap-4 py-4 sm:grid-cols-[6rem_1fr]">
              <dt className="text-sm font-medium text-[var(--muted-copy)]">{t('기준', 'Principle')}</dt>
              <dd className="text-sm leading-6 text-[var(--body-copy)]">{t('생각을 시도하고, 결과물로 확인합니다.', 'Try an idea, then make it tangible.')}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
