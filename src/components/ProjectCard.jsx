import { ArrowUpRight, Github } from "lucide-react";
import { CategoryBadges } from "./CategoryBadges";

const isLink = (url) => url && url !== "#";

export const ProjectCard = ({ project, idx = 0, compact = false }) => {
  const { title, period, description, image, tags, demo, github, categories } = project;
  return (
    <article
      className="group glass rounded-2xl overflow-hidden animate-fade-in flex flex-col"
      style={{ animationDelay: `${(idx + 1) * 100}ms` }}
    >
      {!compact && (
        <div className="relative overflow-hidden aspect-video">
          {image ? (
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 bg-gradient-to-br from-primary/30 via-surface to-highlight/20 transition-transform duration-700 group-hover:scale-110">
              <span className="text-2xl md:text-3xl font-serif italic text-white/80 text-center">{title}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
        </div>
      )}
      <div className="p-6 space-y-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-4">
          <div>
            <CategoryBadges ids={categories} className="mb-2" />
            <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{title}</h3>
            {period && <p className="text-xs text-muted-foreground mt-1">{period}</p>}
          </div>
          <div className="flex gap-2 shrink-0">
            {isLink(demo) && (
              <a href={demo} target="_blank" rel="noreferrer" aria-label={`${title} demo`}
                className="p-2 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {isLink(github) && (
              <a href={github} target="_blank" rel="noreferrer" aria-label={`${title} on GitHub`}
                className="p-2 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all">
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
        <p className="text-muted-foreground text-sm flex-1">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
