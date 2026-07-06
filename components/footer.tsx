"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";

const INTELLIGENCE_LINKS = [
  { label: "Intelligence Hub", href: "#insights" },
  { label: "Whitepapers", href: "#resources" },
  { label: "Architecture Guides", href: "#resources" },
  { label: "Newsletter", href: "#resources" },
  { label: "Free Assessment", href: "#resources" },
];

const FRAMEWORKS_LINKS = [
  { label: "EU AI Act", href: "#standards" },
  { label: "NIST AI RMF", href: "#standards" },
  { label: "ISO 42001", href: "#standards" },
  { label: "DORA", href: "#standards" },
  { label: "OWASP AI", href: "#standards" },
];

const COMPANY_LINKS = [
  { label: "About", href: "#" },
  { label: "Industries", href: "#industries" },
  { label: "Collaborate", href: "#booking" },
  { label: "Contact", href: "#booking" },
];

const FOOTER_COLS = [
  { title: "Company", links: COMPANY_LINKS },
  { title: "Frameworks", links: FRAMEWORKS_LINKS },
  { title: "Intelligence", links: INTELLIGENCE_LINKS },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const gridItemsRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const footer = footerRef.current;
      const gridItems = gridItemsRef.current;
      const border = borderRef.current;
      const bottom = bottomRef.current;
      if (!footer || !gridItems || !border || !bottom) return;

      const items = gridItems.children;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footer,
          start: "top bottom",
          end: "bottom bottom",
          toggleActions: "play none none none",
        },
      });

      // Animate top border scale
      tl.fromTo(
        border,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.2, ease: "power3.inOut" }
      );

      // Stagger columns loading
      tl.fromTo(
        items,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
        "-=0.7"
      );

      // Animate bottom footer row
      tl.fromTo(
        bottom,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
        "-=0.4"
      );
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative w-full min-h-[55vh] bg-bg border-t border-line overflow-hidden flex flex-col justify-between noise-overlay"
    >
      {/* Dark background effects matching theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/40 to-surface/80 pointer-events-none" />
      <div className="glow-orb w-[600px] h-[600px] -bottom-40 -left-40 bg-accent/[0.03] pointer-events-none" />
      <div className="glow-orb w-[600px] h-[600px] -bottom-40 -right-40 bg-accent/[0.02] pointer-events-none" />

      {/* Decorative vertical grid line accents */}
      <div className="absolute left-[33%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-line to-transparent opacity-20 pointer-events-none" />
      <div className="absolute left-[66%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-line to-transparent opacity-20 pointer-events-none" />

      {/* Top scale-in border */}
      <div ref={borderRef} className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-line2 to-transparent origin-center" />

      {/* Core Layout container - flex fill */}
      <div className="container mx-auto max-w-7xl px-6 lg:px-8 pt-16 md:pt-20 pb-12 flex-grow flex flex-col justify-center relative z-10">
        <div
          ref={gridItemsRef}
          className="flex flex-col lg:flex-row gap-y-16 gap-x-16"
        >
          {/* Left: Logo, Info & Social */}
          <div className="lg:w-[40%] space-y-6">
            <Link href="/" className="flex items-center gap-2.5 shrink-0 group w-max">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-md bg-accent font-mono text-xs font-semibold text-bg transition-transform duration-300 group-hover:scale-105">
                SC
              </span>
              <span className="text-sm font-semibold tracking-tight text-ink group-hover:text-ink2 transition-colors duration-300">
                SMIIT CyberAI
              </span>
            </Link>
            
            <p className="text-sm text-ink/65 font-light leading-relaxed max-w-xs">
              AI Governance and Infrastructure Consultancy for regulated enterprise. Specialist, independent, and anchored in practice. London, UK.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="px-3.5 py-1.5 rounded-lg border border-line bg-surface/50 hover:bg-accent hover:border-accent hover:text-bg text-xs font-mono font-medium text-ink/65 transition-all duration-300 cursor-pointer"
              >
                LinkedIn
              </Link>
              <Link
                href="https://x.com"
                target="_blank"
                className="px-3.5 py-1.5 rounded-lg border border-line bg-surface/50 hover:bg-accent hover:border-accent hover:text-bg text-xs font-mono font-medium text-ink/65 transition-all duration-300 cursor-pointer"
              >
                X
              </Link>
              <Link
                href="mailto:contact@smiit.ai"
                className="px-3.5 py-1.5 rounded-lg border border-line bg-surface/50 hover:bg-accent hover:border-accent hover:text-bg text-xs font-mono font-medium text-ink/65 transition-all duration-300 cursor-pointer"
              >
                Email
              </Link>
            </div>
          </div>

          {/* Right: Company, Frameworks, Intelligence in a row */}
          <div className="lg:w-[60%] flex flex-wrap gap-x-16 gap-y-12">
            {FOOTER_COLS.map((col) => (
              <div key={col.title} className="space-y-4 min-w-[120px]">
                <h4 className="text-[10px] font-mono font-semibold uppercase tracking-wider text-accent/80">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-light text-ink/65 hover:text-ink transition-colors duration-200 hover:underline decoration-accent/60 underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Legal Links */}
      <div ref={bottomRef} className="w-full border-t border-line bg-surface/10 py-8 relative z-10">
        <div className="container mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] font-mono text-ink/60 tracking-tight text-center md:text-left">
            © 2026 SMIIT CyberAI. London, UK. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-[11px] font-mono text-ink/60">
            <Link href="#privacy" className="hover:text-accent transition-colors duration-200 hover:underline decoration-accent/40 underline-offset-4">
              Privacy
            </Link>
            <Link href="#terms" className="hover:text-accent transition-colors duration-200 hover:underline decoration-accent/40 underline-offset-4">
              Terms
            </Link>
            <Link href="#cookies" className="hover:text-accent transition-colors duration-200 hover:underline decoration-accent/40 underline-offset-4">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
