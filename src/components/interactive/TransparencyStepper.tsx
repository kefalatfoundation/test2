import { useState } from 'react';
import { Plus } from 'lucide-react';
import { ORGANIZATION, type LocalizedText } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import './InteractiveSections.css';

interface StepItem {
  num: string;
  title: LocalizedText;
  detail: LocalizedText;
}

const STEPS: StepItem[] = [
  {
    num: '01',
    title: {
      nl: 'Wij regelen een telefoon en eigen bankrekening voor het gezin',
      en: 'We set up a phone and personal bank account for the family',
      da: 'ما برای خانواده یک تلفن و حساب بانکی شخصی فراهم می‌کنیم',
    },
    detail: {
      nl: 'Veel kwetsbare gezinnen in Afghanistan hebben geen bankrekening en geen telefoon. Stichting Kefalat en lokale partner KESO regelen eerst die twee basisdingen, zodat het gezin zelf veilig hulp kan ontvangen.',
      en: 'Many vulnerable families in Afghanistan have no bank account and no phone. Stichting Kefalat and local partner KESO set up both essentials first, so the family can receive support directly and safely.',
      da: 'بسیاری از خانواده‌های نیازمند در افغانستان حساب بانکی و تلفن ندارند. بنیاد کفالت و همکار محلی KESO ابتدا این دو نیاز اساسی را فراهم می‌کنند تا خانواده بتواند کمک را مستقیماً دریافت کند.',
    },
  },
  {
    num: '02',
    title: {
      nl: 'Wij maken eerst kennis met u voor veiligheid en privacy',
      en: 'We carefully screen every donor to protect privacy and dignity',
      da: 'برای حفظ امنیت و حریم خصوصی، ابتدا با هر حامی آشنا می‌شویم',
    },
    detail: {
      nl: 'De veiligheid, waardigheid en privacy van het gezin staan altijd voorop. Daarom screenen wij elke donateur vooraf: we willen zeker weten dat het contact met een oprecht hart en volledig respect gebeurt.',
      en: 'The safety, dignity, and privacy of every family always come first. Before introducing you, we carefully vet every donor to ensure all contact comes from genuine intentions and full respect.',
      da: 'امنیت، کرامت و حریم خصوصی خانواده‌ها همیشه اولویت اول ماست. به همین دلیل پیش از معرفی، با هر حامی آشنا می‌شویم تا مطمئن شویم ارتباط با نیت پاک و احترام کامل است.',
    },
  },
  {
    num: '03',
    title: {
      nl: 'Wij stappen ertussenuit: u helpt het gezin rechtstreeks',
      en: 'We step out of the middle: you help the family directly',
      da: 'ما از میان کنار می‌رویم: شما مستقیماً به خانواده کمک می‌کنید',
    },
    detail: {
      nl: 'Daarna brengen wij u direct in contact met het gezin en halen wij onszelf als tussenpersoon weg. Of u nu in Nederland, Duitsland, Amerika of waar ook ter wereld woont: u maakt elke maand zelf rechtstreeks geld over en houdt warm contact van mens tot mens.',
      en: 'Once connected, we step out of the middle. Whether you live in the Netherlands, Germany, the United States, or anywhere in the world, you send your monthly support straight to the family and stay in direct human contact.',
      da: 'پس از برقراری ارتباط، ما به عنوان واسطه کنار می‌رویم. چه در هلند، آلمان، آمریکا یا هر جای دنیا باشید، هر ماه کمک خود را مستقیماً به خانواده می‌فرستید و ارتباط انسانی و مستقیم خواهید داشت.',
    },
  },
];

interface FaqItem {
  id: string;
  q: LocalizedText;
  a: LocalizedText;
}

