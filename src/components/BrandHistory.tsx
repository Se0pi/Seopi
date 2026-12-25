import { useLanguage } from './LanguageContext';
import AboutReveal from './AboutReveal';

const history = [
  {
    name: '서하루',
    image: '/assets/brand-history-01.webp',
    alt: { ko: '초기 로고 스케치', en: 'An early logo sketch' },
    note: { ko: '처음 만든 캐릭터 로고', en: 'The first character logo' },
  },
  {
    name: 'Seoharo',
    image: '/assets/brand-history-02.webp',
    alt: { ko: '검정과 파랑의 기하형 로고', en: 'A geometric black and blue logo' },
    note: { ko: '기하형 심볼로 표현한 이름', en: 'The name represented by a geometric mark' },
  },
  {
    name: 'Seopi',
    image: '/assets/brand-history-03.webp',
    alt: { ko: '둥근 안경을 쓴 서피 캐릭터 로고', en: 'Seopi, a character wearing round glasses' },
    note: { ko: '지금 사용하는 이름과 캐릭터', en: 'The name and character I use now' },
  },
];

export default function BrandHistory() {
  const { t, language } = useLanguage();
  return (
    <section id="brand-history" className="brand-history border-t border-[var(--line)] bg-[var(--site-surface)] px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="brand-history-heading">
      <div className="mx-auto max-w-7xl">
        <AboutReveal>
          <p className="text-xs font-semibold text-[var(--muted-copy)]">{t('이름과 로고', 'Name and logo')}</p>
          <h2 id="brand-history-heading" className="mt-2 text-2xl font-bold leading-snug text-[var(--ink)] sm:text-3xl">{t('표현은 바뀌어도, 만드는 마음은 이어집니다.', 'The expression changes. The impulse to make remains.')}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--body-copy)]">{t('서하루에서 Seoharo를 거쳐 Seopi까지. 이름과 로고가 바뀐 순서를 작업물과 함께 기록했습니다.', 'From 서하루 to Seoharo and then Seopi. The names and logos are shown in the order they changed.')}</p>
        </AboutReveal>
        <ol className="brand-history__list mt-8">
          {history.map((item, index) => (
            <li key={item.name} className="brand-history__item">
              <figure>
                <div className="brand-history__art"><img src={item.image} alt={item.alt[language]} width="320" height="320" loading="lazy" decoding="async" draggable={false} /></div>
                <figcaption>
                  <span className="brand-history__number">0{index + 1}</span>
                  <h3>{item.name}</h3>
                  <p>{item.note[language]}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
