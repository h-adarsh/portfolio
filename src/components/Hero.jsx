import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Copy, Download } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useToast } from "@/components/ui/toast";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();
  const containerRef = useRef(null);
  const imageWrapRef = useRef(null);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    showToast?.("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!imageWrapRef.current) return;
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 0.86, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top 90%",
              end: "center center",
              scrub: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-20 pb-28 md:pt-28 md:pb-40 border-b border-border/50"
    >
      {/* Subtle radial ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[560px] h-[320px] rounded-full bg-foreground/[0.03] blur-3xl -z-10"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Editorial Split Left: Wide H1 (2-3 lines max) + Bio + 2 High-Contrast CTAs */}
        <div className="lg:col-span-7 min-w-0">
          <p className="text-xs sm:text-sm font-mono text-muted-foreground tracking-wide mb-5">
            {personalInfo.role}
          </p>

          <h1 className="max-w-5xl text-[clamp(2.5rem,4.8vw,4.5rem)] font-bold tracking-tight text-foreground leading-[1.06] mb-6">
            Architecting secure backends and autonomous AI.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed mb-10">
            {personalInfo.bio[0]}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-foreground text-background font-mono text-xs sm:text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Download className="h-4 w-4 shrink-0" />
              <span>Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full border border-border bg-background text-foreground font-mono text-xs sm:text-sm font-medium hover:bg-secondary transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500 shrink-0" />
              ) : (
                <Copy className="h-4 w-4 text-muted-foreground shrink-0" />
              )}
              <span>{copied ? "Email Copied" : "Copy Email"}</span>
            </button>
          </div>
        </div>

        {/* Editorial Split Right: Atmospheric Visual Frame */}
        <div className="lg:col-span-5">
          <div
            ref={imageWrapRef}
            className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border/60 bg-muted/20"
          >
            <img
              src="https://picsum.photos/seed/cybersecurity-architecture/1920/1080"
              alt="Systems architecture visual"
              className="w-full h-full object-cover grayscale contrast-125 opacity-90 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="eager"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {personalInfo.name}
                </p>
                <p className="text-xs font-mono text-muted-foreground">
                  {personalInfo.location}
                </p>
              </div>
              <img
                src="/adarshpp.jpg"
                alt={personalInfo.name}
                className="w-12 h-12 rounded-full object-cover border border-border/80 shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
