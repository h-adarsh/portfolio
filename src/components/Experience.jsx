import React, { useState } from "react";
import { Award, ArrowRight, Download, ExternalLink, Briefcase } from "lucide-react";
import { experiences } from "@/data/portfolioData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

export default function Experience() {
  const [showCertificate, setShowCertificate] = useState(false);

  return (
    <section id="work" className="py-12 sm:py-16 border-b border-border/60">
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-sans flex items-center gap-2.5">
          <Briefcase className="h-5 w-5 text-foreground/80" />
          Work Experience
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
          // enterprise security engineering & production systems
        </p>
      </div>

      <div className="divide-y divide-border/60">
        {experiences.map((exp, idx) => (
          <div key={exp.company + idx} className="py-2 first:pt-0 last:pb-0">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base sm:text-lg font-semibold text-foreground">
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
                      className="inline-flex items-center gap-1 text-foreground/80 hover:text-foreground hover:underline decoration-1 underline-offset-4 cursor-pointer"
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

            {/* Deliverables */}
            <div className="divide-y divide-border/50 border-t border-border/50 mb-4">
              {exp.achievements.map((item) => (
                <a
                  key={item.title}
                  href={`/projects/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${item.slug}`);
                  }}
                  className="block py-3.5 text-xs sm:text-sm leading-relaxed group cursor-pointer"
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span className="font-semibold text-foreground font-mono group-hover:underline decoration-1 underline-offset-4">
                      {item.title}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground group-hover:text-foreground shrink-0 transition-colors">
                      <span>Details</span>
                      <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                  <p className="text-muted-foreground">
                    <FormattedText text={item.description} />
                  </p>
                </a>
              ))}
            </div>

            {/* Middot-separated tech stack */}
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
