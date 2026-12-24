import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ORGANIZATION } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import { HeartDonationCard } from '../components/donate/HeartDonationCard';
import {
  IconAnbiShield,
  IconFamilyHome,
  IconFoodAid,
  IconHygiene,
  IconOrphanCare,
} from '../components/ui/KefalatIcons';
import './Subpages.css';

const COPY = {
  eyebrow: {
    nl: 'Steun direct met iDEAL',
    en: 'Give directly with iDEAL',
    da: 'کمک مستقیم با iDEAL',
  },
  title: {
    nl: 'Doneer aan Stichting Kefalat',
    en: 'Donate to Stichting Kefalat',
    da: 'کمک مالی به بنیاد کفالت',
  },
  lead: {
    nl: 'Kies met het hartje uw bijdrage van €1 tot €1.000. Elke gift helpt alleenstaande moeders, gezinnen en weeskinderen in Afghanistan.',
    en: 'Use the heart slider to choose your gift from €1 to €1,000. Every donation helps single mothers, families, and orphans in Afghanistan.',
    da: 'با کشیدن قلب مبلغ کمک خود را از ۱ تا ۱۰۰۰ یورو انتخاب کنید. هر کمک به مادران سرپرست، خانواده‌ها و یتیمان می‌رسد.',
  },
  heroPhotoAlt: {
    nl: 'Glimlachend kind in Afghanistan, symbool voor hoop en directe steun via Stichting Kefalat',
    en: 'Smiling child in Afghanistan, symbolizing hope and direct support through Stichting Kefalat',
    da: 'کودک خندان در افغانستان، نماد امید و حمایت مستقیم بنیاد کفالت',
  },
  whereTitle: {
    nl: 'Waar uw gift direct voor wordt ingezet',
    en: 'Where your gift is put to work directly',
    da: 'کمک شما مستقیماً در کجا هزینه می‌شود',
  },
  whereIntro: {
    nl: 'Zonder winstoogmerk en in directe samenwerking met onze lokale partner KESO.',
    en: 'Non-profit and in direct collaboration with our local partner KESO.',
    da: 'غیرانتفاعی و با همکاری مستقیم همکار محلی ما KESO.',
  },
  items: [
    {
      id: 'food',
      icon: 'food' as const,
      amount: '€10',
      title: { nl: 'Basis Voedselhulp', en: 'Basic Food Aid', da: 'کمک غذایی پایه' },
      desc: {
        nl: 'Draagt bij aan meel, olie en rijst voor kwetsbare gezinnen.',
        en: 'Contributes to flour, oil, and rice for vulnerable families.',
        da: 'تأمین آرد، روغن و برنج برای خانواده‌های نیازمند.',
      },
    },
    {
      id: 'hygiene',
      icon: 'hygiene' as const,
      amount: '€25',
      title: { nl: 'Hygiënepakket', en: 'Hygiene Kit', da: 'بسته بهداشتی' },
      desc: {
        nl: 'Essentiële hygiëneproducten om de gezondheid van een gezin te beschermen.',
        en: 'Essential hygiene supplies to protect daily family health.',
        da: 'اقلام ضروری بهداشتی برای حفظ سلامت روزانه خانواده.',
      },
    },
    {
      id: 'orphan',
      icon: 'orphan' as const,
      amount: '€40 / mnd',
      title: { nl: 'Sponsor een Weeskind', en: 'Sponsor an Orphan', da: 'حمایت از یک یتیم' },
      desc: {
        nl: 'Maandelijkse steun voor voeding, zorg en schoolmogelijkheden.',
        en: 'Monthly support for nutrition, care, and schooling.',
        da: 'حمایت ماهانه برای تغذیه، مراقبت و تحصیل.',
      },
    },
    {
      id: 'family',
      icon: 'family' as const,
      amount: '€70',
      title: { nl: 'Sponsor een Gezin', en: 'Sponsor a Family', da: 'حمایت از یک خانواده' },
      desc: {
        nl: 'Volledig pakket voor een alleenstaande moeder met vijf kinderen.',
        en: 'Complete package for a single mother with five children.',
        da: 'بسته کامل حمایتی برای یک مادر سرپرست با پنج فرزند.',
      },
    },
  ],
  anbiTitle: {
    nl: 'Erkende ANBI-stichting',
    en: 'Recognized ANBI foundation',
    da: 'بنیاد رسمی ANBI',
  },
  anbiText: {
    nl: `Erkend per ${ORGANIZATION.anbiDate.nl} (RSIN ${ORGANIZATION.rsin}, KvK ${ORGANIZATION.kvk}). Giften zijn binnen de geldende regels fiscaal aftrekbaar.`,
    en: `Recognized since ${ORGANIZATION.anbiDate.en} (RSIN ${ORGANIZATION.rsin}, KvK ${ORGANIZATION.kvk}). Donations are tax-deductible under applicable rules.`,
    da: `دارای وضعیت رسمی ANBI از ${ORGANIZATION.anbiDate.da} (شماره ${ORGANIZATION.rsin}).`,
  },
  anbiLink: {
    nl: 'Bekijk ANBI-gegevens',
    en: 'View ANBI details',
    da: 'مشاهده صفحه ANBI',
  },
} as const;

