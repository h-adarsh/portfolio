import React, { useState } from "react";
import { Copy, Check, ArrowUpRight, Github, Linkedin, FileText } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { useToast } from "@/components/ui/toast";
import InteractivePile from "@/components/InteractivePile";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    showToast?.("Email copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-8 py-28 md:py-36">
      <div className="mb-8">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground font-sans">
          Let&apos;s build something resilient.
        </h2>
      </div>

      <div className="mb-14">
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-6 leading-relaxed">
          Whether you have a question about security automation, want to discuss systems architecture, or have an SDE, Backend, or AppSec engineering role to discuss—drop me a line.
        </p>

        {/* High-Contrast Editorial Email Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-y border-border/60 my-6">
          <a
            href={`mailto:${personalInfo.email}`}
            className="font-serif text-xl sm:text-3xl md:text-4xl font-normal text-foreground hover:opacity-80 transition-opacity tracking-tight break-all"
          >
            {personalInfo.email}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-xs font-mono font-medium hover:opacity-90 transition-opacity shrink-0 self-start sm:self-auto cursor-pointer"
            title="Copy email to clipboard"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" />
                <span>Copy Email</span>
              </>
            )}
          </button>
        </div>

        {/* Clean Social & Profile Links */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-mono text-muted-foreground">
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
