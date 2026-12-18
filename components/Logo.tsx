export function LogoMark({ className = "size-9" }: { className?: string }) {
  // House + wrench: technical maintenance for any property
  return (
    <svg className={className} aria-hidden viewBox="0 0 48 48"><rect width="48" height="48" rx="11" fill="currentColor"/><path d="M9 22 24 10l15 12v15a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round"/><g transform="rotate(-45 24 28)" fill="none" stroke="#5ee6a0" strokeWidth="3.2" strokeLinecap="round"><path d="M26.97 20.03A4.2 4.2 0 1 1 21.03 20.03"/><path d="M24 27.4v9.2"/></g></svg>
  );
}
