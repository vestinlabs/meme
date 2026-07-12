export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32"
    >
      <SectionHeader
        kicker="ABOUT XAVE"
        title="Meet Xave — the friendliest coin in the galaxy"
        subtitle="Born from a green-lit portal at the edge of the cosmos. Xave doesn't want to be locked away — Xave wants to be sent."
      />

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
          <p>
            In a corner of the galaxy lit by neon green, a single coin-like
            entity was forged by an ancient <em className="not-italic text-[#a4ff66]">portal</em>{" "}
            — a gateway whose only purpose is to <strong className="text-white">send</strong>.
            They named it <strong className="text-white">Xave</strong>.
          </p>
          <p>
            Unlike other coins that beg to be stored, locked and forgotten,
            Xave is happiest when it&apos;s <strong className="text-white">in motion</strong> —
            leaping from wallet to wallet, across space, bringing a smile to
            every new holder.
          </p>
          <p className="rounded-xl border border-[#a4ff66]/25 bg-[#a4ff66]/5 p-4 text-white/80">
            <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#a4ff66]">
              Lore
            </span>
            The legend says: the more often Xave is sent, the brighter the
            portal shines. Xave isn&apos;t a coin to sit in silence —
            it&apos;s a coin to <strong>move</strong>, to belong to a{" "}
            <strong>community</strong>, to be <strong>sent</strong>.
            <em className="block pt-1 text-white/65">Made to send.</em>
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-3xl bg-[radial-gradient(60%_60%_at_50%_50%,rgba(120,255,80,0.18),rgba(0,0,0,0))] blur-xl"
          />
          <div className="relative grid grid-cols-2 gap-3">
            <TraitCard
              emoji="😊"
              title="Default mood"
              text="Always smiling — bull, bear, or sideways."
            />
            <TraitCard
              emoji="🚀"
              title="Made to send"
              text="Every transaction opens the portal wider."
            />
            <TraitCard
              emoji="💎"
              title="Diamond hands"
              text="Volatility? Xave doesn't even notice."
            />
            <TraitCard
              emoji="🛸"
              title="Galactic"
              text="Built for the Solana cosmos, by degens."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="inline-flex items-center gap-2 rounded-full border border-[#a4ff66]/30 bg-[#a4ff66]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.25em] text-[#a4ff66]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#a4ff66]" />
        {kicker}
      </p>
      <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-white/70 sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}

function TraitCard({
  emoji,
  title,
  text,
}: {
  emoji: string;
  title: string;
  text: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-[#a4ff66]/40 hover:bg-[#a4ff66]/5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#a4ff66]/15 blur-2xl transition group-hover:bg-[#a4ff66]/25"
      />
      <div className="text-3xl">{emoji}</div>
      <p className="mt-3 font-extrabold tracking-wide text-white">{title}</p>
      <p className="mt-1 text-sm text-white/65">{text}</p>
    </div>
  );
}
