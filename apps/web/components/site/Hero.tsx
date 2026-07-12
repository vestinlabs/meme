"use client";

import dynamic from "next/dynamic";
import { TOKEN, SOCIALS } from "@xarvea/shared";
import CopyButton from "./CopyButton";
import { CONTRACT_ADDRESS } from "@/lib/contract";

const TokenScene = dynamic(() => import("@/components/three/TokenScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[100svh] w-full overflow-hidden"
    >
      {/* Background image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-[#04100a]"
        style={{
          backgroundImage: "url(/hero-bg.webp)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Dark + green gradient overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#04100a]/60 via-[#04100a]/40 to-[#04100a]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 60%, rgba(120,255,80,0.18) 0%, rgba(4,16,10,0) 60%)",
        }}
      />
      {/* Bottom fade into next section */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-b from-transparent to-[#06100a]"
      />

      <div className="mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-end gap-8 px-4 pt-24 pb-12 md:px-6 md:pt-28 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-20">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#a4ff66]/30 bg-[#a4ff66]/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-[#a4ff66]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a4ff66] shadow-[0_0_8px_#a4ff66]" />
            Live on Pump.fun · Solana
          </span>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            <span className="block">JUST A MEME.</span>
            <span className="block bg-gradient-to-br from-[#d8ff9c] via-[#a4ff66] to-[#22c55e] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(120,255,80,0.25)]">
              MADE TO SEND.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-white/75 sm:text-lg">
            A meme. A dream. A coin for degens.
            <br className="hidden sm:block" />
            Simple as that.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={TOKEN.pumpfunUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-md bg-gradient-to-br from-[#a4ff66] to-[#22c55e] px-5 py-3.5 text-base font-extrabold uppercase tracking-wider text-[#0b1a0d] shadow-[0_0_26px_rgba(120,255,80,0.45)] transition hover:shadow-[0_0_36px_rgba(120,255,80,0.75)] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <RocketIcon />
              <span>BUY TOKEN</span>
              <span className="text-xs font-bold tracking-widest opacity-80">
                ON PUMP.FUN
              </span>
            </a>
            <a
              href={SOCIALS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-md border border-white/20 bg-white/5 px-5 py-3.5 text-base font-bold uppercase tracking-wider text-white transition hover:border-[#a4ff66] hover:bg-[#a4ff66]/10 hover:text-[#a4ff66] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a4ff66]"
            >
              <UsersIcon />
              <span>JOIN COMMUNITY</span>
            </a>
          </div>

          <div className="mt-7 max-w-xl rounded-xl border border-white/10 bg-black/35 p-4 backdrop-blur-sm">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
              Contract Address (CA)
            </p>
            <div className="mt-2 flex items-center gap-2">
              <code className="block truncate rounded-md border border-white/10 bg-black/40 px-3 py-2 font-mono text-xs text-[#a4ff66] sm:text-sm">
                {CONTRACT_ADDRESS}
              </code>
              <CopyButton value={CONTRACT_ADDRESS} />
            </div>
          </div>
        </div>

        {/* 3D token — bottom-pinned, square aspect, ~300px on desktop */}
        <div
          aria-hidden="false"
          className="relative z-10 mx-auto aspect-square w-full max-w-[440px] self-end"
        >
          {/* Halo behind the model, centered on the token's visual mass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(45% 40% at 50% 62%, rgba(164,255,102,0.42) 0%, rgba(34,197,94,0.16) 35%, rgba(0,0,0,0) 70%)",
              filter: "blur(2px)",
            }}
          />
          {/* Token canvas fills the square wrapper */}
          <div className="absolute inset-0">
            <TokenScene />
          </div>
          {/* Caption — top of the wrapper so it doesn't overlap the token */}
          <p className="pointer-events-none absolute top-2 left-1/2 z-10 -translate-x-1/2 text-[10px] uppercase tracking-[0.25em] text-white/40">
            Drag to rotate · 3D token
          </p>
        </div>
      </div>
    </section>
  );
}

function RocketIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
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
function UsersIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
