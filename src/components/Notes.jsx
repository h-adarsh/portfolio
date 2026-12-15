import React, { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { writings, profilesAndOutput } from "@/data/portfolioData";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const PERSPECTIVES = [
  {
    quote:
      "Cutting manual WAF compliance across 170+ domains from 4 hours to under an hour proved that reliable browser automation is as much about idempotency and audit trails as it is about selectors.",
    author: "Adarsh Singh",
    context: "InfoSec Automation @ Titan Company Ltd",
    avatar: "/adarshpp.jpg",
  },
  {
    quote:
      "Routing AI coding execution inside network-disabled Docker containers with a secondary diff-audit agent keeps human-in-the-loop verification non-negotiable.",
    author: "Engineering Principle",
    context: "Adarshclaw Security Architecture",
    avatar: "https://picsum.photos/seed/security-engineer/400/400",
  },
  {
    quote:
      "Deterministic scoring paired with ephemeral AES-256-GCM tokens and sub-5-second OAuth revocation means users never trade privacy for AI insight.",
    author: "Engineering Principle",
    context: "YouTube Roast & Edge Systems",
    avatar: "https://picsum.photos/seed/systems-architect/400/400",
  },
];

export default function Notes() {
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [carouselIdx, setCarouselIdx] = useState(0);

  const currentPerspective = PERSPECTIVES[carouselIdx];
  const prevSlide = () =>
    setCarouselIdx((i) => (i - 1 + PERSPECTIVES.length) % PERSPECTIVES.length);
  const nextSlide = () =>
    setCarouselIdx((i) => (i + 1) % PERSPECTIVES.length);

  return (
    <section
      id="notes"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-28 md:py-40 border-b border-border/50"
    >
      {/* Feedback / Perspective Carousel */}
      <div className="mb-20 pb-16 border-b border-border/50">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex items-center -space-x-3 shrink-0">
            {PERSPECTIVES.map((item, idx) => (
              <button
                key={item.context}
                type="button"
                onClick={() => setCarouselIdx(idx)}
                className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                  idx === carouselIdx
                    ? "border-foreground scale-110 z-20"
                    : "border-background opacity-60 hover:opacity-90 z-10"
                }`}
                aria-label={`Select perspective ${idx + 1}`}
              >
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-full h-full object-cover grayscale contrast-125"
                />
              </button>
            ))}
          </div>

          <div className="flex-1 max-w-3xl">
            <blockquote className="font-serif italic text-xl sm:text-2xl md:text-3xl text-foreground leading-snug">
              &ldquo;{currentPerspective.quote}&rdquo;
            </blockquote>
            <p className="text-xs font-mono text-muted-foreground mt-3">
              {currentPerspective.author} · {currentPerspective.context}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prevSlide}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors cursor-pointer"
              aria-label="Previous perspective"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors cursor-pointer"
              aria-label="Next perspective"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mb-10">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans">
          Technical Notes &amp; Writing
        </h2>
      </div>

      <div className="divide-y divide-border/60">
        {writings.map((article) => (
          <article
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="py-5 first:pt-0 last:pb-0 group cursor-pointer transition-colors"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedArticle(article);
              }
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
              <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:underline decoration-1 underline-offset-4 flex items-center gap-1.5">
                <span>{article.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0.5" />
              </h3>

              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground shrink-0">
                <span>{article.date}</span>
                <span>•</span>
                <span>{article.readTime}</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {article.summary}
            </p>
          </article>
        ))}
      </div>

      {/* Profiles & Continuous Output */}
      <div className="pt-8 mt-6 border-t border-border/60">
        <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
          Profiles &amp; Continuous Output
        </h3>
        <div className="divide-y divide-border/50">
          {profilesAndOutput.map((item) => (
            <div
              key={item.title}
              className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 text-xs sm:text-sm"
            >
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-foreground hover:underline underline-offset-4 inline-flex items-center gap-1 shrink-0"
                >
                  <span>{item.title}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-60" />
                </a>
              ) : (
                <span className="font-semibold text-foreground shrink-0">
                  {item.title}
                </span>
              )}
              <span className="text-muted-foreground sm:text-right">
                {item.description}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Reader Dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={(open) => !open && setSelectedArticle(null)}>
        {selectedArticle && (
          <DialogContent onClose={() => setSelectedArticle(null)} className="max-w-2xl">
            <DialogHeader>
              <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-2">
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <DialogTitle className="text-xl sm:text-2xl font-bold">
                {selectedArticle.title}
              </DialogTitle>
              <DialogDescription className="text-sm pt-1">
                {selectedArticle.summary}
              </DialogDescription>
            </DialogHeader>

            <div className="pt-4 border-t border-border/50 space-y-3 font-sans">
              {renderArticleContent(selectedArticle.content)}
            </div>
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}

function renderArticleContent(content) {
  if (!content) return null;
  const lines = content.split("\n");
  const elements = [];
  let currentList = [];
  let currentParagraph = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const text = currentParagraph.join(" ").trim();
      if (text) {
        elements.push(
          <p
            key={`p-${elements.length}`}
            className="text-sm leading-relaxed text-foreground/85"
            dangerouslySetInnerHTML={{ __html: formatInline(text) }}
          />
        );
      }
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul
          key={`ul-${elements.length}`}
          className="space-y-1.5 list-disc list-inside text-sm text-foreground/85 pl-1 my-2"
        >
          {currentList.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: formatInline(item) }} />
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    if (trimmed.startsWith("### ")) {
      flushParagraph();
      flushList();
      elements.push(
        <h4 key={`h-${elements.length}`} className="text-base font-semibold text-foreground pt-3 pb-1">
          {trimmed.replace(/^###\s+/, "")}
        </h4>
      );
      continue;
    }

    if (trimmed.startsWith("- ")) {
      flushParagraph();
      currentList.push(trimmed.replace(/^-\s+/, ""));
      continue;
    }

    flushList();
    currentParagraph.push(trimmed);
  }

  flushParagraph();
  flushList();

  return elements;
}

function formatInline(str) {
  if (!str) return "";
  return str
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-semibold">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-muted font-mono text-xs text-foreground">$1</code>');
}
