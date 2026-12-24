import { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Heart, Pencil, ShieldCheck } from 'lucide-react';
import { ORGANIZATION, PAYMENT_LINKS, type LocalizedText } from '../../data/kefalat';
import { useLanguage } from '../../i18n/LanguageContext';
import { IconWhatsAppShare } from '../ui/KefalatIcons';
import './HeartDonationCard.css';

export type CauseId = 'mothers' | 'orphans' | 'food';

export interface ExternalDonationPreset {
  cause: CauseId;
  amount: number;
  monthly: boolean;
  nonce: number;
}

interface CauseConfig {
  id: CauseId;
  unitEuro: number;
  tabLabel: LocalizedText;
  headline: LocalizedText;
  getImpactLabel: (amount: number, monthly: boolean) => LocalizedText;
}

const CAUSES: CauseConfig[] = [
  {
    id: 'mothers',
    unitEuro: 70,
    tabLabel: {
      nl: 'Alleenstaande moeders',
      en: 'Single mothers',
      da: 'مادران سرپرست',
    },
    headline: {
      nl: 'Steun alleenstaande moeders en gezinnen',
      en: 'Support single mothers and families',
      da: 'حمایت از مادران سرپرست و خانواده‌ها',
    },
    getImpactLabel: (amount, monthly) => {
      const fullFamilies = Math.floor(amount / 70);
      if (amount < 10) {
        return {
          nl: `Bijdrage voor 1 alleenstaande moeder en haar gezin${monthly ? ' (elke maand)' : ''}`,
          en: `Contribution for 1 single mother and her family${monthly ? ' (every month)' : ''}`,
          da: `کمک برای ۱ مادر سرپرست و خانواده‌اش${monthly ? ' (هر ماه)' : ''}`,
        };
      }
      if (fullFamilies < 1) {
        const pct = Math.round((amount / 70) * 100);
        return {
          nl: `${pct}% van een volledig gezinspakket (moeder + 5 kinderen)`,
          en: `${pct}% of a full family package (mother + 5 children)`,
          da: `${pct}% از یک بسته کامل خانواده (مادر و ۵ فرزند)`,
        };
      }
      if (fullFamilies === 1) {
        return {
          nl: `1 volledig gezin (alleenstaande moeder + 5 kinderen)${monthly ? ' per maand' : ''}`,
          en: `1 full family (single mother + 5 children)${monthly ? ' per month' : ''}`,
          da: `۱ خانواده کامل (مادر سرپرست و ۵ فرزند)${monthly ? ' در ماه' : ''}`,
        };
      }
      return {
        nl: `${fullFamilies} gezinnen (alleenstaande moeders + kinderen)${monthly ? ' per maand' : ''}`,
        en: `${fullFamilies} families (single mothers + children)${monthly ? ' per month' : ''}`,
        da: `${fullFamilies} خانواده (مادران سرپرست و فرزندان)${monthly ? ' در ماه' : ''}`,
      };
    },
  },
  {
    id: 'orphans',
    unitEuro: 40,
    tabLabel: {
      nl: 'Weeskinderen',
      en: 'Orphans',
      da: 'کودکان یتیم',
    },
    headline: {
      nl: 'Ondersteun weeskinderen in Afghanistan',
      en: 'Support orphans in Afghanistan',
      da: 'پشتیبانی از کودکان یتیم در افغانستان',
    },
    getImpactLabel: (amount, monthly) => {
      const fullOrphans = Math.floor(amount / 40);
      if (amount < 40) {
        const pct = Math.max(3, Math.round((amount / 40) * 100));
        return {
          nl: `Steunt 1 weeskind (${pct}% van een maandpakket)`,
          en: `Supports 1 orphan (${pct}% of a monthly package)`,
          da: `حمایت از ۱ کودک یتیم (${pct}% بسته ماهانه)`,
        };
      }
      if (fullOrphans === 1) {
        return {
          nl: `1 weeskind een volledige maand gesteund${monthly ? ' (doorlopend)' : ''}`,
          en: `1 orphan supported for a full month${monthly ? ' (ongoing)' : ''}`,
          da: `حمایت کامل ماهانه از ۱ کودک یتیم${monthly ? ' (مستمر)' : ''}`,
        };
      }
      return {
        nl: `${fullOrphans} weeskinderen een volledige maand gesteund${monthly ? ' (elke maand)' : ''}`,
        en: `${fullOrphans} orphans supported for a full month${monthly ? ' (every month)' : ''}`,
        da: `حمایت کامل ماهانه از ${fullOrphans} کودک یتیم${monthly ? ' (هر ماه)' : ''}`,
      };
    },
  },
  {
    id: 'food',
    unitEuro: 10,
    tabLabel: {
      nl: 'Voedselhulp',
      en: 'Food aid',
      da: 'کمک غذایی',
    },
    headline: {
      nl: 'Directe voedselhulp en hygiënepakketten',
      en: 'Direct food aid and hygiene kits',
      da: 'کمک مستقیم غذایی و بسته‌های بهداشتی',
    },
    getImpactLabel: (amount, monthly) => {
      const packages = Math.floor(amount / 10);
      if (packages < 1) {
        return {
          nl: `Directe bijdrage aan meel, olie en rijst voor 1 gezin`,
          en: `Direct contribution to flour, oil, and rice for 1 family`,
          da: `کمک مستقیم برای آرد، روغن و برنج برای ۱ خانواده`,
        };
      }
      if (packages === 1) {
        return {
          nl: `1 basis voedselpakket via KESO${monthly ? ' per maand' : ''}`,
          en: `1 basic food aid package via KESO${monthly ? ' per month' : ''}`,
          da: `۱ بسته کمک غذایی پایه از طریق KESO${monthly ? ' در ماه' : ''}`,
        };
      }
      return {
        nl: `${packages} basis voedselpakketten via KESO${monthly ? ' per maand' : ''}`,
        en: `${packages} basic food aid packages via KESO${monthly ? ' per month' : ''}`,
        da: `${packages} بسته کمک غذایی پایه از طریق KESO${monthly ? ' در ماه' : ''}`,
      };
    },
  },
];

