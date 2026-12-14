import { Link } from '@/i18n/navigation';

export function LogoMark({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M6 22c6-2 8-10 14-12"
        stroke="currentColor"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M8 25c7-1 9-9 16-10"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        opacity="0.75"
      />
      <circle cx="23" cy="9" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 text-foreground">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#0066FF] text-white">
        <LogoMark />
      </span>
      <span className="font-display text-lg font-semibold tracking-tight" dir="ltr">
        FiberLink
      </span>
    </Link>
  );
}
