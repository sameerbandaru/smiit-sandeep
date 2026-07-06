"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import BorderGlow from "@/components/ui/border-glow";

const BOOKING_OPTIONS = [
  {
    id: "initial-discovery",
    title: "Initial Discovery",
    duration: "30 min",
    description: "Tell us what you are working on",
    calUrl: "https://cal.com/smiit/initial-discovery"
  },
  {
    id: "technical-consulting",
    title: "Technical Consulting Session",
    duration: "60 min",
    description: "Governance, infrastructure, agents, transformation",
    calUrl: "https://cal.com/smiit/technical-consulting"
  },
  {
    id: "partnership-collaboration",
    title: "Partnership or Collaboration",
    duration: "30 min",
    description: "Technology partners, speaking, research",
    calUrl: "https://cal.com/smiit/partnership"
  }
];

export default function BookingSection() {
  const [selectedOption, setSelectedOption] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const left = leftRef.current;
      const right = rightRef.current;
      if (!section || !left || !right) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        left,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      ).fromTo(
        right,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );
    },
    { scope: sectionRef }
  );

  const handleBook = () => {
    window.open(BOOKING_OPTIONS[selectedOption].calUrl, "_blank");
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="relative section-pad overflow-hidden border-t border-line bg-bg noise-overlay"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-surface via-transparent to-accent/[0.02] pointer-events-none" />
      <div className="glow-orb w-[600px] h-[600px] -top-40 -left-40 bg-accent/[0.03] pointer-events-none" />
      <div className="glow-orb w-[400px] h-[400px] -bottom-30 -right-20 bg-accent/[0.04] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Context / Content */}
          <div ref={leftRef} className="lg:col-span-7 space-y-8 will-change-transform">
            <div>
              <span className="section-label block mb-6 max-w-max uppercase tracking-wider font-mono text-xs text-accent">
                Talk to us
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-sentient text-ink tracking-tight leading-display">
                A direct conversation. <br />
                <span className="text-accent font-sentient italic">No process required.</span>
              </h2>
              <p className="mt-6 text-sm md:text-base lg:text-lg text-ink3 font-light leading-relaxed max-w-2xl">
                Tell us what your organisation is working on. We will give you an
                honest view of whether and how we can help — and what a useful
                next step looks like. All first conversations are at no charge.
              </p>
            </div>

            <ul className="space-y-4">
              {[
                "No charge for initial conversations",
                "Response within one business day",
                "Senior-level engagement from the first call",
                "Practical next steps, not a sales process"
              ].map((benefit, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3 text-sm md:text-base text-ink/90 font-light"
                >
                  <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-accent/10 border border-accent/20">
                    <svg className="w-3 h-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {benefit}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right Column: Interactive Cal Widget Card */}
          <div ref={rightRef} className="lg:col-span-5 will-change-transform w-full max-w-md mx-auto lg:mx-0">
            <BorderGlow
              glowColor="40 80 80"
              backgroundColor="#121212"
              borderRadius={16}
              glowIntensity={0.6}
              colors={["#FFC700", "#141414", "#FFC700"]}
              className="p-6 md:p-8 border border-line2 shadow-2xl relative overflow-hidden"
            >
              {/* Card Top Border Accent */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent/50 via-accent to-accent/50" />

              {/* Widget Header */}
              <div className="space-y-2 mb-8">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-accent uppercase">
                    SMIIT CyberAI
                  </span>
                  <span className="text-[9px] font-mono text-ink3 uppercase">
                    London, UK · GMT
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-sentient text-ink font-light leading-snug">
                  Schedule a conversation
                </h3>
                <p className="text-xs text-ink3 font-light">
                  Video call or telephone · Instant calendar confirmation
                </p>
              </div>

              {/* Booking Options List */}
              <div className="space-y-3 mb-8">
                {BOOKING_OPTIONS.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  return (
                    <button
                      key={option.id}
                      onClick={() => setSelectedOption(idx)}
                      className={`relative w-full text-left p-4 rounded-xl transition-all duration-300 border focus:outline-none flex items-start justify-between gap-4 cursor-pointer group ${
                        isSelected
                          ? "border-accent bg-accent/[0.04] shadow-[0_0_15px_rgba(255,199,0,0.05)]"
                          : "border-line bg-transparent hover:bg-white/[0.01] hover:border-line2"
                      }`}
                    >
                      {/* Active highlight background border animation */}
                      {isSelected && (
                        <motion.div
                          layoutId="active-option-border"
                          className="absolute inset-0 rounded-xl border border-accent pointer-events-none"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      
                      <div className="space-y-1 relative z-10">
                        <h4 className={`text-sm font-semibold transition-colors duration-300 ${
                          isSelected ? "text-ink" : "text-ink2/85 group-hover:text-ink"
                        }`}>
                          {option.title}
                        </h4>
                        <p className="text-xs text-ink3 font-light leading-normal">
                          {option.description}
                        </p>
                      </div>
                      
                      <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded border flex-shrink-0 relative z-10 transition-colors duration-300 ${
                        isSelected 
                          ? "border-accent/40 bg-accent/10 text-accent" 
                          : "border-line bg-surface text-ink3 group-hover:text-ink group-hover:border-line2"
                      }`}>
                        {option.duration}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* CTA Booking Button */}
              <div className="space-y-4">
                <button
                  onClick={handleBook}
                  className="w-full relative py-3.5 px-6 rounded-xl font-mono text-xs font-bold tracking-widest text-bg bg-accent hover:bg-accent-soft border border-accent hover:text-accent transition-all duration-300 shadow-lg shadow-accent/10 flex items-center justify-center gap-2 group cursor-pointer overflow-hidden"
                >
                  <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-shine" />
                  <span className="relative z-10">BOOK VIA CAL.COM</span>
                  <svg className="w-3.5 h-3.5 relative z-10 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
                <div className="flex items-center justify-between text-[10px] font-mono text-ink3 px-1">
                  <span>Powered by Cal.com</span>
                  <span>Instant confirmation</span>
                </div>
              </div>

            </BorderGlow>
          </div>

        </div>
      </div>
    </section>
  );
}
