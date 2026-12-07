"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "glass" | "ghost";
  className?: string;
  cursorLabel?: string;
  external?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  cursorLabel,
  external = false,
  ariaLabel,
}: MagneticButtonProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== "mouse" || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    rawX.set(Math.max(-10, Math.min(10, offsetX)));
    rawY.set(Math.max(-8, Math.min(8, offsetY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses =
    variant === "primary"
      ? "bg-slate-950 text-white shadow-[0_12px_28px_-12px_rgba(15,23,42,0.45)] hover:bg-blue-700 active:scale-[0.98]"
      : variant === "glass"
        ? "glass-panel-strong text-slate-900 hover:border-blue-700/30 hover:text-blue-700 active:scale-[0.98]"
        : "border border-slate-900/10 bg-transparent text-slate-800 hover:bg-slate-900/5 active:scale-[0.98]";

  const sharedClasses = `inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-tight transition-colors duration-200 select-none ${variantClasses} ${
    disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
  } ${className}`;

  const content = (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex"
      data-cursor={cursorLabel}
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={sharedClasses}
            aria-label={ariaLabel}
          >
            {children}
          </a>
        ) : (
          <Link href={href} className={sharedClasses} aria-label={ariaLabel}>
            {children}
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={sharedClasses}
          aria-label={ariaLabel}
        >
          {children}
        </button>
      )}
    </motion.div>
  );

  return content;
}
