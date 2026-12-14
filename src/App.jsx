import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Flagship from "@/components/Flagship";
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
      <div className="min-h-screen w-full bg-background text-foreground antialiased selection:bg-foreground selection:text-background font-sans overflow-x-hidden">
        {/* Navigation */}
        <Navbar />

        {/* Main Content Container (Max width 3xl for clean reading flow) */}
        <main className="max-w-3xl mx-auto px-4 sm:px-6 w-full min-w-0">
          {projectMatch ? (
            <ProjectCaseStudy key={projectMatch[1]} slug={projectMatch[1]} />
          ) : isHumanPage ? (
            <HumanPage />
          ) : (
            <>
              <Hero />
              <Experience />
              <Flagship />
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