const FAQS: FaqItem[] = [
  {
    id: 'direct-contact',
    q: {
      nl: 'Hoe werkt rechtstreeks helpen zonder tussenpersoon precies?',
      en: 'How does direct giving without a middleman actually work?',
      da: 'کمک مستقیم بدون واسطه دقیقاً چگونه کار می‌کند؟',
    },
    a: {
      nl: 'Wij regelen voor een kwetsbaar gezin in Afghanistan een eenvoudige telefoon en een eigen bankrekening. Daarna screenen wij u als donateur op oprechte bedoelingen en respect voor privacy. Klopt alles, dan brengen wij u rechtstreeks met elkaar in contact en stappen wij ertussenuit. Waar u ook woont, u stuurt uw maandelijkse steun direct naar het gezin zelf.',
      en: 'We equip a vulnerable family in Afghanistan with a simple phone and their own bank account. Then we screen you as a donor to ensure sincere intentions and full respect for their privacy. Once verified, we connect you directly and step out of the middle so you can support the family every month from anywhere in the world.',
      da: 'ما برای یک خانواده نیازمند در افغانستان تلفن و حساب بانکی شخصی آماده می‌کنیم. سپس برای حفظ حریم خصوصی و اطمینان از نیت خیر، با شما آشنا می‌شویم و پس از آن شما را مستقیماً به خانواده متصل کرده و از میان کنار می‌رویم.',
    },
  },
  {
    id: 'anbi',
    q: {
      nl: 'Is mijn donatie aan Stichting Kefalat fiscaal aftrekbaar (ANBI)?',
      en: 'Is my donation to Stichting Kefalat tax-deductible (ANBI)?',
      da: 'آیا کمک من به بنیاد کفالت شامل معافیت مالیاتی (ANBI) می‌شود؟',
    },
    a: {
      nl: `Ja. Stichting Kefalat is per ${ORGANIZATION.anbiDate.nl} officieel erkend als ANBI door de Belastingdienst (RSIN ${ORGANIZATION.rsin}). Gewone giften aan de stichting zijn boven de drempel aftrekbaar en een periodieke gift (5 jaar) is volledig zonder drempel aftrekbaar.`,
      en: `Yes. Stichting Kefalat is officially recognized as an ANBI by the Dutch Tax Authority since ${ORGANIZATION.anbiDate.en} (RSIN ${ORGANIZATION.rsin}). Donations to the foundation are tax-deductible under Dutch tax rules, and periodic gifts (5+ years) carry no minimum threshold.`,
      da: `بله. بنیاد کفالت از تاریخ ${ORGANIZATION.anbiDate.da} به طور رسمی توسط اداره مالیات هلند به عنوان ANBI (شماره ${ORGANIZATION.rsin}) شناخته شده است و کمک‌ها تحت شرایط قانونی قابل کسر از مالیات هستند.`,
    },
  },
  {
    id: 'keso',
    q: {
      nl: 'Hoe weet ik zeker dat mijn steun echt in Afghanistan aankomt?',
      en: 'How do I know my support truly reaches Afghanistan?',
      da: 'چگونه مطمئن شوم کمک من واقعاً به افغانستان می‌رسد؟',
    },
    a: {
      nl: 'Bij rechtstreekse sponsoring maakt u uw geld direct over aan het gezin zelf. Voor voedselpakketten, hygiënekits en noodhulp werken wij zonder tussenorganisaties rechtstreeks samen met onze lokale partner KESO in Afghanistan, gedocumenteerd met echte beelden uit het veld.',
      en: 'With direct sponsorship, you transfer support straight to the family yourself. For food packages, hygiene kits, and emergency relief, we work directly with our local partner KESO in Afghanistan without intermediaries, documented with real field footage.',
      da: 'در حمایت مستقیم، کمک را مستقیماً به خود خانواده می‌فرستید. برای بسته‌های غذایی، بهداشتی و امداد فوری نیز بدون واسطه با همکار محلی KESO کار می‌کنیم.',
    },
  },
  {
    id: 'board',
    q: {
      nl: 'Krijgen de bestuurders van Stichting Kefalat salaris?',
      en: 'Do board members of Stichting Kefalat receive a salary?',
      da: 'آیا اعضای هیئت مدیره بنیاد کفالت حقوق دریافت می‌کنند؟',
    },
    a: {
      nl: 'Nee. Alle drie de bestuursleden (Abdul Qaher Yunisy, Ali Ansari en Moneer Ghulam Mia) werken 100% onbezoldigd op vrijwillige basis. Alleen aantoonbare, noodzakelijke onkosten mogen worden vergoed.',
      en: 'No. All three board members (Abdul Qaher Yunisy, Ali Ansari, and Moneer Ghulam Mia) serve 100% unpaid on a volunteer basis. Only documented, necessary expenses may be reimbursed.',
      da: 'خیر. هر سه عضو هیئت مدیره (عبدالقاهر یونسی، علی انصاری و منیر غلام میا) ۱۰۰٪ داوطلبانه و بدون حقوق فعالیت می‌کنند.',
    },
  },
  {
    id: 'iban',
    q: {
      nl: 'Kan ik ook rechtstreeks via een bankoverschrijving (IBAN) doneren?',
      en: 'Can I also donate via direct bank transfer (IBAN)?',
      da: 'آیا می‌توانم از طریق انتقال مستقیم بانکی (IBAN) کمک کنم؟',
    },
    a: {
      nl: `Ja. U kunt rechtstreeks overmaken naar IBAN ${ORGANIZATION.iban} t.n.v. Stichting Kefalat. Vermeld bij de omschrijving graag uw doel (bijv. "Voedselhulp", "Weeskind" of "Gezin").`,
      en: `Yes. You can transfer directly to IBAN ${ORGANIZATION.iban} in the name of Stichting Kefalat. Please include your preferred cause (such as "Food aid", "Orphan", or "Family") in the reference.`,
      da: `بله. می‌توانید مستقیماً به شماره حساب IBAN ${ORGANIZATION.iban} به نام Stichting Kefalat واریز کنید.`,
    },
  },
];

