export interface KefalatLogoProps {
  size?: number;
  className?: string;
}

/**
 * Officieel geüpscaled embleem van Stichting Kefalat (Kafalat Educational and Social Organization).
 * Geplaatst in een strakke witte cirkel zodat het zowel op de donkere hero als op lichte pagina's
 * haarscherp en goed leesbaar blijft.
 */
export function KefalatLogo({ size = 44, className = '' }: KefalatLogoProps) {
  return (
    <img
      src="/brand/kefalat-logo-256.webp"
      srcSet="/brand/kefalat-logo-256.webp 1x, /brand/kefalat-logo-upscaled.webp 2x"
      alt=""
      width={size}
      height={size}
      decoding="async"
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: '#ffffff',
        objectFit: 'contain',
        padding: '2px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.14)',
        display: 'block',
        flexShrink: 0,
      }}
      aria-hidden="true"
    />
  );
}

export default KefalatLogo;
