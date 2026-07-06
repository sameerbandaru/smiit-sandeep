"use client";

import { useState } from "react";
import BorderGlow from "@/components/ui/border-glow";

const INDUSTRIES = [
  {
    id: 1,
    number: "01",
    title: "Financial Services & Insurance",
    description:
      "Banks, insurers, and fintech firms navigating DORA, EU AI Act compliance, and AI adoption within tightly regulated environments.",
    tags: ["DORA", "EU AI Act", "FCA", "PRA", "GDPR"],
  },
  {
    id: 2,
    number: "02",
    title: "Healthcare & Life Sciences",
    description:
      "Providers and pharmaceutical companies where AI governance must address patient safety, data protection, and device regulation at once.",
    tags: ["GDPR", "MDR", "ISO 13485", "NHS"],
  },
  {
    id: 3,
    number: "03",
    title: "Energy & Critical Infrastructure",
    description:
      "Energy and utility organisations where AI must be governed to operational-resilience standards, and where failure carries systemic risk.",
    tags: ["NIS2", "ISO 27001", "CNI", "OT Security"],
  },
];

export default function IndustriesSection() {
  const [expanded, setExpanded] = useState(0);

  return (
    <section className="relative bg-bg overflow-hidden py-16 md:py-20">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 mb-8">
        <span className="section-label block mb-3">Industries</span>
        <div>
          <h2 className="text-3xl md:text-5xl font-sentient text-ink tracking-tight leading-display max-w-3xl">
            Where governance and infrastructure carry the most weight.
          </h2>
          <p className="mt-3 text-sm md:text-base text-ink2 max-w-xl">
            We focus on industries where getting AI right is non-optional — where governance
            failures are measured in regulatory, financial, and operational terms.
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-3 lg:gap-2 xl:gap-3">
          {INDUSTRIES.map((industry, i) => {
            const isExpanded = expanded === i;

            return (
              <BorderGlow
                key={industry.id}
                className="transition-all duration-[400ms] ease-in-out cursor-pointer"
                backgroundColor="#141414"
                borderRadius={16}
                glowColor="47 100 50"
                colors={['#FFC700', '#FFE066', '#B8860B']}
                glowRadius={36}
                glowIntensity={1.2}
                coneSpread={22}
                style={{ flex: isExpanded ? "4 1 0%" : "3 1 0%" }}
              >
                <div
                  onMouseEnter={() => setExpanded(i)}
                  className="relative z-10 h-full flex flex-col p-5 md:p-6 min-h-[240px]"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-2xl md:text-3xl font-mono font-bold text-ink/5 leading-none">
                      {industry.number}
                    </span>
                    {!isExpanded && (
                      <svg className="w-4 h-4 text-ink3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    )}
                  </div>

                  <h3 className="text-lg md:text-xl font-sentient text-ink tracking-tight leading-snug mb-2">
                    {industry.title}
                  </h3>

                  <div
                    className="overflow-hidden transition-all duration-[400ms] ease-in-out flex-1"
                    style={{ opacity: isExpanded ? 1 : 0 }}
                  >
                    <div className={isExpanded ? "" : "invisible"}>
                      <p className="text-xs md:text-sm text-ink2 leading-relaxed mb-4 max-w-lg">
                        {industry.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-line">
                        {industry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2.5 py-1 rounded-full border border-line2 bg-bg text-ink3"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </BorderGlow>
            );
          })}
        </div>
      </div>
    </section>
  );
}
