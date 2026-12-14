import React from "react";
import { ArrowUpRight, ArrowRight, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolioData";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

export default function Projects() {
  return (
    <section id="projects" className="py-12 sm:py-16 border-b border-border/60">
      <div className="mb-8">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-sans flex items-center gap-2.5">
          <FolderGit2 className="h-5 w-5 text-foreground/80" />
          Featured Projects
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
          // independent builds in security, distributed systems, full-stack &amp; AI
        </p>
      </div>

      {/* Borderless hairline-divided project list */}
      <div className="divide-y divide-border/60">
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
