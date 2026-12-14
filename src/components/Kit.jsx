import React from "react";
import { techKit, certifications } from "@/data/portfolioData";
import { Award, ArrowUpRight, Wrench } from "lucide-react";

export default function Kit() {
  return (
    <section id="kit" className="py-12 sm:py-16 border-b border-border/60">
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-sans flex items-center gap-2.5">
          <Wrench className="h-5 w-5 text-foreground/80" />
          The Kit &amp; Arsenal
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
          // languages, frameworks, AI engineering, security &amp; infrastructure
        </p>
      </div>

      {/* Borderless 2-column / hairline-separated skills layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 pb-10 border-b border-border/60">
        {techKit.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold mb-1.5">
              {group.category}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-muted-foreground leading-relaxed">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      {/* Borderless Certifications List */}
      <div className="pt-8">
        <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
          <Award className="h-3.5 w-3.5 text-amber-500" />
          Industry Certifications &amp; Credentials
        </h3>

        <div className="divide-y divide-border/50">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 group"
            >
              <div className="min-w-0">
                <span className="text-xs sm:text-sm font-medium text-foreground group-hover:underline underline-offset-4">
                  {cert.title}
                </span>
                <span className="text-xs font-mono text-muted-foreground ml-0 sm:ml-2 block sm:inline">
                  {cert.issuer} · {cert.date}
                </span>
              </div>

              <span className="inline-flex items-center gap-1 text-xs font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                <span>Verified</span>
                <ArrowUpRight className="h-3 w-3 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
