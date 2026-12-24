import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ORGANIZATION } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import './Subpages.css';

const COPY = {
  eyebrow: {
    nl: 'Transparantie & verantwoording',
    en: 'Transparency & accountability',
    da: 'شفافیت و پاسخ‌گویی',
  },
  title: {
    nl: 'ANBI-gegevens',
    en: 'ANBI information',
    da: 'اطلاعات رسمی ANBI',
  },
  lead: {
    nl: 'Stichting Kefalat is een officieel erkende Algemeen Nut Beogende Instelling (ANBI). Hieronder vindt u alle wettelijke en bestuurlijke gegevens.',
    en: 'Stichting Kefalat is an officially recognized Public Benefit Organization (ANBI) in the Netherlands. Below you will find all statutory and governance details.',
    da: 'بنیاد کفالت به‌طور رسمی به‌عنوان نهاد عام‌المنفعه (ANBI) در هالند ثبت و شناخته شده است. در ادامه همه اطلاعات رسمی و مدیریتی را می‌بینید.',
  },
  tableLabel: {
    nl: 'Officiële ANBI-gegevens Stichting Kefalat',
    en: 'Official ANBI details for Stichting Kefalat',
    da: 'اطلاعات رسمی ANBI بنیاد کفالت',
  },
  rows: {
    statutoryName: {
      nl: 'Statutaire naam',
      en: 'Statutory name',
      da: 'نام رسمی بنیاد',
    },
    rsin: {
      nl: 'RSIN / fiscaal nummer',
      en: 'RSIN / tax number',
      da: 'شماره مالیاتی RSIN',
    },
    kvk: {
      nl: 'KvK-nummer',
      en: 'Chamber of Commerce (KvK)',
      da: 'شماره ثبت KvK',
    },
    anbiStatus: {
      nl: 'ANBI-status',
      en: 'ANBI status',
      da: 'وضعیت ANBI',
    },
    anbiValue: {
      nl: 'Erkend per 4 februari 2026',
      en: 'Recognized per 4 February 2026',
      da: 'شناخته‌شده از تاریخ ۴ فبروری ۲۰۲۶',
    },
    address: {
      nl: 'Vestigingsadres',
      en: 'Registered address',
      da: 'نشانی رسمی',
    },
    board: {
      nl: 'Bestuur',
      en: 'Board of directors',
      da: 'هیئت مدیره',
    },
    boardNote: {
      nl: 'Gezamenlijk bevoegd en volledig onbezoldigd.',
      en: 'Jointly authorized and fully unpaid.',
      da: 'دارای صلاحیت مشترک و کاملاً داوطلبانه بدون دستمزد.',
    },
    remuneration: {
      nl: 'Beloningsbeleid',
      en: 'Remuneration policy',
      da: 'سیاست دستمزد',
    },
    financial: {
      nl: 'Financiële verantwoording',
      en: 'Financial reporting',
      da: 'گزارش‌دهی مالی',
    },
  },
  policyTitle: {
    nl: 'Beleidsplan 2026-2029',
    en: 'Policy Plan 2026-2029',
    da: 'برنامه راهبردی ۲۰۲۶ تا ۲۰۲۹',
  },
  policyRequest: {
    nl: 'Direct opvragen via e-mail',
    en: 'Request directly by email',
    da: 'درخواست مستقیم از طریق ایمیل',
  },
  contactCta: {
    nl: 'Vragen over onze verantwoording? Neem contact op.',
    en: 'Questions about our accountability? Get in touch.',
    da: 'درباره شفافیت و گزارش‌های ما پرسشی دارید؟ با ما تماس بگیرید.',
  },
  contactBtn: {
    nl: 'Contact opnemen',
    en: 'Contact us',
    da: 'تماس با ما',
  },
} as const;

export default function AnbiPage() {
  const { t } = useLanguage();

  return (
    <div className="subpage">
      <section className="subpage-hero subpage-hero--aura" aria-labelledby="anbi-page-title">
        <div className="container-narrow subpage-hero-inner">
          <span className="subpage-eyebrow">{t(COPY.eyebrow)}</span>
          <h1 id="anbi-page-title" className="subpage-title">
            {t(COPY.title)}
          </h1>
          <p className="subpage-lead">{t(COPY.lead)}</p>
        </div>
      </section>

      <section className="subpage-section" aria-label={t(COPY.tableLabel)}>
        <div className="container-narrow">
          <div className="anbi-table-card">
            <dl className="anbi-dl">
              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.statutoryName)}</dt>
                <dd className="anbi-dd">{ORGANIZATION.statutoryName}</dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.rsin)}</dt>
                <dd className="anbi-dd">
                  <span className="bank-iban-code">{ORGANIZATION.rsin}</span>
                </dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.kvk)}</dt>
                <dd className="anbi-dd">
                  <span className="bank-iban-code">{ORGANIZATION.kvk}</span>
                </dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.anbiStatus)}</dt>
                <dd className="anbi-dd">{t(COPY.rows.anbiValue)}</dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.address)}</dt>
                <dd className="anbi-dd">{ORGANIZATION.address}</dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.board)}</dt>
                <dd className="anbi-dd">
                  <ul className="anbi-board-list">
                    {ORGANIZATION.board.map((member) => (
                      <li key={member.name} className="anbi-board-item">
                        <span className="anbi-board-role">{t(member.role)}:</span>
                        <span>{member.name}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="form-note">{t(COPY.rows.boardNote)}</p>
                </dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.remuneration)}</dt>
                <dd className="anbi-dd">{t(ORGANIZATION.remunerationPolicy)}</dd>
              </div>

              <div className="anbi-row">
                <dt className="anbi-dt">{t(COPY.rows.financial)}</dt>
                <dd className="anbi-dd">{t(ORGANIZATION.financialReporting)}</dd>
              </div>
            </dl>
          </div>

          <div className="anbi-status-box" role="note" aria-labelledby="policy-plan-heading">
            <h2 id="policy-plan-heading" className="anbi-status-title">
              {t(COPY.policyTitle)}
            </h2>
            <p className="anbi-status-text">{t(ORGANIZATION.policyPlanStatus)}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
              <a
                href="/BELEIDSPLAN_2026_2029_definitief.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="sp-btn sp-btn--primary"
              >
                {t({
                  nl: 'Download Beleidsplan 2026-2029 (PDF)',
                  en: 'Download Policy Plan 2026-2029 (PDF)',
                  da: 'دانلود برنامه راهبردی ۲۰۲۶ تا ۲۰۲۹ (PDF)',
                })}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="anbi-strip" style={{ marginTop: 'var(--space-8)' }}>
            <div className="anbi-strip-copy">
              <p className="anbi-strip-text">{t(COPY.contactCta)}</p>
            </div>
            <Link to="/contact" className="sp-btn sp-btn--primary">
              {t(COPY.contactBtn)}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
