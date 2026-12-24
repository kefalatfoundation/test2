import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Play, X } from 'lucide-react';
import { ORGANIZATION, type LocalizedText } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from '../components/ui/Reveal';
import {
  HeartDonationCard,
  type ExternalDonationPreset,
} from '../components/donate/HeartDonationCard';
import {
  ImpactBentoGrid,
  type DonationPresetSelection,
} from '../components/interactive/ImpactBentoGrid';
import { InteractiveRegionMap } from '../components/interactive/InteractiveRegionMap';
import {
  FaqAccordion,
  TransparencyStepper,
} from '../components/interactive/TransparencyStepper';
import {
  IconAnbiShield,
} from '../components/ui/KefalatIcons';
import './HomePage.css';

interface FieldMediaItem {
  id: string;
  type: 'video' | 'photo';
  poster: string;
  videoSrc?: string;
  title: LocalizedText;
  caption: LocalizedText;
}

const FIELD_MEDIA: FieldMediaItem[] = [
  {
    id: 'video-distribution',
    type: 'video',
    poster: '/videos/video20-poster.webp',
    videoSrc: '/videos/video20.mp4',
    title: {
      nl: 'Uitgifte voedselpakketten via KESO',
      en: 'Food package distribution via KESO',
      da: 'توزیع بسته‌های غذایی از طریق KESO',
    },
    caption: {
      nl: 'Video uit het veld: meel, olie en rijst rechtstreeks uitgedeeld aan huishoudens.',
      en: 'Field video: flour, oil, and rice distributed directly to households.',
      da: 'ویدیو از محل: توزیع مستقیم آرد، روغن و برنج برای خانواده‌ها.',
    },
  },
  {
    id: 'photo-overview',
    type: 'photo',
    poster: '/images/photos/11.webp',
    title: {
      nl: '100 voedselpakketten klaar voor uitgifte',
      en: '100 food packages ready for distribution',
      da: '۱۰۰ بسته غذایی آماده توزیع',
    },
    caption: {
      nl: 'Voorbereide pakketten met basisvoedsel op het distributieplein in Afghanistan.',
      en: 'Prepared staple food packages lined up at the distribution site.',
      da: 'بسته‌های آماده مواد غذایی اساسی در محل توزیع.',
    },
  },
  {
    id: 'photo-iftar',
    type: 'photo',
    poster: '/images/photos/2.webp',
    title: {
      nl: 'Gezamenlijke maaltijd voor kinderen en gezinnen',
      en: 'Community meal for children and families',
      da: 'سفره افطار برای کودکان و خانواده‌ها',
    },
    caption: {
      nl: 'Warme maaltijden voor kinderen en kwetsbare gezinnen ter plaatse.',
      en: 'Warm meals served directly to children and vulnerable families.',
      da: 'غذاهای گرم برای کودکان و خانواده‌های نیازمند.',
    },
  },
  {
    id: 'photo-handover',
    type: 'photo',
    poster: '/images/photos/12.webp',
    title: {
      nl: 'Waardige uitgifte aan gezinnen',
      en: 'Dignified handover to families',
      da: 'تحویل باکرامت به خانواده‌ها',
    },
    caption: {
      nl: 'Directe ondersteuning met respect voor de privacy van de ontvangende gezinnen.',
      en: 'Direct assistance with full respect for family privacy.',
      da: 'حمایت مستقیم با احترام کامل به حریم خصوصی خانواده‌ها.',
    },
  },
  {
    id: 'video-baghlan',
    type: 'video',
    poster: '/videos/video10-poster.webp',
    videoSrc: '/videos/video10.mp4',
    title: {
      nl: 'Directe noodhulp in Baghlan',
      en: 'Direct emergency relief in Baghlan',
      da: 'امدادرسانی مستقیم در ولایت بغلان',
    },
    caption: {
      nl: 'Video uit het veld: persoonlijke overhandiging van steun aan getroffen gezinnen.',
      en: 'Field video: personal handover of direct aid to affected families.',
      da: 'ویدیو از محل: تحویل مستقیم کمک‌ها به خانواده‌های آسیب‌دیده.',
    },
  },
];

