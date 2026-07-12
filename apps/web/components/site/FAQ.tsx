"use client";

import { useState } from "react";
import { FAQ as FAQ_DATA } from "@xarvea/shared";
import { SectionHeader } from "./About";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative mx-auto max-w-4xl px-4 py-24 md:px-6 md:py-32"
    >
      <SectionHeader
        kicker="FAQ"
        title="Quick answers"
        subtitle="Still curious? Ask the community on Telegram or X — they're faster than a refresh."
      />

      <ul className="mt-12 space-y-3">
        {FAQ_DATA.map((item, idx) => {
          const isOpen = open === idx;
          const panelId = `faq-panel-${idx}`;
          const btnId = `faq-button-${idx}`;
          return (
            <li
              key={item.q}
              className={
                "overflow-hidden rounded-2xl border bg-white/[0.02] transition " +
                (isOpen
                  ? "border-[#a4ff66]/45"
                  : "border-white/10 hover:border-white/20")
              }
            >
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a4ff66]"
                >
                  <span className="text-base font-extrabold text-white sm:text-lg">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={
                      "inline-flex h-7 w-7 flex-none items-center justify-center rounded-full border border-[#a4ff66]/40 bg-[#a4ff66]/10 text-[#a4ff66] transition-transform " +
                      (isOpen ? "rotate-45" : "")
                    }
                  >
                    <PlusIcon />
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!isOpen}
                className="px-5 pb-5 text-white/75"
              >
                <p>{item.a}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function PlusIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}
