import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, ArrowRight, Download, ExternalLink } from "lucide-react";
import { experiences } from "@/data/portfolioData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SCRUB_STATEMENT =
  "First-principles engineering means eliminating manual toil, isolating untrusted execution, and shipping systems that hold up under real enterprise pressure.";

export default function Experience() {
  const [showCertificate, setShowCertificate] = useState(false);
  const sectionRef = useRef(null);
  const scrubRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const words = scrubRef.current?.querySelectorAll(".scrub-word");
        if (!words || words.length === 0) return;

        gsap.fromTo(
          words,
          { opacity: 0.1 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: scrubRef.current,
              start: "top 85%",
              end: "bottom 45%",
              scrub: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="max-w-6xl mx-auto px-4 sm:px-8 py-28 md:py-40 border-b border-border/50"
    >
      {/* Scrubbing Text Reveal Statement */}
      <p
        ref={scrubRef}
        className="max-w-4xl text-2xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.2] mb-16 md:mb-24"
      >
        {SCRUB_STATEMENT.split(" ").map((word, idx) => (
          <span key={idx} className="scrub-word inline-block mr-[0.28em]">
            {word}
          </span>
        ))}
      </p>

      <div className="mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans">
          Work Experience
        </h2>
      </div>

      <div className="divide-y divide-border/60">
        {experiences.map((exp, idx) => (
          <div key={exp.company + idx} className="py-2 first:pt-0 last:pb-0">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-foreground">
                  {exp.role}
                </h3>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {exp.company} · {exp.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-muted-foreground shrink-0">
                <span>{exp.period}</span>
                {exp.hasCertificate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => setShowCertificate(true)}
                      className="inline-flex items-center gap-1 text-foreground/85 hover:text-foreground hover:underline decoration-1 underline-offset-4 cursor-pointer"
                      title="View official completion certificate"
                    >
                      <Award className="h-3 w-3 text-amber-500" />
                      <span>Certificate</span>
                      <ExternalLink className="h-2.5 w-2.5 opacity-60" />
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="divide-y divide-border/50 border-t border-border/50 mb-6">
              {exp.achievements.map((item) => (
                <a
                  key={item.title}
                  href={`/projects/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${item.slug}`);
                  }}
                  className="block py-5 text-sm leading-relaxed group cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-3 mb-1.5">
                    <span className="font-semibold text-foreground font-mono group-hover:underline decoration-1 underline-offset-4">
                      {item.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground group-hover:text-foreground shrink-0 transition-colors">
                      <span>Details</span>
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                  <p className="text-muted-foreground max-w-4xl">
                    <FormattedText text={item.description} />
                  </p>
                </a>
              ))}
            </div>

            <p className="text-xs font-mono text-muted-foreground/90 pt-1">
              {exp.tech.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      {/* Certificate Modal */}
      <Dialog open={showCertificate} onOpenChange={setShowCertificate}>
        <DialogContent onClose={() => setShowCertificate(false)} className="max-w-2xl">
          <DialogHeader className="pr-12">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground mb-1">
              <span>Titan Company Limited</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-600 dark:text-emerald-400">Verified Credential</span>
            </div>
            <DialogTitle className="text-lg sm:text-xl font-bold flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-500 shrink-0" />
              Internship Completion Certificate
            </DialogTitle>
            <DialogDescription className="text-xs font-mono">
              Duration: 12 January 2026 — 10 August 2026 (7 Months)
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 pt-1">
            <div className="rounded-lg border border-border overflow-hidden bg-white p-2 sm:p-4">
              <img
                src="/titan_internship_certificate.png"
                alt="Titan Company Limited Internship Certificate for Adarsh Singh"
                className="w-full h-auto max-h-[55vh] object-contain mx-auto rounded"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Button
                href="/titan_internship_certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="gap-2 font-mono text-xs"
              >
                <Download className="h-3.5 w-3.5" />
                Download Original PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
