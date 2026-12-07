import React from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split" | "center";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "split",
}: SectionHeaderProps) {
  if (align === "center") {
    return (
      <div className="mx-auto mb-12 max-w-2xl space-y-4 text-center md:mb-14">
        <div className="badge-trim text-eyebrow inline-flex items-center gap-2.5 rounded-full glass-pill px-4 py-1.5 font-display text-xs font-semibold text-[#1e375a] uppercase">
          <span className="tabular-nums text-[#00abe4]">{index}</span>
          <span className="h-3 w-px bg-[#1e375a]/15" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-section-title text-[#1e375a]">{title}</h2>
        {description ? (
          <p className="mx-auto max-w-[54ch] text-pretty text-base leading-[1.65] text-[#1e375a]/75 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div
      className={
        align === "split"
          ? "mb-12 grid gap-5 md:mb-16 lg:grid-cols-12 lg:items-end"
          : "mb-12 max-w-3xl space-y-4 md:mb-16"
      }
    >
      <div className={align === "split" ? "space-y-4 lg:col-span-7" : "space-y-4"}>
        <div className="badge-trim text-eyebrow inline-flex items-center gap-2.5 rounded-full glass-pill px-3.5 py-1.5 font-display text-xs font-semibold text-[#1e375a] uppercase">
          <span className="tabular-nums text-[#00abe4]">{index}</span>
          <span className="h-3 w-px bg-[#1e375a]/15" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-section-title text-[#1e375a]">{title}</h2>
      </div>
      {description ? (
        <p
          className={
            align === "split"
              ? "max-w-[54ch] text-pretty text-base leading-[1.65] text-[#1e375a]/75 lg:col-span-5 lg:pb-1"
              : "max-w-[54ch] text-pretty text-base leading-[1.65] text-[#1e375a]/75"
          }
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