const COPY = {
  heroTitle: {
    nl: 'Directe hulp en waardigheid voor gezinnen in Afghanistan.',
    en: 'Direct aid and dignity for families in Afghanistan.',
    da: 'کمک مستقیم و کرامت انسانی برای خانواده‌ها در افغانستان.',
  },
  heroSubtitle: {
    nl: 'Stichting Kefalat biedt voedselhulp, hygiënekits en steun aan alleenstaande moeders en weeskinderen, rechtstreeks uitgevoerd met partner KESO.',
    en: 'Stichting Kefalat provides food aid, hygiene kits, and support for single mothers and orphans, delivered directly with partner KESO.',
    da: 'بنیاد کفالت کمک غذایی، بسته‌های بهداشتی و حمایت از مادران سرپرست و یتیمان را مستقیماً با همکار محلی KESO اجرا می‌کند.',
  },
  donateNow: {
    nl: 'Doneer met iDEAL',
    en: 'Donate with iDEAL',
    da: 'کمک با iDEAL',
  },
  sponsorOrphan: {
    nl: 'Sponsor een weeskind',
    en: 'Sponsor an orphan',
    da: 'حمایت از کودک یتیم',
  },
  donateHeading: {
    nl: 'Kies wie u vandaag wilt steunen.',
    en: 'Choose who you want to support today.',
    da: 'انتخاب کنید امروز از چه کسی حمایت می‌کنید.',
  },
  donateClosing: {
    nl: 'Elke euro telt.',
    en: 'Every euro matters.',
    da: 'هر یورو ارزشمند است.',
  },
  donateBgAlt: {
    nl: 'Distributieplein met voedselpakketten in Afghanistan',
    en: 'Distribution yard with food packages in Afghanistan',
    da: 'محل توزیع بسته‌های غذایی در افغانستان',
  },
  fieldTitle: {
    nl: 'Echte beelden en video uit het veld',
    en: 'Real photos and videos from the field',
    da: 'ویدیوها و تصاویر واقعی از محل',
  },
  fieldSubtitle: {
    nl: 'Geen stockbeelden: bekijk onze echte uitgiftes in Kabul en Baghlan via lokale partner KESO.',
    en: 'No stock imagery: explore our real distributions in Kabul and Baghlan with local partner KESO.',
    da: 'بدون تصاویر نمایشی: توزیع‌های واقعی ما در کابل و بغلان را با همکار محلی KESO ببینید.',
  },
  allProjects: {
    nl: 'Alle projecten',
    en: 'All projects',
    da: 'همه پروژه‌ها',
  },
  playVideo: {
    nl: 'Speel video af',
    en: 'Play video',
    da: 'پخش ویدیو',
  },
  closeVideo: {
    nl: 'Sluit video',
    en: 'Close video',
    da: 'بستن ویدیو',
  },
  prevSlide: {
    nl: 'Vorige kaart',
    en: 'Previous item',
    da: 'مورد قبلی',
  },
  nextSlide: {
    nl: 'Volgende kaart',
    en: 'Next item',
    da: 'مورد بعدی',
  },
  trustTitle: {
    nl: 'Volledig transparant en ANBI-erkend',
    en: 'Fully transparent and ANBI recognized',
    da: 'کاملاً شفاف و دارای وضعیت رسمی ANBI',
  },
  trustBody: {
    nl: `Stichting Kefalat is per ${ORGANIZATION.anbiDate.nl} erkend als ANBI (RSIN ${ORGANIZATION.rsin}, KvK ${ORGANIZATION.kvk}). Heeft u vragen over doneren of onze projecten? Wij helpen u graag persoonlijk.`,
    en: `Stichting Kefalat is recognized as an ANBI since ${ORGANIZATION.anbiDate.en} (RSIN ${ORGANIZATION.rsin}, KvK ${ORGANIZATION.kvk}). Questions about donating or our projects? We are glad to help personally.`,
    da: `بنیاد کفالت از ${ORGANIZATION.anbiDate.da} دارای وضعیت رسمی ANBI است (RSIN ${ORGANIZATION.rsin}). برای هر پرسش با کمال میل در خدمت شما هستیم.`,
  },
  trustAnbiBtn: {
    nl: 'Bekijk ANBI-gegevens',
    en: 'View ANBI details',
    da: 'مشاهده اطلاعات ANBI',
  },
  trustContactBtn: {
    nl: 'Neem contact op',
    en: 'Contact us',
    da: 'تماس با ما',
  },
} as const;

