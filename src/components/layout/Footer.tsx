import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ORGANIZATION } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import './Layout.css';

export function Footer() {
  const { t } = useLanguage();

  const columns = [
    {
      heading: t({ nl: 'Over ons', en: 'About us', da: 'درباره ما' }),
      links: [
        { to: '/', label: t({ nl: 'Home', en: 'Home', da: 'صفحه اصلی' }) },
        {
          to: '/missie',
          label: t({
            nl: 'Missie & Visie',
            en: 'Mission & Vision',
            da: 'ماموریت و چشم‌انداز',
          }),
        },
        {
          to: '/contact',
          label: t({ nl: 'Contact', en: 'Contact', da: 'تماس با ما' }),
        },
      ],
    },
    {
      heading: t({ nl: "Programma's", en: 'Programs', da: 'برنامه‌ها' }),
      links: [
        {
          to: '/projecten',
          label: t({
            nl: 'Voedselhulp',
            en: 'Food Aid',
            da: 'کمک غذایی',
          }),
        },
        {
          to: '/projecten',
          label: t({
            nl: 'Hygiënepakketten',
            en: 'Hygiene Kits',
            da: 'بسته‌های بهداشتی',
          }),
        },
        {
          to: '/weeskind-sponsoren',
          label: t({
            nl: 'Sponsor een Weeskind',
            en: 'Sponsor an Orphan',
            da: 'حمایت از یک کودک یتیم',
          }),
        },
        {
          to: '/gezin-sponsoren',
          label: t({
            nl: 'Sponsor een Gezin',
            en: 'Sponsor a Family',
            da: 'حمایت از یک خانواده',
          }),
        },
      ],
    },
    {
      heading: t({ nl: 'Steun ons', en: 'Support us', da: 'حمایت از ما' }),
      links: [
        {
          to: '/doneren',
          label: t({ nl: 'Doneer nu', en: 'Donate now', da: 'اکنون کمک کنید' }),
        },
        {
          to: '/doneren#ideal',
          label: t({
            nl: 'Doneren met iDEAL',
            en: 'Donate with iDEAL',
            da: 'پرداخت با iDEAL',
          }),
        },
        {
          to: '/contact',
          label: t({
            nl: 'Vragen over doneren',
            en: 'Donation questions',
            da: 'پرسش درباره کمک مالی',
          }),
        },
      ],
    },
    {
      heading: t({
        nl: 'Transparantie',
        en: 'Transparency',
        da: 'شفافیت',
      }),
      links: [
        {
          to: '/anbi',
          label: t({
            nl: 'ANBI-status',
            en: 'ANBI status',
            da: 'وضعیت ANBI',
          }),
        },
        {
          to: '/anbi#bestuur',
          label: t({
            nl: 'Bestuur & Beleid',
            en: 'Board & Policy',
            da: 'هیئت مدیره و خط‌مشی',
          }),
        },
        {
          to: '/anbi#financieel',
          label: t({
            nl: 'Financiële verantwoording',
            en: 'Financial accountability',
            da: 'شفافیت مالی',
          }),
        },
      ],
    },
  ];

  const anbiBadgeLabel = t({
    nl: 'ANBI Erkend',
    en: 'ANBI Recognized',
    da: 'دارای وضعیت ANBI',
  });

  const taxText = t({
    nl: 'Stichting Kefalat is een erkende ANBI-instelling. Giften zijn binnen de geldende regels fiscaal aftrekbaar.',
    en: 'Stichting Kefalat is a recognized ANBI public benefit organization. Donations are tax-deductible under applicable rules.',
    da: 'بنیاد کفالت یک نهاد رسمی با وضعیت ANBI است. کمک‌های مالی مطابق قوانین مالیاتی قابل کسر از مالیات است.',
  });

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {columns.map((col) => (
            <div key={col.heading} className="site-footer__col">
              <h2 className="site-footer__heading">{col.heading}</h2>
              <ul className="site-footer__list">
                {col.links.map((item) => (
                  <li key={`${col.heading}-${item.label}`}>
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="divider-line" />

        <div className="site-footer__meta">
          <div className="site-footer__trust">
            <Link to="/anbi" className="site-footer__anbi-badge">
              {anbiBadgeLabel}
            </Link>
            <span className="site-footer__reg">
              KvK {ORGANIZATION.kvk}
            </span>
            <span className="site-footer__reg">
              RSIN {ORGANIZATION.rsin}
            </span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-4)' }}>
            <a
              href={ORGANIZATION.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social"
            >
              <span>Instagram</span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={ORGANIZATION.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__social"
            >
              <span>Facebook</span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>

        <hr className="divider-line" />

        <div className="site-footer__legal">
          <p className="site-footer__copy">
            &copy; 2026 {ORGANIZATION.statutoryName}
          </p>
          <p className="site-footer__tax">{taxText}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
