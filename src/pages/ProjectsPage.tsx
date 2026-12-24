import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { DONATION_OPTIONS } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import './Subpages.css';

const COPY = {
  eyebrow: {
    nl: 'Concrete hulp',
    en: 'Concrete aid',
    da: 'کمک‌های عملی',
  },
  title: {
    nl: 'Onze projecten en programma\'s',
    en: 'Our projects and programs',
    da: 'پروژه‌ها و برنامه‌های ما',
  },
  lead: {
    nl: 'Kies een concreet hulpprogramma. Elke bijdrage ondersteunt kwetsbare gezinnen en weeskinderen rechtstreeks via onze lokale partner KESO.',
    en: 'Choose a specific aid program. Every contribution supports vulnerable families and orphans directly through our local partner KESO.',
    da: 'یکی از برنامه‌های حمایتی ما را انتخاب کنید. هر کمک به‌طور مستقیم از طریق همکار محلی KESO به خانواده‌های نیازمند و یتیمان می‌رسد.',
  },
  freqOnce: {
    nl: 'Eenmalige bijdrage',
    en: 'One-time gift',
    da: 'کمک یک‌باره',
  },
  freqMonthly: {
    nl: 'Maandelijkse sponsoring',
    en: 'Monthly sponsorship',
    da: 'حمایت ماهانه',
  },
  donateDirect: {
    nl: 'Direct doneren via Stripe',
    en: 'Donate directly via Stripe',
    da: 'پرداخت مستقیم از طریق استرایپ',
  },
  donateViaPage: {
    nl: 'Meer opties op doneren',
    en: 'See all donation options',
    da: 'مشاهده همه روش‌های کمک',
  },
  sponsorAction: {
    nl: 'Start via doneren',
    en: 'Start on donate page',
    da: 'شروع از صفحه کمک',
  },
  stripeFree: {
    nl: 'Vrije bijdrage via Stripe',
    en: 'Custom gift via Stripe',
    da: 'پرداخت آزاد با استرایپ',
  },
  anbiNoteTitle: {
    nl: 'Transparant en ANBI-erkend',
    en: 'Transparent and ANBI-recognized',
    da: 'شفاف و دارای وضعیت رسمی ANBI',
  },
  anbiNoteText: {
    nl: 'Stichting Kefalat heeft een erkende ANBI-status. Bekijk alle officiële gegevens, bestuur en verantwoording op onze ANBI-pagina.',
    en: 'Stichting Kefalat holds recognized ANBI status. Review all official details, board members, and reporting on our ANBI page.',
    da: 'بنیاد کفالت دارای وضعیت رسمی ANBI است. همه اطلاعات رسمی، اعضای هیئت مدیره و گزارش‌دهی را در صفحه ANBI ببینید.',
  },
  anbiLink: {
    nl: 'Bekijk ANBI-gegevens',
    en: 'View ANBI details',
    da: 'مشاهده اطلاعات ANBI',
  },
} as const;

export default function ProjectsPage() {
  const { t } = useLanguage();

  return (
    <div className="subpage">
      <section className="subpage-hero subpage-hero--aura" aria-labelledby="projects-page-title">
        <div className="container-narrow subpage-hero-inner">
          <span className="subpage-eyebrow">{t(COPY.eyebrow)}</span>
          <h1 id="projects-page-title" className="subpage-title">
            {t(COPY.title)}
          </h1>
          <p className="subpage-lead">{t(COPY.lead)}</p>
        </div>
      </section>

      <section className="subpage-section" aria-label={t(COPY.title)}>
        <div className="container">
          <div className="projects-grid">
            {DONATION_OPTIONS.map((item) => {
              const isSponsor = item.id === 'weeskind' || item.id === 'gezin';
              const isPhoto8 = item.photo.endsWith('/8.jpg');

              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="project-card"
                >
                  <div className="project-card-media">
                    <img
                      src={item.photo}
                      alt={t(item.title)}
                      className={isPhoto8 ? 'photo-pos-top-20' : undefined}
                      loading="lazy"
                    />
                  </div>

                  <div className="project-card-body">
                    <div className="project-card-top">
                      <span className="project-amount-badge">
                        {t(item.amountLabel)}
                      </span>
                      <span className="project-freq-label">
                        {item.frequency === 'monthly'
                          ? t(COPY.freqMonthly)
                          : t(COPY.freqOnce)}
                      </span>
                    </div>

                    <h2 className="project-card-title">{t(item.title)}</h2>
                    <p className="project-card-desc">{t(item.description)}</p>

                    <div className="project-card-footer">
                      {!isSponsor && item.url ? (
                        <>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="sp-btn sp-btn--primary"
                          >
                            {t(COPY.donateDirect)}
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                          <Link to="/doneren" className="sp-btn sp-btn--outline">
                            {t(COPY.donateViaPage)}
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link to="/doneren" className="sp-btn sp-btn--primary">
                            {t(COPY.sponsorAction)}
                            <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                          {item.url && (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sp-btn sp-btn--outline"
                            >
                              {t(COPY.stripeFree)}
                              <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="subpage-section subpage-section--muted" aria-labelledby="projects-anbi-title">
        <div className="container">
          <div className="anbi-strip">
            <div className="anbi-strip-copy">
              <h2 id="projects-anbi-title" className="anbi-strip-title">
                {t(COPY.anbiNoteTitle)}
              </h2>
              <p className="anbi-strip-text">{t(COPY.anbiNoteText)}</p>
            </div>
            <Link to="/anbi" className="sp-btn sp-btn--outline">
              {t(COPY.anbiLink)}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
