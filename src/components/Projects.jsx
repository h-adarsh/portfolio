import React, { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolioData";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

const PROJECT_SEEDS = {
  adarshclaw: "terminal-agent",
  atrium: "architecture-grid",
  "youtube-roast": "media-stream",
  nyota: "celebration-lights",
  sniply: "edge-routing",
  "arcane-pass": "cryptography-lock",
  "edtech-crm": "admissions-portal",
};

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-8 py-28 md:py-40 border-b border-border/50">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans">
          Featured Projects
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted-foreground">
          Hover a slice to expand or open its architecture case study
        </p>
      </div>

      {/* Horizontal Accordion on Desktop (lg+) */}
      <div className="hidden lg:flex gap-2.5 h-[440px] w-full">
        {projects.map((project, idx) => {
          const isActive = activeIndex === idx;
          const seed = PROJECT_SEEDS[project.slug] || project.slug;

          return (
            <article
              key={project.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-500 ease-out flex flex-col justify-between p-5 ${
                isActive ? "flex-[3.4]" : "flex-1"
              }`}
            >
              <img
                src={`https://picsum.photos/seed/${seed}/1920/1080`}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 opacity-20 mix-blend-luminosity group-hover:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                loading="lazy"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-card via-card/90 to-card/70 pointer-events-none"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="relative z-10 flex items-start justify-between gap-2">
                <span className="text-xs font-mono text-muted-foreground">
                  {project.date}
                </span>
                {isActive && (
                  <span className="text-xs font-mono text-muted-foreground">
                    {project.categoryLabel}
                  </span>
                )}
              </div>

              {/* Body */}
              <div className="relative z-10 mt-auto">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="text-lg sm:text-xl font-bold text-foreground hover:underline underline-offset-4 inline-flex items-center gap-1.5"
                >
                  <span className="truncate">{project.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </a>

                {isActive && (
                  <div className="mt-3 space-y-4">
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-4">
                      <FormattedText text={project.summary} />
                    </p>
                    <p className="text-[11px] font-mono text-muted-foreground/90">
                      {project.techStack.join(" · ")}
                    </p>
                    <div className="flex items-center gap-4 pt-2 border-t border-border/60 text-xs font-mono">
                      <a
                        href={`/projects/${project.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/projects/${project.slug}`);
                        }}
                        className="inline-flex items-center gap-1 text-foreground hover:underline underline-offset-4"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="h-3 w-3" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Responsive Clean List on Mobile & Tablet (< lg) */}
      <div className="lg:hidden divide-y divide-border/60">
        {projects.map((project) => (
          <article key={project.id} className="py-6 first:pt-0 last:pb-0 group">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-2">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="text-base sm:text-lg font-semibold text-foreground hover:underline decoration-1 underline-offset-4 inline-flex items-center gap-1.5"
                >
                  <span>{project.title}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-foreground transition-all" />
                </a>
                <span className="text-xs font-mono text-muted-foreground">
                  {project.categoryLabel}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono text-muted-foreground shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                )}
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/projects/${project.slug}`);
                  }}
                  className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3 w-3 opacity-70" />
                </a>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-2.5">
              <FormattedText text={project.summary} />
            </p>

            <p className="text-xs font-mono text-muted-foreground/85">
              {project.techStack.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
