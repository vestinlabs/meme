import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SITE, NAV_ITEMS } from "@/lib/site-config";
import { FAQ, TOKEN } from "@xarvea/shared";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const viewport: Viewport = {
  themeColor: "#040c08",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${TOKEN.name} ($${TOKEN.ticker}) — ${TOKEN.tagline}`,
    template: `%s · ${TOKEN.name}`,
  },
  description: SITE.description,
  keywords: [
    TOKEN.name,
    TOKEN.ticker,
    "solana meme",
    "pump.fun",
    "xarvea",
    "$XAVE",
    "meme coin",
  ],
  applicationName: TOKEN.name,
  authors: [{ name: TOKEN.name }],
  creator: TOKEN.name,
  publisher: TOKEN.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: TOKEN.name,
    title: `${TOKEN.name} ($${TOKEN.ticker}) — ${TOKEN.tagline}`,
    description: SITE.description,
    images: [
      { url: SITE.ogImage, width: 1200, height: 630, alt: `${TOKEN.name} cover` },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TOKEN.name} ($${TOKEN.ticker}) — ${TOKEN.tagline}`,
    description: SITE.description,
    images: [SITE.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: TOKEN.name,
    url: SITE.url,
    logo: `${SITE.url}/logo.webp`,
    sameAs: [
      "https://x.com/xarvea_",
      "https://t.me/xarvea_official",
      "https://discord.gg/7aTsrjJsz",
    ],
  };

  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${TOKEN.name} ($${TOKEN.ticker})`,
    description: SITE.description,
    brand: { "@type": "Brand", name: TOKEN.name },
    category: "Cryptocurrency / Meme Token",
    url: SITE.url,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: NAV_ITEMS.map((n, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: n.label,
      item: `${SITE.url}${n.href}`,
    })),
  };

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        />
      </body>
    </html>
  );
}
