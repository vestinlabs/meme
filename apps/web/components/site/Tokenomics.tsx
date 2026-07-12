import { TOKEN } from "@xarvea/shared";
import CopyButton from "./CopyButton";
import { CONTRACT_ADDRESS } from "@/lib/contract";
import { SectionHeader } from "./About";

export default function Tokenomics() {
  const supplyPct = 100; // 1B total
  const liqPct = 100;
  const taxPct = 0;
  const lpPct = 100;

  return (
    <section
      id="tokenomics"
      aria-labelledby="tokenomics-heading"
      className="relative mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32"
    >
      <SectionHeader
        kicker="TOKENOMICS"
        title="Fair launch. Zero tax. No rug."
        subtitle="The numbers behind XAVE. Transparent by design — no hidden allocations, no team dumps."
      />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Stat
          label="Total Supply"
          value="1,000,000,000"
          note="Fixed. No mint."
          pct={supplyPct}
          color="from-[#a4ff66] to-[#22c55e]"
        />
        <Stat
          label="Liquidity"
          value="100%"
          note="Locked"
          pct={liqPct}
          color="from-[#d8ff9c] to-[#a4ff66]"
        />
        <Stat
          label="Buy / Sell Tax"
          value="0%"
          note="Standard SPL"
          pct={taxPct}
          color="from-[#7dff66] to-[#0ea847]"
        />
        <Stat
          label="LP Locked"
          value="Forever"
          note="Burned on graduate"
          pct={lpPct}
          color="from-[#a4ff66] to-[#0a8c39]"
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
          <h3 className="text-lg font-extrabold tracking-wide text-white">
            Why it matters
          </h3>
          <ul className="mt-4 space-y-3 text-white/75">
            <Bullet>
              <strong className="text-white">Fair launch</strong> via Pump.fun
              bonding curve — no presale, no VC, no insider allocation.
            </Bullet>
            <Bullet>
              <strong className="text-white">0% tax</strong> on every buy and
              sell. Standard SPL token, no surprises.
            </Bullet>
            <Bullet>
              <strong className="text-white">LP burned</strong> at graduation
              to Raydium. Liquidity can&apos;t be pulled.
            </Bullet>
            <Bullet>
              <strong className="text-white">Optional utility</strong> —
              tipping bots, sticker packs, light mini-games. Only added if it
              strengthens the meme.
            </Bullet>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#a4ff66]/25 bg-gradient-to-br from-[#0a1d11] via-[#07150c] to-[#06100a] p-6 md:p-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#a4ff66]">
            Contract Address
          </p>
          <code className="mt-3 block break-all rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-sm text-[#d8ff9c]">
            {CONTRACT_ADDRESS}
          </code>
          <div className="mt-4 flex flex-wrap gap-2">
            <CopyButton value={CONTRACT_ADDRESS} />
            <a
              href={TOKEN.dexscreenerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#a4ff66] hover:text-[#a4ff66]"
            >
              View on DEXScreener
            </a>
          </div>
          <p className="mt-4 text-xs text-white/50">
            Always verify the CA on official channels. Never trust DMs.
          </p>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  note,
  pct,
  color,
}: {
  label: string;
  value: string;
  note: string;
  pct: number;
  color: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#a4ff66]/10 blur-2xl"
      />
      <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/55">
        {label}
      </p>
      <p className="mt-2 text-3xl font-black text-white">{value}</p>
      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#a4ff66]/85">
        {note}
      </p>
      <div
        className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/5"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          style={{ width: `${Math.max(2, pct)}%` }}
        />
      </div>
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span
        aria-hidden="true"
        className="mt-1.5 inline-block h-2 w-2 flex-none rounded-full bg-[#a4ff66] shadow-[0_0_10px_#a4ff66]"
      />
      <span>{children}</span>
    </li>
  );
}
