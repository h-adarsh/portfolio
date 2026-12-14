import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolioData";

export default function Education() {
  return (
    <section id="education" className="py-12 sm:py-16 border-b border-border/60">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground font-sans flex items-center gap-2.5">
          <GraduationCap className="h-5 w-5 text-foreground/80" />
          Education
        </h2>
        <p className="text-xs sm:text-sm font-mono text-muted-foreground mt-1">
          // academic background
        </p>
      </div>

      <div className="space-y-4">
        {education.map((edu, idx) => (
          <div key={edu.institution + idx} className="space-y-1">
            <h3 className="text-sm sm:text-base font-semibold text-foreground">
              {edu.degree}
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              <strong className="font-medium text-foreground/90">{edu.institution}</strong> · {edu.location}
            </p>
            <p className="text-xs font-mono text-muted-foreground">
              {edu.period}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
