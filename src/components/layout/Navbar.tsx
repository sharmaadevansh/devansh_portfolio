"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useProjectCart } from "@/lib/project-cart-store";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count: shortlistCount, openSheet } = useProjectCart();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const ids = ["about", "skills", "projects", "achievements", "credentials", "services", "contact"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(`/#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-22% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const effectiveActiveSection = pathname === "/" ? activeSection : "";

  return (
    <>
      {/* Creative Warm Tangerine Top Announcement Ribbon */}
      <div className="border-b border-[#1c120b]/15 bg-[#ffb469] px-4 py-1.5 text-center text-xs font-semibold text-[#1c120b]">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>
            {SITE_CONFIG.contact.availabilityText} · B.Tech CSE at Lovely Professional University (CGPA{" "}
            <span className="tabular-nums">{SITE_CONFIG.education.cgpa}</span>)
          </span>
          <Link
            href="/#contact"
            className="prose-link font-bold text-[#1c120b] underline decoration-[#1c120b]/70 underline-offset-2 hover:text-[#9c3200]"
          >
            Let&apos;s Collaborate →
          </Link>
        </span>
      </div>

      <header
        className={`sticky top-0 z-40 w-full border-b-[1.5px] border-[#1c120b]/85 transition-colors duration-300 ${
          scrolled
            ? "bg-[#e25800]/95 shadow-[0_18px_45px_-14px_rgba(226,88,0,0.45)] backdrop-blur-xl"
            : "bg-[#e65c00]"
        } px-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.45rem,env(safe-area-inset-top))] pb-2 sm:px-6 sm:py-2.5`}
      >
        <div
          className="mx-auto flex max-w-7xl items-center justify-between"
        >
          {/* Geometric Mark + Wordmark */}
          <Link
            href="/"
            className="group inline-flex min-h-[44px] min-w-0 items-center gap-2.5 pr-2 sm:gap-3"
            aria-label={`${SITE_CONFIG.brand.name} — Home`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-[1.5px] border-[#1c120b] bg-white font-display text-sm font-bold tracking-wider text-[#1c120b] shadow-[0_4px_0_0_rgba(28,18,11,0.85)] transition-transform group-hover:-translate-y-0.5">
              {SITE_CONFIG.brand.initials}
            </span>
            <span className="flex min-w-0 flex-col leading-[1.15]">
              <span className="truncate font-display text-[13px] font-bold tracking-[0.06em] text-white uppercase sm:text-sm sm:tracking-[0.08em]">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="hidden font-sans text-[11px] font-medium tracking-[0.01em] text-white/90 sm:block">
                Full-Stack &amp; Systems
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const isCaseStudyProject =
                pathname.startsWith("/projects") && item.href === "/#projects";
              const isActive = effectiveActiveSection === item.href || isCaseStudyProject;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex min-h-[38px] items-center rounded-md px-3.5 py-1.5 font-display text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2 bottom-0.5 h-[2.5px] rounded-full bg-white"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions (Shortlist Cart Trigger + Elevated White CTA Button) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSheet}
              aria-label={`Open project shortlist (${shortlistCount} selected)`}
              data-cursor="Shortlist"
              className={`tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3 py-2 font-display text-xs font-semibold tracking-[0.05em] uppercase transition-colors sm:px-3.5 ${
                shortlistCount > 0
                  ? "border-[#1c120b] bg-[#1c120b] text-white shadow-sm hover:bg-[#2d1e13]"
                  : "border-white/40 bg-white/15 text-white hover:bg-white hover:text-[#1c120b]"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Shortlist</span>
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums ${
                  shortlistCount > 0
                    ? "bg-[#ff7a00] text-white"
                    : "bg-white text-[#1c120b]"
                }`}
              >
                {shortlistCount}
              </span>
            </button>

            <Link
              href="/#contact"
              data-cursor="Connect"
              className="tactile-press hidden min-h-[42px] items-center gap-2 rounded-[5px] border border-[#1c120b]/20 bg-white px-5 py-2 font-display text-[13px] font-semibold tracking-[0.08em] text-[#1c120b] uppercase shadow-[0_8px_20px_-6px_rgba(28,18,11,0.28)] hover:bg-[#fff3e4] sm:inline-flex"
            >
              <span>Hire / Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#d94f00]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/35 bg-white/15 text-white hover:bg-white hover:text-[#1c120b] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Liquid Glass Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between liquid-glass-sheet p-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1c120b] font-display text-sm font-bold text-white">
                  {SITE_CONFIG.brand.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold tracking-[0.06em] text-[#1c120b] uppercase">
                    {SITE_CONFIG.brand.name}
                  </p>
                  <p className="font-sans text-[11px] font-medium text-[#1c120b]/75">
                    {SITE_CONFIG.contact.availabilityText}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#1c120b] shadow-sm ring-1 ring-[#1c120b]/12"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-2.5 py-6" aria-label="Mobile Links">
              {SITE_CONFIG.navigation.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="tactile-press flex min-h-[52px] items-center justify-between rounded-xl border border-[#1c120b]/12 bg-white px-5 py-3 font-display text-xl font-medium tracking-[0.04em] text-[#1c120b] uppercase shadow-[0_14px_30px_-18px_rgba(28,18,11,0.2)] hover:text-[#d94f00]"
                  >
                    <span>{item.label}</span>
                    <span className="font-display text-xs font-semibold tabular-nums text-[#d94f00]">0{idx + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#1c120b]/12 pt-4">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="tactile-press drone-cta-cyan flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] px-5 py-3 font-display text-sm font-semibold tracking-[0.06em] uppercase"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-sans text-[11px] font-medium text-[#1c120b]/75">
                B.Tech CSE · Lovely Professional University · CGPA {SITE_CONFIG.education.cgpa}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
