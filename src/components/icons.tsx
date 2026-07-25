import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// ─── Navigation ───────────────────────────────────────────────
export const IconHome = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 11.5c0-.6.3-1.2.8-1.6l6-4.6c.7-.6 1.7-.6 2.4 0l6 4.6c.5.4.8 1 .8 1.6V19a2 2 0 0 1-2 2h-3v-6h-6v6H6a2 2 0 0 1-2-2v-7.5Z" />
  </svg>
);
export const IconExplore = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m14.5 9.5-1.8 4-3.2 1.5 1.8-4 3.2-1.5Z" />
  </svg>
);
export const IconSearch = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4-4" />
  </svg>
);
export const IconProfile = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c1.2-3.5 4-5.5 7-5.5s5.8 2 7 5.5" />
  </svg>
);
export const IconSettings = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 3v2M12 19v2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M3 12h2M19 12h2M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" />
  </svg>
);
export const IconFavorites = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
  </svg>
);
export const IconNotifications = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
);
export const IconProgress = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
  </svg>
);
export const IconCalendar = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="4" width="18" height="18" rx="3" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

// ─── Yoga ─────────────────────────────────────────────────────
export const IconLotus = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 18c-2 0-4-.8-5.5-2.2C5 14.4 4 12.4 4 11c1.5 0 3 .8 4 2" />
    <path d="M12 18c2 0 4-.8 5.5-2.2C19 14.4 20 12.4 20 11c-1.5 0-3 .8-4 2" />
    <path d="M12 18c-1.4-1-2.3-2.7-2.3-4.5S10.6 10 12 9c1.4 1 2.3 2.7 2.3 4.5S13.4 17 12 18Z" />
    <path d="M4 18h16" />
  </svg>
);
export const IconMeditation = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="6.5" r="2.5" />
    <path d="M6 19c1-2.5 3-3.5 6-3.5s5 1 6 3.5" />
    <path d="M6 19c-.7-1.3-1-2.5-1-3.5 0-1.5 1-2.5 2-2.5" />
    <path d="M18 19c.7-1.3 1-2.5 1-3.5 0-1.5-1-2.5-2-2.5" />
  </svg>
);
export const IconBreath = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <circle cx="12" cy="12" r="8" strokeDasharray="2 3" />
  </svg>
);
export const IconBalance = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 4v16" />
    <path d="M4 10c2-2 4-2 8-2s6 0 8 2" />
    <path d="M6 14c1-1.5 2-2 4-2M18 14c-1-1.5-2-2-4-2" />
  </svg>
);
export const IconFlexibility = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 16c2-6 6-8 8-8s6 2 8 8" />
    <circle cx="4" cy="16" r="1.5" />
    <circle cx="20" cy="16" r="1.5" />
  </svg>
);
export const IconStrength = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M6 9v6M18 9v6M3 11v2M21 11v2M6 12h12" />
  </svg>
);
export const IconRelax = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 14c2 1.5 4 2 8 2s6-.5 8-2" />
    <path d="M6 10c1.5 1 3 1.5 6 1.5s4.5-.5 6-1.5" />
  </svg>
);
export const IconSunSalutation = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 3v2M12 19v2M4.9 4.9l1.5 1.5M17.6 17.6l1.5 1.5M3 12h2M19 12h2M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5" />
  </svg>
);
export const IconMat = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="6" width="18" height="12" rx="2" />
    <path d="M7 6v12M17 6v12" />
  </svg>
);
export const IconTimer = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="13" r="7" />
    <path d="M12 9v4l2.5 2M9 3h6" />
  </svg>
);
export const IconPose = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v5M8 12h8M9 12l-2 8M15 12l2 8" />
  </svg>
);

