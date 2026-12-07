import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { categories, getCategory, inCategory } from "@/data/categories";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { achievements } from "@/data/achievements";
import { publications } from "@/data/publications";
import { SectionHeader } from "@/components/SectionHeader";
import { AchievementCard } from "@/components/AchievementCard";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { ProjectCard } from "@/components/ProjectCard";
import { PublicationCard } from "@/components/PublicationCard";
import { Button } from "@/components/Button";

const Block = ({ title, children }) => (
  <section className="mt-24">
    <h2 className="text-2xl md:text-3xl font-bold mb-10 text-secondary-foreground">{title}</h2>
    {children}
  </section>
);

export const CategoryPage = ({ categoryId }) => {
  const cat = getCategory(categoryId);
  const exp = inCategory(experiences, cat.id);
  const proj = inCategory(projects, cat.id);
  const ach = inCategory(achievements, cat.id);
  const pubs = inCategory(publications, cat.id);
  const others = categories.filter((c) => c.id !== cat.id);

  return (
    <div className="pt-40 pb-32 relative overflow-hidden">
      <title>{`${cat.label} | Nam Hoang`}</title>
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader as="h1" align="left" eyebrow={cat.label} title={cat.heading} accent={cat.accent} description={cat.intro} />

        <div className="flex flex-wrap gap-2 max-w-4xl animate-fade-in animation-delay-300">
          {cat.skills.map((s) => (
            <span key={s} className="px-4 py-1.5 rounded-full glass text-sm text-muted-foreground border border-border/50">{s}</span>
          ))}
        </div>

        {!!ach.length && (
          <Block title="Highlights">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {ach.map((a, idx) => <AchievementCard key={a.title} achievement={a} idx={idx} />)}
            </div>
          </Block>
        )}

        {!!pubs.length && (
          <Block title="Publications">
            <div className="space-y-6">
              {pubs.map((p) => <PublicationCard key={p.title} pub={p} />)}
            </div>
          </Block>
        )}

        {!!exp.length && (
          <Block title="Experience">
            <ExperienceTimeline items={exp} />
          </Block>
        )}

        {!!proj.length && (
          <Block title="Projects">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {proj.map((p, idx) => <ProjectCard key={p.id} project={p} idx={idx} />)}
            </div>
          </Block>
        )}

        <section className="mt-24 glass rounded-3xl p-8 md:p-12 border border-primary/30 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl font-semibold">Explore other areas</h2>
            <div className="flex flex-wrap gap-4 mt-4">
              {others.map((c) => (
                <Link key={c.id} to={c.path} className="inline-flex items-center gap-2 text-primary hover:underline">
                  {c.label} <ArrowRight className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>
          <Button to="/#contact" size="lg">Get in touch</Button>
        </section>
      </div>
    </div>
  );
};
