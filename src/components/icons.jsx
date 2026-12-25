// ============================================================
//  SET DE ÍCONES SVG (estilo do app de referência) — zero dependência
// ============================================================

function Svg({ size = 22, strokeWidth = 1.9, children, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconHome = (p) => (
  <Svg {...p}>
    <path d="M4 11.5 12 4l8 7.5" />
    <path d="M6 10.5V20h12v-9.5" />
  </Svg>
);

export const IconHomeFilled = ({ size = 22, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M12 3.2 3.5 11h2.2v8.6c0 .5.4.9.9.9h3.2v-5.2c0-.4.3-.7.7-.7h3c.4 0 .7.3.7.7v5.2h3.2c.5 0 .9-.4.9-.9V11h2.2z" />
  </svg>
);

export const IconCompass = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M14.8 9.2l-1.6 4.4-4.4 1.6 1.6-4.4z" />
  </Svg>
);

export const IconBell = (p) => (
  <Svg {...p}>
    <path d="M18 15.5V11a6 6 0 0 0-12 0v4.5L4.5 18h15z" />
    <path d="M10 21h4" />
  </Svg>
);

export const IconMail = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="6" width="17" height="12.5" rx="2.5" />
    <path d="m4.5 8 7.5 5.5L19.5 8" />
  </Svg>
);

export const IconBookmark = (p) => (
  <Svg {...p}>
    <path d="M7 4h10c.6 0 1 .4 1 1v15l-6-3.5L6 20V5c0-.6.4-1 1-1z" />
  </Svg>
);

export const IconGear = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.8v2.4M12 18.8v2.4M4.6 7.4l2 1.2M17.4 15.4l2 1.2M4.6 16.6l2-1.2M17.4 8.6l2-1.2" />
  </Svg>
);

export const IconMoon = (p) => (
  <Svg {...p}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
  </Svg>
);

export const IconLock = (p) => (
  <Svg {...p}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V7.8a4 4 0 0 1 8 0v2.7" />
    <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
  </Svg>
);

export const IconPlay = ({ size = 20, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M8 5.2v13.6L19.5 12z" />
  </svg>
);

export const IconHeart = ({ filled = false, size = 18, ...rest }) =>
  filled ? (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
      <path d="M12 20.4S3.6 15.6 3.6 9.9A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8.4 2.3c0 5.7-8.4 10.5-8.4 10.5z" />
    </svg>
  ) : (
    <Svg size={size} strokeWidth={1.8} {...rest}>
      <path d="M12 20.2S4 15.5 4 10A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 20 10c0 5.5-8 10.2-8 10.2z" />
    </Svg>
  );

export const IconComment = (p) => (
  <Svg {...p}>
    <path d="M20 12a7.5 7.5 0 0 1-11 6.6L4.5 20l1.3-4A7.5 7.5 0 1 1 20 12z" />
  </Svg>
);

export const IconKebab = ({ size = 18, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
    <circle cx="12" cy="5" r="1.6" />
    <circle cx="12" cy="12" r="1.6" />
    <circle cx="12" cy="19" r="1.6" />
  </svg>
);

export const IconDots = ({ size = 20, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...rest}>
    <circle cx="5" cy="12" r="1.7" />
    <circle cx="12" cy="12" r="1.7" />
    <circle cx="19" cy="12" r="1.7" />
  </svg>
);

export const IconChevronLeft = (p) => (
  <Svg {...p}>
    <path d="M15 18l-6-6 6-6" />
  </Svg>
);

export const IconX = (p) => (
  <Svg {...p}>
    <path d="M18 6L6 18M6 6l12 12" />
  </Svg>
);

export const IconCheck = (p) => (
  <Svg {...p}>
    <path d="M4.5 12.5l5 5 10-11" />
  </Svg>
);

export const IconCard = (p) => (
  <Svg {...p}>
    <rect x="3" y="6" width="18" height="13" rx="2.5" />
    <path d="M3 10.5h18" />
    <path d="M7 15h4" />
  </Svg>
);

export const IconUser = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20c1.2-3.4 4-5 7-5s5.8 1.6 7 5" />
  </Svg>
);

export const IconLogout = (p) => (
  <Svg {...p}>
    <path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H15" />
    <path d="M10 8l-4 4 4 4" />
    <path d="M6 12h9" />
  </Svg>
);

export const IconCamera = (p) => (
  <Svg {...p}>
    <path d="M4 8.5h3L8.5 6h7L17 8.5h3a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5z" />
    <circle cx="12" cy="13.5" r="3.2" />
  </Svg>
);

export const IconGrid = (p) => (
  <Svg {...p}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </Svg>
);

export const IconPlus = (p) => (
  <Svg {...p}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

// Selo de verificado (estrela azul com check) — como na referência
export const IconBadge = ({ size = 16, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...rest}>
    <path
      d="M12 1.8l2.4 2.2 3.2-.4 1 3.1 2.9 1.5-1.2 3 1.2 3-2.9 1.5-1 3.1-3.2-.4L12 22.2 9.6 20l-3.2.4-1-3.1L2.5 15.8l1.2-3-1.2-3 2.9-1.5 1-3.1 3.2.4z"
      fill="#00aff0"
    />
    <path d="M8.2 12.2l2.5 2.5 5-5.4" stroke="#fff" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconSparkle = ({ size = 20, ...rest }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...rest}>
    <defs>
      <linearGradient id="brand-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#00aff0" />
        <stop offset="1" stopColor="#38bdf8" />
      </linearGradient>
    </defs>
    <path d="M12 2l2.2 6.1L20 10l-5.8 1.9L12 18l-2.2-6.1L4 10l5.8-1.9z" fill="url(#brand-grad)" />
  </svg>
);
