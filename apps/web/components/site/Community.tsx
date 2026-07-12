import { SOCIALS, TOKEN } from "@xarvea/shared";
import { SectionHeader } from "./About";

const CHANNELS = [
  {
    name: "Telegram",
    handle: "@xarvea",
    href: SOCIALS.telegram,
    desc: "Real-time alpha, raids, giveaways.",
    color: "from-[#a4ff66]/20 to-transparent",
  },
  {
    name: "X / Twitter",
    handle: "@xarvea",
    href: SOCIALS.twitter,
    desc: "Memes, partnerships, market calls.",
    color: "from-[#22c55e]/20 to-transparent",
  },
  {
    name: "Discord",
    handle: "discord.gg/7aTsrjJsz",
    href: SOCIALS.discord,
    desc: "Long-form talk, dev logs, governance.",
    color: "from-[#d8ff9c]/20 to-transparent",
  },
] as const;

export default function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="relative mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32"
    >
      <SectionHeader
        kicker="COMMUNITY"
        title="Send it with the community"
        subtitle="XAVE lives where degens live. Hop in, lurk, then send some Xave to a friend."
      />

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {CHANNELS.map((c) => (
          <a
            key={c.name}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-[#a4ff66]/40"
          >
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br ${c.color} opacity-0 transition group-hover:opacity-100`}
            />
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#a4ff66]">
              {c.name}
            </p>
            <p className="mt-1 font-mono text-sm text-white">{c.handle}</p>
            <p className="mt-4 text-sm text-white/70">{c.desc}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-[#a4ff66]">
              Join
              <ArrowRightIcon />
            </span>
          </a>
        ))}
      </div>

      <div className="mt-14 rounded-3xl border border-[#a4ff66]/25 bg-gradient-to-br from-[#0a1d11] via-[#07150c] to-[#06100a] p-8 md:p-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#a4ff66]">
              Buy on Pump.fun
            </p>
            <h3 className="mt-3 text-3xl font-black text-white sm:text-4xl">
              Send Xave to a friend today.
            </h3>
            <p className="mt-3 max-w-xl text-white/70">
              The portal opens wider with every transfer. Live on Pump.fun,
              graduating to Raydium when the bonding curve fills.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={TOKEN.pumpfunUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-br from-[#a4ff66] to-[#22c55e] px-6 py-3.5 text-base font-extrabold uppercase tracking-wider text-[#0b1a0d] shadow-[0_0_22px_rgba(120,255,80,0.45)] transition hover:shadow-[0_0_32px_rgba(120,255,80,0.7)]"
            >
              Buy on Pump.fun
              <ArrowRightIcon />
            </a>
            <a
              href={SOCIALS.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-6 py-3.5 text-base font-bold text-white transition hover:border-[#a4ff66] hover:text-[#a4ff66]"
            >
              Join Telegram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
