"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { TuaHorizontalLogo, TuaPatternBand } from "@/components/BrandMark";
import { EDITORIAL_EASE } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Curriculum", href: "#curriculum" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "FAQs", href: "#faqs" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-[72px] w-full transition-colors duration-300 ${
          scrolled
            ? "bg-warm-white/92 backdrop-blur-md border-b border-charcoal/10 shadow-[0_1px_16px_rgba(25,25,25,0.04)]"
            : "bg-warm-white/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Official Horizontal Logo — Top-Left per Brand Guidelines */}
          <a
            href="#top"
            aria-label="The Upgrade Academy Home"
            className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vermilion rounded-sm"
          >
            <TuaHorizontalLogo theme="light" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-2 text-sm font-semibold text-charcoal/80 transition-colors hover:text-charcoal after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-vermilion after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="#apply"
              className="group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-vermilion px-5 text-sm font-bold text-warm-white transition-all duration-200 hover:bg-vermilion-dark active:scale-[0.98]"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile Hamburger Trigger (44x44px minimum tap target) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-charcoal/15 text-charcoal transition-colors hover:bg-charcoal/5 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Charcoal Slide-Out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-charcoal/60 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="absolute top-0 right-0 flex h-full w-full max-w-[340px] flex-col bg-charcoal text-warm-white shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div className="flex h-[72px] items-center justify-between border-b border-warm-white/10 px-5">
                <TuaHorizontalLogo theme="dark" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-warm-white/15 text-warm-white transition-colors hover:bg-warm-white/10"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <TuaPatternBand orientation="horizontal" className="h-2.5 opacity-90" />

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[52px] items-center justify-between border-b border-warm-white/8 text-lg font-bold tracking-tight text-warm-white/90 transition-colors hover:text-peach"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-semibold text-peach/60">
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="border-t border-warm-white/10 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <p className="mb-3 font-editorial italic text-xs text-peach">
                  &ldquo;You will not remain where you started.&rdquo;
                </p>
                <a
                  href="#apply"
                  onClick={() => setMobileOpen(false)}
                  className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-vermilion px-5 text-base font-bold text-warm-white transition-all hover:bg-vermilion-dark active:scale-[0.98]"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
