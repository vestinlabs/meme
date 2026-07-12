import { TOKENOMICS } from "@xarvea/shared";

const ICONS = [
  CubeIcon,
  DropIcon,
  FireIcon,
  LockIcon,
  UsersIcon,
] as const;

export default function TrustBar() {
  return (
    <section
      aria-label="Token trust metrics"
      className="relative -mt-10 z-10 mx-auto w-full max-w-7xl px-4 md:px-6"
    >
      <ul className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a1d11]/85 via-[#07150c]/85 to-[#06100a]/85 p-3 backdrop-blur-md sm:grid-cols-3 md:grid-cols-5 md:p-4">
        {TOKENOMICS.map((t, i) => {
          const Icon = ICONS[i] ?? CubeIcon;
          return (
            <li
              key={t.label}
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-3 md:px-4"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#a4ff66]/10 text-[#a4ff66] ring-1 ring-[#a4ff66]/30"
              >
                <Icon />
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                  {t.label}
                </p>
                <p className="truncate font-extrabold tracking-wide text-white">
                  {t.value}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#a4ff66]/85">
                  {t.note}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function CubeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5" />
      <path d="M12 22V12" />
    </svg>
  );
}
function DropIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7Z" />
    </svg>
  );
}
function FireIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z" />
    </svg>
  );
}
function LockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
function UsersIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