// ─── Nature ───────────────────────────────────────────────────
export const IconLeaf = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 19c0-8 6-14 14-14 0 8-6 14-14 14Z" />
    <path d="M5 19 12 12" />
  </svg>
);
export const IconTree = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 4c-2 2-4 4-4 7 0 2 1 3.5 2.5 4H8c-1.5 0-2.5-1-2.5-2.5S7 10 8.5 10c.7 0 1.3.2 1.8.5" />
    <path d="M12 4c2 2 4 4 4 7 0 2-1 3.5-2.5 4H16c1.5 0 2.5-1 2.5-2.5S17 10 15.5 10c-.7 0-1.3.2-1.8.5" />
    <path d="M12 15v6M10 21h4" />
  </svg>
);
export const IconMountain = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m3 19 6-10 3 5 3-4 6 9H3Z" />
    <path d="m9 9 1-1.5" />
  </svg>
);
export const IconMoon = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5Z" />
  </svg>
);
export const IconSun = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v1.5M12 19.5V21M4.9 4.9l1.1 1.1M18 18l1.1 1.1M3 12h1.5M19.5 12H21M4.9 19.1 6 18M18 6l1.1-1.1" />
  </svg>
);
export const IconWater = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11Z" />
  </svg>
);
export const IconFire = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 3c1 3 4 5 4 9a4 4 0 0 1-8 0c0-1.5.5-2.5 1.5-3.5C10.5 6.5 12 5 12 3Z" />
  </svg>
);
export const IconEarth = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12c3 0 5-2 8.5-2s5.5 2 8.5 2" />
    <path d="M12 3.5c-2 3-2 5-2 8.5s0 5.5 2 8.5" />
  </svg>
);
export const IconWind = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 9h10a2.5 2.5 0 1 0-2.5-2.5" />
    <path d="M4 14h14a2.5 2.5 0 1 1-2.5 2.5" />
    <path d="M4 12h6" />
  </svg>
);
export const IconFlower = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="2" />
    <path d="M12 3a3 3 0 0 1 0 6M12 15a3 3 0 0 1 0 6M3 12a3 3 0 0 1 6 0M15 12a3 3 0 0 1 6 0" />
  </svg>
);
export const IconSeed = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 4c3 3 5 6 5 9a5 5 0 0 1-10 0c0-3 2-6 5-9Z" />
    <path d="M12 20v-8" />
  </svg>
);

// ─── Wellness ─────────────────────────────────────────────────
export const IconSleep = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9 5h4l-4 6h4M15 13h3l-3 5h3" />
  </svg>
);
export const IconEnergy = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m13 3-8 11h6l-2 7 8-11h-6l2-7Z" />
  </svg>
);
export const IconMood = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9 10.5v.01M15 10.5v.01M8.5 14c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8" />
  </svg>
);
export const IconJournal = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M5 4h11a2 2 0 0 1 2 2v14l-3-2-3 2-3-2-3 2V6a2 2 0 0 1 0 0" />
    <path d="M8 9h7M8 12h5" />
  </svg>
);
export const IconCalm = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M4 10c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 4 0" />
    <path d="M4 15c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 4 0" />
  </svg>
);
export const IconFocus = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);
export const IconGrowth = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 20V8" />
    <path d="M12 12c-2-2-4-2-6-1 0 3 2 5 6 5" />
    <path d="M12 9c1.5-2 3-3 5-2.5 0 3-2 4.5-5 4.5" />
    <path d="M8 20h8" />
  </svg>
);
export const IconHealing = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
    <path d="M10 11h4M12 9v4" />
  </svg>
);
export const IconPlus = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const IconPlay = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M8 5.5v13l11-6.5-11-6.5Z" />
  </svg>
);

// ─── UI & Actions (Added) ──────────────────────────────────────────────
export const IconCheck = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m5 12 5 5L20 7" />
  </svg>
);
export const IconX = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
);
export const IconArrowLeft = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m15 18-6-6 6-6" />
  </svg>
);
export const IconChevronRight = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="m9 18 6-6-6-6" />
  </svg>
);
export const IconMapPin = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2" />
  </svg>
);
export const IconPhone = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);
export const IconShare = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
  </svg>
);
export const IconGlobe = (p: IconProps) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
    <path d="M2 12h20" />
  </svg>
);
export const IconFilter = (p: IconProps) => (
  <svg {...base} {...p}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);