// Smooth piecewise slider mapping (0..1000 slider ticks -> €1..€1000)
// Gives fine control for €1..€100 while reaching €1000 smoothly.
function sliderToEuro(pos: number): number {
  const clamped = Math.max(0, Math.min(1000, pos));
  if (clamped <= 300) {
    // 0..300 -> €1..€40
    return Math.round(1 + (clamped / 300) * 39);
  }
  if (clamped <= 600) {
    // 300..600 -> €40..€140
    return Math.round(40 + ((clamped - 300) / 300) * 100);
  }
  if (clamped <= 820) {
    // 600..820 -> €140..€400 (steps of 5)
    const raw = 140 + ((clamped - 600) / 220) * 260;
    return Math.round(raw / 5) * 5;
  }
  // 820..1000 -> €400..€1000 (steps of 10)
  const raw = 400 + ((clamped - 820) / 180) * 600;
  return Math.min(1000, Math.round(raw / 10) * 10);
}

function euroToSlider(euro: number): number {
  const clamped = Math.max(1, Math.min(1000, euro));
  if (clamped <= 40) return Math.round(((clamped - 1) / 39) * 300);
  if (clamped <= 140) return Math.round(300 + ((clamped - 40) / 100) * 300);
  if (clamped <= 400) return Math.round(600 + ((clamped - 140) / 260) * 220);
  return Math.round(820 + ((clamped - 400) / 600) * 180);
}

/**
 * Dynamic ShareTheMeal-inspired family & orphan SVG illustration.
 * Visually activates more people as the donation amount increases.
 */
