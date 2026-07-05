"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ARTICLES = [
  {
    id: 1,
    category: "AI Agents & MCP",
    date: "May 2026",
    title: "Connecting Enterprise Systems to AI via MCP: An Architecture Guide",
    description:
      "Production MCP server design — authentication patterns, access controls, and governance for enterprise agent integrations.",
    hasDownload: true,
    href: "#",
  },
  {
    id: 2,
    category: "AI Governance",
    date: "April 2026",
    title: "EU AI Act Enforcement: What Regulated Organisations Must Do Now",
    description:
      "Article 6 is active. AI inventory, risk classification, and technical documentation — the actions that cannot be deferred.",
    hasDownload: true,
    href: "#",
  },
  {
    id: 3,
    category: "AI Infrastructure",
    date: "March 2026",
    title: "Cloud Architecture for AI Workloads in Regulated Industries",
    description:
      "The infrastructure decisions — landing zones, data access, identity controls — that financial-services AI deployments require.",
    hasDownload: true,
    href: "#",
  },
  {
    id: 4,
    category: "AI Governance",
    date: "March 2026",
    title: "The Real Cost of AI Governance Debt",
    description:
      "A maturity model and remediation framework for boards navigating undocumented AI governance obligations.",
    hasDownload: false,
    href: "#",
  },
  {
    id: 5,
    category: "AI Agents & MCP",
    date: "February 2026",
    title: "Governing Autonomous AI Systems: Accountability, Audit & Control",
    description:
      "When AI acts without direct instruction, governance changes. A framework for accountability and meaningful human oversight.",
    hasDownload: true,
    href: "#",
  },
  {
    id: 6,
    category: "Transformation",
    date: "January 2026",
    title: "Why AI Transformation Programmes Stall After the Pilot",
    description:
      "The governance and infrastructure gaps that determine which AI pilots scale — and which stay proofs of concept.",
    hasDownload: false,
    href: "#",
  },
];

const CATEGORIES = ["All topics", "AI Governance", "Infrastructure", "AI Agents", "Transformation"];

export default function IntelligenceHub() {
  const [activeCategory, setActiveCategory] = useState("All topics");

  const filtered =
    activeCategory === "All topics"
      ? ARTICLES
      : ARTICLES.filter((a) => a.category === activeCategory);

  return (
    <section className="relative bg-surface overflow-hidden py-24 md:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
        <span className="section-label block mb-4">Intelligence Hub</span>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl font-sentient text-ink tracking-tight leading-display">
              Intelligence Hub
            </h2>
            <p className="mt-3 text-base text-ink2 max-w-xl">
              Analysis, guides, and frameworks for AI governance and infrastructure.
            </p>
          </div>
          <a
            href="#"
            className="text-xs font-mono uppercase tracking-widest text-cyan-400 hover:text-ink transition-colors shrink-0"
          >
            All articles →
          </a>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-mono uppercase tracking-widest px-4 py-2 rounded-full border transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-cyan-500 to-teal-500 text-white border-transparent font-semibold shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                  : "bg-transparent text-ink3 border-line2 hover:border-cyan-500/40 hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((article) => (
              <a
                key={article.id}
                href={article.href}
                className="group relative flex flex-col rounded-2xl border border-line2 bg-bg p-6 transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.35)] hover:border-cyan-500/30 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.03] to-teal-500/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-teal-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-sm" />
                <div className="flex items-center justify-between gap-3 mb-4 relative z-10">
                  <span className="text-[10px] font-mono uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border-cyan-500/20 text-cyan-300 group-hover:from-cyan-500/20 group-hover:to-teal-500/20 transition-all duration-300">
                    {article.category}
                  </span>
                  {article.hasDownload && (
                    <span className="text-[10px] font-mono text-ink3 flex items-center gap-1 group-hover:text-cyan-400 transition-colors duration-300">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-ink3 mb-3 relative z-10">{article.date}</span>
                <h3 className="text-base md:text-lg font-sans font-semibold text-ink leading-snug mb-2 relative z-10 group-hover:bg-gradient-to-r group-hover:from-cyan-300 group-hover:to-teal-300 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                  {article.title}
                </h3>
                <p className="text-sm text-ink3 leading-relaxed flex-1 mb-4 relative z-10">
                  {article.description}
                </p>
                <div className="flex items-center gap-3 text-xs font-mono text-ink3 mt-auto pt-4 border-t border-line relative z-10">
                  <span className="hover:text-ink transition-colors">LinkedIn Article</span>
                  <span className="text-line2">·</span>
                  <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent font-semibold group-hover:from-cyan-300 group-hover:to-teal-300 transition-all duration-300">
                    {article.hasDownload ? "Read + Download →" : "Read →"}
                  </span>
                </div>
              </a>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
