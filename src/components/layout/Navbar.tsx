"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const ids = ["about", "skills", "projects", "credentials", "services", "contact"];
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

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full px-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4"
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
              ? "max-w-5xl rounded-full liquid-glass-nav px-3.5 py-2 sm:px-5"
              : "max-w-7xl rounded-2xl border border-transparent bg-transparent px-2 py-2 sm:px-4"
          }`}
        >
          {/* Brand Monogram */}
          <Link
            href="/"
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2"
            aria-label={`${SITE_CONFIG.brand.name} — Home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-900/12 bg-white/85 font-mono text-xs font-semibold tracking-tight text-slate-950 shadow-sm transition-colors group-hover:border-blue-700/35 group-hover:text-blue-700">
              {SITE_CONFIG.brand.initials}
            </span>
            <span className="flex flex-col leading-[1.15]">
              <span className="font-display text-sm font-bold tracking-[-0.015em] text-slate-950">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="hidden font-mono text-[11px] tracking-[0.02em] text-slate-600 sm:block">
                CSE · Full-Stack &amp; Systems
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full glass-pill p-1 lg:flex"
          >
            {SITE_CONFIG.navigation.map((item) => {
              const isCaseStudyProject =
                pathname.startsWith("/projects") && item.href === "/#projects";
              const isActive = effectiveActiveSection === item.href || isCaseStudyProject;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex min-h-[36px] items-center rounded-full px-3.5 py-1.5 text-xs font-medium tracking-tight transition-colors ${
                    isActive ? "text-slate-950" : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/8"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <MagneticButton
                href="/#contact"
                variant="primary"
                className="!min-h-[38px] !px-4 !py-1.5 !text-xs"
                cursorLabel="Connect"
              >
                <span>Collaborate</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-pill text-slate-900 transition-colors hover:border-blue-700/30 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Frosted Glass Navigation Drawer */}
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
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/12 bg-white font-mono text-xs font-semibold text-slate-950">
                  {SITE_CONFIG.brand.initials}
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-slate-950">
                    {SITE_CONFIG.brand.name}
                  </p>
                  <p className="font-mono text-[11px] text-slate-600">
                    {SITE_CONFIG.contact.availabilityText}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full glass-panel-strong text-slate-950"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-2 py-6" aria-label="Mobile Links">
              {SITE_CONFIG.navigation.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex min-h-[52px] items-center justify-between rounded-2xl glass-panel px-5 py-3 font-display text-xl font-semibold text-slate-900 transition-colors active:bg-white"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-slate-400">0{idx + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-slate-900/10 pt-4">
              <Link
                href="/#contact"
                onClick={handleNavClick}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <p className="text-center font-mono text-[11px] text-slate-600">
                B.Tech CSE · Lovely Professional University · CGPA {SITE_CONFIG.education.cgpa}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
