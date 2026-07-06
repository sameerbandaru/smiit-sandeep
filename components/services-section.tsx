"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import SplitText from "@/components/ui/split-text";

const SERVICES = [
  {
    id: "s1",
    tag: "ENGINEERING",
    title: "Software Engineering",
    description: "Building scalable, resilient, and high-performance applications tailored to complex business needs.",
    bullets: ["Custom Web & Mobile Apps", "API Design & Integration", "Legacy System Modernization", "Cloud-Native Architecture"],
    frameworks: ["React", "Node.js", "Go", "AWS"],
  },
  {
    id: "s2",
    tag: "DESIGN",
    title: "Product Design",
    description: "Crafting intuitive and engaging user experiences backed by deep user research and elegant interfaces.",
    bullets: ["User Interface (UI) Design", "User Experience (UX) Research", "Interactive Prototyping", "Design Systems"],
    frameworks: ["Figma", "Framer", "Tailwind CSS"],
  },
  {
    id: "s3",
    tag: "DATA",
    title: "Data & Analytics",
    description: "Transforming raw data into actionable insights through advanced analytics and machine learning.",
    bullets: ["Data Warehousing", "Business Intelligence", "Predictive Modeling", "Real-time Dashboards"],
    frameworks: ["Python", "TensorFlow", "Snowflake", "dbt"],
  },
  {
    id: "s4",
    tag: "STRATEGY",
    title: "Digital Transformation",
    description: "Guiding organizations through comprehensive digital shifts to maintain competitive advantage.",
    bullets: ["Technology Audits", "Digital Roadmap Strategy", "Process Automation", "Agile Coaching"],
    frameworks: ["Scrum", "Kanban", "ITIL"],
  },
  {
    id: "s5",
    tag: "CLOUD",
    title: "Cloud Infrastructure",
    description: "Architecting resilient, highly available, and cost-effective cloud environments for enterprise scale.",
    bullets: ["Cloud Migration Services", "Serverless Computing", "Infrastructure as Code", "FinOps & Cost Optimization"],
    frameworks: ["AWS", "Terraform", "Docker", "Kubernetes"],
  },
  {
    id: "s6",
    tag: "SECURITY",
    title: "Cybersecurity & Compliance",
    description: "Fortifying digital assets against evolving threats while ensuring strict regulatory compliance standards.",
    bullets: ["Penetration Testing", "Security Audits", "Zero Trust Architecture", "Data Encryption"],
    frameworks: ["OWASP", "Auth0", "SonarQube"],
  },
  {
    id: "s7",
    tag: "AI / ML",
    title: "Artificial Intelligence",
    description: "Integrating intelligent automation and bespoke predictive models to heavily augment human capabilities.",
    bullets: ["Generative AI Integration", "Computer Vision Systems", "Natural Language Processing", "Model Fine-tuning"],
    frameworks: ["PyTorch", "OpenAI API", "Hugging Face"],
  },
  {
    id: "s8",
    tag: "WEB3",
    title: "Blockchain Solutions",
    description: "Building decentralized applications, distributed ledgers, and smart contracts for the new era of the internet.",
    bullets: ["Smart Contract Development", "DeFi Platforms", "Tokenomics", "Web3 Integration"],
    frameworks: ["Solidity", "Hardhat", "Ethers.js"],
  },
  {
    id: "s9",
    tag: "IoT",
    title: "Internet of Things",
    description: "Connecting physical devices to digital ecosystems for real-time monitoring and smart automation.",
    bullets: ["Firmware Development", "IoT Edge Computing", "Sensor Networks", "Real-time Telemetry"],
    frameworks: ["MQTT", "C++", "Arduino"],
  },
  {
    id: "s10",
    tag: "QA",
    title: "Quality Assurance",
    description: "Ensuring flawless execution through comprehensive automated testing and continuous performance monitoring.",
    bullets: ["End-to-End Testing", "Performance & Load Testing", "CI/CD Pipeline Integration", "Accessibility Testing"],
    frameworks: ["Cypress", "Jest", "Playwright"],
  },
];

const Icon = ({ name, className }: { name: string; className?: string }) => {
  if (name === "check") {
    return (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
    );
  }
  return null;
};

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const setupScroll = useCallback(() => {
    if (!ready) return;
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const scrollAmount = -(track.scrollWidth - window.innerWidth + 64);
      const tl = gsap.timeline();
      tl.to(track, { x: scrollAmount, ease: "none" });

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${Math.abs(scrollAmount) + window.innerHeight * 1.2}`,
        pin: pin,
        scrub: 0.8,
        animation: tl,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      });

      return () => {
        st.kill();
        tl.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    mm.add("(max-width: 767px)", () => {
      gsap.from(track.querySelectorAll(".service-card"), {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });

    return () => mm.revert();
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setupScroll(), 150);
    return () => clearTimeout(timer);
  }, [setupScroll, ready]);

  return (
    <section ref={sectionRef} className="relative bg-bg overflow-hidden">
      <div ref={pinRef} className="w-full min-h-screen flex flex-col justify-center pb-8 md:pb-0">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8 mb-8 md:mb-10 pt-16 md:pt-0">
          <span className="section-label block mb-4">Our practice</span>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <SplitText
                text="Services"
                tag="h2"
                className="text-4xl md:text-6xl font-sentient text-ink tracking-tight leading-display"
                delay={60}
                duration={0.9}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 48, rotateX: -30 }}
                to={{ opacity: 1, y: 0, rotateX: 0 }}
                threshold={0.2}
                rootMargin="-60px"
                textAlign="left"
              />
              {/* <p className="mt-3 text-base text-ink2 max-w-xl">
                Ten capabilities. One practice. Zero compromise.
              </p> */}
            </div>
            <p className="text-xs font-mono uppercase tracking-widest text-ink3">
              scroll to explore →
            </p>
          </div>
        </div>
        <div>
          <div ref={trackRef} className="flex gap-6 md:gap-8 px-6 lg:px-8 w-max will-change-transform">
            {SERVICES.map((service, index) => (
              <article
                key={service.id}
                className="service-card group relative flex flex-col shrink-0 w-[88vw] md:w-[72vw] lg:w-[58vw] xl:w-[48vw] min-h-[420px] md:min-h-[480px] rounded-3xl border border-line2 bg-surface p-8 md:p-10 transition-all duration-300 ease-in-out hover:border-accent/40 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <span className="text-xs font-mono uppercase tracking-widest text-accent font-semibold">
                    {service.tag}
                  </span>
                  <span className="text-5xl md:text-6xl font-mono font-bold text-ink/5 leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-sentient text-ink mb-3 tracking-tight leading-display">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-ink2 leading-relaxed mb-6 max-w-xl">
                  {service.description}
                </p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {service.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-ink2 font-medium">
                      <Icon name="check" className="mt-0.5 h-4 w-4 text-accent shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-6 border-t border-line">
                  {service.frameworks?.map((fw) => (
                    <span
                      key={fw}
                      className="text-xs font-mono px-3 py-1.5 rounded-full border border-line2 bg-bg text-ink3"
                    >
                      {fw}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
