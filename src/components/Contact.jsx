import React, { useState } from "react";
import { Copy, Check, ArrowUpRight, Github, Linkedin, FileText, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useToast } from "@/components/ui/toast";
import InteractivePile from "@/components/InteractivePile";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    showToast?.("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-12 sm:py-16">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-sans flex items-center gap-2.5">
          <Mail className="h-5 w-5 text-foreground/80" />
          Get in Touch
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
          // open for SDE, backend &amp; application security roles
        </p>
      </div>

      <div className="mb-10">
        <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
          Whether you have a question about security automation, want to discuss systems architecture, or have an engineering role to discuss—drop me a line.
        </p>

        {/* Editorial Email Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-border/60 my-5">
          <a
            href={`mailto:${personalInfo.email}`}
            className="font-serif text-lg sm:text-3xl font-normal text-foreground hover:opacity-80 transition-opacity tracking-tight break-all"
          >
            {personalInfo.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border/80 hover:bg-secondary text-xs font-mono text-foreground transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-500 font-semibold">copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                <span>copy email</span>
              </>
            )}
          </button>
        </div>

        {/* Minimal Social Links */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-muted-foreground">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            <span>github.com/h-adarsh</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <Linkedin className="h-3.5 w-3.5" />
            <span>linkedin.com/in/h-adarsh</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={personalInfo.x}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <span>x.com/adarsh02_</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={personalInfo.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <span>leetcode.com/u/h-adarsh</span>
            <ArrowUpRight className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      {/* Interactive Pile & Colophon */}
      <InteractivePile />
    </section>
  );
}
