import { useState } from "react";
import { experiences } from "@/data/experience";
import { inCategory } from "@/data/categories";
import { SectionHeader } from "@/components/SectionHeader";
import { FilterTabs } from "@/components/FilterTabs";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";

export const ExperiencePage = () => {
  const [filter, setFilter] = useState(null);
  const items = inCategory(experiences, filter);
  return (
    <div className="pt-40 pb-32 relative overflow-hidden">
      <title>Experience | Nam Hoang</title>
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          as="h1"
          eyebrow="Career Journey"
          title="Experience that"
          accent="speaks volumes."
          description="From front-end internships to data pipelines, RAG research, and on-device AI, plus campus roles and leadership."
        />
        <FilterTabs active={filter} onChange={setFilter} counts={(id) => inCategory(experiences, id).length} />
        <ExperienceTimeline key={filter ?? "all"} items={items} />
      </div>
    </div>
  );
};
