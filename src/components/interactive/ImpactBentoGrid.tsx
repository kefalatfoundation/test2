import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { LocalizedText } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import './InteractiveSections.css';

export type DonationCauseId = 'mothers' | 'orphans' | 'food';

export interface DonationPresetSelection {
  cause: DonationCauseId;
  amount: number;
  monthly: boolean;
}

interface EditorialCardItem {
  id: string;
  price: string;
  period: LocalizedText;
  title: LocalizedText;
  desc: LocalizedText;
  photo: string;
  preset: DonationPresetSelection;
}

const EDITORIAL_ITEMS: EditorialCardItem[] = [
  {
    id: 'orphan',
    price: '€40',
    period: { nl: '/ maand', en: '/ month', da: '/ ماه' },
    title: {
      nl: 'Sponsor een weeskind',
      en: 'Sponsor an orphan',
      da: 'حمایت از کودک یتیم',
    },
    desc: {
      nl: 'Maandelijkse steun voor voedsel, basiszorg en schoolspullen.',
      en: 'Monthly support for food, basic care, and school essentials.',
      da: 'حمایت ماهانه برای غذا، مراقبت اولیه و لوازم آموزشی.',
    },
    photo: '/images/photos/15.webp',
    preset: { cause: 'orphans', amount: 40, monthly: true },
  },
  {
    id: 'family',
    price: '€70',
    period: { nl: 'gezinspakket', en: 'family kit', da: 'بسته خانواده' },
    title: {
      nl: 'Steun een heel gezin',
      en: 'Support a full family',
      da: 'حمایت از یک خانواده',
    },
    desc: {
      nl: 'Volledige steun voor een alleenstaande moeder en haar 5 kinderen.',
      en: 'Complete support for a single mother and her 5 children.',
      da: 'پشتیبانی کامل برای یک مادر سرپرست و ۵ فرزندش.',
    },
    photo: '/images/photos/12.webp',
    preset: { cause: 'mothers', amount: 70, monthly: false },
  },
  {
    id: 'food',
    price: '€10',
    period: { nl: 'eenmalig', en: 'one-time', da: 'یک‌باره' },
    title: {
      nl: 'Basis voedselhulp',
      en: 'Basic food aid',
      da: 'کمک غذایی پایه',
    },
    desc: {
      nl: 'Meel, kookolie en rijst, lokaal ingekocht en uitgedeeld via KESO.',
      en: 'Flour, cooking oil, and rice sourced and delivered locally via KESO.',
      da: 'آرد، روغن و برنج تهیه و توزیع شده در محل از طریق KESO.',
    },
    photo: '/images/photos/4.webp',
    preset: { cause: 'food', amount: 10, monthly: false },
  },
  {
    id: 'hygiene',
    price: '€25',
    period: { nl: 'eenmalig', en: 'one-time', da: 'یک‌باره' },
    title: {
      nl: 'Hygiënepakket',
      en: 'Hygiene kit',
      da: 'بسته بهداشتی',
    },
    desc: {
      nl: 'Essentiële hygiëne- en verzorgingsproducten voor gezinnen in nood.',
      en: 'Essential hygiene and care supplies for families in need.',
      da: 'لوازم ضروری بهداشتی برای خانواده‌های نیازمند.',
    },
    photo: '/images/photos/14.webp',
    preset: { cause: 'food', amount: 25, monthly: false },
  },
];

const COPY = {
  kicker: {
    nl: 'Directe besteding',
    en: 'Direct allocation',
    da: 'تخصیص مستقیم',
  },
  title: {
    nl: 'Kies wat uw bijdrage vandaag mogelijk maakt.',
    en: 'Choose what your contribution makes possible today.',
    da: 'انتخاب کنید کمک شما امروز چه تغییری ایجاد می‌کند.',
  },
  selectCta: {
    nl: 'Kies dit pakket',
    en: 'Select package',
    da: 'انتخاب بسته',
  },
};

export function ImpactBentoGrid({
  onSelectPreset,
}: {
  onSelectPreset: (preset: DonationPresetSelection) => void;
}) {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="ed-section ed-programs" aria-labelledby="ed-programs-title">
      <div className="container">
        <div className="ed-section__head">
          <p className="ed-kicker">{t(COPY.kicker)}</p>
          <h2 id="ed-programs-title" className="display-lg ed-section__title">
            {t(COPY.title)}
          </h2>
        </div>

        <div
          className={`ed-photo-deck ${hoveredId ? 'has-hover' : ''}`}
          onMouseLeave={() => setHoveredId(null)}
        >
          {EDITORIAL_ITEMS.map((item) => {
            const isHovered = hoveredId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`ed-photo-card ${isHovered ? 'is-expanded' : ''}`}
                onMouseEnter={() => setHoveredId(item.id)}
                onFocus={() => setHoveredId(item.id)}
                onClick={() => onSelectPreset(item.preset)}
              >
                <img
                  src={item.photo}
                  alt={t(item.title)}
                  loading="lazy"
                  className="ed-photo-card__img"
                />
                <div className="ed-photo-card__scrim" aria-hidden="true" />

                <div className="ed-photo-card__top">
                  <h3 className="ed-photo-card__title">{t(item.title)}</h3>
                  <span className="ed-photo-card__price">
                    {item.price} <small>{t(item.period)}</small>
                  </span>
                </div>

                <div className="ed-photo-card__bottom">
                  <p className="ed-photo-card__desc">{t(item.desc)}</p>
                  <span className="ed-glass-bar">
                    <span>{t(COPY.selectCta)}</span>
                    <ArrowRight size={17} className="home-icon-directional" aria-hidden="true" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
