import Link from "next/link";

/** The mark: a glowing check inside a rounded tile, with a 360° ring. */
export function Mark({ className = "brand-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="hr-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#8f98ff" />
          <stop offset="0.55" stopColor="#b48cff" />
          <stop offset="1" stopColor="#ff9fd0" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#hr-g)" />
      <circle cx="16" cy="16" r="9.2" fill="none" stroke="#0a0d24" strokeOpacity="0.35" strokeWidth="1.6" strokeDasharray="44 14" />
      <path d="M11.6 16.3l3.2 3.2 6-6.6" fill="none" stroke="#0a0d24" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="HR360Flow home">
      <Mark />
      <span className="brand-word">HR360Flow</span>
    </Link>
  );
}
