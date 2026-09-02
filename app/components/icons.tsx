/* Lightweight inline icons (approximations while Figma assets are rate-limited). */

export function ShieldCheck({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8.4 7.5 10 4.3-1.6 7.5-5.4 7.5-10v-6L12 2.5Z"
        fill="currentColor"
      />
      <path
        d="m8.5 12 2.5 2.5 4.5-4.8"
        stroke="#151515"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Telegram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M21.5 4.3 2.9 11.4c-.9.35-.9 1.3.03 1.6l4.7 1.5 1.8 5.6c.2.6.5.7 1 .4l2.7-2 4.6 3.4c.5.4 1.2.2 1.4-.5l3.3-15.7c.2-.9-.5-1.4-1.3-1.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Иконки для секций, собранных по презентации продукта. Все — line-art
   в одной сетке 24x24, цвет наследуется от родителя (currentColor). */

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function IconPhone({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" {...S} />
      <path d="M10.5 5.5h3" {...S} />
      <circle cx="12" cy="18" r="1" {...S} />
    </svg>
  );
}

export function IconWaiter({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.5 9.5h17L12 20.5 3.5 9.5Z" {...S} />
      <path d="M12 9.5V4" {...S} />
      <circle cx="12" cy="3" r="1.3" {...S} />
    </svg>
  );
}

export function IconMegaphone({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M4 10v4a1.5 1.5 0 0 0 1.5 1.5H7l1 5h2l-1-5 10 3.5V5.5L9 9H5.5A1.5 1.5 0 0 0 4 10.5Z" {...S} />
    </svg>
  );
}

export function IconHeart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 20s-7.5-4.4-7.5-9.2A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 7.5 2.8C19.5 15.6 12 20 12 20Z" {...S} />
    </svg>
  );
}

export function IconTag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M4 11.5V4.5h7l9 9-7 7-9-9Z" {...S} />
      <circle cx="8" cy="8" r="1.4" {...S} />
    </svg>
  );
}

export function IconBasket({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3.5 9h17l-1.6 10.5H5.1L3.5 9Z" {...S} />
      <path d="M8.5 9 11 3.5M15.5 9 13 3.5" {...S} />
    </svg>
  );
}

export function IconSparkles({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3.5 13.6 9 19 10.5 13.6 12 12 17.5 10.4 12 5 10.5 10.4 9 12 3.5Z" {...S} />
      <path d="M18 16.5 18.7 19 21 19.7 18.7 20.5 18 23l-.7-2.5L15 19.7l2.3-.7L18 16.5Z" {...S} />
    </svg>
  );
}

export function IconUser({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="3.6" {...S} />
      <path d="M4.5 20c.8-3.7 3.8-5.6 7.5-5.6s6.7 1.9 7.5 5.6" {...S} />
    </svg>
  );
}

export function IconChart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M4 19.5h16" {...S} />
      <path d="M7 16V11M12 16V6.5M17 16v-6" {...S} />
    </svg>
  );
}

export function IconTarget({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" {...S} />
      <circle cx="12" cy="12" r="3.5" {...S} />
      <circle cx="12" cy="12" r="0.8" {...S} />
    </svg>
  );
}

export function IconSliders({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M4 7h10M18 7h2M4 12h4M12 12h8M4 17h10M18 17h2" {...S} />
      <circle cx="16" cy="7" r="1.8" {...S} />
      <circle cx="10" cy="12" r="1.8" {...S} />
      <circle cx="16" cy="17" r="1.8" {...S} />
    </svg>
  );
}

export function IconEyeOff({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M4 12s3.2-5.5 8-5.5c1.5 0 2.8.5 3.9 1.2M20 12s-3.2 5.5-8 5.5c-1.4 0-2.7-.4-3.8-1.1" {...S} />
      <path d="M4 4l16 16" {...S} />
    </svg>
  );
}

export function IconShield({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 3.5 19 6v6c0 4-2.9 7.2-7 8.5-4.1-1.3-7-4.5-7-8.5V6l7-2.5Z" {...S} />
      <path d="m9 12 2 2 4-4" {...S} />
    </svg>
  );
}

export function IconDatabase({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="2.8" {...S} />
      <path d="M5 6v12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6" {...S} />
      <path d="M5 12c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8" {...S} />
    </svg>
  );
}

export function IconMail({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" {...S} />
      <path d="m4 8 8 5 8-5" {...S} />
    </svg>
  );
}

export function IconLayout({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="16" rx="2.5" {...S} />
      <path d="M3.5 9.5h17M9.5 9.5V20" {...S} />
    </svg>
  );
}

export function IconPercent({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M6 18 18 6" {...S} />
      <circle cx="7.5" cy="7.5" r="2.4" {...S} />
      <circle cx="16.5" cy="16.5" r="2.4" {...S} />
    </svg>
  );
}

export function IconSegments({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="8" {...S} />
      <path d="M12 4v8l6 4" {...S} />
    </svg>
  );
}

export function IconDoor({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M6 3.5h9a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6V3.5Z" {...S} />
      <circle cx="12.6" cy="12" r="0.9" {...S} />
    </svg>
  );
}

export function IconCartPlus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 5h2l2.2 9.5h9.4L19 8H6" {...S} />
      <circle cx="9" cy="19" r="1.4" {...S} />
      <circle cx="16" cy="19" r="1.4" {...S} />
      <path d="M14 3.5v4M12 5.5h4" {...S} />
    </svg>
  );
}

export function IconHandCoin({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="14" cy="8" r="3.2" {...S} />
      <path d="M3.5 15.5c1.6-1.2 3.3-1.2 5 0l2.2 1.6h3.1c1 0 1.6 1.1 1 1.9l-1.6 2.1c-.4.5-1 .8-1.6.8H3.5" {...S} />
    </svg>
  );
}
