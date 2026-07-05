"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const NAV_ITEMS = [
  { label: "Services", href: "#services" },
  { label: "Standards", href: "#standards" },
  { label: "Insights", href: "#insights" },
  { label: "Industries", href: "#industries" },
  { label: "Resources", href: "#resources" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 32);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      header,
      { y: -12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, ease: "power3.out" }
    );
    return () => { tween.kill(); };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-[background,border] duration-300 ${
        scrolled ? "glass" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between lg:px-8">
        <Link
          href="/"
          prefetch={false}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <span className="inline-flex items-center justify-center h-7 w-7 rounded-md bg-accent font-mono text-xs font-semibold text-bg">
            SC
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            SMIIT CyberAI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[13px] text-ink3 hover:text-ink transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 pl-7 border-l border-line">
            <Link
              href="#resources"
              className="hidden sm:inline-flex text-[13px] font-medium text-ink3 hover:text-ink transition-colors"
            >
              Readiness check
            </Link>
            <Link
              href="#booking"
              className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-bg hover:bg-accent/90 transition-colors"
            >
              Book a call
            </Link>
          </div>
        </div>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center h-10 w-10 text-ink2 hover:text-ink transition-colors"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
      </nav>

      {mobileOpen && (
        <div className="md:hidden border-t border-line bg-bg/95 backdrop-blur">
          <div className="px-6 py-5 flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[15px] text-ink2 hover:text-ink"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="#booking"
              className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-bg"
              onClick={() => setMobileOpen(false)}
            >
              Book a call
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
