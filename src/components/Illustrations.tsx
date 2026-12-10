/**
 * Line illustrations for tool cards. Decorative only (aria-hidden).
 * Strokes use the shared tokens so they follow any palette changes.
 */

export function CompassIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true" focusable="false">
      <g fill="none" stroke="var(--color-sage)" strokeWidth="2.5">
        <circle cx="120" cy="120" r="104" />
        <circle cx="120" cy="120" r="70" />
        <path d="M120 0v240M0 120h240" strokeDasharray="9 7" />
      </g>
      <path d="M163 66 L131 132 L77 174 L109 108 Z" fill="var(--color-forest)" />
      <circle cx="120" cy="120" r="9" fill="var(--color-paper-raised)" />
    </svg>
  );
}

export function LetterIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 240" className={className} aria-hidden="true" focusable="false">
      <g transform="rotate(-6 140 120)">
        <rect
          x="20"
          y="22"
          width="246"
          height="200"
          rx="9"
          fill="var(--color-sand-paper)"
          stroke="var(--color-sand-edge)"
          strokeWidth="2.5"
        />
        <g stroke="var(--color-sand-edge)" strokeWidth="3.5" strokeLinecap="round">
          <path d="M72 58h138M72 84h138M72 110h138M72 136h138" />
        </g>
        {/* Warm taupe from the Here With You paper family. */}
        <path
          transform="translate(0 4)"
          d="M142 212c-4-4-30-20-30-38 0-10 8-17 16-17 6 0 11 3 14 8 3-5 8-8 14-8 8 0 16 7 16 17 0 18-26 34-30 38z"
          fill="#8f7e69"
        />
      </g>
    </svg>
  );
}
