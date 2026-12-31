"use client";

import React, { useRef, useState } from "react";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "strong" | "systems";
  interactiveSheen?: boolean;
  cursorLabel?: string;
}

export function GlassPanel({
  children,
  className = "",
  variant = "default",
  interactiveSheen = true,
  cursorLabel,
  onPointerMove,
  ...rest
}: GlassPanelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [sheen, setSheen] = useState({ x: 50, y: 0, active: false });

  const baseClass =
    variant === "systems"
      ? "glass-systems"
      : variant === "strong"
        ? "glass-panel-strong"
        : "glass-panel";

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!interactiveSheen || e.pointerType !== "mouse" || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSheen({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    if (sheen.active) {
      setSheen((prev) => ({ ...prev, active: false }));
    }
  };

  return (
    <div
      ref={containerRef}
      data-cursor={cursorLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-[10px] ${baseClass} ${className}`}
      {...rest}
    >
      {interactiveSheen ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 1 : 0,
            background:
              variant === "systems"
                ? `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(255, 136, 17, 0.18), transparent 55%)`
                : `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(255, 107, 0, 0.08), transparent 55%)`,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
