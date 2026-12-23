import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const montserrat = loadMontserrat("normal", {
  weights: ["700", "800", "900"],
  subsets: ["latin"],
});

const inter = loadInter("normal", {
  weights: ["500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export const FONTS = {
  heading: montserrat.fontFamily,
  body: inter.fontFamily,
} as const;

export const COLORS = {
  bg: "#0B0F0E",
  bgCard: "rgba(11, 15, 14, 0.88)",
  grid: "#1A2622",
  accent: "#A3FF12",
  accentSoft: "rgba(163, 255, 18, 0.16)",
  accentBorder: "rgba(163, 255, 18, 0.55)",
  accentGlow: "0 0 28px rgba(163, 255, 18, 0.45)",
  alert: "#FF3B30",
  alertSoft: "rgba(255, 59, 48, 0.16)",
  alertBorder: "rgba(255, 59, 48, 0.55)",
  alertGlow: "0 0 28px rgba(255, 59, 48, 0.5)",
  text: "#FFFFFF",
  muted: "#9FB3AA",
} as const;

export const SPRING_CONFIG = {
  damping: 14,
  stiffness: 120,
} as const;
