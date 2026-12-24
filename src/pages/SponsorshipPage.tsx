import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { ORGANIZATION, PAYMENT_LINKS, type LocalizedText } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import './Subpages.css';

interface SponsorshipConfig {
  id: 'weeskind' | 'gezin';
  eyebrow: LocalizedText;
  title: LocalizedText;
  lead: LocalizedText;
  amountLabel: LocalizedText;
  photo: string;
  photoAlt: LocalizedText;
  sectionTitle: LocalizedText;
  introText: LocalizedText;
  highlightText: LocalizedText;
  listTitle: LocalizedText;
  bullets: LocalizedText[];
  ctaLabel: LocalizedText;
  taxNote: LocalizedText;
  otherRoute: string;
  otherLabel: LocalizedText;
}

const CONFIGS: Record<'weeskind' | 'gezin', SponsorshipConfig> = {
  weeskind: {
    id: 'weeskind',
    eyebrow: {
      nl: 'Structurele sponsoring · €40 / maand',
      en: 'Ongoing sponsorship · €40 / month',
      da: 'حمایت مستمر · ۴۰ یورو / ماه',
    },
    title: {
      nl: 'Weeskind Sponsoren',
      en: 'Sponsor an Orphan',
      da: 'حمایت از کودک یتیم',
    },
    lead: {
      nl: 'Geef een weeskind in Afghanistan een kans op een menswaardig bestaan, onderwijs en een veilige toekomst.',
      en: 'Give an orphan in Afghanistan a chance at a dignified life, education, and a safe future.',
      da: 'به یک کودک یتیم در افغانستان فرصت زندگی باکرامت، آموزش و آینده‌ای امن هدیه دهید.',
    },
    amountLabel: {
      nl: '€40 / maand',
      en: '€40 / month',
      da: '۴۰ یورو / ماه',
    },
    photo: '/images/photos/15.webp',
    photoAlt: {
      nl: 'Directe ondersteuning aan kwetsbare kinderen en gezinnen via Stichting Kefalat',
      en: 'Direct support for vulnerable children and families via Stichting Kefalat',
      da: 'حمایت مستقیم از کودکان و خانواده‌های نیازمند از طریق بنیاد کفالت',
    },
    sectionTitle: {
      nl: 'Maak structureel het verschil',
      en: 'Make a lasting difference',
      da: 'تغییری پایدار ایجاد کنید',
    },
    introText: {
      nl: 'In conflictgebieden zijn weeskinderen de meest kwetsbare groep. Zonder bescherming ontbreekt het hen aan basisvoorzieningen zoals gezond voedsel, onderdak en toegang tot school.',
      en: 'In conflict-affected regions, orphans are the most vulnerable group. Without protection, they lack essentials such as nutritious food, shelter, and access to school.',
      da: 'در مناطق بحران‌زده، کودکان یتیم آسیب‌پذیرترین قشر هستند و بدون حمایت از غذای سالم، سرپناه و آموزش محروم می‌مانند.',
    },
    highlightText: {
      nl: 'Met uw maandelijkse of eenmalige bijdrage via ons veilige Stripe-portaal zorgen wij dat de hulp direct op de juiste plek aankomt, in samenwerking met onze lokale uitvoeringspartner KESO.',
      en: 'With your monthly or one-time contribution through our secure Stripe portal, we ensure aid reaches the right place directly together with our local partner KESO.',
      da: 'با کمک ماهانه یا یک‌باره شما از طریق درگاه امن استرایپ، اطمینان می‌دهیم که کمک مستقیماً با همکار محلی ما KESO به دست نیازمندان برسد.',
    },
    listTitle: {
      nl: 'Wat bereiken we met uw sponsoring?',
      en: 'What does your sponsorship achieve?',
      da: 'حمایت شما چه دستاوردی دارد؟',
    },
    bullets: [
      {
        nl: 'Gezonde maaltijden en schoon drinkwater.',
        en: 'Nutritious meals and clean drinking water.',
        da: 'وعده‌های غذایی سالم و آب آشامیدنی پاک.',
      },
      {
        nl: 'Schoolmateriaal, kleding en toegang tot onderwijs.',
        en: 'School supplies, clothing, and access to education.',
        da: 'لوازم مدرسه، پوشاک و دسترسی به آموزش.',
      },
      {
        nl: 'Medische basiszorg en een veilige leefomgeving.',
        en: 'Basic medical care and a safe living environment.',
        da: 'مراقبت‌های اولیه پزشکی و محیط زندگی امن.',
      },
    ],
    ctaLabel: {
      nl: 'Sponsor een Weeskind via Stripe',
      en: 'Sponsor an Orphan via Stripe',
      da: 'حمایت از کودک یتیم از طریق استرایپ',
    },
    taxNote: {
      nl: 'Erkend ANBI (RSIN 869096291): bij een periodieke gift (5 jaar) kost €40/mnd u netto circa €25/mnd.',
      en: 'Recognized Dutch ANBI (RSIN 869096291): gifts are tax-deductible under Dutch tax rules.',
      da: 'نهاد رسمی ANBI (شماره 869096291): کمک‌ها تحت قوانین هلند قابل کسر از مالیات هستند.',
    },
    otherRoute: '/gezin-sponsoren',
    otherLabel: {
      nl: 'Bekijk ook Gezin Sponsoren',
      en: 'Also view Family Sponsorship',
      da: 'مشاهده حمایت از خانواده',
    },
  },
  gezin: {
    id: 'gezin',
    eyebrow: {
      nl: 'Structurele gezinshulp · €70 pakket',
      en: 'Family support · €70 package',
      da: 'حمایت از خانواده · بسته ۷۰ یورو',
    },
    title: {
      nl: 'Gezin Sponsoren',
      en: 'Sponsor a Family',
      da: 'حمایت از یک خانواده',
    },
    lead: {
      nl: 'Ondersteun complete gezinnen die in diepe armoede leven. Geef ze hernieuwde stabiliteit en hoop.',
      en: 'Support entire families living in deep poverty. Give them renewed stability and hope.',
      da: 'از خانواده‌های کاملی که در فقر شدید زندگی می‌کنند حمایت کنید و ثبات و امید را به آن‌ها بازگردانید.',
    },
    amountLabel: {
      nl: '€70 / pakket',
      en: '€70 / package',
      da: '۷۰ یورو / بسته',
    },
    photo: '/images/photos/12.webp',
    photoAlt: {
      nl: 'Directe uitgifte van voedselpakketten aan gezinnen via Stichting Kefalat en KESO',
      en: 'Direct food package distribution to families via Stichting Kefalat and KESO',
      da: 'توزیع مستقیم بسته‌های غذایی برای خانواده‌ها از طریق بنیاد کفالت و KESO',
    },
    sectionTitle: {
      nl: 'Directe gezinshulp',
      en: 'Direct family assistance',
      da: 'کمک مستقیم به خانواده‌ها',
    },
    introText: {
      nl: 'Veel gezinnen in de regio\'s waar wij actief zijn, hebben door crises of het wegvallen van kostwinners geen enkele vorm van inkomen meer. Kinderen moeten vaak werken in plaats van naar school gaan om te overleven.',
      en: 'Many families in the regions where we work have lost all income due to crises or the loss of a breadwinner. Children often have to work instead of attending school just to survive.',
      da: 'بسیاری از خانواده‌ها در مناطق فعالیت ما به دلیل بحران یا از دست دادن سرپرست هیچ درآمدی ندارند و کودکان اغلب به جای رفتن به مدرسه مجبور به کار می‌شوند.',
    },
    highlightText: {
      nl: 'Door een gezin structureel te ondersteunen, haalt u de druk van de ketel. U zorgt ervoor dat basisvoorzieningen gedekt zijn, zodat kinderen weer kind kunnen zijn en onderwijs kunnen volgen.',
      en: 'By supporting a family structurally, you lift the daily survival pressure and ensure basic needs are covered so children can be children again and attend school.',
      da: 'با حمایت مستمر از یک خانواده، فشار سنگین معیشت را برمی‌دارید تا نیازهای اولیه تأمین شود و کودکان دوباره بتوانند تحصیل کنند.',
    },
    listTitle: {
      nl: 'Hoe helpt uw bijdrage een gezin?',
      en: 'How does your contribution help a family?',
      da: 'کمک شما چگونه یک خانواده را یاری می‌کند؟',
    },
    bullets: [
      {
        nl: 'Maandelijkse levering van essentiële voedselpakketten (meel, olie, rijst).',
        en: 'Monthly delivery of essential food packages (flour, oil, rice).',
        da: 'تأمین ماهانه بسته‌های ضروری غذایی (آرد، روغن، برنج).',
      },
      {
        nl: 'Hygiënepakketten ter voorkoming van medische complicaties en ziektes.',
        en: 'Hygiene kits to help prevent medical complications and illness.',
        da: 'بسته‌های بهداشتی برای پیشگیری از بیماری‌ها و مشکلات صحی.',
      },
      {
        nl: 'Materiële ondersteuning voor huishoudelijke basisbehoeften.',
        en: 'Material support for essential household needs.',
        da: 'پشتیبانی مادی برای نیازهای اساسی منزل.',
      },
    ],
    ctaLabel: {
      nl: 'Sponsor een Gezin via Stripe',
      en: 'Sponsor a Family via Stripe',
      da: 'حمایت از خانواده از طریق استرایپ',
    },
    taxNote: {
      nl: 'Erkend ANBI (RSIN 869096291) · 100% onbezoldigd bestuur · Directe uitvoering via KESO.',
      en: 'Recognized Dutch ANBI (RSIN 869096291) · 100% unpaid board · Direct delivery via KESO.',
      da: 'نهاد رسمی ANBI (شماره 869096291) · هیئت مدیره ۱۰۰٪ داوطلب · اجرای مستقیم با KESO.',
    },
    otherRoute: '/weeskind-sponsoren',
    otherLabel: {
      nl: 'Bekijk ook Weeskind Sponsoren',
      en: 'Also view Orphan Sponsorship',
      da: 'مشاهده حمایت از کودک یتیم',
    },
  },
};

