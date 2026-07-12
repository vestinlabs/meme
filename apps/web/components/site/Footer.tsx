import { NAV_ITEMS } from "@/lib/site-config";
import { SOCIALS, TOKEN } from "@xarvea/shared";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-12 border-t border-white/10 bg-[#040c08]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#a4ff66]/40 to-transparent"
      />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <a href="#home" className="flex items-center gap-2.5">
            <span className="relative inline-flex h-9 w-9 items-center justify-center overflow-hidden rounded-full ring-1 ring-[#a4ff66]/40 shadow-[0_0_18px_rgba(120,255,80,0.45)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.webp"
                alt="XARVEA logo"
                width={36}
                height={36}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="text-xl font-black tracking-widest text-white">
              XARVEA
            </span>
          </a>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            XARVEA — a community-driven Solana meme coin. Made to send.
          </p>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/55">
            Navigate
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV_ITEMS.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="text-white/75 transition hover:text-[#a4ff66]"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/55">
            Community
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={SOCIALS.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 transition hover:text-[#a4ff66]"
              >
                X (Twitter)
              </a>
            </li>
            <li>
              <a
                href={SOCIALS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 transition hover:text-[#a4ff66]"
              >
                Telegram
              </a>
            </li>
            <li>
              <a
                href={SOCIALS.discord}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 transition hover:text-[#a4ff66]"
              >
                Discord
              </a>
            </li>
            <li>
              <a
                href={TOKEN.pumpfunUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 transition hover:text-[#a4ff66]"
              >
                Pump.fun
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-white/45 md:flex-row md:px-6">
          <p>
            © {year} {TOKEN.name}. All rights reserved. Made to send.
          </p>
          <p>
            Meme coin. Not financial advice. Always DYOR. Crypto assets are
            risky — only send what you can afford to lose.
          </p>
        </div>
      </div>
    </footer>
  );
}
