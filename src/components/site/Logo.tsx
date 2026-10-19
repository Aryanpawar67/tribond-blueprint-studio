// [CONFIRM: logo] Interim wordmark. Replace with the real Tribond logo file.
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-foreground">
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7">
        <rect width="32" height="32" rx="7" className="fill-primary" />
        <path d="M8 10h16M16 10v13" stroke="currentColor" className="text-primary-foreground" strokeWidth="3.2" strokeLinecap="round" />
      </svg>
      Tribond
    </span>
  );
}
