"use client";

import Link from "next/link";
import { GL } from "./gl";
import { ChevronDown, ArrowRight } from "lucide-react";
import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";

export function Hero() {
  const [hovering, setHovering] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      headingRef.current,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.9 }
    ).fromTo(
      subtitleRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7 },
      "+=0.25"
    ).fromTo(
      buttonsRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.6 },
      "+=0.2"
    );
  }, []);

  return (
    <div className="flex flex-col h-svh relative text-white">
      <GL hovering={hovering} />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none" />

      <div className="pb-20 mt-auto text-center relative z-10">
        <h1
          ref={headingRef}
          className="text-5xl sm:text-6xl md:text-7xl leading-[1.08] tracking-tight font-sentient"
        >
          <span className="font-[250] tracking-tight">Most enterprise AI is</span>{" "}
          <span className="text-gradient-accent font-light italic drop-shadow-[0_0_12px_rgba(255,199,0,0.3)]">
            ungoverned
          </span>
          <br />
          <span className="text-4xl sm:text-5xl md:text-6xl font-[300] tracking-wide text-white/85">
            We change that
          </span>
        </h1>

        <div ref={subtitleRef}>
          <p className="font-sans text-base sm:text-lg font-medium text-white/70 text-balance mt-8 max-w-[520px] mx-auto tracking-wide leading-relaxed">
            <span className="block w-8 h-px bg-accent/60 mx-auto mb-5" />
            SMIIT CyberAI is the specialist consulting firm for{" "}
            <span className="text-gradient-accent">AI governance</span>.
          </p>
        </div>

        <div
          ref={buttonsRef}
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/#contact">
            <span
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold tracking-wider text-white/70 backdrop-blur-sm transition-all duration-300 hover:border-white/40 hover:bg-white/5 hover:text-white"
            >
              Explore our services
              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </span>
          </Link>
          <Link href="/#contact">
            <span
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="group inline-flex items-center gap-2 rounded-full bg-white/70 px-8 py-3 text-sm font-semibold tracking-wider text-black transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_24px_rgba(255,255,255,0.25)]"
            >
              Book a Call
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <ChevronDown size={20} className="scroll-indicator text-white/40" />
      </div>
    </div>
  );
}
