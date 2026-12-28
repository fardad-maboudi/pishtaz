type GlyphProps = { className?: string };

function WorkshopGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M52 26h96" />
        <path d="M58 26v66M142 26v66" />
        <path d="M46 96h108" strokeWidth="6" />
        <path d="M66 96v10M134 96v10" />
        <path d="M64 74c6-14 20-22 36-22s30 8 36 22" />
        <path d="M64 74h-4l4-14h10M136 74h4l-4-14h-10" />
        <circle cx="80" cy="88" r="8" />
        <circle cx="120" cy="88" r="8" />
      </g>
      <g stroke="#79A9E8" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
        <path d="M44 132h24M60 126v12M136 132h24M152 126v12" />
      </g>
    </svg>
  );
}

function CleaningGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <rect x="70" y="52" width="62" height="58" rx="8" />
        <path d="M78 52V38h46v14" />
        <path d="M132 68h14a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8h-14" />
        <path d="M70 82H48" />
        <path d="M48 82c-8 0-12 6-12 14v18c0 8-4 12-10 12" />
      </g>
      <g stroke="#2868D7" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <path d="M150 60l16-12M150 70l20-6M150 80l20 4" />
      </g>
      <g stroke="#79A9E8" strokeWidth="2.5" strokeLinecap="round">
        <path d="M84 70h34M84 82h34M84 94h20" />
      </g>
    </svg>
  );
}

function PdrGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M26 118c22-10 44-10 66 0s44 10 66 0" />
        <path d="M74 118c6-14 18-22 32-22" opacity="0.5" />
      </g>
      <g stroke="#2868D7" strokeWidth="4.5" strokeLinecap="round">
        <path d="M56 112 96 62" />
        <path d="M104 108 138 78" />
        <path d="M126 124 160 104" />
      </g>
      <g stroke="currentColor" strokeWidth="3.5" strokeLinecap="round">
        <circle cx="98" cy="58" r="5" />
        <circle cx="140" cy="74" r="5" />
        <circle cx="162" cy="101" r="5" />
      </g>
      <g stroke="#79A9E8" strokeWidth="2.5" strokeLinecap="round" opacity="0.9">
        <path d="M40 42h34M48 34v16M120 34h26" />
      </g>
    </svg>
  );
}

function DetailingGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M70 46h60l6 40H64z" />
        <path d="M100 46V30h30" />
        <path d="M84 86h32" />
      </g>
      <ellipse cx="100" cy="112" rx="42" ry="14" stroke="currentColor" strokeWidth="4" />
      <g stroke="#79A9E8" strokeWidth="3" strokeLinecap="round" opacity="0.9">
        <path d="M100 132c14 0 26 4 34 10" />
        <path d="M100 138c10 0 18 3 24 7" />
      </g>
      <g stroke="#2868D7" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
        <path d="M36 54h22M36 64h14M162 54h-22M162 64h-14" />
      </g>
    </svg>
  );
}

function GenericGlyph({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 200 160" className={className} fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="100" cy="80" r="26" />
        <path d="M100 30v14M100 116v14M50 80h14M136 80h14M62 42l10 10M138 42l-10 10M62 118l10-10M138 118l-10-10" />
      </g>
    </svg>
  );
}

const glyphMap: Record<string, (props: GlyphProps) => React.ReactElement> = {
  "workshop-equipment": WorkshopGlyph,
  "cleaning-carwash": CleaningGlyph,
  pdr: PdrGlyph,
  detailing: DetailingGlyph,
};

export default function ProductVisual({
  categorySlug,
  brandName,
  label,
  title,
  className = "",
}: {
  categorySlug: string;
  brandName?: string | null;
  label?: string;
  title?: string;
  className?: string;
}) {
  const Glyph = glyphMap[categorySlug] ?? GenericGlyph;

  return (
    <div className={`product-visual ${className}`} aria-hidden={title ? undefined : "true"}>
      <div className="absolute inset-0 dot-grid opacity-[0.35]" />
      <span
        className="absolute right-0 top-0 h-full w-[3px] bg-gradient-to-b from-sky/70 via-brand/30 to-transparent"
        aria-hidden="true"
      />
      {brandName ? (
        <span className="brand-mark absolute right-4 top-4 text-[0.62rem] text-muted sm:text-[0.68rem]">
          {brandName}
        </span>
      ) : null}
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center px-6 text-ink-soft/70">
        <Glyph className="w-[54%] max-w-[190px]" />
      </div>
      {label ? (
        <span className="absolute bottom-3.5 right-4 left-4 truncate text-[0.68rem] font-bold tracking-tight text-ink-soft/85">
          {label}
        </span>
      ) : null}
      {title && !label ? (
        <span className="absolute bottom-3 right-4 left-4 truncate text-[0.7rem] font-medium text-ink-soft/80 sm:hidden">
          {title}
        </span>
      ) : null}
    </div>
  );
}
