import { TOKEN } from "@xarvea/shared";

export const SITE = {
  name: TOKEN.name,
  ticker: TOKEN.ticker,
  url: "https://xarvea.xyz",
  description:
    "XARVEA ($XAVE) — a community-driven Solana meme coin. Just a meme. Made to send.",
  ogImage: "/og.png",
  themeColor: "#040c08",
} as const;

export const NAV_ITEMS = [
  { href: "#home", label: "HOME" },
  { href: "#about", label: "ABOUT" },
  { href: "#tokenomics", label: "TOKENOMICS" },
  { href: "#roadmap", label: "ROADMAP" },
  { href: "#community", label: "COMMUNITY" },
  { href: "#faq", label: "FAQ" },
] as const;
