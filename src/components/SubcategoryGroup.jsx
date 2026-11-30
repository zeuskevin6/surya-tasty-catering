import { ChevronDown } from "lucide-react";
import DishCard from "./DishCard.jsx";

export default function SubcategoryGroup({
  name,
  items,
  expanded,
  selectedIds,
  onToggle,
  onToggleExpand,
}) {
  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={onToggleExpand}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left sm:px-5"
        aria-expanded={expanded}
      >
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="font-display text-lg font-bold text-brand sm:text-xl">
            {name}
          </span>
          <span className="text-sm font-semibold text-slate">
            ({items.length})
          </span>
        </span>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-slate transition-transform ${
            expanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {expanded && (
        <div className="px-4 pb-3 sm:px-5">
          {items.map((dish) => (
            <DishCard
              key={dish.id}
              dish={dish}
              selected={selectedIds.includes(dish.id)}
              onToggle={onToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