export function HomePage() {
  const { t, isRtl } = useLanguage();
  const [activeVideo, setActiveVideo] = useState<FieldMediaItem | null>(null);
  const [externalPreset, setExternalPreset] = useState<ExternalDonationPreset | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  function handleSelectPreset(preset: DonationPresetSelection) {
    setExternalPreset({ ...preset, nonce: Date.now() });
    const target = document.getElementById('hart-doneren');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const handleCarouselScroll = (direction: 'prev' | 'next') => {
    const track = carouselRef.current;
    if (!track) return;
    const step = Math.min(track.clientWidth * 0.8, 420);
    const sign = direction === 'next' ? 1 : -1;
    const rtlFactor = isRtl ? -1 : 1;
    track.scrollBy({ left: step * sign * rtlFactor, behavior: 'smooth' });
  };

  return (
    <div className="home-page">
      {/* 1. Full-Bleed Editorial Hero Video */}
      <section className="home-hero" aria-labelledby="home-hero-title">
        <video
          className="home-hero__media home-hero__video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/hero-boy-poster.webp"
          aria-hidden="true"
        >
          <source src="/videos/hero-boy.webm" type="video/webm" />
          <source src="/videos/hero-boy.mp4" type="video/mp4" />
        </video>
        <div className="home-hero__scrim" aria-hidden="true" />
        <div className="container home-hero__inner">
          <div className="home-hero__content">
            <h1 id="home-hero-title" className="display-xl home-hero__title hero-enter hero-enter--1">
              {t(COPY.heroTitle)}
            </h1>
            <p className="home-hero__subtitle hero-enter hero-enter--2">{t(COPY.heroSubtitle)}</p>
            <div className="home-hero__actions hero-enter hero-enter--3">
              <a href="#hart-doneren" className="home-btn home-btn--white">
                {t(COPY.donateNow)}
              </a>
              <button
                type="button"
                className="home-btn home-btn--outline-white"
                onClick={() => handleSelectPreset({ cause: 'orphans', amount: 40, monthly: true })}
              >
                {t(COPY.sponsorOrphan)}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editorial Hairline Trust Bar (bewijs binnen 3 seconden, 0 AI-vakjes) */}
      <section className="ed-trust-bar" aria-label={t(COPY.trustTitle)}>
        <div className="container">
          <div className="ed-trust-bar__list">
            <Link to="/anbi" className="ed-trust-bar__item">
              <span className="ed-trust-bar__label">
                {t({ nl: 'Belastingdienst', en: 'Dutch Tax Authority', da: 'اداره مالیات هلند' })}
              </span>
              <span className="ed-trust-bar__value">ANBI · RSIN {ORGANIZATION.rsin}</span>
            </Link>

            <Link to="/anbi" className="ed-trust-bar__item">
              <span className="ed-trust-bar__label">
                {t({ nl: 'Registratie Amsterdam', en: 'Registration Amsterdam', da: 'ثبت آمستردام' })}
              </span>
              <span className="ed-trust-bar__value">KvK {ORGANIZATION.kvk}</span>
            </Link>

            <Link to="/anbi" className="ed-trust-bar__item">
              <span className="ed-trust-bar__label">
                {t({ nl: 'Bestuur', en: 'Governance', da: 'هیئت مدیره' })}
              </span>
              <span className="ed-trust-bar__value">
                {t({ nl: '100% Onbezoldigd', en: '100% Unpaid Board', da: '۱۰۰٪ داوطلبانه' })}
              </span>
            </Link>

            <Link to="/projecten" className="ed-trust-bar__item">
              <span className="ed-trust-bar__label">
                {t({ nl: 'Uitvoering ter plaatse', en: 'Field Execution', da: 'اجرای میدانی' })}
              </span>
              <span className="ed-trust-bar__value">
                {t({ nl: 'Direct via KESO', en: 'Direct via KESO', da: 'مستقیم با KESO' })}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Ons unieke verhaal direct bovenaan: Wij bouwen de brug, daarna stappen wij ertussenuit */}
      <TransparencyStepper />

      {/* 4. Interactieve Impact-Bento Grid (1-klik koppeling naar donatiekaart) */}
      <ImpactBentoGrid onSelectPreset={handleSelectPreset} />

      {/* 5. Interactieve Afghanistan Regio-Explorer (klikbare pinnen + echte veldfoto's) */}
      <InteractiveRegionMap />

      {/* 6. Interactieve Hartjes-Donatiekaart (€1 - €1.000 met iDEAL, ANBI & WhatsApp) */}
      <section id="hart-doneren" className="home-donate" aria-labelledby="home-donate-heading">
        <img
          src="/images/photos/3.webp"
          alt={t(COPY.donateBgAlt)}
          className="home-donate__media"
          loading="lazy"
        />
        <div className="home-donate__scrim" aria-hidden="true" />
        <div className="container home-donate__inner">
          <Reveal variant="up">
            <h2 id="home-donate-heading" className="display-lg home-donate__heading">
              {t(COPY.donateHeading)}
            </h2>
          </Reveal>

          <Reveal variant="scale" delayMs={100} className="home-donate__card-wrap">
            <HeartDonationCard externalPreset={externalPreset} />
          </Reveal>

          <Reveal variant="up" delayMs={120}>
            <p className="display-lg home-donate__closing">{t(COPY.donateClosing)}</p>
          </Reveal>
        </div>
      </section>

      {/* 7. Uit het veld — Echte geoptimaliseerde WebP foto's & video's */}
      <section className="home-field" aria-labelledby="home-field-title">
        <div className="container">
          <div className="home-field__header">
            <div className="home-field__heading-group">
              <h2 id="home-field-title" className="display-lg home-field__title">
                {t(COPY.fieldTitle)}
              </h2>
              <p className="home-field__subtitle">{t(COPY.fieldSubtitle)}</p>
            </div>

            <div className="home-field__controls">
              <Link to="/projecten" className="home-btn home-btn--black">
                {t(COPY.allProjects)}
              </Link>
              <div className="home-field__nav">
                <button
                  type="button"
                  className="home-field__arrow"
                  onClick={() => handleCarouselScroll('prev')}
                  aria-label={t(COPY.prevSlide)}
                >
                  <ArrowLeft size={18} className="home-icon-directional" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="home-field__arrow"
                  onClick={() => handleCarouselScroll('next')}
                  aria-label={t(COPY.nextSlide)}
                >
                  <ArrowRight size={18} className="home-icon-directional" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div ref={carouselRef} className="home-field__track" tabIndex={0} aria-label={t(COPY.fieldTitle)}>
          {FIELD_MEDIA.map((item) => (
            <figure key={item.id} className="home-field__slide">
              <img
                src={item.poster}
                alt={t(item.title)}
                loading="lazy"
                className="home-field__slide-img"
              />
              <div className="home-field__slide-scrim" aria-hidden="true" />
              <figcaption className="home-field__slide-caption home-field__slide-caption--top">
                <h3 className="home-field__slide-title">{t(item.title)}</h3>
                <p className="home-field__slide-desc">{t(item.caption)}</p>
              </figcaption>
              {item.type === 'video' && (
                <button
                  type="button"
                  className="home-field__play-btn"
                  onClick={() => setActiveVideo(item)}
                  aria-label={`${t(COPY.playVideo)}: ${t(item.title)}`}
                >
                  <Play size={22} fill="currentColor" aria-hidden="true" />
                </button>
              )}
            </figure>
          ))}
        </div>
      </section>

      {/* 8. Interactieve FAQ Accordion (AEO & bezwaren wegnemen) */}
      <FaqAccordion />

      {/* 9. Eén rustige ANBI & Contact afsluiter */}
      <section className="home-trust-close" aria-labelledby="home-trust-title">
        <div className="container">
          <Reveal variant="up">
            <div className="home-trust-close__card">
              <div className="home-trust-close__copy">
                <span className="home-trust-close__icon">
                  <IconAnbiShield size={32} />
                </span>
                <div>
                  <h2 id="home-trust-title" className="heading-editorial home-trust-close__title">
                    {t(COPY.trustTitle)}
                  </h2>
                  <p className="home-trust-close__body">{t(COPY.trustBody)}</p>
                </div>
              </div>
              <div className="home-trust-close__actions">
                <Link to="/anbi" className="home-btn home-btn--black">
                  {t(COPY.trustAnbiBtn)}
                  <ArrowRight size={17} className="home-icon-directional" aria-hidden="true" />
                </Link>
                <Link to="/contact" className="home-btn home-btn--outline-dark">
                  {t(COPY.trustContactBtn)}
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Video Player Modal */}
      {activeVideo && activeVideo.videoSrc && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={t(activeVideo.title)}
          onClick={() => setActiveVideo(null)}
        >
          <div className="video-modal__dialog" onClick={(e) => e.stopPropagation()}>
            <div className="video-modal__head">
              <p className="video-modal__title">{t(activeVideo.title)}</p>
              <button
                type="button"
                className="video-modal__close"
                onClick={() => setActiveVideo(null)}
                aria-label={t(COPY.closeVideo)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <video
              className="video-modal__player"
              src={activeVideo.videoSrc}
              poster={activeVideo.poster}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
