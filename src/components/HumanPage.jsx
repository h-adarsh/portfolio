import React from "react";
import { ArrowLeft } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { navigate } from "@/lib/router";

export default function HumanPage() {
  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-8 py-14 sm:py-24">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault();
          navigate("/");
        }}
        className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to portfolio</span>
      </a>

      <header className="pb-6 border-b border-border/60 mb-8">
        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2">
          The Human Side
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Away from the terminal
        </h1>
      </header>

      <div className="space-y-5 text-sm sm:text-base text-foreground/90 leading-relaxed">
        {personalInfo.humanSide.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
