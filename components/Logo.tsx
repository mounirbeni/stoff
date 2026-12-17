export function LogoMark({ className = "size-9" }: { className?: string }) {
  // Eight-point star (khatam), a classic Moroccan motif
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="9" fill="currentColor" />
      <g fill="none" stroke="#f7f1e7" strokeWidth="1.6">
        <rect x="11" y="11" width="18" height="18" />
        <rect x="11" y="11" width="18" height="18" transform="rotate(45 20 20)" />
        <circle cx="20" cy="20" r="3.2" />
      </g>
    </svg>
  );
}