export const IconLogOut = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);
export const IconStar = (p: IconProps) => (
  <svg {...base} {...p}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);
export const IconQrCode = (p: IconProps) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="7" height="7" />
    <rect x="14" y="3" width="7" height="7" />
    <rect x="3" y="14" width="7" height="7" />
    <path d="M14 14h3v3h-3zM17 17h4v4h-4zM14 19h3v2h-3z" />
  </svg>
);
export const IconEye = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
export const IconEyeOff = (p: IconProps) => (
  <svg {...base} {...p}>
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61M2 2l20 20" />
  </svg>
);
export const IconGoogle = (p: IconProps) => (
  <svg viewBox="0 0 24 24" className={p.className || 'w-5 h-5'}>
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29A11.97 11.97 0 0 0 0 12c0 1.92.45 3.74 1.29 5.39l3.99-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"
    />
  </svg>
);
export const IconApple = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={p.className || 'w-5 h-5'}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.09c.68-.83 1.14-1.99.1-3.14-.99.04-2.19.66-2.88 1.47-.62.72-1.16 1.89-1.01 3.02 1.11.09 2.24-.54 2.79-1.35z" />
  </svg>
);

// ─── Chakras ──────────────────────────────────────────────────
const chakraBase = {
  ...base,
  strokeWidth: 1.25,
};

export const ChakraRoot = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M12 8.5 8.5 5M12 8.5 15.5 5M12 15.5 8.5 19M12 15.5 15.5 19" />
  </svg>
);
export const ChakraSacral = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 3a5 5 0 0 1 5 5M12 3a5 5 0 0 0-5 5M12 21a5 5 0 0 1-5-5M12 21a5 5 0 0 0 5-5M3 12a5 5 0 0 1 5-5M21 12a5 5 0 0 0-5-5" />
  </svg>
);
export const ChakraSolar = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
    <circle cx="12" cy="12" r="8.5" strokeDasharray="1 2" />
  </svg>
);
export const ChakraHeart = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <path d="M12 4 4 12l8 8 8-8-8-8Z" />
    <path d="M12 8 8 12l4 4 4-4-4-4Z" />
  </svg>
);
export const ChakraThroat = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 3c3 2 5 5 5 9M12 3c-3 2-5 5-5 9M12 21c3-2 5-5 5-9M12 21c-3-2-5-5-5-9" />
  </svg>
);
export const ChakraThirdEye = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <path d="M3 12c3-5 6-7 9-7s6 2 9 7c-3 5-6 7-9 7s-6-2-9-7Z" />
    <circle cx="12" cy="12" r="2.5" />
  </svg>
);
export const ChakraCrown = (p: IconProps) => (
  <svg {...chakraBase} {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 3v6M8.5 4l1.5 5M15.5 4 14 9M4 8l4 3M20 8l-4 3M6 14l3-1M18 14l-3-1" />
  </svg>
);

// ─── Aliases ──────────────────────────────────────────────────
export {
  IconHome as HomeIcon,
  IconSearch as SearchIcon,
  IconProfile as UserIcon,
  IconSettings as SettingsIcon,
  IconFavorites as HeartIcon,
  IconNotifications as BellIcon,
  IconLotus as LotusIcon,
  IconMoon as MoonIcon,
  IconSun as SunIcon,
  IconCalendar as CalendarIcon,
  IconCheck as CheckIcon,
  IconX as XIcon,
  IconArrowLeft as ArrowLeftIcon,
  IconMapPin as MapPinIcon,
  IconPhone as PhoneIcon,
  IconShare as ShareIcon,
  IconGlobe as GlobeIcon,
  IconFilter as FilterIcon,
  IconLogOut as LogOutIcon,
  IconStar as StarIcon,
  IconQrCode as QrCodeIcon,
  IconChevronRight as ChevronRightIcon,
  IconEye as EyeIcon,
  IconEyeOff as EyeOffIcon,
  IconGoogle as GoogleIcon,
  IconApple as AppleIcon,
};