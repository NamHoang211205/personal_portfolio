import { useState } from "react";
import { projects } from "@/data/projects";
import { inCategory } from "@/data/categories";
import { SectionHeader } from "@/components/SectionHeader";
import { FilterTabs } from "@/components/FilterTabs";
import { ProjectCard } from "@/components/ProjectCard";

export const ProjectsPage = () => {
  const [filter, setFilter] = useState(null);
  const items = inCategory(projects, filter);
  return (
    <div className="pt-40 pb-32 relative overflow-hidden">
      <title>Projects | Nam Hoang</title>
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          as="h1"
          eyebrow="All Projects"
          title="Everything I've"
          accent="built so far."
          description="Research systems, data analysis, edge AI, and full-stack web applications."
        />
        <FilterTabs active={filter} onChange={setFilter} counts={(id) => inCategory(projects, id).length} />
        <div key={filter ?? "all"} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((p, idx) => <ProjectCard key={p.id} project={p} idx={idx} />)}
        </div>
      </div>
    </div>
  );
};
