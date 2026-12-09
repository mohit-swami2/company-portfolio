import { PortfolioPage } from "@/features/portfolio/PortfolioPage";

const VALID_THEMES = new Set([
  "purpleCyan",
  "emeraldTeal",
  "sunsetOrange",
  "blueIndigo",
  "rosePink",
  "amberGold",
  "oceanSky",
  "limeMint",
  "violetMagenta",
  "crimsonCoral",
  "forestAqua",
  "slateNeon",
  "royalGold",
  "midnightCyan",
  "lavaGlow",
  "mintBerry",
  "copperTeal",
  "neonLime",
  "arcticBlue",
  "plumWine",
  "peachFuzz",
  "cyberPurple",
  "obsidianAmber",
  "skyLavender",
  "rubySun",
  "pineGold",
  "indigoMint",
  "aquaRose",
  "steelBlue",
  "mangoFire",
  "glacierGreen",
  "cosmicOrange",
  "graphiteAqua"
] as const);
type ThemeKey =
  | "purpleCyan"
  | "emeraldTeal"
  | "sunsetOrange"
  | "blueIndigo"
  | "rosePink"
  | "amberGold"
  | "oceanSky"
  | "limeMint"
  | "violetMagenta"
  | "crimsonCoral"
  | "forestAqua"
  | "slateNeon"
  | "royalGold"
  | "midnightCyan"
  | "lavaGlow"
  | "mintBerry"
  | "copperTeal"
  | "neonLime"
  | "arcticBlue"
  | "plumWine"
  | "peachFuzz"
  | "cyberPurple"
  | "obsidianAmber"
  | "skyLavender"
  | "rubySun"
  | "pineGold"
  | "indigoMint"
  | "aquaRose"
  | "steelBlue"
  | "mangoFire"
  | "glacierGreen"
  | "cosmicOrange"
  | "graphiteAqua";

function resolveServerApiBase() {
  const fromEnv = (process.env.NEXT_PUBLIC_BACKEND_URL || process.env.BACKEND_URL)?.trim();
  if (!fromEnv) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_URL is required. Set it in frontend environment variables (must start with NEXT_PUBLIC_)."
    );
  }

  const normalized = fromEnv.replace(/\/+$/, "");
  if (!normalized.endsWith("/api")) {
    throw new Error(
      "NEXT_PUBLIC_BACKEND_URL must include '/api'. Example: https://your-backend.vercel.app/api"
    );
  }

  return normalized;
}

async function getInitialThemeKey(): Promise<ThemeKey> {
  const apiBase = resolveServerApiBase();
  try {
    const res = await fetch(`${apiBase}/theme/public`, { cache: "no-store" });
    if (!res.ok) return "purpleCyan";
    const data = await res.json();
    const themeKey = data?.themeKey;
    if (typeof themeKey === "string" && VALID_THEMES.has(themeKey as ThemeKey)) {
      return themeKey as ThemeKey;
    }
    return "purpleCyan";
  } catch {
    return "purpleCyan";
  }
}

export default async function Home() {
  const initialThemeKey = await getInitialThemeKey();
  return <PortfolioPage initialThemeKey={initialThemeKey} />;
}
