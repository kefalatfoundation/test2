export type Lang = 'nl' | 'en' | 'da';

export interface LocalizedText {
  nl: string;
  en: string;
  da: string;
}

export interface DonationOption {
  id: string;
  amountLabel: LocalizedText;
  amountValue: number | null;
  frequency: 'once' | 'monthly' | 'custom';
  title: LocalizedText;
  description: LocalizedText;
  url: string | null;
  internalRoute?: string;
  photo: string;
}

export interface ProgramPillar {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface ImpactArea {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface FieldPhotoItem {
  id: string;
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
  orientation: 'landscape' | 'portrait';
}

/**
 * 100% geverifieerde gegevens uit kefalat-bron/ANALYSE-EN-ASSETS.md
 * Geen verzonnen feiten, bedragen, namen of statistieken.
 */
export const ORGANIZATION = {
  statutoryName: 'Stichting Kefalat',
  rsin: '869096291',
  kvk: '99698854',
  anbiDate: {
    nl: '4 februari 2026',
    en: '4 February 2026',
    da: '۴ فبروری ۲۰۲۶',
  },
  address: 'Elzenstraat 28-1, 1032 ES Amsterdam',
  email: 'kefalatfoundation@gmail.com',
  phoneDisplay: '+31 (0) 6 84 26 00 66',
  phoneHref: 'tel:+31684260066',
  iban: 'BE63 9676 1169 5908',
  ibanCompact: 'BE63967611695908',
  facebookUrl: 'https://www.facebook.com/quran.sunnah.muhammad',
  instagramUrl: 'https://www.instagram.com/kefalatfoundation/',
  domains: ['www.stichtingkefalat.nl', 'www.kefalatfoundation.com'],
  localPartner: {
    name: 'KESO',
    region: {
      nl: 'Afghanistan',
      en: 'Afghanistan',
      da: 'افغانستان',
    },
    role: {
      nl: 'Lokale uitvoeringspartner voor de directe distributie van voedselpakketten (meel, olie, rijst) en hygiënekits.',
      en: 'Local implementation partner for direct distribution of food packages (flour, oil, rice) and hygiene kits.',
      da: 'همکار اجرایی محلی برای توزیع مستقیم بسته‌های غذایی (آرد، روغن، برنج) و بسته‌های بهداشتی.',
    },
  },
  board: [
    {
      role: { nl: 'Voorzitter', en: 'Chair', da: 'رئیس' },
      name: 'Abdul Qaher Yunisy',
    },
    {
      role: { nl: 'Penningmeester', en: 'Treasurer', da: 'خزانه‌دار' },
      name: 'Ali Ansari',
    },
    {
      role: { nl: 'Secretaris', en: 'Secretary', da: 'منشی' },
      name: 'Moneer Ghulam Mia',
    },
  ],
  remunerationPolicy: {
    nl: 'De bestuursleden verrichten hun werkzaamheden volledig onbezoldigd en ontvangen geen beloning of vacatiegeld. Zij zijn gezamenlijk bevoegd.',
    en: 'Board members serve on an unpaid, voluntary basis and receive no remuneration or attendance fees. They hold joint authority.',
    da: 'اعضای هیئت مدیره به‌صورت کاملاً داوطلبانه و بدون دستمزد فعالیت می‌کنند و دارای صلاحیت مشترک هستند.',
  },
  financialReporting: {
    nl: 'Stichting Kefalat publiceert jaarlijks vóór 1 juli de balans en staat van baten en lasten. Het eerste volledige jaarverslag over boekjaar 2026 verschijnt medio 2027.',
    en: 'Stichting Kefalat publishes its balance sheet and statement of income and expenditure annually before 1 July. The first full annual report covering fiscal year 2026 will be published in mid-2027.',
    da: 'بنیاد کفالت هر سال پیش از ۱ جولای ترازنامه و صورت درآمد و هزینه‌ها را منتشر می‌کند. نخستین گزارش کامل سالانه برای سال مالی ۲۰۲۶ در اواسط ۲۰۲۷ منتشر خواهد شد.',
  },
  policyPlanStatus: {
    nl: 'Ons officiële Beleidsplan 2026-2029 omschrijft de programmalijnen, het beheer en de financiële prognoses.',
    en: 'Our official Policy Plan 2026-2029 outlines our program pillars, governance, and financial projections.',
    da: 'برنامه راهبردی رسمی ۲۰۲۶ تا ۲۰۲۹ خطوط اجرایی، مدیریت و پیش‌بینی مالی ما را شرح می‌دهد.',
  },
} as const;

export const PAYMENT_LINKS = {
  stripeFood10: 'https://donate.stripe.com/dRm14nckM60S1Iy0Gb43S01',
  stripeHygiene25: 'https://donate.stripe.com/4gM4gz4Skdtk3QG74z43S02',
  stripeSponsor: 'https://donate.stripe.com/00w4gz2Kc2OGfzo60v43S04',
  stripeCustom: 'https://donate.stripe.com/dRm14n4SkgFw3QGbkP43S00',
  paypal: 'https://www.paypal.com/ncp/payment/MXK8AEPPHA5PU',
} as const;

export const DONATION_OPTIONS: DonationOption[] = [
  {
    id: 'voedselhulp',
    amountLabel: { nl: '€10', en: '€10', da: '۱۰ یورو' },
    amountValue: 10,
    frequency: 'once',
    title: {
      nl: 'Basis Voedselhulp',
      en: 'Basic Food Aid',
      da: 'کمک غذایی پایه',
    },
    description: {
      nl: 'Draagt direct bij aan basisvoedsel zoals meel, olie en rijst voor kwetsbare gezinnen via onze lokale partner KESO.',
      en: 'Directly contributes to essential food items such as flour, oil, and rice for vulnerable families via our local partner KESO.',
      da: 'به‌طور مستقیم برای تهیه مواد غذایی اساسی مانند آرد، روغن و برنج از طریق همکار محلی ما KESO هزینه می‌شود.',
    },
    url: PAYMENT_LINKS.stripeFood10,
    photo: '/images/photos/4.jpg',
  },
  {
    id: 'hygienepakket',
    amountLabel: { nl: '€25', en: '€25', da: '۲۵ یورو' },
    amountValue: 25,
    frequency: 'once',
    title: {
      nl: 'Hygiënepakket',
      en: 'Hygiene Kit',
      da: 'بسته بهداشتی',
    },
    description: {
      nl: 'Voorziet een gezin van essentiële hygiëneproducten om gezondheid en leefomstandigheden te beschermen.',
      en: 'Provides a family with essential hygiene supplies to protect health and daily living conditions.',
      da: 'اقلام ضروری بهداشتی را برای حفظ سلامت و بهبود شرایط زندگی یک خانواده فراهم می‌کند.',
    },
    url: PAYMENT_LINKS.stripeHygiene25,
    photo: '/images/photos/14.jpg',
  },
  {
    id: 'weeskind',
    amountLabel: { nl: '€40 / maand', en: '€40 / month', da: '۴۰ یورو / ماه' },
    amountValue: 40,
    frequency: 'monthly',
    title: {
      nl: 'Sponsor een Weeskind',
      en: 'Sponsor an Orphan',
      da: 'حمایت از یک کودک یتیم',
    },
    description: {
      nl: 'Structurele steun voor voeding, zorg en schoolmogelijkheden van een kwetsbaar weeskind. Doneer eenvoudig via iDEAL, kaart of PayPal.',
      en: 'Ongoing support for nutrition, care, and schooling for a vulnerable orphan. Donate easily via iDEAL, card, or PayPal.',
      da: 'حمایت مستمر برای تغذیه، مراقبت و تحصیل یک کودک یتیم. به‌سادگی از طریق iDEAL، کارت بانکی یا پی‌پال کمک کنید.',
    },
    url: PAYMENT_LINKS.stripeSponsor,
    internalRoute: '/weeskind-sponsoren',
    photo: '/images/photos/15.webp',
  },
  {
    id: 'gezin',
    amountLabel: { nl: '€70', en: '€70', da: '۷۰ یورو' },
    amountValue: 70,
    frequency: 'once',
    title: {
      nl: 'Sponsor een Gezin',
      en: 'Sponsor a Family',
      da: 'حمایت از یک خانواده',
    },
    description: {
      nl: 'Een volledig pakket voor een alleenstaande moeder met vijf kinderen. Doneer direct via iDEAL, kaart of PayPal.',
      en: 'A complete support package for a single mother with five children. Donate directly via iDEAL, card, or PayPal.',
      da: 'بسته کامل حمایتی برای یک مادر سرپرست با پنج فرزند. مستقیماً از طریق iDEAL، کارت بانکی یا پی‌پال کمک کنید.',
    },
    url: PAYMENT_LINKS.stripeSponsor,
    internalRoute: '/gezin-sponsoren',
    photo: '/images/photos/12.webp',
  },
];

export const PILLARS: ProgramPillar[] = [
  {
    id: 'missie',
    title: { nl: 'Missie', en: 'Mission', da: 'ماموریت' },
    summary: {
      nl: 'Directe voedselhulp (meel, olie, rijst), verbetering van hygiëne en leefomstandigheden, en gerichte steun voor weeskinderen en gezinnen in nood.',
      en: 'Direct food aid (flour, oil, rice), improved hygiene and living conditions, and targeted support for orphans and families in need.',
      da: 'کمک مستقیم غذایی (آرد، روغن، برنج)، بهبود بهداشت و شرایط زندگی، و حمایت هدفمند از یتیمان و خانواده‌های نیازمند.',
    },
  },
  {
    id: 'visie',
    title: { nl: 'Visie', en: 'Vision', da: 'چشم‌انداز' },
    summary: {
      nl: 'Een wereld waarin geen enkel kind of gezin honger lijdt, toegang heeft tot onderwijs en goede zorg ontvangt, gedragen door lokale gemeenschappen en vrijwilligers via partner KESO.',
      en: 'A world where no child or family goes hungry, and every child has access to education and proper care, supported by local communities and volunteers through partner KESO.',
      da: 'جهانی که در آن هیچ کودک یا خانواده‌ای گرسنه نماند و از آموزش و مراقبت مناسب برخوردار باشد، با همراهی جوامع محلی و داوطلبان همکار KESO.',
    },
  },
  {
    id: 'noodhulp',
    title: { nl: 'Toewijding & Noodhulp', en: 'Commitment & Emergency Aid', da: 'تعهد و امداد اضطراری' },
    summary: {
      nl: 'Bij conflict en natuurrampen bieden wij snelle noodhulp met voedsel, onderdak en medische basiszorg, gevolgd door ondersteuning bij duurzaam herstel.',
      en: 'During conflict and natural disasters, we provide rapid emergency relief including food, shelter, and basic medical care, followed by recovery support.',
      da: 'در زمان جنگ و حوادث طبیعی، کمک‌های فوری شامل غذا، سرپناه و مراقبت‌های اولیه پزشکی و پشتیبانی برای بازسازی ارائه می‌کنیم.',
    },
  },
];

export const IMPACT_AREAS: ImpactArea[] = [
  {
    id: 'voedsel',
    title: { nl: 'Voedselhulp', en: 'Food Aid', da: 'کمک غذایی' },
    description: {
      nl: 'Distributie van 50 kg zakken meel, olie, rijst en basisproducten rechtstreeks aan kwetsbare huishoudens.',
      en: 'Distribution of 50 kg sacks of flour, oil, rice, and staple food directly to vulnerable households.',
      da: 'توزیع کیسه‌های ۵۰ کیلویی آرد، روغن، برنج و اقلام اساسی به‌طور مستقیم به خانواده‌های نیازمند.',
    },
  },
  {
    id: 'hygiene',
    title: { nl: 'Hygiëne & leefomstandigheden', en: 'Hygiene & Living Conditions', da: 'بهداشت و شرایط زندگی' },
    description: {
      nl: 'Hygiënekits en praktische ondersteuning om de dagelijkse gezondheid van gezinnen te versterken.',
      en: 'Hygiene kits and practical support to protect daily family health.',
      da: 'بسته‌های بهداشتی و حمایت‌های عملی برای حفظ سلامت روزانه خانواده‌ها.',
    },
  },
  {
    id: 'weeskinderen',
    title: { nl: 'Weeskinderen & kwetsbare kinderen', en: 'Orphans & Vulnerable Children', da: 'یتیمان و کودکان آسیب‌پذیر' },
    description: {
      nl: 'Langdurige begeleiding en maandelijkse ondersteuning zodat kinderen veilig kunnen opgroeien.',
      en: 'Sustained guidance and monthly support so children can grow up safely.',
      da: 'پشتیبانی مستمر و حمایت ماهانه تا کودکان در امنیت رشد کنند.',
    },
  },
  {
    id: 'onderwijs',
    title: { nl: 'Onderwijs & ontwikkeling', en: 'Education & Development', da: 'آموزش و رشد' },
    description: {
      nl: 'Toegang tot leermiddelen en onderwijs als fundament voor een zelfstandige toekomst.',
      en: 'Access to learning materials and education as a foundation for an independent future.',
      da: 'دسترسی به وسایل آموزشی و تحصیل به‌عنوان پایه‌ای برای آینده‌ای مستقل.',
    },
  },
  {
    id: 'medisch',
    title: { nl: 'Medische zorg', en: 'Medical Care', da: 'مراقبت‌های پزشکی' },
    description: {
      nl: 'Ondersteuning bij essentiële medische zorg en noodhulp wanneer gezinnen zelf geen toegang hebben.',
      en: 'Support for essential medical care and emergency assistance when families lack access.',
      da: 'حمایت برای مراقبت‌های ضروری پزشکی و کمک‌های فوری برای خانواده‌های محروم.',
    },
  },
  {
    id: 'gemeenschap',
    title: { nl: 'Lokale gemeenschappen versterken', en: 'Strengthening Local Communities', da: 'تقویت جوامع محلی' },
    description: {
      nl: 'Samenwerking met lokale vrijwilligers en uitvoeringspartner KESO voor directe, waardige hulp ter plaatse.',
      en: 'Working alongside local volunteers and partner KESO for direct, dignified aid on the ground.',
      da: 'همکاری با داوطلبان محلی و همکار اجرایی KESO برای ارائه کمک مستقیم و باکرامت در محل.',
    },
  },
];

export const FIELD_GALLERY: FieldPhotoItem[] = [
  {
    id: 'field-overview',
    src: '/images/photos/11.jpg',
    orientation: 'portrait',
    title: {
      nl: '100 voedselpakketten klaar voor uitgifte',
      en: '100 food packages ready for distribution',
      da: '۱۰۰ بسته غذایی آماده توزیع',
    },
    caption: {
      nl: 'Overzicht van de voorbereide pakketten met meel, olie en rijst op het distributieplein.',
      en: 'Overview of prepared packages containing flour, oil, and rice at the distribution site.',
      da: 'نمای کلی بسته‌های آماده آرد، روغن و برنج در محل توزیع.',
    },
  },
  {
    id: 'field-community',
    src: '/images/photos/8.jpg',
    orientation: 'portrait',
    title: {
      nl: 'Noodhulp in de bergregio Baghlan',
      en: 'Emergency relief in Baghlan region',
      da: 'امدادرسانی اضطراری در ولایت بغلان',
    },
    caption: {
      nl: 'Samen met de lokale gemeenschap bij de directe uitgifte van steun aan getroffen gezinnen.',
      en: 'Standing with the local community during direct relief distribution to affected families.',
      da: 'در کنار جامعه محلی هنگام توزیع مستقیم کمک به خانواده‌های آسیب‌دیده.',
    },
  },
  {
    id: 'field-distribution',
    src: '/images/photos/3.jpg',
    orientation: 'portrait',
    title: {
      nl: 'Directe uitgifte ter plaatse',
      en: 'Direct on-site distribution',
      da: 'توزیع مستقیم در محل',
    },
    caption: {
      nl: 'Gezinnen ontvangen hun voedselpakket rechtstreeks via onze lokale vrijwilligers.',
      en: 'Families receive their food package directly through our local volunteers.',
      da: 'خانواده‌ها بسته غذایی خود را مستقیماً از داوطلبان محلی دریافت می‌کنند.',
    },
  },
  {
    id: 'field-keso',
    src: '/images/photos/6.jpg',
    orientation: 'portrait',
    title: {
      nl: 'Lokale uitvoering met KESO in Kabul',
      en: 'Local execution with KESO in Kabul',
      da: 'اجرای محلی با همکار KESO در کابل',
    },
    caption: {
      nl: 'Onze partnerorganisatie coördineert inkoop en transparante verdeling zonder tussenlagen.',
      en: 'Our partner organization coordinates sourcing and transparent distribution without intermediaries.',
      da: 'سازمان همکار ما خرید و توزیع شفاف را بدون واسطه هماهنگ می‌کند.',
    },
  },
  {
    id: 'field-handover',
    src: '/images/photos/12.jpg',
    orientation: 'landscape',
    title: {
      nl: 'Persoonlijke overhandiging aan gezinnen',
      en: 'Personal handover to families',
      da: 'تحویل مستقیم به خانواده‌ها',
    },
    caption: {
      nl: 'Waardige uitgifte met respect voor de privacy van de ontvangende gezinnen.',
      en: 'Dignified distribution respecting the privacy of receiving families.',
      da: 'توزیع باکرامت با احترام کامل به حریم خصوصی خانواده‌های دریافت‌کننده.',
    },
  },
];
