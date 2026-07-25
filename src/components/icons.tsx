import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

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

// ─── Chakras ──────────────────────────────────────────────────
// Modern reinterpretations — geometric petal-rings, not traditional.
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