import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily: INTER_FONT } = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: JAKARTA_FONT } = loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const { fontFamily: SERIF_FONT } = loadNewsreader("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: MONO_FONT } = loadJetBrainsMono("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin"],
});

export const REEL_WIDTH = 1080;
export const REEL_HEIGHT = 1920;
export const REEL_FPS = 30;

export const REEL_4K_WIDTH = 2160;
export const REEL_4K_HEIGHT = 3840;

export const SAFE_ZONE = {
  top: 170,
  bottom: 240,
  horizontal: 60,
  // Positioned comfortably in the upper-middle zone right above the visual stage
  captionTop: 335,
  captionWidth: 960,
} as const;

export const SAFE_ZONE_4K = {
  top: 340,
  bottom: 480,
  horizontal: 120,
  captionTop: 670,
  captionWidth: 1920,
} as const;

export const COLORS = {
  // Hook (dark) preset
  darkBg: "#111111",
  darkSurface: "#1B1B1E",
  darkBorder: "#2E2E34",
  darkTextPrimary: "#FFFFFF",
  darkTextMuted: "#686870",

  // Pure pitch-black 4K dark-mode preset
  pureBlack: "#000000",
  pureBlackSurface: "#0D0D11",
  pureBlackCard: "#121218",
  pureBlackBorder: "#272732",
  pureBlackTextMuted: "#6B6B76",
  pureBlackTextSecondary: "#A1A1AA",

  // Main explainer (light editorial paper + subtle grid)
  lightBg: "#F3F0E8",
  lightSurface: "#FFFFFF",
  lightPaper: "#FAF8F2",
  lightBorder: "#E4DFD3",
  lightTextPrimary: "#111111",
  lightTextSecondary: "#626268",
  lightTextMuted: "#AEACA5",

  // Apple + Editorial accents
  blue: "#007AFF",
  green: "#22A947",
  amber: "#D99B1E",
  gold: "#E5A91A",
  red: "#D92D20",
  purple: "#AF52DE",
  teal: "#0EA5E9",
} as const;