function SponsorshipView({ config }: { config: SponsorshipConfig }) {
  const { t } = useLanguage();

  return (
    <div className="subpage">
      <section className="subpage-hero subpage-hero--aura" aria-labelledby="sponsor-page-title">
        <div className="container-narrow subpage-hero-inner">
          <span className="subpage-eyebrow">{t(config.eyebrow)}</span>
          <h1 id="sponsor-page-title" className="subpage-title">
            {t(config.title)}
          </h1>
          <p className="subpage-lead">{t(config.lead)}</p>
        </div>
      </section>

      <section className="subpage-section" aria-labelledby="sponsor-detail-title">
        <div className="container">
          <div className="contact-grid" style={{ alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  aspectRatio: '4 / 3',
                  backgroundColor: 'var(--color-surface-muted)',
                }}
              >
                <img
                  src={config.photo}
                  alt={t(config.photoAlt)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <div
                style={{
                  padding: 'var(--space-6)',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--color-surface-muted)',
                  border: '1px solid var(--color-border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-3)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-primary)' }}>
                  <ShieldCheck size={18} aria-hidden="true" />
                  <strong style={{ fontSize: 'var(--text-meta)', color: 'var(--color-black)' }}>
                    {t({ nl: 'Bankoverschrijving (IBAN)', en: 'Direct bank transfer (IBAN)', da: 'انتقال مستقیم بانکی (IBAN)' })}
                  </strong>
                </div>
                <p style={{ margin: 0, fontSize: 'var(--text-small)', color: 'var(--color-text-2)' }}>
                  {ORGANIZATION.statutoryName} · <span className="bank-iban-code">{ORGANIZATION.iban}</span>
                </p>
                <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--color-text-3)' }}>
                  {t(config.taxNote)}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div>
                <h2 id="sponsor-detail-title" className="subpage-section-title" style={{ marginBottom: 'var(--space-3)' }}>
                  {t(config.sectionTitle)}
                </h2>
                <p style={{ margin: 0, fontSize: 'var(--text-body)', color: 'var(--color-text-2)', lineHeight: 'var(--leading-relaxed)' }}>
                  {t(config.introText)}
                </p>
              </div>

              <blockquote
                style={{
                  margin: 0,
                  padding: 'var(--space-4) var(--space-6)',
                  borderInlineStart: '3px solid var(--color-primary)',
                  backgroundColor: 'var(--color-surface-tint)',
                  borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                  fontSize: 'var(--text-body)',
                  color: 'var(--color-text-1)',
                  lineHeight: 'var(--leading-relaxed)',
                }}
              >
                {t(config.highlightText)}
              </blockquote>

              <div>
                <h3 style={{ margin: '0 0 var(--space-4)', fontSize: '1.25rem', fontWeight: 600, color: 'var(--color-black)' }}>
                  {t(config.listTitle)}
                </h3>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid var(--color-border-subtle)' }}>
                  {config.bullets.map((bullet) => (
                    <li
                      key={bullet.nl}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-4) 0',
                        borderBottom: '1px solid var(--color-border-subtle)',
                        fontSize: 'var(--text-body)',
                        color: 'var(--color-text-1)',
                      }}
                    >
                      <Check size={18} style={{ flexShrink: 0, marginTop: '3px', color: 'var(--color-primary)' }} aria-hidden="true" />
                      <span>{t(bullet)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', alignItems: 'center' }}>
                <a
                  href={PAYMENT_LINKS.stripeSponsor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sp-btn sp-btn--primary"
                >
                  {t(config.ctaLabel)}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <Link to={config.otherRoute} className="sp-btn sp-btn--outline">
                  {t(config.otherLabel)}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>

              <div
                style={{
                  marginTop: 'var(--space-2)',
                  paddingTop: 'var(--space-6)',
                  borderTop: '1px solid var(--color-border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 'var(--space-2)',
                }}
              >
                <strong style={{ fontSize: '1rem', color: 'var(--color-black)' }}>
                  {t({
                    nl: 'Liever rechtstreeks contact zonder tussenpersoon?',
                    en: 'Prefer direct contact with no middleman?',
                    da: 'می‌خواهید مستقیماً و بدون واسطه کمک کنید؟',
                  })}
                </strong>
                <p style={{ margin: 0, fontSize: 'var(--text-small)', color: 'var(--color-text-2)', lineHeight: 'var(--leading-relaxed)' }}>
                  {t({
                    nl: 'Wij regelen voor het gezin een telefoon en eigen bankrekening. Na een korte kennismaking (om privacy en waardigheid te beschermen) brengen wij u rechtstreeks met elkaar in contact en stappen wij ertussenuit, waar ter wereld u ook woont.',
                    en: 'We equip the family with a phone and personal bank account. After a brief screening to protect their privacy and dignity, we connect you directly and step out of the middle, wherever in the world you live.',
                    da: 'ما برای خانواده تلفن و حساب بانکی فراهم می‌کنیم. پس از یک آشنایی کوتاه برای حفظ حریم خصوصی و کرامت خانواده، شما را مستقیماً به هم متصل کرده و کنار می‌رویم.',
                  })}
                </p>
                <div>
                  <Link to="/contact" className="anbi-inline-link">
                    {t({
                      nl: 'Meld u aan voor een kennismaking',
                      en: 'Request an introduction',
                      da: 'درخواست آشنایی و معرفی مستقیم',
                    })}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function WeeskindSponsorenPage() {
  return <SponsorshipView config={CONFIGS.weeskind} />;
}

export function GezinSponsorenPage() {
  return <SponsorshipView config={CONFIGS.gezin} />;
}
