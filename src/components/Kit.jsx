import React from "react";
import { techKit, certifications } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export default function Kit() {
  return (
    <section
      id="kit"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-28 md:py-40 border-b border-border/50"
    >
      <div className="mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans">
          The Kit &amp; Arsenal
        </h2>
      </div>

      {/* Borderless 2-column skills layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 pb-12 border-b border-border/60">
        {techKit.map((group) => (
          <div key={group.category}>
            <h3 className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold mb-2">
              {group.category}
            </h3>
            <p className="text-xs sm:text-sm font-mono text-muted-foreground leading-relaxed">
              {group.items.join(" · ")}
            </p>
          </div>
        ))}
      </div>

      {/* Borderless Certifications List */}
      <div className="pt-10">
        <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-5">
          Industry Certifications &amp; Credentials
        </h3>

        <div className="divide-y divide-border/50">
          {certifications.map((cert) => (
            <a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 group"
            >
              <div className="min-w-0">
                <span className="text-sm font-medium text-foreground group-hover:underline underline-offset-4">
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