function FamilyIllustration({ activeFigures }: { activeFigures: number }) {
  return (
    <svg
      className="heart-card__illustration"
      viewBox="0 0 260 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Soft aura backdrop */}
      <ellipse cx="130" cy="78" rx="108" ry="46" fill="var(--color-surface-aura)" opacity="0.85" />

      {/* Back-left adult figure (activates at level 3+) */}
      <g className={`heart-fig ${activeFigures >= 3 ? 'is-lit' : ''}`}>
        <circle cx="58" cy="52" r="15" fill="#4B7AD6" />
        <path d="M35 104C35 84 45 73 58 73C71 73 81 84 81 104" fill="#1E4B9E" />
      </g>

      {/* Back-right adult figure (activates at level 4+) */}
      <g className={`heart-fig ${activeFigures >= 4 ? 'is-lit' : ''}`}>
        <circle cx="202" cy="52" r="15" fill="#3B6AC4" />
        <path d="M179 104C179 84 189 73 202 73C215 73 225 84 225 104" fill="#1151B8" />
      </g>

      {/* Mid-left child (activates at level 2+) */}
      <g className={`heart-fig ${activeFigures >= 2 ? 'is-lit' : ''}`}>
        <circle cx="92" cy="58" r="13.5" fill="#6F9CEB" />
        <path d="M72 108C72 90 80 80 92 80C104 80 112 90 112 108" fill="#2F66C7" />
      </g>

      {/* Mid-right child (activates at level 5+) */}
      <g className={`heart-fig ${activeFigures >= 5 ? 'is-lit' : ''}`}>
        <circle cx="168" cy="58" r="13.5" fill="#6F9CEB" />
        <path d="M148 108C148 90 156 80 168 80C180 80 188 90 188 108" fill="#1A4496" />
      </g>

      {/* Center mother & child (always lit from €1!) */}
      <g className="heart-fig is-lit is-center">
        <circle cx="130" cy="48" r="17" fill="#1151B8" />
        <path d="M100 112C100 88 113 74 130 74C147 74 160 88 160 112" fill="#072CAF" />
        {/* Warm bowl / gift heart emblem in foreground */}
        <path
          d="M111 97C111 107.5 119.5 116 130 116C140.5 116 149 107.5 149 97H111Z"
          fill="#EDF0FF"
          stroke="#1151B8"
          strokeWidth="2.5"
        />
        <path
          d="M130 92C127.6 88.6 123 89.2 123 93C123 96.2 127.4 98.8 130 101C132.6 98.8 137 96.2 137 93C137 89.2 132.4 88.6 130 92Z"
          fill="#1151B8"
        />
      </g>
    </svg>
  );
}

