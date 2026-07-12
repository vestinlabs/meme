"use client";

import { useState } from "react";
import { copyToClipboard } from "@/lib/contract";

export default function CopyButton({
  value,
  label = "COPY",
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handle = async () => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    }
  };

  return (
    <button
      type="button"
      onClick={handle}
      aria-live="polite"
      className={
        "inline-flex items-center gap-2 rounded-md border border-[#a4ff66]/50 bg-[#a4ff66]/10 px-4 py-2 text-sm font-semibold tracking-wide text-[#a4ff66] transition hover:bg-[#a4ff66]/20 hover:border-[#a4ff66] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a4ff66] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1a0d] " +
        (className ?? "")
      }
    >
      <CopyIcon />
      <span>{copied ? "COPIED" : label}</span>
    </button>
  );
}

function CopyIcon() {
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
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h10" />
    </svg>
  );
}
