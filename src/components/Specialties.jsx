import { Flame, Leaf, PartyPopper, UtensilsCrossed } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";
import Reveal from "./Reveal.jsx";
import FallbackImage from "./FallbackImage.jsx";

const EASE = [0.22, 1, 0.36, 1];

const SPECIALTIES = [
  {
    icon: Leaf,
    image: siteConfig.foodPhotos.idli,
    alt: "Idli and sambar, a traditional South Indian meal",
    title: "Millet & Traditional Heritage",
    description:
      "Thinai, Kambu, Ragi, Aindharisi, and Navadhanya varieties crafted for traditional feasts.",
  },
  {
    icon: Flame,
    image: siteConfig.foodPhotos.sweets,
    alt: "Assorted Indian sweets",
    title: "Festive Specialties",
    description:
      "Crowd-favorite Mutton & Chicken-style veg delicacies across Biryani, Kuruma, Dosai, and Kothu Parotta.",
  },
  {
    icon: PartyPopper,
    image: siteConfig.foodPhotos.dosa,
    alt: "Dosa served on a banana leaf",
    title: "Live Wedding & Kids' Counters",
    description:
      "Pizza Uthappam, Chocolate Fountain, Kulfi Roll Cutter, Roller Ice, and Special Jigarthanda.",
  },
  {
    icon: UtensilsCrossed,
    image: siteConfig.foodPhotos.spread,
    alt: "South Indian breakfast spread on a banana leaf",
    title: "End-to-End Event Dining",
    description:
      "Seamless Breakfast, Grand Banana Leaf Lunch, Reception Dinner, and Sweets — plus custom menu requests.",
  },
];

export default function Specialties() {
  const reduce = useReducedMotion();

  const container = reduce
    ? undefined
    : { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
  const item = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 28 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE },
        },
      };

  return (
    <section
      id="specialties"
      className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24"
    >
      <Reveal className="max-w-2xl">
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
      </Reveal>

      <motion.div
        className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        variants={container}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, margin: "-60px" }}
      >
        {SPECIALTIES.map((specialty) => {
          const Icon = specialty.icon;
          return (
            <motion.article
              key={specialty.title}
              variants={item}
              className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/11] overflow-hidden">
                <FallbackImage
                  src={specialty.image}
                  alt={specialty.alt}
                  label={specialty.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand/75 via-brand/10 to-transparent" />
                <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-brand-dark shadow-lg">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold text-brand">
                  {specialty.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {specialty.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
