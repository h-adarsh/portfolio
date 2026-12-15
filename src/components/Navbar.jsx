import React, { useEffect, useState } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { personalInfo } from "@/data/portfolioData";
import { navigate, usePathname } from "@/lib/router";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("about");
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;
    const sections = ["about", "showcase", "work", "projects", "kit", "notes", "education", "contact"];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      window.history.replaceState({}, "", `#${id}`);
    }
  };

  return (
    <header className="sticky top-4 z-40 w-full px-4 sm:px-6 pointer-events-none">
      <div className="max-w-5xl mx-auto h-12 px-4 sm:px-5 rounded-full border border-border/70 bg-background/75 backdrop-blur-xl shadow-sm flex items-center justify-between gap-3 sm:gap-6 pointer-events-auto transition-colors">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate("/");
          }}
          className="font-mono text-xs sm:text-sm font-semibold tracking-tight text-foreground hover:opacity-70 transition-opacity flex items-center shrink-0"
          aria-label="Back to home"
        >
          <span className="text-muted-foreground">/</span>
          <span>{personalInfo.monogram.replace(/^\//, "")}</span>
        </a>

        <div className="flex items-center gap-1 sm:gap-2 min-w-0 justify-end flex-1">
          <nav className="flex items-center gap-1 text-xs font-medium overflow-x-auto no-scrollbar py-1 overscroll-x-contain touch-pan-x">
            {[
              { id: "about", label: "about" },
              { id: "showcase", label: "bento" },
              { id: "work", label: "work" },
              { id: "projects", label: "projects" },
              { id: "kit", label: "kit" },
              { id: "notes", label: "notes" },
              { id: "contact", label: "contact" },
            ].map((item) => (
              <a
                key={item.id}
                href={`/#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`px-2.5 py-1 rounded-full transition-colors whitespace-nowrap shrink-0 text-xs ${
                  isHome && activeSection === item.id
                    ? "text-background bg-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <span className="w-px h-4 bg-border mx-1 shrink-0" aria-hidden="true" />

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