export function TransparencyStepper() {
  const { t } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="ed-section ed-steps" aria-labelledby="ed-steps-title">
      <div className="container">
        <div className="ed-steps__layout">
          <div className="ed-steps__intro">
            <p className="ed-kicker">
              {t({
                nl: 'Hulp zonder tussenpersoon',
                en: 'Direct help without a middleman',
                da: 'کمک مستقیم بدون واسطه',
              })}
            </p>
            <h2 id="ed-steps-title" className="display-lg ed-section__title">
              {t({
                nl: 'Wij bouwen de brug. Daarna stappen wij ertussenuit.',
                en: 'We build the bridge. Then we step out of the way.',
                da: 'ما پل را می‌سازیم. سپس از میان کنار می‌رویم.',
              })}
            </h2>
            <p
              style={{
                marginTop: 'var(--space-4)',
                fontSize: 'var(--text-body)',
                color: 'var(--color-text-2)',
                lineHeight: 'var(--leading-relaxed)',
                maxWidth: '46ch',
              }}
            >
              {t({
                nl: 'Waar u ook woont (Nederland, Duitsland, Amerika of elders): wij brengen u veilig en rechtstreeks in contact met het gezin dat u helpt.',
                en: 'Wherever you live in the world, we connect you safely and directly with the family you support, person to person.',
                da: 'در هر کجای دنیا که زندگی می‌کنید، شما را با امنیت و احترام مستقیماً به خانواده‌ای که حمایت می‌کنید متصل می‌کنیم.',
              })}
            </p>
          </div>

          <div className="ed-index-list">
            {STEPS.map((step, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <div key={step.num} className={`ed-index-row ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="ed-index-row__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <span className="ed-index-row__num">{step.num}</span>
                    <span className="ed-index-row__title">{t(step.title)}</span>
                    <Plus size={20} className="ed-index-row__plus" aria-hidden="true" />
                  </button>
                  <div className="ed-accordion-wrap">
                    <div className="ed-accordion-inner">
                      <p className="ed-index-row__detail">{t(step.detail)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqAccordion() {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>('direct-contact');

  return (
    <section className="ed-section ed-faq" aria-labelledby="ed-faq-title">
      <div className="container">
        <div className="ed-steps__layout">
          <div className="ed-steps__intro">
            <p className="ed-kicker">
              {t({
                nl: 'Veelgestelde vragen',
                en: 'Frequently asked questions',
                da: 'پرسش‌های متداول',
              })}
            </p>
            <h2 id="ed-faq-title" className="display-lg ed-section__title">
              {t({
                nl: 'Heldere antwoorden over direct helpen en ANBI.',
                en: 'Clear answers about direct giving and ANBI.',
                da: 'پاسخ‌های شفاف درباره کمک مستقیم و ANBI.',
              })}
            </h2>
          </div>

          <div className="ed-index-list">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className={`ed-index-row ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="ed-index-row__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                  >
                    <span className="ed-index-row__title">{t(item.q)}</span>
                    <Plus size={20} className="ed-index-row__plus" aria-hidden="true" />
                  </button>
                  <div className="ed-accordion-wrap">
                    <div className="ed-accordion-inner">
                      <p className="ed-index-row__detail">{t(item.a)}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
