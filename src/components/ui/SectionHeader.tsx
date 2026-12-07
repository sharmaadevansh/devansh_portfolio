import React from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "split";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "split",
}: SectionHeaderProps) {
  return (
    <div
      className={
        align === "split"
          ? "mb-12 grid gap-5 md:mb-16 lg:grid-cols-12 lg:items-end"
          : "mb-12 max-w-3xl space-y-4 md:mb-16"
      }
    >
      <div className={align === "split" ? "space-y-4 lg:col-span-7" : "space-y-4"}>
        <div className="inline-flex items-center gap-2.5 rounded-full glass-pill px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-slate-700 uppercase">
          <span className="text-blue-700">{index}</span>
          <span className="h-3 w-px bg-slate-900/15" />
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-section-title font-bold text-slate-950">{title}</h2>
      </div>
      {description ? (
        <p
          className={
            align === "split"
              ? "text-base leading-relaxed text-slate-600 lg:col-span-5 lg:pb-1"
              : "text-base leading-relaxed text-slate-600"
          }
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
