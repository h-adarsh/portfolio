import React, { useState } from "react";
import { ArrowLeft, ArrowUpRight, Github, Globe, Layers, Lock } from "lucide-react";
import { flagshipProject, projects, experiences } from "@/data/portfolioData";
import { FormattedText } from "@/lib/formatText";
import { navigate } from "@/lib/router";

function getCaseStudyBySlug(slug) {
  if (slug === flagshipProject.slug) {
    return {
      title: flagshipProject.title,
      subtitle: flagshipProject.subtitle,
      date: flagshipProject.caseStudy.date,
      liveUrl: flagshipProject.liveUrl,
      github: null,
      techStack: flagshipProject.techStack,
      backTarget: "/",
      backLabel: "Back to portfolio",
      ...flagshipProject.caseStudy,
    };
  }

  const found = projects.find((p) => p.slug === slug && p.caseStudy);
  if (found) {
    return {
      title: found.title,
      subtitle: found.caseStudy.subtitle,
      date: found.date,
      liveUrl: found.liveUrl || null,
      github: found.github || null,
      techStack: found.techStack,
      backTarget: "/#projects",
      backLabel: "Back to projects",
      ...found.caseStudy,
    };
  }

  for (const exp of experiences) {
    const achievement = exp.achievements.find((a) => a.slug === slug && a.caseStudy);
    if (achievement) {
      return {
        title: achievement.title,
        subtitle: achievement.caseStudy.subtitle,
        date: achievement.date,
        liveUrl: null,
        github: null,
        techStack: achievement.techStack,
        backTarget: "/#work",
        backLabel: "Back to work experience",
        ...achievement.caseStudy,
      };
    }
  }

  return null;
}

export default function ProjectCaseStudy({ slug }) {
  const study = getCaseStudyBySlug(slug);
  const [diagramError, setDiagramError] = useState(false);

  if (!study) {
    return (
      <section className="py-16 sm:py-24">
        <a
          href="/#projects"
          onClick={(e) => {
            e.preventDefault();
            navigate("/#projects");
          }}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to projects</span>
        </a>
        <h1 className="text-2xl font-bold text-foreground mb-2">Case study not found</h1>
        <p className="text-sm text-muted-foreground">
          The requested architecture note does not exist.
        </p>
      </section>
    );
  }

  const overviewText =
    study.overview ||
    (study.problemConstraints ? study.problemConstraints.join(" ") : "");

  const highlightItems =
    study.highlights ||
    (study.tradeoffs
      ? study.tradeoffs.map((t) => `**${t.decision}:** ${t.rationale}`)
      : []);

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-24">
      <a
        href={study.backTarget || "/"}
        onClick={(e) => {
          e.preventDefault();
          navigate(study.backTarget || "/");
        }}
        className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{study.backLabel || "Back to portfolio"}</span>
      </a>

      {/* Header */}
      <header className="pb-8 border-b border-border dark:border-[#262626]">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
          <span>Case Study</span>
          <span aria-hidden="true">·</span>
          <span>{study.date}</span>
          {study.isEnterprise && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Lock className="h-3 w-3" />
                Internal Enterprise System
              </span>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {study.title}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1.5">
          {study.subtitle}
        </p>

        <p className="text-xs font-mono text-muted-foreground/90 mt-4">
          {study.techStack.join(" · ")}
        </p>

        {(study.liveUrl || study.github) && (
          <div className="flex flex-wrap items-center gap-5 mt-5 text-xs font-mono">
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 hover:underline underline-offset-4"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Visit Live Site</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
            {study.github && (
              <a
                href={study.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground hover:underline underline-offset-4"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Source on GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </header>

      {/* Overview */}
      {overviewText && (
        <section className="py-8">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground pb-2 mb-4 border-b border-border dark:border-[#262626]">
            Overview
          </h2>
          <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
            <FormattedText text={overviewText} />
          </p>

          {study.metrics && study.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 mt-6 border-t border-border/60 dark:border-[#1f1f1f]">
              {study.metrics.map((metric) => (
                <div key={metric.label}>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                    {metric.label}
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-foreground mt-0.5">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Architecture */}
      <section className="py-6">
        <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground pb-2 mb-4 border-b border-border dark:border-[#262626]">
          Architecture
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5">
          <FormattedText text={study.architectureSummary} />
        </p>

        {/* Dark-mode System Architecture Diagram (SVG / Excalidraw) Placeholder */}
        <div className="rounded-lg border border-dashed border-border dark:border-[#262626] bg-muted/10 dark:bg-[#0d0d10] p-6 sm:p-8 text-center">
          {!diagramError && study.diagramPlaceholder?.suggestedFile ? (
            <img
              src={study.diagramPlaceholder.suggestedFile}
              alt={study.diagramPlaceholder.title}
              className="w-full h-auto mx-auto"
              onError={() => setDiagramError(true)}
            />
          ) : null}

          {diagramError && (
            <div className="space-y-2 py-3">
              <Layers className="h-5 w-5 text-muted-foreground mx-auto" />
              <p className="text-xs font-mono text-foreground/85">
                {study.diagramPlaceholder.title}
              </p>
              <p className="text-xs text-muted-foreground max-w-lg mx-auto leading-relaxed">
                <FormattedText text={study.diagramPlaceholder.notes} />
              </p>
              <p className="text-[11px] font-mono text-muted-foreground/70 pt-1 break-all sm:break-normal">
                System Architecture Diagram (SVG / Excalidraw):{" "}
                <code>public{study.diagramPlaceholder.suggestedFile}</code>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Engineering & Security Highlights */}
      {highlightItems.length > 0 && (
        <section className="py-6">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground pb-2 mb-4 border-b border-border dark:border-[#262626]">
            Engineering &amp; Security Highlights
          </h2>
          <ul className="space-y-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            {highlightItems.map((item, idx) => (
              <li key={idx}>
                <FormattedText text={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
