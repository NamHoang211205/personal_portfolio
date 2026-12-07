import { BookOpen } from "lucide-react";

export const PublicationCard = ({ pub }) => (
  <div className="glass rounded-2xl p-6 md:p-8 border border-primary/30 flex gap-5">
    <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
      <BookOpen className="w-6 h-6 text-primary" />
    </div>
    <div>
      <h3 className="text-xl font-semibold">"{pub.title}"</h3>
      <p className="text-sm text-muted-foreground mt-2">
        {pub.authors.map((a, i) => (
          <span key={a}>
            {a === pub.self ? <strong className="text-foreground">{a}</strong> : a}
            {i < pub.authors.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>
      <p className="text-sm mt-2">
        <em className="text-foreground/90">{pub.venue}</em>
        <span className="text-muted-foreground">, {pub.details}</span>
      </p>
    </div>
  </div>
);
