import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { LocalizedText } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import './InteractiveSections.css';

interface RegionItem {
  id: 'kabul' | 'baghlan' | 'winter';
  cx: number;
  cy: number;
  label: LocalizedText;
  meta: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  photo: string;
  photoAlt: LocalizedText;
}

const REGIONS: RegionItem[] = [
  {
    id: 'kabul',
    cx: 516,
    cy: 238,
    label: { nl: 'Kabul', en: 'Kabul', da: 'کابل' },
    meta: {
      nl: 'KESO · Voedsel & Weeskinderen',
      en: 'KESO · Food & Orphans',
      da: 'KESO · غذا و یتیمان',
    },
    title: {
      nl: 'Structurele uitgifte via partner KESO',
      en: 'Sustained distributions via partner KESO',
      da: 'توزیع مستمر از طریق همکار محلی KESO',
    },
    desc: {
      nl: 'Vanuit ons lokale netwerk in Kabul worden voedselpakketten (meel, olie, rijst), hygiënekits en maandelijkse steun voor weeskinderen direct georganiseerd.',
      en: 'Through our local network in Kabul, food packages (flour, oil, rice), hygiene kits, and monthly orphan support are organized directly on the ground.',
      da: 'از طریق شبکه محلی ما در کابل، بسته‌های غذایی، بهداشتی و حمایت ماهانه یتیمان مستقیماً اجرا می‌شود.',
    },
    photo: '/images/photos/11.webp',
    photoAlt: {
      nl: 'Rijen voedselpakketten klaar voor uitgifte in Kabul',
      en: 'Rows of food packages ready for distribution in Kabul',
      da: 'ردیف‌های بسته‌های غذایی آماده توزیع در کابل',
    },
  },
  {
    id: 'baghlan',
    cx: 486,
    cy: 186,
    label: { nl: 'Baghlan', en: 'Baghlan', da: 'بغلان' },
    meta: {
      nl: 'Noodhulp · Overstroming',
      en: 'Emergency · Flood Relief',
      da: 'امداد · سیلاب‌زدگان',
    },
    title: {
      nl: 'Directe noodhulp aan getroffen bergdorpen',
      en: 'Direct emergency relief for affected mountain villages',
      da: 'کمک اضطراری مستقیم به روستاهای آسیب‌دیده',
    },
    desc: {
      nl: 'Bij natuurrampen en overstromingen schakelen onze lokale vrijwilligers direct om getroffen gezinnen te voorzien van eerste levensbehoeften en herstelsteun.',
      en: 'During floods and natural disasters, local volunteers mobilize immediately to deliver essentials and recovery aid to affected families.',
      da: 'در زمان سیلاب و حوادث طبیعی، داوطلبان محلی بلافاصله نیازهای فوری و کمک بازسازی را به خانواده‌ها می‌رسانند.',
    },
    photo: '/images/photos/8.webp',
    photoAlt: {
      nl: 'Gemeenschap in bergdorp Baghlan tijdens noodhulpactie',
      en: 'Community in Baghlan mountain village during relief effort',
      da: 'مردم روستای کوهستانی بغلان در جریان کمک‌رسانی',
    },
  },
  {
    id: 'winter',
    cx: 432,
    cy: 210,
    label: { nl: 'Winterhulp', en: 'Winter Relief', da: 'کمک زمستانی' },
    meta: {
      nl: '100+ pakketten · Alleenstaande moeders',
      en: '100+ packages · Single mothers',
      da: 'بیش از ۱۰۰ بسته · مادران سرپرست',
    },
    title: {
      nl: 'Wintervoorraden en herstel in koude bergregio’s',
      en: 'Winter supplies and shelter support in mountain regions',
      da: 'تأمین آذوقه زمستانی در مناطق کوهستانی',
    },
    desc: {
      nl: 'In strenge winters en beschadigde dorpen zorgen we voor extra voedselpakketten en gerichte steun aan alleenstaande moeders en hun kinderen.',
      en: 'In harsh winters and damaged villages, we deliver extra food supplies and targeted assistance for single mothers and their children.',
      da: 'در زمستان‌های سخت، بسته‌های اضافی غذایی و حمایت ویژه برای مادران سرپرست و فرزندانشان فراهم می‌کنیم.',
    },
    photo: '/images/photos/13.webp',
    photoAlt: {
      nl: 'Beschadigde lemen woningen in getroffen Afghaans berggebied',
      en: 'Damaged mud-brick homes in affected Afghan mountain region',
      da: 'خانه‌های گلی آسیب‌دیده در منطقه کوهستانی افغانستان',
    },
  },
];

const COPY = {
  kicker: {
    nl: 'Waar we actief zijn · Afghanistan',
    en: 'Where we work · Afghanistan',
    da: 'حوزه فعالیت ما · افغانستان',
  },
  title: {
    nl: 'Rechtstreeks op de grond, zonder tussenlagen.',
    en: 'Directly on the ground, without intermediaries.',
    da: 'مستقیماً در محل، بدون هیچ واسطه‌ای.',
  },
  cta: {
    nl: 'Bekijk onze 6 impactgebieden',
    en: 'Explore our 6 impact areas',
    da: 'مشاهده ۶ حوزه فعالیت ما',
  },
};

