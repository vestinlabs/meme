export const TOKEN = {
  name: "XARVEA",
  ticker: "XAVE",
  tagline: "JUST A MEME. MADE TO SEND.",
  sub: "A meme. A dream. A coin for degens. Simple as that.",
  contractAddress: "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX", // placeholder — replace on deploy
  pumpfunUrl: "https://pump.fun",
  raydiumUrl: "https://raydium.io",
  dexscreenerUrl: "https://dexscreener.com",
} as const;

export const TOKENOMICS = [
  { label: "TOTAL SUPPLY", value: "1,000,000,000", note: "FIXED" },
  { label: "LIQUIDITY", value: "100%", note: "LOCKED" },
  { label: "TAX", value: "0%", note: "BUY / SELL" },
  { label: "LP LOCKED", value: "FOREVER", note: "NO RUG" },
  { label: "COMMUNITY", value: "GROWING", note: "EVERYDAY" },
] as const;

export const SOCIALS = {
  twitter: "https://x.com/xarvea_",
  telegram: "https://t.me/xarvea_official",
  discord: "https://discord.gg/7aTsrjJsz",
  github: "https://github.com/xarvea",
} as const;

export const ROADMAP = [
  {
    phase: "PHASE 1",
    title: "Launch",
    items: [
      "Deploy on Pump.fun",
      "Initial dev buy (transparent)",
      "Community channels live",
      "Meme campaigns",
    ],
  },
  {
    phase: "PHASE 2",
    title: "Bonding Curve",
    items: [
      "Bonding curve growth",
      "Holder growth",
      "DEXScreener listing",
      "Community raids",
    ],
  },
  {
    phase: "PHASE 3",
    title: "Graduate",
    items: [
      "LP burned on Raydium",
      "Cross-DEX visibility",
      "Partnerships with meme hubs",
      "First CEX listings (TBD)",
    ],
  },
  {
    phase: "PHASE 4",
    title: "Send It",
    items: [
      "Tipping bot integration",
      "Sticker pack release",
      "Mini-game prototype",
      "Cosmetic skins (optional)",
    ],
  },
] as const;

export const FAQ = [
  {
    q: "What is XAVE?",
    a: "XAVE is the ticker for XARVEA — a community-driven meme coin on Solana. Made to send, not to sit.",
  },
  {
    q: "Is there any buy/sell tax?",
    a: "Zero. 0% tax on every transaction. Standard SPL token via Pump.fun.",
  },
  {
    q: "Is liquidity locked?",
    a: "Yes. 100% of liquidity is locked and LP is burned upon graduation to Raydium. No rug.",
  },
  {
    q: "Where can I buy XAVE?",
    a: "Right now on Pump.fun via the bonding curve. After graduation, on Raydium and other Solana DEXs.",
  },
  {
    q: "Will there be utility?",
    a: "Only if it strengthens the meme. Optional add-ons like tipping bots and sticker packs — never overpromise.",
  },
  {
    q: "Is this financial advice?",
    a: "No. XAVE is a meme token. Do your own research and only spend what you can afford to lose.",
  },
] as const;
