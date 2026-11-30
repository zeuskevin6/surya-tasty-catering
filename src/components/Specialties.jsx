import { Flame, Leaf, PartyPopper, UtensilsCrossed } from "lucide-react";

const SPECIALTIES = [
  {
    icon: Leaf,
    title: "Millet & Traditional Heritage",
    description:
      "Thinai, Kambu, Ragi, Aindharisi, and Navadhanya varieties crafted for traditional feasts.",
  },
  {
    icon: Flame,
    title: "Festive Specialties",
    description:
      "Crowd-favorite Mutton & Chicken-style veg delicacies across Biryani, Kuruma, Dosai, and Kothu Parotta.",
  },
  {
    icon: PartyPopper,
    title: "Live Wedding & Kids' Counters",
    description:
      "Pizza Uthappam, Chocolate Fountain, Kulfi Roll Cutter, Roller Ice, and Special Jigarthanda.",
  },
  {
    icon: UtensilsCrossed,
    title: "End-to-End Event Dining",
    description:
      "Seamless Breakfast, Grand Banana Leaf Lunch, Reception Dinner, and Sweets — plus custom menu requests.",
  },
];

export default function Specialties() {
  return (
    <section id="specialties" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
          What we're known for
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-brand sm:text-4xl">
          Signature Specialties
        </h2>
        <p className="mt-4 text-slate">
          A full-service South Indian wedding &amp; event kitchen, ready to
          shape a menu around your celebration.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIALTIES.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-gold">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-brand">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
