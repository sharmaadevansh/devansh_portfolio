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
      {/* Drone.io-style Top Announcement Bar */}
      <div className="bg-[#00abe4] px-4 py-1.5 text-center text-xs font-medium text-white">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>
            {SITE_CONFIG.contact.availabilityText} · B.Tech CSE at Lovely Professional University (CGPA{" "}
            <span className="tabular-nums">{SITE_CONFIG.education.cgpa}</span>)
          </span>
          <Link
            href="/#contact"
            className="prose-link font-semibold underline decoration-white/70 underline-offset-2 hover:text-white/90"
          >
            Let&apos;s Collaborate →
          </Link>
        </span>
      </div>

      <header
        className="sticky top-0 z-40 w-full px-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.65rem,env(safe-area-inset-top))] sm:px-6 sm:pt-3.5"
      >
        <div
          aria-hidden="true"
          className={`scroll-edge-mask pointer-events-none absolute inset-x-0 top-0 -z-10 h-20 transition-opacity duration-300 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ease-out ${
            scrolled
              ? "max-w-6xl rounded-xl liquid-glass-nav px-4 py-2.5 sm:px-6"
              : "max-w-7xl rounded-xl border border-transparent bg-transparent px-2 py-2.5 sm:px-4"
          }`}
        >
          {/* Geometric Mark + Wordmark */}
          <Link
            href="/"
            className="group inline-flex min-h-[44px] min-w-0 items-center gap-2.5 pr-2 sm:gap-3"
            aria-label={`${SITE_CONFIG.brand.name} — Home`}
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1e375a] font-display text-sm font-bold tracking-wider text-white shadow-[0_10px_24px_-8px_rgba(30,55,90,0.4)] transition-colors group-hover:bg-[#2364d2]">
              {SITE_CONFIG.brand.initials}
            </span>
            <span className="flex min-w-0 flex-col leading-[1.15]">
              <span className="truncate font-display text-[13px] font-bold tracking-[0.06em] text-[#1e375a] uppercase sm:text-sm sm:tracking-[0.08em]">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="hidden font-sans text-[11px] font-medium tracking-[0.01em] text-[#1e375a]/70 sm:block">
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
                  className={`relative inline-flex min-h-[38px] items-center rounded-md px-3.5 py-1.5 font-display text-[13px] font-medium tracking-[0.08em] uppercase transition-colors ${
                    isActive
                      ? "text-[#2364d2]"
                      : "text-[#1e375a] hover:text-[#2364d2]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-[#00abe4]"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions (Shortlist Drawer Trigger + Drone.io Elevated White Button) */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openSheet}
              aria-label={`Open project shortlist (${shortlistCount} selected)`}
              data-cursor="Shortlist"
              className={`tactile-press inline-flex min-h-[42px] items-center gap-2 rounded-full px-3 py-2 font-display text-xs font-semibold tracking-[0.05em] uppercase transition-colors sm:px-3.5 ${
                shortlistCount > 0
                  ? "drone-cta-cyan text-white"
                  : "glass-pill text-[#1e375a] hover:border-[#00abe4] hover:text-[#2364d2]"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Shortlist</span>
              <span
                className={`inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums ${
                  shortlistCount > 0
                    ? "bg-white text-[#2364d2]"
                    : "bg-[#1e375a]/10 text-[#1e375a]"
                }`}
              >
                {shortlistCount}
              </span>
            </button>

            <Link
              href="/#contact"
              data-cursor="Connect"
              className="tactile-press hidden min-h-[42px] items-center gap-2 rounded-[5px] bg-white px-5 py-2 font-display text-[13px] font-semibold tracking-[0.08em] text-[#1e375a] uppercase shadow-[0_20px_40px_0_rgba(165,179,212,0.28)] ring-1 ring-[#1e375a]/10 hover:text-[#2364d2] sm:inline-flex"
            >
              <span>Hire / Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#00abe4]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg glass-pill text-[#1e375a] hover:border-[#2364d2]/35 lg:hidden"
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
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1e375a] font-display text-sm font-bold text-white">
                  {SITE_CONFIG.brand.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold tracking-[0.06em] text-[#1e375a] uppercase">
                    {SITE_CONFIG.brand.name}
                  </p>
                  <p className="font-sans text-[11px] font-medium text-[#1e375a]/75">
                    {SITE_CONFIG.contact.availabilityText}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-lg bg-white text-[#1e375a] shadow-sm ring-1 ring-[#1e375a]/10"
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
                    className="tactile-press flex min-h-[52px] items-center justify-between rounded-xl border border-[#1e375a]/10 bg-white px-5 py-3 font-display text-xl font-medium tracking-[0.04em] text-[#1e375a] uppercase shadow-[0_14px_30px_-18px_rgba(30,55,90,0.2)] hover:text-[#2364d2]"
                  >
                    <span>{item.label}</span>
                    <span className="font-display text-xs font-semibold tabular-nums text-[#00abe4]">0{idx + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-[#1e375a]/10 pt-4">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="tactile-press drone-cta-cyan flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] px-5 py-3 font-display text-sm font-semibold tracking-[0.06em] uppercase"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-sans text-[11px] font-medium text-[#1e375a]/75">
                B.Tech CSE · Lovely Professional University · CGPA {SITE_CONFIG.education.cgpa}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
