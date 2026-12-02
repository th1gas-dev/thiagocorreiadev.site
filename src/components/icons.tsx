import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

type P = SVGProps<SVGSVGElement> & { size?: number };

export const Arrow = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <path d="M5 12h14M13 5l7 7-7 7" />
  </svg>
);
export const Sun = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const Moon = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);
export const Menu = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2.2} {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);
export const Close = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2.2} {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Chat = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-5A8 8 0 1 1 21 12Z" />
  </svg>
);
export const Check = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2.4} {...base} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const Lock = ({ size = 11, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2.4} {...base} {...p}>
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
export const Building = ({ size = 26, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={1.8} {...base} {...p}>
    <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
  </svg>
);
export const Target = ({ size = 26, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={1.8} {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" />
  </svg>
);
export const Cart = ({ size = 26, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={1.8} {...base} {...p}>
    <path d="M3 4h2.5l2.2 11h10.8L21 8H7" />
    <circle cx="9.5" cy="19.5" r="1.5" />
    <circle cx="17" cy="19.5" r="1.5" />
  </svg>
);
export const Flow = ({ size = 26, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={1.8} {...base} {...p}>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="18" cy="18" r="2.5" />
    <path d="M8.5 6H14a4 4 0 0 1 4 4v5.5M6 8.5V18h9.5" />
  </svg>
);
export const Bolt = ({ size = 28, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
  </svg>
);
export const Pin = ({ size = 14, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const Camera = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.5 6.5h.01" />
  </svg>
);
export const Mail = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
export const Corner = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} strokeWidth={2} {...base} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
export const Quote = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="var(--accent)" aria-hidden>
    <path d="M4 18v-5.5C4 8.4 6.2 6 10 5.5V8c-2 .5-3 1.9-3 4h3v6H4Zm10 0v-5.5c0-4.1 2.2-6.5 6-7V8c-2 .5-3 1.9-3 4h3v6h-6Z" />
  </svg>
);

/** Símbolo da marca: anel laranja, "T" e bolinha verde de online. */
export const LogoMark = ({ size = 36, className }: { size?: number; className?: string }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden>
    <circle cx="24" cy="24" r="19.5" fill="none" stroke="var(--accent)" strokeWidth="4.5" />
    <path
      d="M16.5 17h15M24 17v11.5a4.5 4.5 0 0 0 4.5 4.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="38.5" cy="38.5" r="5.6" fill="#22C55E" stroke="var(--bg)" strokeWidth="3" />
  </svg>
);
