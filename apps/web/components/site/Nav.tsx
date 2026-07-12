"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, SITE } from "@/lib/site-config";
import { TOKEN, SOCIALS } from "@xarvea/shared";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_ITEMS.map((i) => i.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 " +
        (scrolled
          ? "border-b border-[#a4ff66]/15 bg-[#06100a]/85 backdrop-blur-md"
          : "bg-transparent")
      }
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6 md:py-4"
      >
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a4ff66] rounded"
        >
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

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={
                  "relative text-sm font-semibold tracking-wide transition " +
                  (active === item.href
                    ? "text-[#a4ff66]"
                    : "text-white/75 hover:text-white")
                }
              >
                {item.label}
                {active === item.href && (
                  <span className="absolute -bottom-1.5 left-1/2 h-[2px] w-6 -translate-x-1/2 rounded bg-[#a4ff66] shadow-[0_0_10px_#a4ff66]" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={SOCIALS.telegram}
            aria-label="Telegram"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-[#a4ff66] hover:text-[#a4ff66] md:inline-flex"
          >
            <SendIcon />
          </a>
          <a
            href={SOCIALS.twitter}
            aria-label="X (Twitter)"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-[#a4ff66] hover:text-[#a4ff66] md:inline-flex"
          >
            <XIcon />
          </a>
          <a
            href={SOCIALS.discord}
            aria-label="Discord"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-[#a4ff66] hover:text-[#a4ff66] md:inline-flex"
          >
            <DiscordIcon />
          </a>
          <a
            href={TOKEN.pumpfunUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md bg-gradient-to-br from-[#a4ff66] to-[#22c55e] px-4 py-2.5 text-sm font-bold uppercase tracking-wider text-[#0b1a0d] shadow-[0_0_18px_rgba(120,255,80,0.45)] transition hover:shadow-[0_0_26px_rgba(120,255,80,0.7)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <RocketIcon />
            <span>BUY TOKEN</span>
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white lg:hidden"
          >
            <BurgerIcon open={open} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-[#a4ff66]/15 bg-[#06100a]/95 backdrop-blur lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded px-3 py-3 text-sm font-semibold tracking-wide text-white/85 hover:bg-[#a4ff66]/10 hover:text-[#a4ff66]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function RocketIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
function SendIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M21.94 4.48 2.21 11.05a.7.7 0 0 0 .05 1.32l4.86 1.4 2.34 7.13a.7.7 0 0 0 1.21.22l2.78-3.65 5.07 3.73a.7.7 0 0 0 1.1-.39l3.3-15.5a.7.7 0 0 0-.98-.83Z" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}
function DiscordIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="currentColor"
    >
      <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3.2a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.51 12.51 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 5.93 4.369a.07.07 0 0 0-.032.027C2.533 9.045 1.616 13.58 2.066 18.057a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.077.077 0 0 0 .084-.027 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.105 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.106c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.673-3.548-13.66a.06.06 0 0 0-.031-.028ZM8.02 15.331c-1.182 0-2.156-1.085-2.156-2.42 0-1.333.956-2.418 2.156-2.418 1.21 0 2.175 1.094 2.156 2.418 0 1.335-.956 2.42-2.156 2.42Zm7.974 0c-1.183 0-2.157-1.085-2.157-2.42 0-1.333.955-2.418 2.157-2.418 1.21 0 2.175 1.094 2.156 2.418 0 1.335-.946 2.42-2.156 2.42Z" />
    </svg>
  );
}
function BurgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      {open ? (
        <>
          <path d="M6 6l12 12" />
          <path d="M6 18L18 6" />
        </>
      ) : (
        <>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </>
      )}
    </svg>
  );
}
