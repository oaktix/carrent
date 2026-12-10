export const COLORS = {
  bone: "#efe7da",
  egyptian: "#1034a6",
  stoneBlue: "#0f1f44",
  scarlet: "#e0241a",
  indigoBlack: "#1034a6",
  crimson: "#e0241a",
  amber: "#e0241a",
  ink: "#0e1b3a",
  body: "#0e1b3a",
  bodyOnDark: "#f7f2ea",
  bodyMuted: "#4a5878",
  inkMuted80: "#1e2f56",
  inkMuted48: "#5c6b8c",
  surfaceBlack: "#0f1f44",
  surfaceTile1: "#0f1f44",
  surfaceTile2: "#172b59",
  surfaceTile3: "#0a1530",
  dividerSoft: "#e2d8c7",
  hairline: "#d4cab8",
  hairlineStrong: "#b8ad99",
  canvas: "#efe7da",
  canvasParchment: "#e5dccb",
  surfacePearl: "#f7f1e7",
  onPrimary: "#ffffff",
  onDark: "#ffffff",
  primaryFocus: "#c61c13",
} as const;

export const RADIUS = {
  none: "0px",
  xs: "5px",
  sm: "8px",
  md: "11px",
  lg: "18px",
  pill: "9999px",
  full: "9999px",
} as const;

export const SPACING = {
  xxs: "4px",
  xs: "8px",
  sm: "12px",
  md: "17px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
  section: "80px",
} as const;

export const TYPOGRAPHY = {
  heroDisplay: { size: "56px", weight: 700, lineHeight: 1.07, letterSpacing: "-0.02em" },
  displayLg: { size: "40px", weight: 600, lineHeight: 1.12, letterSpacing: "-0.015em" },
  displayMd: { size: "30px", weight: 600, lineHeight: 1.25, letterSpacing: "-0.015em" },
  lead: { size: "22px", weight: 400, lineHeight: 1.4, letterSpacing: "-0.01em" },
  body: { size: "16px", weight: 400, lineHeight: 1.5, letterSpacing: "-0.01em" },
  caption: { size: "14px", weight: 400, lineHeight: 1.43, letterSpacing: "-0.01em" },
  buttonUtility: { size: "14px", weight: 600, lineHeight: 1.29, letterSpacing: "-0.01em" },
  navLink: { size: "13px", weight: 500, lineHeight: 1.2, letterSpacing: "-0.005em" },
} as const;

export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  tablet: "834px",
  phone: "640px",
  smallPhone: "419px",
} as const;
