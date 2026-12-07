import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ChevronsDownUp,
  ChevronsUpDown,
  Search,
} from "lucide-react";
import { CATEGORY_TABS, MENU, QUICK_FILTERS } from "../data/menuData.js";
import { useMenuSelection } from "../context/MenuSelectionContext.jsx";
import SubcategoryGroup from "./SubcategoryGroup.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

function groupKey(category, subcategory) {
  return `${category}::${subcategory}`;
}

const STEPS = [
  { id: 1, label: "Browse" },
  { id: 2, label: "Add" },
  { id: 3, label: "Review" },
  { id: 4, label: "Send" },
];

function MenuProgress({ totalCount, onOpenDrawer }) {
  const reduce = useReducedMotion();
  const activeStep = totalCount > 0 ? 3 : 2;

  return (
    <div className="mt-8 rounded-2xl border border-border bg-card p-4 shadow-sm sm:p-5">
      <ol
        className="flex items-center gap-1.5 sm:gap-3"
        aria-label="Menu building steps"
      >
        {STEPS.map((step, i) => {
          const done = step.id < activeStep;
          const active = step.id === activeStep;
          return (
            <li
              key={step.id}
              className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-3"
            >
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    done
                      ? "bg-brand text-ivory"
                      : active
                        ? "bg-gold text-brand-dark ring-2 ring-gold/30"
                        : "border border-border bg-ivory text-slate"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : step.id}
                </span>
                <span
                  aria-current={active ? "step" : undefined}
                  className={`hidden text-[10px] font-bold uppercase tracking-[0.14em] sm:inline sm:text-[11px] ${
                    active
                      ? "text-brand"
                      : done
                        ? "text-brand/70"
                        : "text-slate"
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span
                  className={`h-px flex-1 ${
                    done ? "bg-brand/40" : "bg-border"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>

      <AnimatePresence initial={false} mode="wait">
        {totalCount > 0 ? (
          <motion.div
            key="ready"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-3 flex flex-col gap-2 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm text-slate">
              <span className="font-bold text-brand">
                {totalCount} {totalCount === 1 ? "dish" : "dishes"}
              </span>{" "}
              added. Review your menu and send it whenever you&rsquo;re ready.
            </p>
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-brand px-4 text-sm font-bold text-ivory transition hover:bg-brand-dark active:scale-[0.98]"
            >
              Review &amp; Send
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : (
          <motion.p
            key="empty"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mt-3 border-t border-border pt-3 text-sm text-slate"
          >
            Browse or search below, then tap{" "}
            <span className="font-bold text-brand">Add</span> on each dish you
            want.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MenuBuilder({ onOpenDrawer }) {
  const { selectedIds, toggleDish, totalCount } = useMenuSelection();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Items");
  const [activeFilter, setActiveFilter] = useState("all");
  const [expanded, setExpanded] = useState(() => new Set());

  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = deferredQuery.trim().toLowerCase();
  const isFiltering = normalizedQuery !== "" || activeFilter !== "all";

  const visibleMenu = useMemo(() => {
    return MENU.filter(
      (cat) => activeCategory === "All Items" || cat.category === activeCategory
    )
      .map((cat) => ({
        ...cat,
        subcategories: cat.subcategories
          .map((sub) => {
            const items = sub.items.filter((dish) => {
              const matchesQuery =
                !normalizedQuery ||
                dish.name.toLowerCase().includes(normalizedQuery);
              const matchesFilter =
                activeFilter === "all" || dish.tags.includes(activeFilter);
              return matchesQuery && matchesFilter;
            });
            return { ...sub, items };
          })
          .filter((sub) => sub.items.length > 0),
      }))
      .filter((cat) => cat.subcategories.length > 0);
  }, [activeCategory, normalizedQuery, activeFilter]);

  const totalVisible = visibleMenu.reduce(
    (sum, cat) =>
      sum + cat.subcategories.reduce((s, sub) => s + sub.items.length, 0),
    0
  );

  const toggleExpand = (key) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const expandAll = () => {
    setExpanded(
      new Set(
        visibleMenu.flatMap((cat) =>
          cat.subcategories.map((sub) => groupKey(cat.category, sub.name))
        )
      )
    );
  };

  const collapseAll = () => setExpanded(new Set());

  const visibleKeys = visibleMenu.flatMap((cat) =>
    cat.subcategories.map((sub) => groupKey(cat.category, sub.name))
  );
  const allExpanded =
    visibleKeys.length > 0 && visibleKeys.every((key) => expanded.has(key));

  return (
    <section id="menu" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal>
          <SectionHeading
            kicker="Browse the full menu"
            title="Build Your Event Menu"
            description="Search across all 365 dishes, tap to add, then send your exact selection straight to our WhatsApp."
          />
        </Reveal>

        <MenuProgress totalCount={totalCount} onOpenDrawer={onOpenDrawer} />

        <div className="mt-10">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 365 dishes…"
              className="h-12 w-full rounded-2xl border border-border bg-card pl-12 pr-4 text-base text-ink shadow-[0_16px_40px_-32px_rgba(11,70,38,0.55)] transition-colors placeholder:text-slate/70 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/25"
            />
          </div>

          <div className="no-scrollbar mt-4 hidden gap-2 overflow-x-auto pb-1 md:flex">
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`h-11 shrink-0 rounded-full px-4 text-sm font-bold transition-colors ${
                    active
                      ? "bg-brand text-ivory"
                      : "border border-border bg-card text-slate hover:text-brand"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            {QUICK_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={`h-11 shrink-0 rounded-full px-4 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-gold text-brand-dark"
                      : "border border-border bg-card text-slate hover:text-brand"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <p className="text-sm text-slate">
              {totalVisible > 0 ? (
                <>
                  Showing{" "}
                  <span className="font-bold text-brand">{totalVisible}</span>{" "}
                  {totalVisible === 1 ? "dish" : "dishes"}
                </>
              ) : (
                "No dishes found"
              )}
            </p>

            {!isFiltering && (
              <button
                type="button"
                onClick={allExpanded ? collapseAll : expandAll}
                className="hidden h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand/5 md:inline-flex"
              >
                {allExpanded ? (
                  <ChevronsDownUp className="h-4 w-4" />
                ) : (
                  <ChevronsUpDown className="h-4 w-4" />
                )}
                {allExpanded ? "Collapse all" : "Expand all"}
              </button>
            )}
          </div>
        </div>

        <div className="sticky top-[68px] z-30 -mx-4 mt-4 flex items-center gap-2 border-y border-border bg-ivory/95 px-4 py-2 backdrop-blur md:hidden">
          <label htmlFor="mobile-category" className="sr-only">
            Choose a menu category
          </label>
          <select
            id="mobile-category"
            value={activeCategory}
            onChange={(e) => setActiveCategory(e.target.value)}
            className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-brand"
          >
            {CATEGORY_TABS.map((tab) => (
              <option key={tab} value={tab}>
                {tab}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={allExpanded ? collapseAll : expandAll}
            className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-brand"
          >
            {allExpanded ? (
              <ChevronsDownUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronsUpDown className="h-4 w-4" aria-hidden="true" />
            )}
            {allExpanded ? "Collapse" : "Expand"}
          </button>
        </div>

        {totalVisible === 0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-border bg-card p-10 text-center">
            <p className="font-display text-xl text-brand">No matching dishes</p>
            <p className="mt-2 text-slate">
              Try a different search term or clear your filters.
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-6 lg:columns-2 lg:gap-x-5 lg:space-y-0">
            {visibleMenu.map((cat) => (
              <div key={cat.category} className="mb-6 break-inside-avoid">
                {activeCategory === "All Items" && (
                  <h3 className="mb-3 font-display text-2xl font-bold text-brand">
                    {cat.category}
                  </h3>
                )}
                <div className="grid gap-3">
                  {cat.subcategories.map((sub) => {
                    const key = groupKey(cat.category, sub.name);
                    const isOpen = isFiltering || expanded.has(key);
                    return (
                      <SubcategoryGroup
                        key={key}
                        name={sub.name}
                        items={sub.items}
                        expanded={isOpen}
                        selectedIds={selectedIds}
                        onToggle={toggleDish}
                        onToggleExpand={() => toggleExpand(key)}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
