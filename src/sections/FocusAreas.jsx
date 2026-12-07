import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { categories, inCategory } from "@/data/categories";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/SectionHeader";

export const FocusAreas = () => (
  <section id="focus" className="py-32 relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <SectionHeader
        eyebrow="Focus Areas"
        title="Three areas,"
        accent="one direction."
        description="Explore my work by area. Each page collects the relevant experience, projects, skills, and results."
      />
      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => {
          const nExp = inCategory(experiences, cat.id).length;
          const nProj = inCategory(projects, cat.id).length;
          return (
            <Link
              key={cat.id}
              to={cat.path}
              className="group glass rounded-2xl p-8 border border-primary/20 hover:border-primary/60 transition-all duration-500 animate-fade-in flex flex-col"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                  <cat.icon className="w-6 h-6 text-primary" />
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
              </div>
              <h3 className="text-2xl font-semibold group-hover:text-primary transition-colors">{cat.label}</h3>
              <p className="text-sm text-muted-foreground mt-3 flex-1">{cat.summary}</p>
              <p className="text-xs text-muted-foreground/80 mt-6">
                {nExp} experience{nExp === 1 ? "" : "s"} · {nProj} project{nProj === 1 ? "" : "s"}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
