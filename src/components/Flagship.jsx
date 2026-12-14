import React from "react";
import { ArrowUpRight, ArrowRight, Globe } from "lucide-react";
import { flagshipProject } from "@/data/portfolioData";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

export default function Flagship() {
  return (
    <section id="flagship" className="py-12 sm:py-16 border-b border-border/60">
      <div className="mb-6">
        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
          // Flagship Build
        </p>

        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-sans flex items-center gap-2">
              <Globe className="h-5 w-5 text-foreground/80" />
              {flagshipProject.title}
            </h2>

            <a
              href={flagshipProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4"
            >
              <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              <span>{flagshipProject.liveLabel}</span>
              <ArrowUpRight className="h-3 w-3 opacity-80" />
            </a>
          </div>
        </div>

        <p className="text-sm font-medium text-foreground/85 mt-1.5">
          {flagshipProject.subtitle}
        </p>
      </div>

      <div className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
        {flagshipProject.summary.map((paragraph, idx) => (
          <p key={idx}>
            <FormattedText text={paragraph} />
          </p>
        ))}
      </div>

      <p className="text-xs font-mono text-muted-foreground/90 mb-5">
        {flagshipProject.techStack.join(" · ")}
      </p>

      <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm font-mono">
        <a
          href={flagshipProject.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-foreground hover:underline underline-offset-4"
        >
          <span>Visit cyberwallah.in</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        <a
          href={`/projects/${flagshipProject.slug}`}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/projects/${flagshipProject.slug}`);
          }}
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline underline-offset-4 transition-colors"
        >
          <span>Architecture Notes</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
