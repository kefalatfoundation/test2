import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMPACT_AREAS, ORGANIZATION, PILLARS } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import './Subpages.css';

const COPY = {
  eyebrow: {
    nl: 'Over Stichting Kefalat',
    en: 'About Stichting Kefalat',
    da: 'درباره بنیاد کفالت',
  },
  title: {
    nl: 'Onze missie en werkwijze',
    en: 'Our mission and approach',
    da: 'ماموریت و روش کار ما',
  },
  lead: {
    nl: 'Stichting Kefalat biedt directe, transparante hulp aan kwetsbare gezinnen en weeskinderen, samen met lokale vrijwilligers en onze uitvoeringspartner KESO.',
    en: 'Stichting Kefalat provides direct, transparent aid to vulnerable families and orphans alongside local volunteers and our implementation partner KESO.',
    da: 'بنیاد کفالت همراه با داوطلبان محلی و همکار اجرایی خود KESO کمک‌های مستقیم و شفاف به خانواده‌های نیازمند و کودکان یتیم ارائه می‌کند.',
  },
  pillarsTitle: {
    nl: 'Drie vaste pijlers',
    en: 'Three core pillars',
    da: 'سه ستون اصلی ما',
  },
  pillarsIntro: {
    nl: 'Elke bijdrage volgt dezelfde kern: directe hulp waar die het hardst nodig is, gedragen door lokale gemeenschappen.',
    en: 'Every contribution follows the same principle: direct aid where it is needed most, carried by local communities.',
    da: 'هر کمک بر اساس یک اصل روشن هزینه می‌شود: کمک مستقیم در جایی که بیشترین نیاز وجود دارد، با همراهی جوامع محلی.',
  },
  partnerEyebrow: {
    nl: 'Lokale uitvoeringspartner',
    en: 'Local implementation partner',
    da: 'همکار اجرایی محلی',
  },
  partnerTitle: {
    nl: 'Samenwerking met KESO in Afghanistan',
    en: 'Working with KESO in Afghanistan',
    da: 'همکاری با KESO در افغانستان',
  },
  partnerExtra: {
    nl: 'Door rechtstreeks samen te werken met KESO worden inkoop en uitgifte ter plaatse gecoördineerd. Gezinnen ontvangen hun voedselpakketten en hygiënekits op een waardige en directe manier.',
    en: 'By working directly with KESO, sourcing and distribution are coordinated locally. Families receive their food packages and hygiene kits in a direct and dignified way.',
    da: 'با همکاری مستقیم با KESO، خرید و توزیع در محل هماهنگ می‌شود تا خانواده‌ها بسته‌های غذایی و بهداشتی خود را با کرامت و بدون واسطه دریافت کنند.',
  },
  partnerPhotoAlt: {
    nl: 'Lokale voedseluitgifte in samenwerking met partnerorganisatie KESO in Afghanistan',
    en: 'Local food aid distribution in partnership with KESO in Afghanistan',
    da: 'توزیع محلی بسته‌های غذایی با همکاری سازمان KESO در افغانستان',
  },
  partnerPhotoCaption: {
    nl: 'Lokale uitvoering en uitgifte van basispakketten in samenwerking met KESO.',
    en: 'Local execution and distribution of essential packages in partnership with KESO.',
    da: 'اجرای محلی و توزیع بسته‌های اساسی با همکاری KESO.',
  },
  impactTitle: {
    nl: 'Waar wij ons voor inzetten',
    en: 'Our six areas of focus',
    da: 'شش حوزه فعالیت ما',
  },
  impactIntro: {
    nl: 'Van directe voedselhulp en hygiëne tot langdurige steun voor weeskinderen, onderwijs en lokale gemeenschappen.',
    en: 'From immediate food aid and hygiene to sustained support for orphans, education, and local communities.',
    da: 'از کمک‌های فوری غذایی و بهداشتی تا حمایت پایدار از یتیمان، آموزش و تقویت جوامع محلی.',
  },
  ctaProjects: {
    nl: 'Bekijk onze projecten',
    en: 'View our projects',
    da: 'مشاهده پروژه‌ها',
  },
  ctaDonate: {
    nl: 'Direct doneren',
    en: 'Donate now',
    da: 'کمک مستقیم',
  },
} as const;

export default function MissionPage() {
  const { t } = useLanguage();

  return (
    <div className="subpage">
      <section className="subpage-hero subpage-hero--aura" aria-labelledby="mission-page-title">
        <div className="container-narrow subpage-hero-inner">
          <span className="subpage-eyebrow">{t(COPY.eyebrow)}</span>
          <h1 id="mission-page-title" className="subpage-title">
            {t(COPY.title)}
          </h1>
          <p className="subpage-lead">{t(COPY.lead)}</p>
        </div>
      </section>

      <section className="subpage-section" aria-labelledby="pillars-heading">
        <div className="container">
          <div className="subpage-section-head">
            <h2 id="pillars-heading" className="subpage-section-title">
              {t(COPY.pillarsTitle)}
            </h2>
            <p className="subpage-section-desc">{t(COPY.pillarsIntro)}</p>
          </div>

          <div className="pillars-list">
            {PILLARS.map((pillar, index) => (
              <article key={pillar.id} className="pillar-row">
                <div className="pillar-head">
                  <span className="pillar-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="pillar-title">{t(pillar.title)}</h3>
                </div>
                <p className="pillar-summary">{t(pillar.summary)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section subpage-section--tint" aria-labelledby="partner-heading">
        <div className="container">
          <div className="partner-split">
            <div className="partner-content">
              <span className="subpage-eyebrow">{t(COPY.partnerEyebrow)}</span>
              <h2 id="partner-heading" className="subpage-section-title">
                {t(COPY.partnerTitle)}
              </h2>
              <p className="subpage-section-desc">{t(ORGANIZATION.localPartner.role)}</p>
              <p className="subpage-section-desc">{t(COPY.partnerExtra)}</p>
              <div className="partner-meta">
                <span className="partner-pill">{ORGANIZATION.localPartner.name}</span>
                <span className="partner-pill">{t(ORGANIZATION.localPartner.region)}</span>
              </div>
              <div className="sp-actions">
                <Link to="/projecten" className="sp-btn sp-btn--primary">
                  {t(COPY.ctaProjects)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to="/doneren" className="sp-btn sp-btn--outline">
                  {t(COPY.ctaDonate)}
                </Link>
              </div>
            </div>

            <figure className="partner-media">
              <img
                src="/images/photos/6.jpg"
                alt={t(COPY.partnerPhotoAlt)}
                loading="lazy"
              />
              <figcaption className="partner-caption">
                {t(COPY.partnerPhotoCaption)}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="subpage-section" aria-labelledby="impact-heading">
        <div className="container">
          <div className="subpage-section-head">
            <h2 id="impact-heading" className="subpage-section-title">
              {t(COPY.impactTitle)}
            </h2>
            <p className="subpage-section-desc">{t(COPY.impactIntro)}</p>
          </div>

          <div className="impact-grid">
            {IMPACT_AREAS.map((area, index) => (
              <article key={area.id} className="impact-card">
                <span className="impact-card-num" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="impact-card-title">{t(area.title)}</h3>
                <p className="impact-card-desc">{t(area.description)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
