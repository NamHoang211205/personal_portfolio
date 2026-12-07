export const AchievementCard = ({ achievement, idx = 0 }) => {
  const { icon: Icon, metric, title, description } = achievement;
  return (
    <div
      className="glass rounded-2xl p-6 border border-primary/20 hover:border-primary/50 transition-all duration-500 animate-fade-in"
      style={{ animationDelay: `${(idx + 1) * 100}ms` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <span className="text-3xl font-bold text-primary glow-text">{metric}</span>
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
};
