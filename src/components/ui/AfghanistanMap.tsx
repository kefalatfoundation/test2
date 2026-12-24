/**
 * Ultra-rustige gestippelde kaart van Afghanistan (halftone-stijl zoals RadiatingHope)
 * met subtiele kobaltblauwe markeringen voor Kabul en Baghlan.
 * Bewust licht gehouden zodat de tekst er altijd moeiteloos leesbaar boven staat.
 */
export function AfghanistanMap({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 560"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <pattern id="afghanistan-dots" x="0" y="0" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="2" fill="var(--color-text-1)" opacity="0.16" />
        </pattern>
      </defs>

      {/* Authentic simplified silhouette of Afghanistan (including Wakhan Corridor northeast) */}
      <path
        d="M126 372
           L118 320 L132 272 L124 226 L168 204 L218 198 L266 172 L322 150
           L372 132 L434 118 L488 122 L536 104 L574 88 L624 96 L678 82
           L728 74 L742 88 L698 112 L642 126 L598 144 L582 178 L556 218
           L534 252 L506 276 L496 318 L466 352 L442 392 L396 426 L354 446
           L296 458 L236 454 L182 444 L144 418 Z"
        fill="url(#afghanistan-dots)"
        stroke="var(--color-border)"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />

      {/* Baghlan pulsing cobalt marker */}
      <circle cx="486" cy="186" r="18" fill="var(--color-primary)" opacity="0.14" className="map-pulse" />
      <circle cx="486" cy="186" r="5" fill="var(--color-primary)" />

      {/* Kabul pulsing cobalt marker */}
      <circle cx="516" cy="238" r="22" fill="var(--color-primary)" opacity="0.18" className="map-pulse map-pulse--delay" />
      <circle cx="516" cy="238" r="6" fill="var(--color-primary)" />
    </svg>
  );
}

export default AfghanistanMap;
