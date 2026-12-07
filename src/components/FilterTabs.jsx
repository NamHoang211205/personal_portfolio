import { categories } from "@/data/categories";

const tabs = [{ id: null, label: "All" }, ...categories];

export const FilterTabs = ({ active, onChange, counts }) => (
  <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist">
    {tabs.map((tab) => {
      const selected = active === tab.id;
      return (
        <button
          key={tab.label}
          role="tab"
          aria-selected={selected}
          onClick={() => onChange(tab.id)}
          className={`px-5 py-2 rounded-full text-sm font-medium border transition-all cursor-pointer ${
            selected
              ? "bg-primary text-primary-foreground border-primary"
              : "glass border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
          }`}
        >
          {tab.label}
          {counts && <span className="ml-2 opacity-70">{counts(tab.id)}</span>}
        </button>
      );
    })}
  </div>
);
