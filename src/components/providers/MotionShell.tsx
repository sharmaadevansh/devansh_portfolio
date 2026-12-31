"use client";

import React, { useEffect, useRef, useState } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { ProjectCartSheet } from "@/components/projects/ProjectCartSheet";

gsap.registerPlugin(ScrollTrigger);

function ScrollProgressRuler() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-[#1e375a]/5"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-[#00abe4]"
      />
    </div>
  );
}

function DesktopSmartCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reducedTransparency = window.matchMedia("(prefers-reduced-transparency: reduce)");

    const updateAvailability = () => {
      setEnabled(
        finePointer.matches && !reducedMotion.matches && !reducedTransparency.matches
      );
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);
    reducedTransparency.addEventListener("change", updateAvailability);

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
      reducedTransparency.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        setVisible(false);
        return;
      }
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest("[data-cursor]");
      const nextLabel = target?.getAttribute("data-cursor") || null;
      setLabel((prev) => (prev === nextLabel ? prev : nextLabel));
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[60] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {label ? (
        <div
          className={`flex items-center gap-1.5 rounded-full border border-[#1e375a]/15 bg-white/95 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#1e375a] shadow-lg backdrop-blur-md transition-transform duration-150 ${
            pressed ? "scale-90" : "scale-100"
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#00abe4]" />
          <span>{label}</span>
        </div>
      ) : (
        <div
          className={`h-5 w-5 rounded-full border border-[#1e375a]/28 bg-white/30 backdrop-blur-[2px] transition-transform duration-150 ${
            pressed ? "scale-75 border-[#00abe4]/70" : "scale-100"
          }`}
        />
      )}
    </div>
  );
}

export function MotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;

    if (reducedMotion || coarsePointer) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.1,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      const isHomeRoot = window.location.pathname === "/";
      const hash = rawHref.startsWith("#")
        ? rawHref
        : isHomeRoot && rawHref.startsWith("/#")
          ? rawHref.slice(1)
          : null;

      if (!hash) return;
      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -78 });
      window.history.replaceState(null, "", hash === "#top" ? "/" : hash);
    };

    const handleScrollTo = (event: Event) => {
      const selector = (event as CustomEvent<string>).detail;
      if (!selector) return;
      const target = document.querySelector(selector);
      if (target) {
        lenis.scrollTo(target as HTMLElement, { offset: -78 });
      }
    };

    document.addEventListener("click", handleAnchorClick);
    window.addEventListener("portfolio:scroll-to", handleScrollTo);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("portfolio:scroll-to", handleScrollTo);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target as HTMLElement, { offset: -76 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
      }
    }

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressRuler />
      <DesktopSmartCursor />
      <ProjectCartSheet />
      {children}
    </MotionConfig>
  );
}