export function HeartDonationCard({
  externalPreset,
}: {
  externalPreset?: ExternalDonationPreset | null;
}) {
  const { t, lang } = useLanguage();
  const [causeId, setCauseId] = useState<CauseId>('mothers');
  const [amount, setAmount] = useState<number>(70);
  const [monthly, setMonthly] = useState<boolean>(false);
  const [editing, setEditing] = useState<boolean>(false);
  const [draftAmount, setDraftAmount] = useState<string>('70');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!externalPreset) return;
    setCauseId(externalPreset.cause);
    setAmount(externalPreset.amount);
    setDraftAmount(String(externalPreset.amount));
    setMonthly(externalPreset.monthly);
  }, [externalPreset]);

  const cause = CAUSES.find((c) => c.id === causeId) ?? CAUSES[0];
  const sliderPos = useMemo(() => euroToSlider(amount), [amount]);
  const fillPercent = (sliderPos / 1000) * 100;

  // How many figures light up in the SVG (1 to 5)
  const activeFigures = useMemo(() => {
    if (amount >= 250) return 5;
    if (amount >= 100) return 4;
    if (amount >= 40) return 3;
    if (amount >= 10) return 2;
    return 1;
  }, [amount]);

  const impactText = useMemo(
    () => cause.getImpactLabel(amount, monthly),
    [cause, amount, monthly],
  );

  const stripeTarget = useMemo(() => {
    if (!monthly && amount === 10) return PAYMENT_LINKS.stripeFood10;
    if (!monthly && amount === 25) return PAYMENT_LINKS.stripeHygiene25;
    if (monthly || causeId === 'orphans' || (causeId === 'mothers' && amount === 70)) {
      return PAYMENT_LINKS.stripeSponsor;
    }
    return PAYMENT_LINKS.stripeCustom;
  }, [amount, monthly, causeId]);

  const formattedEuro = useMemo(() => {
    const locale = lang === 'en' ? 'en-NL' : 'nl-NL';
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }, [amount, lang]);

  function handleSliderChange(nextPos: number) {
    const nextEuro = sliderToEuro(nextPos);
    setAmount(nextEuro);
    setDraftAmount(String(nextEuro));
  }

  function openEditor() {
    setDraftAmount(String(amount));
    setEditing(true);
    setTimeout(() => {
      inputRef.current?.focus();
      inputRef.current?.select();
    }, 20);
  }

  function commitDraft() {
    const parsed = Number.parseInt(draftAmount.replace(/[^\d]/g, ''), 10);
    if (!Number.isNaN(parsed)) {
      const clamped = Math.max(1, Math.min(1000, parsed));
      setAmount(clamped);
      setDraftAmount(String(clamped));
    } else {
      setDraftAmount(String(amount));
    }
    setEditing(false);
  }

  const quickPresets = [1, 10, 25, 40, 70, 250, 1000];

  return (
    <div className="heart-card">
      {/* Cause selector tabs */}
      <div
        className="heart-card__tabs"
        role="tablist"
        aria-label={t({
          nl: 'Kies wie u wilt steunen',
          en: 'Choose who you want to support',
          da: 'انتخاب کنید از چه کسی حمایت می‌کنید',
        })}
      >
        {CAUSES.map((item) => {
          const isSelected = item.id === causeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`heart-card__tab ${isSelected ? 'is-active' : ''}`}
              onClick={() => {
                setCauseId(item.id);
                if (item.id === 'orphans') {
                  setAmount(40);
                  setMonthly(true);
                } else if (item.id === 'mothers') {
                  setAmount(70);
                } else {
                  setAmount(10);
                }
              }}
            >
              {t(item.tabLabel)}
            </button>
          );
        })}
      </div>

      {/* Dynamic Illustration */}
      <div className="heart-card__visual">
        <FamilyIllustration activeFigures={activeFigures} />
      </div>

      {/* Live Impact Counter */}
      <p className="heart-card__impact" aria-live="polite">
        {t(impactText)}
      </p>

      {/* Editable Euro Amount */}
      <div className="heart-card__amount-row">
        {editing ? (
          <form
            className="heart-card__edit-form"
            onSubmit={(e) => {
              e.preventDefault();
              commitDraft();
            }}
          >
            <span className="heart-card__currency">€</span>
            <input
              ref={inputRef}
              type="number"
              min={1}
              max={1000}
              inputMode="numeric"
              className="heart-card__amount-input"
              aria-label={t({
                nl: 'Voer een bedrag in tussen 1 en 1000 euro',
                en: 'Enter an amount between 1 and 1000 euros',
                da: 'مبلغی بین ۱ تا ۱۰۰۰ یورو وارد کنید',
              })}
              value={draftAmount}
              onChange={(e) => setDraftAmount(e.target.value)}
              onBlur={commitDraft}
            />
          </form>
        ) : (
          <div className="heart-card__amount-display">
            <span className="heart-card__amount-value">€ {formattedEuro}</span>
            <button
              type="button"
              className="heart-card__edit-btn"
              onClick={openEditor}
              aria-label={t({
                nl: 'Bedrag handmatig aanpassen',
                en: 'Edit amount manually',
                da: 'ویرایش دستی مبلغ',
              })}
            >
              <Pencil size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Tactile Heart Slider Pill (€1 to €1000) */}
      <div className="heart-slider-wrap">
        <div className="heart-slider-shell">
          <div className="heart-slider-track-wrap">
            <div className="heart-slider-track" aria-hidden="true">
              <div
                className="heart-slider-fill"
                style={{ width: `${fillPercent}%` }}
              />
            </div>
            <div
              className="heart-slider-thumb"
              style={{ insetInlineStart: `${fillPercent}%` }}
              aria-hidden="true"
            >
              <span className="heart-slider-thumb__core">
                <Heart size={18} fill="currentColor" strokeWidth={2} />
              </span>
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={1000}
            step={1}
            value={sliderPos}
            onChange={(e) => handleSliderChange(Number(e.target.value))}
            className="heart-slider-input"
            aria-label={t({
              nl: 'Schuif met het hartje om uw donatiebedrag te kiezen van 1 tot 1000 euro',
              en: 'Slide the heart to choose your donation amount from 1 to 1000 euros',
              da: 'قلب را بکشید تا مبلغ کمک خود را از ۱ تا ۱۰۰۰ یورو انتخاب کنید',
            })}
            aria-valuemin={1}
            aria-valuemax={1000}
            aria-valuenow={amount}
            aria-valuetext={`€${amount}`}
          />
        </div>
        <div className="heart-slider-bounds" aria-hidden="true">
          <span>€1</span>
          <span>€1.000</span>
        </div>
      </div>

      {/* Quick preset chips */}
      <div className="heart-card__presets" aria-label={t({ nl: 'Snelkeuze bedragen', en: 'Quick amounts', da: 'انتخاب سریع مبلغ' })}>
        {quickPresets.map((preset) => (
          <button
            key={preset}
            type="button"
            className={`heart-card__preset ${amount === preset ? 'is-active' : ''}`}
            onClick={() => {
              setAmount(preset);
              setDraftAmount(String(preset));
            }}
          >
            €{preset}
          </button>
        ))}
      </div>

      {/* Monthly Toggle with Heart */}
      <label className="heart-card__monthly">
        <input
          type="checkbox"
          checked={monthly}
          onChange={(e) => setMonthly(e.target.checked)}
          className="heart-card__checkbox"
        />
        <span className="heart-card__monthly-text">
          {t({
            nl: 'Maak mijn donatie maandelijks',
            en: 'Make my donation monthly',
            da: 'کمک مرا ماهانه کن',
          })}
        </span>
        <Heart
          size={18}
          className={`heart-card__monthly-heart ${monthly ? 'is-checked' : ''}`}
          fill="currentColor"
          aria-hidden="true"
        />
      </label>

      {/* ANBI Tax Benefit Note */}
      <div className="heart-card__tax-note">
        <ShieldCheck size={18} style={{ flexShrink: 0, color: 'var(--color-primary)' }} aria-hidden="true" />
        <span>
          {t({
            nl: monthly
              ? 'Fiscaal aftrekbaar (ANBI): bij een periodieke gift (5 jaar) zelfs zonder drempel.'
              : 'Fiscaal aftrekbaar dankzij onze erkende ANBI-status (RSIN 869096291).',
            en: monthly
              ? 'Tax-deductible (ANBI): periodic gifts (5+ years) have no minimum threshold.'
              : 'Tax-deductible through our recognized Dutch ANBI status (RSIN 869096291).',
            da: 'قابل کسر از مالیات در هلند به دلیل وضعیت رسمی ANBI (شماره 869096291).',
          })}
        </span>
      </div>

      {/* Primary Action CTA */}
      <div className="heart-card__actions">
        <a
          href={stripeTarget}
          target="_blank"
          rel="noopener noreferrer"
          className="heart-card__cta"
        >
          <span>
            {t({
              nl: `Doneer €${formattedEuro}${monthly ? ' / maand' : ''} met iDEAL`,
              en: `Donate €${formattedEuro}${monthly ? ' / month' : ''} with iDEAL`,
              da: `پرداخت €${formattedEuro}${monthly ? ' / ماه' : ''} با iDEAL`,
            })}
          </span>
          <ExternalLink size={17} aria-hidden="true" />
        </a>

        <div className="heart-card__alt-row">
          <a
            href={stripeTarget}
            target="_blank"
            rel="noopener noreferrer"
            className="heart-card__alt-btn"
          >
            iDEAL / Kaart
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a
            href={PAYMENT_LINKS.paypal}
            target="_blank"
            rel="noopener noreferrer"
            className="heart-card__alt-btn"
          >
            PayPal
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Trust Footer */}
      <div className="heart-card__footer">
        <ShieldCheck size={18} className="heart-card__footer-icon" aria-hidden="true" />
        <p className="heart-card__footer-text">
          {t({
            nl: `Alle hulp wordt rechtstreeks uitgevoerd met lokale partner KESO. Erkende ANBI-stichting (RSIN ${ORGANIZATION.rsin}).`,
            en: `All aid is delivered directly with local partner KESO. Recognized ANBI charity (RSIN ${ORGANIZATION.rsin}).`,
            da: `تمام کمک‌ها مستقیماً با همکار محلی KESO اجرا می‌شود. بنیاد رسمی ANBI (شماره ${ORGANIZATION.rsin}).`,
          })}
        </p>
      </div>

      {/* WhatsApp Share */}
      <div className="heart-card__share-row">
        <a
          href={`https://wa.me/?text=${encodeURIComponent(
            t({
              nl: 'Ik steun Stichting Kefalat (erkende ANBI) voor directe voedselhulp en weeskinderen in Afghanistan. Kijk mee op https://www.kefalatfoundation.com/',
              en: 'I support Stichting Kefalat (recognized ANBI) for direct food aid and orphans in Afghanistan. Learn more at https://www.kefalatfoundation.com/',
              da: 'من از بنیاد رسمی کفالت (ANBI) برای کمک مستقیم به خانواده‌ها و یتیمان افغانستان حمایت می‌کنم: https://www.kefalatfoundation.com/',
            }),
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="heart-card__share-btn"
        >
          <IconWhatsAppShare size={18} />
          <span>
            {t({
              nl: 'Deel deze actie via WhatsApp',
              en: 'Share via WhatsApp',
              da: 'اشتراک‌گذاری در واتساپ',
            })}
          </span>
        </a>
      </div>
    </div>
  );
}

export default HeartDonationCard;
