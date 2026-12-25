import { ArrowLeft } from 'lucide-react';
import { Link } from './router';
import { useLanguage } from './LanguageContext';
import AboutReveal from './AboutReveal';

const history = [
  {
    name: '서하루',
    image: '/assets/brand-history-01.webp',
    alt: { ko: '서하루 활동 당시 사용된 캐릭터 이미지', en: 'Character image used during the 서하루 period' },
    note: { ko: '메타버스 관련 플랫폼에서 활동할 때 사용한 캐릭터입니다. 지인이 만들어 준 것으로, 제가 직접 만든 캐릭터는 아닙니다.', en: 'A character I used while active on a metaverse-related platform. A friend made it; it was not my own character design.' },
  },
  {
    name: 'Seoharo',
    image: '/assets/brand-history-02.webp',
    alt: { ko: '검정과 파랑의 기하형 로고', en: 'A geometric black and blue logo' },
    note: { ko: '직접 기획하고 여러 의견을 나누는 토론을 거쳐 만든 첫 로고입니다.', en: 'The first logo I planned and made myself, after discussing and refining the direction with others.' },
  },
  {
    name: 'Seopi',
    image: '/assets/brand-history-03.webp',
    alt: { ko: '둥근 안경을 쓴 서피 로고', en: 'The Seopi logo with round glasses' },
    note: { ko: '현재 사용하는 이름과 로고입니다. 서피라는 이름과 시각 표현을 지금의 기준으로 정리했습니다.', en: 'The name and logo I use now, bringing the Seopi identity into its current form.' },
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
          <h1 id="brand-history-heading" className="mt-3 text-3xl font-bold leading-tight text-white sm:text-5xl">{t('서주원 이름과 로고의 변천', 'Seo Juwon’s name and logo history')}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
            {t('서하루라는 이름으로 메타버스 관련 플랫폼에서 활동할 때 지인이 만들어 준 캐릭터를 사용했습니다. 이후 직접 기획하고 토론을 거쳐 첫 로고 Seoharo를 만들었고, 지금은 Seopi라는 이름과 로고를 사용합니다.', 'While using the name 서하루 on a metaverse-related platform, I used a character made by a friend. Later, I planned and discussed the direction behind my first logo, Seoharo. Today, I use the name and logo Seopi.')}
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
