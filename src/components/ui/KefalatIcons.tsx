export interface IconProps {
  size?: number;
  className?: string;
}

/** Custom Voedselhulp (Food parcel & wheat) icon */
export function IconFoodAid({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="13" width="24" height="14" rx="3.5" fill="var(--color-primary-light)" stroke="var(--color-primary)" strokeWidth="1.8" />
      <path d="M4 17.5H28" stroke="var(--color-primary)" strokeWidth="1.6" />
      <path d="M16 13V27" stroke="var(--color-primary)" strokeWidth="1.6" />
      <path d="M16 13C16 9.5 13.5 6.5 10.5 6.5C10.5 9.8 12.8 13 16 13Z" fill="var(--color-primary)" />
      <path d="M16 13C16 9.5 18.5 6.5 21.5 6.5C21.5 9.8 19.2 13 16 13Z" fill="var(--color-primary)" fillOpacity="0.65" />
    </svg>
  );
}

/** Custom Hygiëne (Clean water drop & sparkle) icon */
export function IconHygiene({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4.5C16 4.5 8 13.2 8 19C8 23.4 11.6 27 16 27C20.4 27 24 23.4 24 19C24 13.2 16 4.5 16 4.5Z"
        fill="var(--color-primary-light)"
        stroke="var(--color-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12.5 19.5C12.5 21.4 14 23 16 23" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M24.5 7.5V11.5M22.5 9.5H26.5" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Custom Weeskind (Cradled child care) icon */
export function IconOrphanCare({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="10" r="4" fill="var(--color-primary-light)" stroke="var(--color-primary)" strokeWidth="1.8" />
      <path d="M9.5 22.5C9.5 18.4 12.4 16 16 16C19.6 16 22.5 18.4 22.5 22.5" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M5.5 21.5C7.2 25.5 11.2 27.5 16 27.5C20.8 27.5 24.8 25.5 26.5 21.5"
        stroke="var(--color-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Custom Gezin / Alleenstaande moeder (Home with heart) icon */
export function IconFamilyHome({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.5 14.5L16 6L26.5 14.5V25.5C26.5 26.3 25.8 27 25 27H7C6.2 27 5.5 26.3 5.5 25.5V14.5Z"
        fill="var(--color-primary-light)"
        stroke="var(--color-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 22.2C16 22.2 12 19.6 12 16.9C12 15.5 13.1 14.5 14.4 14.5C15.2 14.5 15.8 14.9 16 15.5C16.2 14.9 16.8 14.5 17.6 14.5C18.9 14.5 20 15.5 20 16.9C20 19.6 16 22.2 16 22.2Z"
        fill="var(--color-primary)"
      />
    </svg>
  );
}

/** Custom ANBI / Transparantie (Verified shield) icon */
export function IconAnbiShield({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4.5L25.5 8.5V15.8C25.5 21.8 21.4 25.8 16 27.5C10.6 25.8 6.5 21.8 6.5 15.8V8.5L16 4.5Z"
        fill="var(--color-primary-light)"
        stroke="var(--color-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12 16.2L14.8 19L20.5 13.2" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Custom Directe Hulp / KESO (Connected hands / direct link) icon */
export function IconDirectAid({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="var(--color-primary-light)" stroke="var(--color-primary)" strokeWidth="1.8" />
      <path d="M10.5 16.5C12.2 19.2 14.2 20.5 16 20.5C17.8 20.5 19.8 19.2 21.5 16.5" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12.5" cy="12.5" r="1.8" fill="var(--color-primary)" />
      <circle cx="19.5" cy="12.5" r="1.8" fill="var(--color-primary)" />
    </svg>
  );
}

/** Custom KvK / Official Registration document icon */
export function IconKvkBadge({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="4.5" width="20" height="23" rx="3.5" fill="var(--color-primary-light)" stroke="var(--color-primary)" strokeWidth="1.8" />
      <path d="M10.5 11H21.5M10.5 15.5H21.5M10.5 20H16.5" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="21" cy="21" r="2.2" fill="var(--color-primary)" />
    </svg>
  );
}

/** Custom 100% Onbezoldigd bestuur / Volunteer heart-badge icon */
export function IconZeroSalary({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="var(--color-primary-light)" stroke="var(--color-primary)" strokeWidth="1.8" />
      <path
        d="M16 21.5C16 21.5 10.5 18.2 10.5 14.4C10.5 12.6 11.9 11.2 13.6 11.2C14.7 11.2 15.5 11.8 16 12.6C16.5 11.8 17.3 11.2 18.4 11.2C20.1 11.2 21.5 12.6 21.5 14.4C21.5 18.2 16 21.5 16 21.5Z"
        fill="var(--color-primary)"
      />
    </svg>
  );
}

/** Custom ANBI Belastingvoordeel (Tax deduction receipt) icon */
export function IconTaxBenefit({ size = 24, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M7 6.5C7 5.4 7.9 4.5 9 4.5H23C24.1 4.5 25 5.4 25 6.5V26.5L21.5 24.2L18.5 26.5L16 24.2L13.5 26.5L10.5 24.2L7 26.5V6.5Z"
        fill="var(--color-primary-light)"
        stroke="var(--color-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M12.5 18.5L19.5 11.5" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="13" cy="12" r="1.4" fill="var(--color-primary)" />
      <circle cx="19" cy="18" r="1.4" fill="var(--color-primary)" />
    </svg>
  );
}

/** Custom Direct Flow / Stepper icon */
export function IconStepsFlow({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="7.5" cy="16" r="3.5" fill="var(--color-primary)" />
      <circle cx="16" cy="16" r="3.5" fill="var(--color-primary-light)" stroke="var(--color-primary)" strokeWidth="1.8" />
      <circle cx="24.5" cy="16" r="3.5" fill="var(--color-primary)" />
      <path d="M11 16H12.5M19.5 16H21" stroke="var(--color-primary)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/** Custom Noodhulp / Emergency relief beacon icon */
export function IconEmergencyRelief({ size = 28, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 5L27 24.5H5L16 5Z"
        fill="var(--color-primary-light)"
        stroke="var(--color-primary)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M16 12.5V18" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="21.2" r="1.2" fill="var(--color-primary)" />
    </svg>
  );
}

/** Custom WhatsApp / Community share icon */
export function IconWhatsAppShare({ size = 20, className = '' }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 3C7.03 3 3 6.86 3 11.62C3 13.38 3.55 15.02 4.5 16.38L3.4 20.6L7.82 19.52C9.08 20.22 10.5 20.6 12 20.6C16.97 20.6 21 16.74 21 11.98C21 7.22 16.97 3 12 3Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.4 9.2C9.2 8.8 8.9 8.8 8.6 8.8C8.3 8.8 7.9 9.1 7.9 9.7C7.9 10.3 8.3 11.4 9.5 12.6C10.7 13.8 12.1 14.4 13.1 14.6C13.8 14.7 14.5 14.4 14.8 13.9C15.1 13.4 15.1 13 14.9 12.9L13.7 12.3C13.5 12.2 13.3 12.3 13.1 12.5L12.6 13.1C12.4 13.3 12.2 13.3 11.9 13.1C11.4 12.9 10.7 12.3 10.2 11.5C10.1 11.3 10.1 11.1 10.3 10.9L10.7 10.4C10.8 10.2 10.8 10 10.7 9.8L10.1 8.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
