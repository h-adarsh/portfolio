import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoShowcase from "@/components/BentoShowcase";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Kit from "@/components/Kit";
import Notes from "@/components/Notes";
import Contact from "@/components/Contact";
import ProjectCaseStudy from "@/components/ProjectCaseStudy";
import HumanPage from "@/components/HumanPage";
import { ToastProvider } from "@/components/ui/toast";
import { usePathname } from "@/lib/router";

export default function App() {
  const pathname = usePathname();
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  const isHumanPage = normalizedPath === "/human" || normalizedPath === "/about";
  const projectMatch = normalizedPath.match(/^\/projects\/([^/]+)$/);

  return (
    <ToastProvider>
      <div className="min-h-screen w-full bg-background text-foreground antialiased selection:bg-foreground selection:text-background font-sans">
        <Navbar />

        <main className="overflow-x-hidden w-full max-w-full">
          {projectMatch ? (
            <ProjectCaseStudy key={projectMatch[1]} slug={projectMatch[1]} />
          ) : isHumanPage ? (
            <HumanPage />
          ) : (
            <>
              <Hero />
              <BentoShowcase />
              <Experience />
              <Projects />
              <Kit />
              <Notes />
              <Education />
              <Contact />
            </>
          )}
        </main>
      </div>
    </ToastProvider>
  );
}
