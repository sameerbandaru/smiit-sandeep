import Link from "next/link";

export default function GovernedCTA() {
  return (
    <section className="relative bg-bg border-t border-line overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-surface/60 pointer-events-none" />
      <div className="glow-orb w-[500px] h-[500px] -top-32 left-1/2 -translate-x-1/2 bg-accent/[0.04] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-24 md:py-32 text-center">
        <div className="flex items-center justify-center gap-2.5 mb-6">
          <span className="inline-flex items-center justify-center h-7 w-7 rounded-md bg-accent font-mono text-xs font-semibold text-bg">
            SC
          </span>
          <span className="text-sm font-semibold tracking-tight text-ink">
            SMIIT CyberAI
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-sentient text-ink tracking-tight leading-display mb-5">
          Your AI. <span className="text-accent">Properly governed.</span>
        </h2>

        <p className="text-sm md:text-base text-ink3 leading-relaxed max-w-xl mx-auto mb-10">
          The specialist consulting firm for AI governance frameworks and AI
          infrastructure in regulated industries. From EU AI Act compliance to
          the cloud architecture that makes AI scale reliably.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="#booking"
            className="inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-bg hover:bg-accent/90 transition-colors"
          >
            Book a discovery call
          </Link>
          <Link
            href="#resources"
            className="inline-flex items-center justify-center rounded-full border border-line2 px-7 py-3.5 text-sm font-medium text-ink3 hover:text-ink hover:border-ink3/40 transition-all"
          >
            Take the free assessment
          </Link>
        </div>
      </div>
    </section>
  );
}