function renderCustomIcon(kind: 'food' | 'hygiene' | 'orphan' | 'family') {
  switch (kind) {
    case 'food':
      return <IconFoodAid size={28} />;
    case 'hygiene':
      return <IconHygiene size={28} />;
    case 'orphan':
      return <IconOrphanCare size={28} />;
    case 'family':
      return <IconFamilyHome size={28} />;
  }
}

export default function DonatePage() {
  const { t } = useLanguage();

  return (
    <div className="subpage">
      <header className="subpage-hero subpage-hero--aura">
        <div className="container">
          <div className="subpage-hero-inner">
            <span className="subpage-eyebrow">{t(COPY.eyebrow)}</span>
            <h1 className="subpage-title">{t(COPY.title)}</h1>
            <p className="subpage-lead">{t(COPY.lead)}</p>
          </div>
        </div>
      </header>

      {/* Main Split: Warm Emotional Portrait + Single Interactive Heart Donation Card */}
      <section id="ideal" className="subpage-section" aria-label={t(COPY.title)}>
        <div className="container">
          <div className="donate-clean-split">
            <div className="donate-clean-visual">
              <img
                src="/videos/hero-boy-poster.webp"
                alt={t(COPY.heroPhotoAlt)}
                className="donate-clean-photo"
              />
            </div>
            <div className="donate-clean-card">
              <HeartDonationCard />
            </div>
          </div>
        </div>
      </section>

      {/* Clean 4-item overview with custom icons — zero duplicate CTA clutter */}
      <section className="subpage-section subpage-section--tint" aria-labelledby="donate-where-title">
        <div className="container">
          <div className="subpage-section-head">
            <h2 id="donate-where-title" className="subpage-section-title">
              {t(COPY.whereTitle)}
            </h2>
            <p className="subpage-section-desc">{t(COPY.whereIntro)}</p>
          </div>

          <div className="donate-impact-row">
            {COPY.items.map((item) => (
              <article key={item.id} className="donate-impact-tile">
                <div className="donate-impact-tile__top">
                  {renderCustomIcon(item.icon)}
                  <span className="project-amount-badge">{item.amount}</span>
                </div>
                <h3 className="donate-option-title">{t(item.title)}</h3>
                <p className="donate-option-desc">{t(item.desc)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="subpage-section" aria-labelledby="donate-anbi-title">
        <div className="container">
          <div className="anbi-strip">
            <div className="anbi-strip-copy">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <IconAnbiShield size={28} />
                <h2 id="donate-anbi-title" className="anbi-strip-title">
                  {t(COPY.anbiTitle)}
                </h2>
              </div>
              <p className="anbi-strip-text">{t(COPY.anbiText)}</p>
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
