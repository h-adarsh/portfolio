import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { flagshipProject } from "@/data/portfolioData";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function BentoShowcase() {
  const sectionRef = useRef(null);
  const scaleMediaRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!scaleMediaRef.current) return;
        gsap.fromTo(
          scaleMediaRef.current,
          { scale: 0.8, opacity: 0.6 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: scaleMediaRef.current,
              start: "top 95%",
              end: "center center",
              scrub: true,
            },
          }
        );

        gsap.to(scaleMediaRef.current, {
          opacity: 0.2,
          ease: "none",
          scrollTrigger: {
            trigger: scaleMediaRef.current,
            start: "bottom 40%",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-8 py-28 md:py-40 border-b border-border/50"
    >
      {/* Inline Typography Images Heading */}
      <div className="max-w-5xl mb-14 md:mb-20">
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.12]">
          Engineering{" "}
          <span
            className="inline-block w-20 sm:w-28 h-8 sm:h-11 rounded-full align-middle bg-cover bg-center mx-1.5 grayscale contrast-125 border border-border/70"
            style={{
              backgroundImage:
                "url('https://picsum.photos/seed/server-infrastructure/800/400')",
            }}
            aria-hidden="true"
          />{" "}
          resilient systems that hold up under pressure.
        </h2>
      </div>

      {/* Gapless 4-Card Bento Grid: 6 cols x 3 rows = 18/18 cells filled */}
      <div className="grid grid-cols-1 md:grid-cols-6 grid-flow-dense gap-4 auto-rows-[minmax(190px,auto)]">
        {/* Card 1: Flagship Cyberwallah (4x2 = 8 cells) */}
        <article className="md:col-span-4 md:row-span-2 group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 sm:p-8 flex flex-col justify-between">
          <img
            src="https://picsum.photos/seed/network-topology/1920/1080"
            alt="Cyberwallah network architecture"
            className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-20 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
            loading="lazy"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-card via-card/85 to-card/60 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                {flagshipProject.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
                {flagshipProject.subtitle}
              </p>
            </div>

            <a
              href={flagshipProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{flagshipProject.liveLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative z-10 space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed mb-6">
            {flagshipProject.summary.map((p, idx) => (
              <p key={idx}>
                <FormattedText text={p} />
              </p>
            ))}
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border/60">
            <p className="text-xs font-mono text-muted-foreground">
              {flagshipProject.techStack.join(" · ")}
            </p>
            <div className="flex items-center gap-4 text-xs font-mono">
              <a
                href={flagshipProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground hover:underline underline-offset-4"
              >
                <span>Visit</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`/projects/${flagshipProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/projects/${flagshipProject.slug}`);
                }}
                className="inline-flex items-center gap-1 text-foreground hover:underline underline-offset-4"
              >
                <span>Architecture Notes</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </article>

        {/* Card 2: Titan InfoSec Experience Summary (2x1 = 2 cells) */}
        <article className="md:col-span-2 md:row-span-1 group rounded-2xl border border-border/70 bg-card p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono text-muted-foreground mb-2">
              Titan Company Limited
            </p>
            <h3 className="text-lg font-semibold text-foreground leading-snug">
              InfoSec Engineering Intern
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
              <FormattedText text="Automated **170+ WAF domains**, cut VAPT reports to **30–60m**, and diffed **396,000+ AWS Inspector findings**." />
            </p>
          </div>
          <a
            href="/#work"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1 text-xs font-mono text-foreground hover:underline underline-offset-4 mt-4"
          >
            <span>Explore deliverables</span>
            <ArrowRight className="h-3 w-3" />
          </a>
        </article>

        {/* Card 3: Core Architecture Focus (2x1 = 2 cells) */}
        <article className="md:col-span-2 md:row-span-1 rounded-2xl border border-border/70 bg-card p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-mono text-muted-foreground mb-2">
              Backend &amp; AppSec
            </p>
            <h3 className="text-lg font-semibold text-foreground leading-snug">
              Zero-Trust &amp; Edge Systems
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
              Docker container sandboxing, OAuth 2.0 PKCE, SSRF filtering, and tenant-isolated PostgreSQL.
            </p>
          </div>
          <p className="text-xs font-mono text-muted-foreground mt-4">
            TypeScript · Node.js · PostgreSQL
          </p>
        </article>

        {/* Card 4: Full-Width Visual Scroll Scale & Fade Showcase (6x1 = 6 cells) */}
        <article className="md:col-span-6 md:row-span-1 group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div
            ref={scaleMediaRef}
            className="w-full sm:w-56 h-32 rounded-xl overflow-hidden border border-border/60 shrink-0"
          >
            <img
              src="https://picsum.photos/seed/systems-engineering/1920/1080"
              alt="Systems engineering showcase"
              className="w-full h-full object-cover grayscale contrast-125 opacity-90 group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-lg sm:text-xl font-semibold text-foreground">
              From Stateless CLIs to Multi-Tenant Platforms
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 max-w-2xl leading-relaxed">
              Every independent build below pairs deterministic correctness with explicit security boundaries—complete with architecture notes and source code.
            </p>
          </div>
          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground hover:underline underline-offset-4 shrink-0"
          >
            <span>Jump to builds</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </article>
      </div>
    </section>
  );
}
