import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "center" | "start";
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
  dark = false,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-start"
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold",
          dark
            ? "border-white/15 bg-white/5 text-accent-400"
            : "border-accent-500/30 bg-accent-50 text-accent-700"
        )}
      >
        <span className="size-1.5 rounded-full bg-accent-500" />
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-5 text-3xl font-black leading-snug sm:text-4xl",
          dark ? "text-white" : "text-ink-950"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-8",
            dark ? "text-slate-300" : "text-slate-500"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
