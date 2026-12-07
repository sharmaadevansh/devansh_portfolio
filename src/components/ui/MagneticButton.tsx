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
  variant?: "primary" | "glass" | "ghost" | "navy";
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
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    rawX.set(Math.max(-9, Math.min(9, offsetX)));
    rawY.set(Math.max(-7, Math.min(7, offsetY)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses =
    variant === "primary"
      ? "drone-cta-cyan font-display font-semibold tracking-[0.06em] uppercase"
      : variant === "navy"
        ? "bg-[#1e375a] text-white shadow-[0_20px_40px_0_rgba(30,55,90,0.22)] hover:bg-[#2364d2] font-display font-semibold tracking-[0.06em] uppercase"
        : variant === "glass"
          ? "glass-pill text-[#1e375a] hover:border-[#2364d2]/35 hover:text-[#2364d2] font-display font-semibold tracking-[0.04em]"
          : "bg-transparent text-[#1e375a] hover:text-[#2364d2] font-display font-medium tracking-[0.04em]";

  const sharedClasses = `tactile-press inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-[6px] px-6 py-3 text-xs sm:text-[13px] transition-colors duration-200 ${variantClasses} ${
    disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
  } ${className}`;

  return (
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
}
