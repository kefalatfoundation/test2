import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ORGANIZATION, type Lang } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import { Button } from '../ui/Button';
import { KefalatLogo } from '../brand/KefalatLogo';
import './Layout.css';

export interface NavbarProps {
  heroOverlay?: boolean;
}

const LANGUAGES: { code: Lang; label: string; ariaLabel: string }[] = [
  { code: 'nl', label: 'NL', ariaLabel: 'Nederlands' },
  { code: 'en', label: 'EN', ariaLabel: 'English' },
  { code: 'da', label: 'DA', ariaLabel: 'دری (Dari)' },
];

export function Navbar({ heroOverlay = false }: NavbarProps) {
  const { lang, setLang, t } = useLanguage();
  const location = useLocation();
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroOverlay) {
      setScrolledPastHero(false);
      return;
    }
    const onScroll = () => {
      setScrolledPastHero(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [heroOverlay]);

  useEffect(() => {
    setAboutOpen(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setAboutOpen(false);
        setMobileOpen(false);
      }
    }

    function handlePointerDown(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAboutOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, []);

  const isAboutActive =
    location.pathname === '/missie' || location.pathname === '/anbi';

  const navLabel = t({
    nl: 'Hoofdnavigatie',
    en: 'Main navigation',
    da: 'ناوبری اصلی',
  });

  const langGroupLabel = t({
    nl: 'Kies taal',
    en: 'Choose language',
    da: 'انتخاب زبان',
  });

  const aboutLabel = t({ nl: 'Over ons', en: 'About us', da: 'درباره ما' });
  const projectsLabel = t({ nl: 'Projecten', en: 'Projects', da: 'پروژه‌ها' });
  const orphanLabel = t({
    nl: 'Weeskind Sponsoren',
    en: 'Sponsor Orphan',
    da: 'حمایت از یتیم',
  });
  const familyLabel = t({
    nl: 'Gezin Sponsoren',
    en: 'Sponsor Family',
    da: 'حمایت از خانواده',
  });
  const donateLabel = t({ nl: 'Doneren', en: 'Donate', da: 'کمک مالی' });
  const contactLabel = t({ nl: 'Contact', en: 'Contact', da: 'تماس' });
  const donateCtaLabel = t({
    nl: 'Doneer nu',
    en: 'Donate now',
    da: 'اکنون کمک کنید',
  });

  const aboutItems = [
    {
      to: '/missie',
      title: t({
        nl: 'Missie & Visie',
        en: 'Mission & Vision',
        da: 'ماموریت و چشم‌انداز',
      }),
      description: t({
        nl: 'Directe voedselhulp, hygiëne en steun aan gezinnen via partner KESO.',
        en: 'Direct food aid, hygiene, and family support through partner KESO.',
        da: 'کمک غذایی مستقیم، بهداشت و حمایت از خانواده‌ها از طریق همکار KESO.',
      }),
    },
    {
      to: '/anbi',
      title: t({
        nl: 'ANBI & Transparantie',
        en: 'ANBI & Transparency',
        da: 'شفافیت و ANBI',
      }),
      description: t({
        nl: 'Bestuur, beleidsplan, KvK, RSIN en jaarlijkse verantwoording.',
        en: 'Board, policy plan, KvK, RSIN, and annual accountability.',
        da: 'هیئت مدیره، برنامه راهبردی، ثبت رسمی و گزارش‌دهی شفاف.',
      }),
    },
  ];

  const menuToggleLabel = mobileOpen
    ? t({ nl: 'Sluit menu', en: 'Close menu', da: 'بستن منو' })
    : t({ nl: 'Open menu', en: 'Open menu', da: 'باز کردن منو' });

  return (
    <header
      className={`site-header ${
        heroOverlay ? 'site-header--overlay' : 'site-header--light'
      } ${mobileOpen ? 'site-header--menu-open' : ''}`}
    >
      <div className="container site-header__inner">
        <Link
          to="/"
          className="brand-link"
          aria-label={`${ORGANIZATION.statutoryName}, ${t({
            nl: 'naar startpagina',
            en: 'go to homepage',
            da: 'صفحه اصلی',
          })}`}
        >
          <KefalatLogo size={38} className="brand-mark" />
          <span className="brand-wordmark">
            <span className="brand-wordmark__sub">Stichting</span>
            <span className="brand-wordmark__main">Kefalat</span>
          </span>
        </Link>

        <nav className={`nav-desktop ${scrolledPastHero ? 'is-floating' : ''}`} aria-label={navLabel}>
          <div className="nav-pill">
            <div className="nav-dropdown" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-pill__item nav-pill__trigger ${
                  isAboutActive ? 'is-active' : ''
                }`}
                aria-expanded={aboutOpen}
                aria-haspopup="true"
                aria-controls="nav-about-dropdown"
                onClick={() => setAboutOpen((prev) => !prev)}
              >
                <span>{aboutLabel}</span>
                <ChevronDown
                  size={15}
                  strokeWidth={1.75}
                  className={`nav-pill__chevron ${aboutOpen ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {aboutOpen && (
                <div
                  id="nav-about-dropdown"
                  className="nav-dropdown__panel"
                  role="region"
                  aria-label={aboutLabel}
                >
                  {aboutItems.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`nav-dropdown__card ${
                        location.pathname === item.to ? 'is-active' : ''
                      }`}
                    >
                      <span className="nav-dropdown__title">{item.title}</span>
                      <span className="nav-dropdown__desc">
                        {item.description}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/projecten"
              className={`nav-pill__item ${
                location.pathname === '/projecten' ? 'is-active' : ''
              }`}
              aria-current={
                location.pathname === '/projecten' ? 'page' : undefined
              }
            >
              {projectsLabel}
            </Link>

            <Link
              to="/weeskind-sponsoren"
              className={`nav-pill__item ${
                location.pathname === '/weeskind-sponsoren' ? 'is-active' : ''
              }`}
              aria-current={
                location.pathname === '/weeskind-sponsoren' ? 'page' : undefined
              }
            >
              {orphanLabel}
            </Link>

            <Link
              to="/gezin-sponsoren"
              className={`nav-pill__item ${
                location.pathname === '/gezin-sponsoren' ? 'is-active' : ''
              }`}
              aria-current={
                location.pathname === '/gezin-sponsoren' ? 'page' : undefined
              }
            >
              {familyLabel}
            </Link>

            <Link
              to="/doneren"
              className={`nav-pill__item ${
                location.pathname === '/doneren' ? 'is-active' : ''
              }`}
              aria-current={
                location.pathname === '/doneren' ? 'page' : undefined
              }
            >
              {donateLabel}
            </Link>
          </div>
        </nav>

        <div className="nav-actions">
          <div
            className="lang-switch"
            role="group"
            aria-label={langGroupLabel}
          >
            {LANGUAGES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`lang-switch__btn ${
                  lang === item.code ? 'is-active' : ''
                }`}
                aria-pressed={lang === item.code}
                aria-label={item.ariaLabel}
                onClick={() => setLang(item.code)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <Link
            to="/contact"
            className={`nav-contact-link ${
              location.pathname === '/contact' ? 'is-active' : ''
            }`}
            aria-current={location.pathname === '/contact' ? 'page' : undefined}
          >
            {contactLabel}
          </Link>

          <Button
            to="/doneren"
            variant={heroOverlay ? 'solid-white' : 'solid-black'}
            size="sm"
          >
            {donateCtaLabel}
          </Button>
        </div>

        <div className="mobile-header-actions">
          <div className="tablet-header-cta">
            <Button
              to="/doneren"
              variant={heroOverlay && !mobileOpen ? 'solid-white' : 'solid-black'}
              size="sm"
            >
              {donateCtaLabel}
            </Button>
          </div>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={menuToggleLabel}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={22} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="mobile-nav"
          role="navigation"
          aria-label={navLabel}
        >
          <div className="container mobile-nav__inner">
            <div
              className="lang-switch lang-switch--mobile"
              role="group"
              aria-label={langGroupLabel}
            >
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`lang-switch__btn ${
                    lang === item.code ? 'is-active' : ''
                  }`}
                  aria-pressed={lang === item.code}
                  aria-label={item.ariaLabel}
                  onClick={() => setLang(item.code)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <ul className="mobile-nav__list">
              <li>
                <Link
                  to="/missie"
                  className={`mobile-nav__link ${
                    location.pathname === '/missie' ? 'is-active' : ''
                  }`}
                >
                  {aboutItems[0].title}
                </Link>
              </li>
              <li>
                <Link
                  to="/anbi"
                  className={`mobile-nav__link ${
                    location.pathname === '/anbi' ? 'is-active' : ''
                  }`}
                >
                  {aboutItems[1].title}
                </Link>
              </li>
              <li>
                <Link
                  to="/projecten"
                  className={`mobile-nav__link ${
                    location.pathname === '/projecten' ? 'is-active' : ''
                  }`}
                >
                  {projectsLabel}
                </Link>
              </li>
              <li>
                <Link
                  to="/weeskind-sponsoren"
                  className={`mobile-nav__link ${
                    location.pathname === '/weeskind-sponsoren' ? 'is-active' : ''
                  }`}
                >
                  {orphanLabel}
                </Link>
              </li>
              <li>
                <Link
                  to="/gezin-sponsoren"
                  className={`mobile-nav__link ${
                    location.pathname === '/gezin-sponsoren' ? 'is-active' : ''
                  }`}
                >
                  {familyLabel}
                </Link>
              </li>
              <li>
                <Link
                  to="/doneren"
                  className={`mobile-nav__link ${
                    location.pathname === '/doneren' ? 'is-active' : ''
                  }`}
                >
                  {donateLabel}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className={`mobile-nav__link ${
                    location.pathname === '/contact' ? 'is-active' : ''
                  }`}
                >
                  {contactLabel}
                </Link>
              </li>
            </ul>

            <div className="mobile-nav__cta">
              <Button to="/doneren" variant="solid-black" size="md" fullWidth>
                {donateCtaLabel}
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
