"use client";

import { useState } from "react";
import { motion, cubicBezier } from "framer-motion";

const COMPLIANCE_STANDARDS = [
  {
    label: "EU AI ACT",
    title: "European Union Artificial Intelligence Act",
    description: "Risk-based regulation for AI in EU markets. Article 6 active August 2025. High-risk systems, GPAI models, prohibited uses.",
    type: "REGULATION",
    details: [
      { name: "Scope", value: "All AI systems deployed or placed on the market in the European Union." },
      { name: "Fines", value: "Up to €35 million or 7% of global annual turnover for non-compliance." },
      { name: "Enforcement", value: "Phased roll-out starting from late 2024 through August 2025/2026." },
    ],
  },
  {
    label: "NIST AI RMF",
    title: "NIST AI Risk Management Framework 1.1",
    description: "Govern, Map, Measure, Manage – the operational risk framework underpinning all governance programme design.",
    type: "FRAMEWORK",
    details: [
      { name: "Core Functions", value: "Govern, Map, Measure, Manage to structure organizational AI safety." },
      { name: "Applicability", value: "Voluntary framework widely adopted by federal agencies and private enterprises." },
      { name: "Focus Areas", value: "Improving trustworthiness, reducing systemic bias, and establishing safety culture." },
    ],
  },
  {
    label: "ISO 42001",
    title: "ISO/IEC 42001 – AI Management Systems",
    description: "International standard for responsible AI management. The enterprise AI governance certification benchmark.",
    type: "STANDARD",
    details: [
      { name: "Standard Type", value: "Quality Management System (QMS) specifically engineered for AI lifecycle." },
      { name: "Controls", value: "System monitoring, logging, audit trails, risk assessments, and impact analysis." },
      { name: "Certification", value: "Auditable standard providing clear global market access and board assurance." },
    ],
  },
  {
    label: "ISO 27001",
    title: "ISO/IEC 27001 – Information Security",
    description: "Applied to AI systems, access controls, data classification, and identity across security and infrastructure work.",
    type: "STANDARD",
    details: [
      { name: "Focus", value: "Information Security Management System (ISMS) framework for corporate assets." },
      { name: "AI Controls", value: "Annex A security controls mapped to protect machine learning data pipelines." },
      { name: "Core Value", value: "Ensuring data confidentiality, integrity, availability, and strict access controls." },
    ],
  },
  {
    label: "DORA",
    title: "Digital Operational Resilience Act",
    description: "EU financial sector. ICT risk, incident classification, third-party AI vendor oversight. Mandatory from January 2025.",
    type: "REGULATION",
    details: [
      { name: "Target Sector", value: "Financial institutions and their critical third-party ICT/AI providers in the EU." },
      { name: "Key Pillars", value: "ICT risk management, incident reporting, operational testing, and vendor risk." },
      { name: "Deadline", value: "Mandatory compliance is fully enforced starting January 17, 2025." },
    ],
  },
  {
    label: "OWASP AI",
    title: "OWASP Top 10 for AI & LLM Applications",
    description: "Critical AI security risks – prompt injection, training-data exposure, insecure agent design, supply chain.",
    type: "SECURITY",
    details: [
      { name: "Threat Vector", value: "Addresses Prompt Injection, Model Poisoning, and Data Leakage." },
      { name: "Mitigation", value: "Input sanitization, output validation, and sandboxed execution environments." },
      { name: "Audience", value: "Designed for software developers, security teams, and product owners building LLM apps." },
    ],
  },
  {
    label: "GDPR",
    title: "GDPR – AI Application",
    description: "Data-protection obligations for AI-processed personal data, automated decision-making, and profiling.",
    type: "REGULATION",
    details: [
      { name: "Legal Basis", value: "Article 22 restrictions regarding automated individual decision-making and profiling." },
      { name: "User Rights", value: "Right to human intervention, right to receive explanation of automated outcomes." },
      { name: "DPIA", value: "Mandates Data Protection Impact Assessments for AI processes handling personal data." },
    ],
  },
];

const getBadgeStyles = (type: string) => {
  switch (type) {
    case "REGULATION":
      return "border-rose-500/30 text-rose-400 bg-rose-500/10";
    case "FRAMEWORK":
      return "border-blue-500/30 text-blue-400 bg-blue-500/10";
    case "STANDARD":
      return "border-emerald-500/30 text-emerald-400 bg-emerald-500/10";
    case "SECURITY":
      return "border-amber-500/30 text-amber-400 bg-amber-500/10";
    default:
      return "border-slate-500/30 text-slate-400 bg-slate-500/10";
  }
};

const contentVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.5 + i * 0.2,
      duration: 1,
      ease: cubicBezier(0.25, 0.4, 0.25, 1),
    },
  }),
};

export default function ComplianceSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const shapes = [
    { id: 1, color: "bg-accent/10", w: 600, h: 140, rotate: 12, top: "15%", left: "-10%", delay: 0.3 },
    { id: 2, color: "bg-accent/10", w: 500, h: 120, rotate: -15, top: "70%", right: "-10%", delay: 0.4 },
    { id: 3, color: "bg-accent/10", w: 300, h: 80, rotate: -8, bottom: "-5%", left: "5%", delay: 0.5 },
    { id: 4, color: "bg-accent/10", w: 200, h: 60, rotate: 20, top: "10%", right: "5%", delay: 0.6 },
    { id: 5, color: "bg-accent/10", w: 150, h: 40, rotate: -25, top: "5%", left: "20%", delay: 0.7 },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-start overflow-hidden bg-bg py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,199,0,0.04)_0%,transparent_50%),radial-gradient(circle_at_bottom_right,rgba(255,199,0,0.04)_0%,transparent_50%)] blur-3xl pointer-events-none" />
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute pointer-events-none will-change-transform"
          style={{
            width: shape.w,
            height: shape.h,
            top: shape.top,
            left: shape.left,
            right: shape.right,
            bottom: shape.bottom,
          }}
          initial={{ opacity: 0, y: -150, rotate: shape.rotate - 15 }}
          whileInView={{ opacity: 1, y: 0, rotate: shape.rotate }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: shape.delay }}
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className={`w-full h-full rounded-full border-[2px] border-line backdrop-blur-[2px] shadow-[0_0_40px_rgba(255,255,255,0.04)] overflow-hidden relative ${shape.color} bg-gradient-to-br from-transparent to-black/10 will-change-transform`}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)]" />
          </motion.div>
        </motion.div>
      ))}
      <div className="relative z-20 max-w-3xl mx-auto px-6 text-center flex flex-col items-center mb-16">
        <motion.h1
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={contentVariants}
          className="flex flex-col items-center justify-center"
        >
          <span className="section-label block mb-4">Regulatory standards</span>
          <span className="text-4xl sm:text-6xl md:text-7xl font-sentient text-ink tracking-tight leading-display">
            Every engagement anchored to
          </span>
          <span className="text-4xl sm:text-6xl md:text-7xl font-sentient text-accent mt-4 tracking-tight leading-display">
            recognised standards.
          </span>
        </motion.h1>
        <motion.p
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={contentVariants}
          className="text-ink3 font-light leading-relaxed text-base sm:text-lg md:text-xl max-w-xl mx-auto mt-8"
        >
          Consulting without a traceable regulatory basis is just opinion. Every engagement references a recognised international standard or regulation — so you can take it to your board and your regulator.
        </motion.p>
      </div>
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 mb-12">
        <div className="border-t border-line flex flex-col">
          {COMPLIANCE_STANDARDS.map((item, index) => {
            return (
              <div
                key={item.label}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="group relative w-full border-b border-line transition-all duration-300 cursor-pointer overflow-hidden px-4 md:px-6 py-6 md:py-8 bg-transparent hover:bg-white/[0.02]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-8 items-start relative z-10">
                  <span className="font-mono text-xs tracking-widest text-accent font-semibold uppercase pt-1">
                    {item.label}
                  </span>
                  <h3 className="text-base md:text-lg font-sans font-semibold text-ink leading-snug pt-0.5 group-hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.25)] transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink3 font-light leading-relaxed pr-4">
                    {item.description}
                  </p>
                  <div className="lg:flex lg:justify-end">
                    <span className={`text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded border w-max block ${getBadgeStyles(item.type)}`}>
                      {item.type}
                    </span>
                  </div>
                </div>
                <motion.div
                  initial={false}
                  animate={{
                    height: openIndex === index ? "auto" : 0,
                    opacity: openIndex === index ? 1 : 0,
                    marginTop: openIndex === index ? 24 : 0,
                  }}
                  transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
                  className="overflow-hidden relative z-10"
                >
                  <div className="pt-6 border-t border-line/50 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {item.details.map((detail) => (
                      <div key={detail.name} className="flex flex-col gap-1.5 p-4 rounded-xl bg-surface border border-line">
                        <span className="text-xs font-mono tracking-wider text-accent font-medium">
                          {detail.name}
                        </span>
                        <p className="text-xs text-ink2/70 leading-relaxed font-light">
                          {detail.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bg/80 via-transparent to-bg pointer-events-none z-10" />
    </section>
  );
}
