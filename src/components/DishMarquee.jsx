import { useReducedMotion } from "framer-motion";
import { DISHES } from "../data/menuData.js";

// A slow, seamless ribbon of real dish names from the menu data.
const NAMES = DISHES.filter((_, i) => i % 9 === 0)
  .slice(0, 34)
  .map((dish) => dish.name);

function Track({ ariaHidden }) {
  return (
    <ul
      className="flex shrink-0 items-center gap-6 pr-6 sm:gap-9 sm:pr-9"
      aria-hidden={ariaHidden || undefined}
    >
      {NAMES.map((name) => (
        <li
          key={name}
          className="flex items-center gap-6 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory/55 sm:gap-9 sm:text-xs"
        >
          <span className="h-1 w-1 rotate-45 bg-gold/70" aria-hidden="true" />
          {name}
        </li>
      ))}
    </ul>
  );
}

export default function DishMarquee() {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-brand-dark py-3.5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-brand-dark to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-brand-dark to-transparent sm:w-28" />
      <div
        className={`flex w-max ${reduce ? "" : "marquee-track"}`}
        role="group"
        aria-label="A selection of dishes from our menu"
      >
        <Track />
        {!reduce && <Track ariaHidden />}
      </div>
    </div>
  );
}
