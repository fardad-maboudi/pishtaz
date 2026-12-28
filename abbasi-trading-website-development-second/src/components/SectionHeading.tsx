import type { ReactNode } from "react";
import Reveal from "@/components/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "start",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: "start" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <Reveal
      className={`flex flex-col gap-4 ${
        centered ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      } ${className}`}
    >
      <div className={`max-w-2xl ${centered ? "" : "flex-1"}`}>
        {eyebrow ? <span className="eyebrow mb-3">{eyebrow}</span> : null}
        <h2 className="text-[1.55rem] leading-[1.6] text-ink sm:text-[1.9rem] lg:text-[2.1rem]">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-[0.92rem] leading-8 text-ink-soft sm:text-[1rem]">{description}</p>
        ) : null}
      </div>
      {action ? <div className={centered ? "mt-2" : "shrink-0"}>{action}</div> : null}
    </Reveal>
  );
}
