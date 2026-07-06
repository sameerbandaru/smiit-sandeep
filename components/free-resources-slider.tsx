"use client";

import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Parallax, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/parallax";

const RESOURCES = [
  {
    id: 1,
    type: "Free Assessment",
    title: "AI Governance Readiness Check",
    description:
      "A structured diagnostic across six governance dimensions — regulatory readiness, AI inventory, risk, infrastructure, audit, and third-party oversight. Ten minutes. Returns a prioritised gap report.",
    cta: "Take the assessment →",
    meta: "No charge · Results within 24 hours",
    href: "#",
  },
  {
    id: 2,
    type: "Whitepaper",
    title: "AI Infrastructure for Regulated Industries",
    description:
      "Cloud architecture patterns, data-access design, identity controls, and compliance posture for financial services, healthcare, and critical-infrastructure AI deployments.",
    cta: "Download free →",
    meta: "PDF · 24 pages",
    href: "#",
  },
  {
    id: 3,
    type: "Newsletter",
    title: "The SMIIT Intelligence Brief",
    description:
      "Fortnightly analysis for technology and compliance leaders. EU AI Act updates, governance best practice, infrastructure design, and regulatory developments.",
    cta: "Subscribe →",
    meta: "Fortnightly · Cancel anytime",
    href: "#",
  },
];

export default function FreeResourcesSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 45);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const handleSlideChange = (swiper: SwiperType) => {
    setActiveIndex(swiper.activeIndex);
    setProgress(0);
  };

  return (
    <section className="relative bg-bg overflow-hidden py-16 md:py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 mb-8">
        <span className="section-label block mb-3">Free resources</span>
        <div>
          <h2 className="text-3xl md:text-5xl font-sentient text-ink tracking-tight leading-display">
            Start here, at no cost.
          </h2>
          <p className="mt-3 text-sm md:text-base text-ink2 max-w-xl">
            Three resources that give technology and compliance leaders immediate
            value — before any conversation about an engagement.
          </p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden rounded-2xl border border-line2 bg-surface">
        <Swiper
          modules={[Parallax, Autoplay]}
          parallax={true}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          speed={800}
          slidesPerView={1.15}
          spaceBetween={24}
          centeredSlides={true}
          grabCursor={true}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={handleSlideChange}
          className="w-full px-6 lg:px-8 min-h-[320px] md:min-h-[360px]"
          data-swiper-parallax="-23%"
        >
          {RESOURCES.map((resource) => (
            <SwiperSlide key={resource.id}>
              <div className="relative h-full flex items-center min-h-[320px] md:min-h-[360px]">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.02] to-teal-500/[0.02]" data-swiper-parallax="-200" />
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 rounded-full blur-3xl" data-swiper-parallax="-300" />
                <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 rounded-full blur-3xl" data-swiper-parallax="-100" />

                <div className="relative z-10 w-full px-4 md:px-10">
                  <div className="max-w-3xl">
                    <div className="mb-3" data-swiper-parallax="-80">
                      <span className="text-[10px] font-mono uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border-cyan-500/20 text-cyan-300">
                        {resource.type}
                      </span>
                    </div>

                    <h3
                      className="text-2xl md:text-3xl font-sentient text-ink tracking-tight leading-display mb-3"
                      data-swiper-parallax="-150"
                    >
                      {resource.title}
                    </h3>

                    <p
                      className="text-sm md:text-base text-ink2 leading-relaxed max-w-xl mb-5"
                      data-swiper-parallax="-200"
                    >
                      {resource.description}
                    </p>

                    <div
                      className="flex flex-wrap items-center gap-4"
                      data-swiper-parallax="-100"
                    >
                      <a
                        href={resource.href}
                        className="inline-flex items-center gap-1.5 text-sm font-mono font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent hover:from-cyan-300 hover:to-teal-300 transition-all duration-300"
                      >
                        {resource.cta}
                      </a>
                      <span className="text-xs font-mono text-ink3">{resource.meta}</span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center transition-all duration-200 hover:w-10 hover:h-10 hover:rounded-full hover:border hover:border-line2 hover:bg-bg/40 hover:backdrop-blur-sm group"
        >
          <svg className="w-5 h-5 text-ink3 group-hover:text-ink transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center transition-all duration-200 hover:w-10 hover:h-10 hover:rounded-full hover:border hover:border-line2 hover:bg-bg/40 hover:backdrop-blur-sm group"
        >
          <svg className="w-5 h-5 text-ink3 group-hover:text-ink transition-colors duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
