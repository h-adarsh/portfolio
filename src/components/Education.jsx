import { education } from "@/data/portfolioData";

export default function Education() {
  return (
    <section
      id="education"
      className="max-w-6xl mx-auto px-4 sm:px-8 py-24 md:py-32 border-b border-border/50"
    >
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans">
          Education
        </h2>
      </div>

      <div className="space-y-4">
        {education.map((edu, idx) => (
          <div key={edu.institution + idx} className="space-y-1">
            <h3 className="text-base sm:text-lg font-semibold text-foreground">
              {edu.degree}
            </h3>
            <p className="text-sm text-muted-foreground">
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
