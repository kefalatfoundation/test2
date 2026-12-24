import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { ORGANIZATION } from '../data/kefalat';
import { useLanguage } from '../i18n/LanguageContext';
import './Subpages.css';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const COPY = {
  eyebrow: {
    nl: 'Direct bereikbaar',
    en: 'Get in touch',
    da: 'ارتباط مستقیم',
  },
  title: {
    nl: 'Contact met Stichting Kefalat',
    en: 'Contact Stichting Kefalat',
    da: 'تماس با بنیاد کفالت',
  },
  lead: {
    nl: 'Heeft u een vraag over donaties, het sponsoren van een weeskind of gezin, of onze ANBI-gegevens? Neem gerust contact met ons op.',
    en: 'Do you have a question about donations, sponsoring an orphan or family, or our ANBI details? Feel free to reach out.',
    da: 'اگر درباره کمک‌های مالی، حمایت از کودک یتیم یا خانواده و یا اطلاعات ANBI پرسشی دارید، با ما در تماس شوید.',
  },
  directTitle: {
    nl: 'Directe contactgegevens',
    en: 'Direct contact details',
    da: 'اطلاعات تماس مستقیم',
  },
  addressLabel: {
    nl: 'Vestigingsadres',
    en: 'Registered address',
    da: 'نشانی رسمی',
  },
  emailLabel: {
    nl: 'E-mail',
    en: 'Email',
    da: 'ایمیل',
  },
  phoneLabel: {
    nl: 'Telefoon',
    en: 'Phone',
    da: 'تلفن',
  },
  instagramLabel: {
    nl: 'Instagram',
    en: 'Instagram',
    da: 'اینستاگرام',
  },
  instagramLinkText: {
    nl: 'Volg @kefalatfoundation op Instagram',
    en: 'Follow @kefalatfoundation on Instagram',
    da: 'دنبال کردن @kefalatfoundation در اینستاگرام',
  },
  socialLabel: {
    nl: 'Facebook',
    en: 'Facebook',
    da: 'فیسبوک',
  },
  socialLinkText: {
    nl: 'Volg updates op Facebook',
    en: 'Follow updates on Facebook',
    da: 'دنبال کردن گزارش‌ها در فیسبوک',
  },
  formTitle: {
    nl: 'Stuur een bericht',
    en: 'Send a message',
    da: 'ارسال پیام',
  },
  formNote: {
    nl: 'Na controle van uw gegevens opent u uw bericht direct in uw eigen e-mailprogramma richting kefalatfoundation@gmail.com.',
    en: 'After validating your details, you can open your message directly in your email client addressed to kefalatfoundation@gmail.com.',
    da: 'پس از بررسی اطلاعات، پیام شما آماده می‌شود تا مستقیماً از طریق برنامه ایمیل خود به نشانی kefalatfoundation@gmail.com ارسال کنید.',
  },
  fields: {
    name: { nl: 'Naam', en: 'Name', da: 'نام' },
    email: { nl: 'E-mailadres', en: 'Email address', da: 'نشانی ایمیل' },
    subject: { nl: 'Onderwerp', en: 'Subject', da: 'موضوع' },
    message: { nl: 'Bericht', en: 'Message', da: 'پیام' },
  },
  errors: {
    nameRequired: {
      nl: 'Vul uw naam in.',
      en: 'Please enter your name.',
      da: 'لطفاً نام خود را وارد کنید.',
    },
    emailRequired: {
      nl: 'Vul uw e-mailadres in.',
      en: 'Please enter your email address.',
      da: 'لطفاً نشانی ایمیل خود را وارد کنید.',
    },
    emailInvalid: {
      nl: 'Vul een geldig e-mailadres in.',
      en: 'Please enter a valid email address.',
      da: 'لطفاً یک نشانی ایمیل معتبر وارد کنید.',
    },
    subjectRequired: {
      nl: 'Vul een onderwerp in.',
      en: 'Please enter a subject.',
      da: 'لطفاً موضوع پیام را وارد کنید.',
    },
    messageRequired: {
      nl: 'Schrijf een kort bericht (minimaal 10 tekens).',
      en: 'Please write a short message (at least 10 characters).',
      da: 'لطفاً پیام کوتاهی بنویسید (حداقل ۱۰ نویسه).',
    },
  },
  submitBtn: {
    nl: 'Bericht voorbereiden voor e-mail',
    en: 'Prepare email message',
    da: 'آماده‌سازی پیام برای ایمیل',
  },
  confirmTitle: {
    nl: 'Uw bericht staat klaar om per e-mail te versturen',
    en: 'Your message is ready to send by email',
    da: 'پیام شما برای ارسال از طریق ایمیل آماده است',
  },
  confirmText: {
    nl: 'Deze website verstuurt geen automatische e-mails via een server. Klik op de knop hieronder om uw bericht direct te openen en te versturen via uw eigen e-mailprogramma.',
    en: 'This website does not send emails automatically through a server. Click the button below to open and send your message directly from your email client.',
    da: 'این وب‌سایت به‌صورت خودکار از طریق سرور ایمیل ارسال نمی‌کند. روی دکمه زیر کلیک کنید تا پیام شما در برنامه ایمیل دستگاهتان باز و ارسال شود.',
  },
  openMailBtn: {
    nl: 'Open in e-mailprogramma',
    en: 'Open in email client',
    da: 'باز کردن در برنامه ایمیل',
  },
  editBtn: {
    nl: 'Bericht aanpassen',
    en: 'Edit message',
    da: 'ویرایش پیام',
  },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const { t } = useLanguage();
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (next: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!next.name.trim()) {
      nextErrors.name = t(COPY.errors.nameRequired);
    }
    if (!next.email.trim()) {
      nextErrors.email = t(COPY.errors.emailRequired);
    } else if (!EMAIL_PATTERN.test(next.email.trim())) {
      nextErrors.email = t(COPY.errors.emailInvalid);
    }
    if (!next.subject.trim()) {
      nextErrors.subject = t(COPY.errors.subjectRequired);
    }
    if (next.message.trim().length < 10) {
      nextErrors.message = t(COPY.errors.messageRequired);
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const mailtoBody = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
  const mailtoHref = `mailto:${ORGANIZATION.email}?subject=${encodeURIComponent(
    values.subject.trim()
  )}&body=${encodeURIComponent(mailtoBody)}`;

  return (
    <div className="subpage">
      <section className="subpage-hero subpage-hero--aura" aria-labelledby="contact-page-title">
        <div className="container-narrow subpage-hero-inner">
          <span className="subpage-eyebrow">{t(COPY.eyebrow)}</span>
          <h1 id="contact-page-title" className="subpage-title">
            {t(COPY.title)}
          </h1>
          <p className="subpage-lead">{t(COPY.lead)}</p>
        </div>
      </section>

      <section className="subpage-section" aria-labelledby="contact-direct-title">
        <div className="container">
          <div className="contact-grid">
            <aside className="contact-info-card">
              <h2 id="contact-direct-title" className="subpage-section-title">
                {t(COPY.directTitle)}
              </h2>

              <ul className="contact-info-list">
                <li className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div className="contact-info-body">
                    <span className="contact-info-label">{t(COPY.addressLabel)}</span>
                    <p className="contact-info-text">{ORGANIZATION.address}</p>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div className="contact-info-body">
                    <span className="contact-info-label">{t(COPY.emailLabel)}</span>
                    <a
                      href={`mailto:${ORGANIZATION.email}`}
                      className="contact-info-link"
                    >
                      {ORGANIZATION.email}
                    </a>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Phone size={18} />
                  </span>
                  <div className="contact-info-body">
                    <span className="contact-info-label">{t(COPY.phoneLabel)}</span>
                    <a
                      href={ORGANIZATION.phoneHref}
                      className="contact-info-link"
                    >
                      <span className="bank-iban-code">{ORGANIZATION.phoneDisplay}</span>
                    </a>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Share2 size={18} />
                  </span>
                  <div className="contact-info-body">
                    <span className="contact-info-label">{t(COPY.instagramLabel)}</span>
                    <a
                      href={ORGANIZATION.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-link"
                    >
                      {t(COPY.instagramLinkText)}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </li>

                <li className="contact-info-item">
                  <span className="contact-info-icon" aria-hidden="true">
                    <Share2 size={18} />
                  </span>
                  <div className="contact-info-body">
                    <span className="contact-info-label">{t(COPY.socialLabel)}</span>
                    <a
                      href={ORGANIZATION.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-info-link"
                    >
                      {t(COPY.socialLinkText)}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>
            </aside>

            <div className="contact-form-card">
              <h2 className="subpage-section-title" style={{ marginBottom: 'var(--space-4)' }}>
                {t(COPY.formTitle)}
              </h2>

              {submitted ? (
                <div className="contact-confirm-box" role="status" aria-live="polite">
                  <h3 className="contact-confirm-title">{t(COPY.confirmTitle)}</h3>
                  <p className="contact-confirm-text">{t(COPY.confirmText)}</p>
                  <p className="contact-confirm-summary">
                    {`${t(COPY.fields.subject)}: ${values.subject.trim()}\n${t(
                      COPY.fields.name
                    )}: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`}
                  </p>
                  <div className="sp-actions">
                    <a href={mailtoHref} className="sp-btn sp-btn--primary">
                      <Mail size={16} aria-hidden="true" />
                      {t(COPY.openMailBtn)}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="sp-btn sp-btn--outline"
                    >
                      {t(COPY.editBtn)}
                    </button>
                  </div>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <p className="form-note">{t(COPY.formNote)}</p>

                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      {t(COPY.fields.name)}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      className="form-input"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      required
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="form-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      {t(COPY.fields.email)}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className="form-input"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      required
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="form-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-subject" className="form-label">
                      {t(COPY.fields.subject)}
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      className="form-input"
                      value={values.subject}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, subject: e.target.value }));
                        if (errors.subject) {
                          setErrors((prev) => ({ ...prev, subject: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      required
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="form-error" role="alert">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message" className="form-label">
                      {t(COPY.fields.message)}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      className="form-textarea"
                      value={values.message}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      required
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="form-error" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <button type="submit" className="sp-btn sp-btn--primary">
                      {t(COPY.submitBtn)}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
