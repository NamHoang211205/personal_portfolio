import { achievements } from "@/data/achievements";
import { AchievementCard } from "@/components/AchievementCard";
import { SectionHeader } from "@/components/SectionHeader";

export const Achievements = () => (
  <section id="achievements" className="py-32 relative overflow-hidden">
    <div className="absolute top-1/3 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    <div className="container mx-auto px-6 relative z-10">
      <SectionHeader
        eyebrow="Highlights"
        title="Achievements that"
        accent="back it up."
        description="A publication, measurable results, and leadership across research, data, and engineering."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {achievements.map((a, idx) => (
          <AchievementCard key={a.title} achievement={a} idx={idx} />
        ))}
      </div>
    </div>
  </section>
);