export function InteractiveRegionMap() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<RegionItem['id']>('kabul');
  const activeRegion = REGIONS.find((r) => r.id === activeId) ?? REGIONS[0];

  return (
    <section className="ed-section ed-map" aria-labelledby="ed-map-title">
      <div className="container">
        <div className="ed-map__grid">
          <div className="ed-map__left">
            <p className="ed-kicker">{t(COPY.kicker)}</p>
            <h2 id="ed-map-title" className="display-lg ed-section__title">
              {t(COPY.title)}
            </h2>

            {/* Minimal underlined editorial tabs */}
            <div className="ed-underline-tabs" role="tablist" aria-label={t(COPY.kicker)}>
              {REGIONS.map((region) => {
                const isSelected = region.id === activeId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`ed-underline-tab ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActiveId(region.id)}
                  >
                    {t(region.label)}
                  </button>
                );
              })}
            </div>

            {/* Clean borderless halftone map with interactive pins */}
            <div className="ed-map__canvas">
              <svg
                viewBox="0 0 800 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ed-map__svg"
                role="img"
                aria-label={t(COPY.kicker)}
              >
                <defs>
                  <pattern id="afg-editorial-dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
                    <circle cx="3" cy="3" r="2.1" fill="#1151B8" opacity="0.34" />
                  </pattern>
                  <linearGradient id="afg-fill-grad" x1="120" y1="60" x2="720" y2="440" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EEF3FC" />
                    <stop offset="100%" stopColor="#DCE8FA" />
                  </linearGradient>
                </defs>

                <path
                  d="M126 342 L118 290 L132 242 L124 196 L168 174 L218 168 L266 142 L322 120 L372 102 L434 88 L488 92 L536 74 L574 58 L624 66 L678 52 L728 44 L742 58 L698 82 L642 96 L598 114 L582 148 L556 188 L534 222 L506 246 L496 288 L466 322 L442 362 L396 396 L354 416 L296 428 L236 424 L182 414 L144 388 Z"
                  fill="url(#afg-fill-grad)"
                  stroke="#1151B8"
                  strokeWidth="2.4"
                  strokeOpacity="0.55"
                  strokeLinejoin="round"
                />
                <path
                  d="M126 342 L118 290 L132 242 L124 196 L168 174 L218 168 L266 142 L322 120 L372 102 L434 88 L488 92 L536 74 L574 58 L624 66 L678 52 L728 44 L742 58 L698 82 L642 96 L598 114 L582 148 L556 188 L534 222 L506 246 L496 288 L466 322 L442 362 L396 406 L354 426 L296 428 L236 424 L182 414 L144 388 Z"
                  fill="url(#afg-editorial-dots)"
                />
                <text
                  x="265"
                  y="305"
                  fill="#121D35"
                  opacity="0.28"
                  fontSize="20"
                  fontWeight="700"
                  letterSpacing="6"
                >
                  AFGHANISTAN
                </text>

                <path
                  d="M432 200 Q462 178 486 176 Q504 196 516 228"
                  stroke="#1151B8"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                  opacity="0.72"
                />

                {REGIONS.map((region) => {
                  const isActive = region.id === activeId;
                  return (
                    <g
                      key={region.id}
                      className={`ed-map-pin ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveId(region.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={t(region.label)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveId(region.id);
                        }
                      }}
                    >
                      {isActive && (
                        <circle
                          cx={region.cx}
                          cy={region.cy - 10}
                          r="26"
                          fill="var(--color-primary)"
                          opacity="0.15"
                          className="map-pulse"
                        />
                      )}
                      <circle
                        cx={region.cx}
                        cy={region.cy - 10}
                        r={isActive ? '10' : '7'}
                        fill={isActive ? '#1151B8' : '#FFFFFF'}
                        stroke="#1151B8"
                        strokeWidth="2.8"
                      />
                      <text
                        x={region.id === 'winter' ? region.cx - 16 : region.cx + 16}
                        y={region.cy - 5}
                        textAnchor={region.id === 'winter' ? 'end' : 'start'}
                        fill={isActive ? '#062591' : '#121D35'}
                        fontSize={isActive ? '16' : '14'}
                        fontWeight={isActive ? '700' : '600'}
                      >
                        {t(region.label)}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Right: Editorial Photography Card */}
          <div className="ed-region-feature" key={activeRegion.id}>
            <div className="ed-region-feature__media">
              <img
                src={activeRegion.photo}
                alt={t(activeRegion.photoAlt)}
                loading="lazy"
                className="ed-region-feature__img"
              />
              <div className="ed-region-feature__scrim" aria-hidden="true" />
              <span className="ed-region-feature__meta">{t(activeRegion.meta)}</span>
            </div>

            <div className="ed-region-feature__content">
              <h3 className="ed-region-feature__title">{t(activeRegion.title)}</h3>
              <p className="ed-region-feature__desc">{t(activeRegion.desc)}</p>
              <Link to="/missie" className="home-btn home-btn--black">
                {t(COPY.cta)}
                <ArrowRight size={17} className="home-icon-directional" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
