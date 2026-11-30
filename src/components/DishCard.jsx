import { Check, Plus } from "lucide-react";

export default function DishCard({ dish, selected, onToggle }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/70 py-2.5 last:border-b-0">
      <span className="min-w-0 text-[15px] leading-snug text-ink">
        {dish.name}
      </span>
      <button
        type="button"
        onClick={() => onToggle(dish.id)}
        aria-pressed={selected}
        className={`inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-bold transition-colors ${
          selected
            ? "bg-brand text-ivory hover:bg-brand-dark"
            : "border border-brand/25 bg-card text-brand hover:bg-brand/5"
        }`}
      >
        {selected ? (
          <Check className="h-4 w-4" />
        ) : (
          <Plus className="h-4 w-4" />
        )}
        {selected ? "Added" : "Add"}
      </button>
    </div>
  );
}
