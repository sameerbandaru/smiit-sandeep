"use client";

import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export function GovernanceGap() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const counterDone = useRef(false);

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
          scrub: 1.5,
        },
      });

      tl.fromTo(
        left,
        { y: 100, opacity: 0.75 },
        { y: 0, opacity: 1, duration: 1 }
      ).fromTo(
        right,
        { y: 80, opacity: 0.75 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.4"
      );
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const counter = counterRef.current;
    const section = sectionRef.current;
    if (!counter || !section || counterDone.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting || counterDone.current) return;

        counterDone.current = true;
        observer.disconnect();

        const start = 37;
        const end = 73;
        const duration = 1200;
        const startTime = performance.now();

        const tick = (now: number) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - (1 - progress) * (1 - progress);
          const current = Math.round(start + (end - start) * eased);
          counter.textContent = current.toString();
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative section-pad overflow-hidden noise-overlay"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-surface via-transparent to-accent/5" />
      <div className="glow-orb w-[500px] h-[500px] -top-32 -right-32 bg-accent/[0.07]" />
      <div className="glow-orb w-[300px] h-[300px] -bottom-20 -left-20 bg-accent/[0.04]" />

      <div className="container mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <span className="section-label block mb-10 max-w-max">
          Governance Gap
        </span>

        <div className="grid md:grid-cols-2 gap-16 md:gap-28">
          <div ref={leftRef} className="will-change-transform">
            <div className="text-7xl sm:text-8xl md:text-9xl font-sentient font-bold leading-[1] tracking-tight text-accent">
              <span ref={counterRef}>37</span>%
            </div>
            <p className="text-2xl sm:text-3xl md:text-4xl font-sentient font-light text-ink/90 mt-5 leading-[1.15] tracking-tight max-w-sm">
              of organisations have deployed AI without a governance framework.
            </p>
          </div>

          <div
            ref={rightRef}
            className="will-change-transform space-y-12"
          >
            <p className="text-[1.05rem] sm:text-[1.125rem] font-[350] text-ink2 leading-[1.85] tracking-[0.01em]">
              The pressure to adopt AI quickly has opened a wide governance gap
              across regulated industries. Organisations have built AI-assisted
              workflows and begun deploying agents — without the risk
              frameworks, audit structures, or infrastructure governance that
              regulators, boards, and customers are starting to demand.
            </p>

            <div className="blockquote-accent">
              <p className="font-sentient font-light italic text-[1.125rem] sm:text-[1.25rem] text-accent/90 leading-[1.65]">
                &ldquo;The organisations that govern AI well will not just avoid
                regulatory risk — they will move faster, with greater
                confidence, than those who do not.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
