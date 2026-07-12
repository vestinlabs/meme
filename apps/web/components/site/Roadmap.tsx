import { ROADMAP } from "@xarvea/shared";
import { SectionHeader } from "./About";

export default function Roadmap() {
  return (
    <section
      id="roadmap"
      aria-labelledby="roadmap-heading"
      className="relative mx-auto max-w-7xl px-4 py-24 md:px-6 md:py-32"
    >
      <SectionHeader
        kicker="ROADMAP"
        title="From portal to galaxy"
        subtitle="A simple, honest plan. No moon promises — just milestones, in order."
      />

      <ol className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {ROADMAP.map((p, idx) => (
          <li
            key={p.phase}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-[#a4ff66]/40"
          >
            <span
              aria-hidden="true"
              className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#a4ff66]/15 blur-2xl transition group-hover:bg-[#a4ff66]/25"
            />
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#a4ff66]/40 bg-[#a4ff66]/10 font-black text-[#a4ff66]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/55">
                {p.phase}
              </p>
            </div>
            <h3 className="mt-4 text-xl font-extrabold text-white">{p.title}</h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              {p.items.map((it) => (
                <li key={it} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-[#a4ff66]"
                  />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
