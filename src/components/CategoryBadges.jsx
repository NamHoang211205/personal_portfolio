import { Link } from "react-router";
import { getCategory } from "@/data/categories";

export const CategoryBadges = ({ ids = [], className = "" }) => {
  if (!ids.length) return null;
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {ids.map((id) => {
        const cat = getCategory(id);
        if (!cat) return null;
        return (
          <Link
            key={id}
            to={cat.path}
            className="text-[11px] uppercase tracking-wider font-semibold text-primary/90 hover:text-primary"
          >
            {cat.label}
          </Link>
        );
      })}
    </div>
  );
};
