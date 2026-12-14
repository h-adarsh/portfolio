import React, { useState } from "react";
import { ArrowUpRight, Copy, Check, Download, Github, Linkedin } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    showToast?.("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="pt-10 sm:pt-16 pb-12 sm:pb-14 border-b border-border/60">
      {/* Top Profile */}
      <div className="mb-7">
        <div className="flex items-start gap-4 sm:gap-6 min-w-0 w-full">
          <div className="relative group shrink-0 w-20 h-20 sm:w-24 sm:h-24 mt-0.5 sm:mt-1">
            <img
              src="/adarshpp.jpg"
              alt={personalInfo.name}
              className="w-full h-full rounded-full object-cover border border-border/80 aspect-square shrink-0 transition-transform duration-300 group-hover:scale-105 select-none"
              loading="eager"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans truncate leading-tight">
              {personalInfo.name}
            </h1>
            <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1.5 leading-normal">
              {personalInfo.role}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground/80 mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span>{personalInfo.location}</span>
              {personalInfo.status && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{personalInfo.status.text}</span>
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Main Narrative (focused above the fold) */}
      <div className="text-base sm:text-lg text-foreground/90 leading-relaxed font-sans mb-7">
        <p>{personalInfo.bio[0]}</p>
      </div>

      {/* Action Buttons Row */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 mb-7">
        <Button
          href={personalInfo.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          className="gap-2 font-mono text-xs h-9 w-full sm:w-auto px-3 sm:px-3.5"
        >
          <Download className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">Resume PDF</span>
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleCopyEmail}
          className="gap-2 font-mono text-xs h-9 w-full sm:w-auto px-3 sm:px-3.5"
          title="Click to copy email address"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          ) : (
            <Copy className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          )}
          <span className="truncate">{copied ? "Copied!" : "Copy Email"}</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="gap-1.5 font-mono text-xs h-9 text-muted-foreground hover:text-foreground w-full sm:w-auto justify-center px-3 sm:px-3.5"
        >
          <Github className="h-3.5 w-3.5 shrink-0" />
          <span>GitHub</span>
          <ArrowUpRight className="h-3 w-3 opacity-60 shrink-0" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          href={personalInfo.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="gap-1.5 font-mono text-xs h-9 text-muted-foreground hover:text-foreground w-full sm:w-auto justify-center px-3 sm:px-3.5"
        >
          <Linkedin className="h-3.5 w-3.5 shrink-0" />
          <span>LinkedIn</span>
          <ArrowUpRight className="h-3 w-3 opacity-60 shrink-0" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          href={personalInfo.x}
          target="_blank"
          rel="noopener noreferrer"
          className="gap-1 font-mono text-xs h-9 text-muted-foreground hover:text-foreground w-full sm:w-auto justify-center px-3 sm:px-3.5"
        >
          <span>X</span>
          <ArrowUpRight className="h-3 w-3 opacity-60 shrink-0" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          href={personalInfo.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="gap-1 font-mono text-xs h-9 text-muted-foreground hover:text-foreground w-full sm:w-auto justify-center px-3 sm:px-3.5"
        >
          <span>LeetCode</span>
          <ArrowUpRight className="h-3 w-3 opacity-60 shrink-0" />
        </Button>
      </div>

      {/* Minimal Editorial Quote */}
      <blockquote className="pl-4 border-l-2 border-border text-sm sm:text-base text-muted-foreground">
        <p className="font-serif italic text-foreground/85 leading-relaxed">
          “{personalInfo.quote.text}”
        </p>
        <footer className="text-xs font-mono text-muted-foreground mt-1">
          — {personalInfo.quote.author}
        </footer>
      </blockquote>
    </section>
  );
}
