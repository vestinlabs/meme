"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Token3D = dynamic(() => import("./Token3D"), {
  ssr: false,
  loading: () => <TokenSkeleton />,
});

function TokenSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center"
    >
      <div className="relative h-64 w-64 animate-pulse">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#a4ff66]/30 via-[#22c55e]/20 to-transparent blur-2xl" />
        <div className="absolute inset-6 rounded-full border border-[#a4ff66]/40" />
        <div className="absolute inset-14 rounded-full border border-[#a4ff66]/25" />
        <div className="absolute inset-22 rounded-full bg-[#a4ff66]/15 blur-md" />
      </div>
    </div>
  );
}

export default function TokenScene() {
  const [mounted, setMounted] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    setMounted(true);
    try {
      const c = document.createElement("canvas");
      const gl =
        c.getContext("webgl2") ||
        c.getContext("webgl") ||
        c.getContext("experimental-webgl");
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  if (!mounted) return <TokenSkeleton />;
  if (!supported) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="h-72 w-72 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(120,255,80,0.6),rgba(20,40,15,0)_70%)] blur-2xl" />
      </div>
    );
  }
  return <Token3D />;
}
