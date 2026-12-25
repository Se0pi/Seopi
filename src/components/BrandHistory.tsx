import { ArrowLeft } from 'lucide-react';
import { Link } from './router';
import { useLanguage } from './LanguageContext';
import AboutReveal from './AboutReveal';

const history = [
  {
    name: '서하루',
    image: '/assets/brand-history-01.webp',
    alt: { ko: '서하루 활동 당시 사용된 캐릭터 이미지', en: 'Character image used during the 서하루 period' },
    note: { ko: '당시 사용한 캐릭터입니다. 직접 만든 캐릭터는 아닙니다.', en: 'A character used at the time. It was not created by me.' },
  },
  {
    name: 'Seoharo',
    image: '/assets/brand-history-02.webp',
    alt: { ko: '검정과 파랑의 기하형 로고', en: 'A geometric black and blue logo' },
    note: { ko: '이름을 표현한 로고가 아니라, 직접 만든 첫 로고입니다.', en: 'This was not a rendering of a name. It was the first logo I made myself.' },
  },
  {
    name: 'Seopi',
    image: '/assets/brand-history-03.webp',
    alt: { ko: '둥근 안경을 쓴 서피 로고', en: 'The Seopi logo with round glasses' },
    note: { ko: '현재 사용하는 이름과 로고입니다.', en: 'The name and logo I use now.' },
  },
];

export default function BrandHistory() {
  const { t, language } = useLanguage();
  return (
    <div className="brand-history-page px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
      <main className="mx-auto max-w-7xl" aria-labelledby="brand-history-heading">
        <Link to="/" className="mb-10 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zinc-300 hover:text-white focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4">
          <ArrowLeft size={17} aria-hidden="true" /> {t('소개로 돌아가기', 'Back to About')}
        </Link>
        <AboutReveal>
          <p className="text-xs font-semibold tracking-wide text-zinc-400">SEOPI · BRAND RECORD</p>
          <h1 id="brand-history-heading" className="mt-3 text-3xl font-bold leading-tight text-white sm:text-5xl">{t('로고의 변천', 'Logo history')}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
            {t('서하루 시절 사용한 캐릭터와, 직접 만든 첫 로고 Seoharo, 현재의 Seopi까지를 구분해 기록했습니다.', 'A record of the character used during the 서하루 period, the first logo I made myself called Seoharo, and the current Seopi identity.')}
          </p>
        </AboutReveal>
        <ol className="brand-history__list mt-10 sm:mt-14">
          {history.map((item, index) => (
            <li key={item.name} className="brand-history__item">
              <figure>
                <div className="brand-history__art"><img src={item.image} alt={item.alt[language]} width="320" height="320" loading="lazy" decoding="async" draggable={false} /></div>
                <figcaption>
                  <span className="brand-history__number">0{index + 1}</span>
                  <h2>{item.name}</h2>
                  <p>{item.note[language]}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
