"use client";

import { useRef, useEffect, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const MARQUEE_ITEMS = [
  "EU AI Act",
  "NIST AI RMF 1.1",
  "ISO/IEC 42001",
  "AI Governance",
  "AI Infrastructure",
  "Forward-Deployed Engineering",
  "Red Teaming",
  "Zero Trust CNAPP",
  "Secrets Management",
  "MCP Integrations",
  "DORA Compliance",
  "AWS",
  "Azure",
  "GCP",
  "MITRE ATLAS",
  "OWASP AI Top 10",
];

const REPEATS = 2;

export function FloatingCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<ReturnType<typeof gsap.to> | null>(null);
  const [paused, setPaused] = useState(false);

  const repeated = Array.from({ length: REPEATS }, () => MARQUEE_ITEMS).flat();

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track || prefersReducedMotion()) return;

      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 42,
        repeat: -1,
      });
    },
    { scope: wrapRef }
  );

  useEffect(() => {
    if (tweenRef.current) {
      tweenRef.current.paused(paused);
    }
  }, [paused]);

  return (
    <div
      ref={wrapRef}
      className="overflow-hidden border-y border-[var(--line2)] bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="marquee-fade">
        <div
          ref={trackRef}
          className="inline-flex whitespace-nowrap will-change-transform"
        >
          {repeated.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center px-7 py-5 text-sm md:text-base text-ink2/60 font-mono tracking-wide whitespace-nowrap"
            >
              {item}
              <span className="ml-7 w-1 h-1 rounded-full bg-ink3/30" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
