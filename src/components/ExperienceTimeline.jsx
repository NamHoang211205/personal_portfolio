import { CategoryBadges } from "./CategoryBadges";

const typeLabel = { research: "Research", leadership: "Leadership", education: "Education" };

export const ExperienceTimeline = ({ items }) => (
  <div className="relative">
    <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]" />
    <div className="space-y-12">
      {items.map((exp, idx) => {
        const left = idx % 2 === 0;
        return (
          <div
            key={exp.id}
            className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
            style={{ animationDelay: `${(idx + 1) * 100}ms` }}
          >
            <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">
              {exp.current && <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />}
            </div>
            <div className={`pl-8 md:pl-0 ${left ? "md:pr-16" : "md:col-start-2 md:pl-16"}`}>
              <div className="glass p-6 rounded-2xl border border-primary/30 hover:border-primary/50 transition-all duration-500">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-sm text-primary font-medium">{exp.period}</span>
                  {typeLabel[exp.type] && (
                    <span className="text-[11px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-surface text-muted-foreground">
                      {typeLabel[exp.type]}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                <p className="text-muted-foreground">
                  {exp.org}
                  {exp.location && <span className="text-muted-foreground/70"> · {exp.location}</span>}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-5 marker:text-primary/60">
                  {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
                {!!exp.technologies?.length && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-surface text-xs rounded-full text-muted-foreground">{tech}</span>
                    ))}
                  </div>
                )}
                <CategoryBadges ids={exp.categories} className="mt-4" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);
