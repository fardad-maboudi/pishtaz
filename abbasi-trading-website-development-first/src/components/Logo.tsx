import Link from "next/link";

export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#2868D7" />
      <path
        d="M13 33 24 12l11 21"
        stroke="#fff"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 33 24 22.5 29.5 33"
        stroke="#79A9E8"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="بازرگانی پیشتاز - صفحه اصلی"
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[26px] font-black tracking-tight text-ink">
          پیشتاز
        </span>
        <span className="mt-1.5 text-[11px] font-medium tracking-wide text-ink-soft">
          بازرگانی عباسی · Pishtaz
        </span>
      </span>
    </Link>
  );
}
