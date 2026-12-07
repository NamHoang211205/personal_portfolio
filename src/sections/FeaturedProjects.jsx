import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

export const FeaturedProjects = () => (
  <section id="projects" className="py-32 relative overflow-hidden">
    <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
    <div className="container mx-auto px-6 relative z-10">
      <SectionHeader
        eyebrow="Featured Work"
        title="Projects that"
        accent="strive to make an impact."
        description="A few highlights across research, edge AI, and full-stack engineering."
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.filter((p) => p.featured).map((p, idx) => (
          <ProjectCard key={p.id} project={p} idx={idx} />
        ))}
      </div>
      <div className="text-center mt-12">
        <AnimatedBorderButton to="/projects">
          View All Projects
          <ArrowUpRight className="w-5 h-5" />
        </AnimatedBorderButton>
      </div>
    </div>
  </section>
);
