import { Flame, Leaf, PartyPopper, UtensilsCrossed } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";
import Reveal from "./Reveal.jsx";
import FallbackImage from "./FallbackImage.jsx";
import SectionHeading from "./SectionHeading.jsx";
import TiltCard from "./TiltCard.jsx";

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
      "Seamless Breakfast, Grand Banana Leaf Lunch, Reception Dinner, and Sweets, plus custom menu requests.",
  },
];

export default function Specialties() {
  const reduce = useReducedMotion();

  const container = reduce
    ? undefined
    : { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const item = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 26 },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: EASE },
        },
      };

  return (
    <section
      id="specialties"
      className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28"
    >
      <Reveal>
        <SectionHeading
          align="center"
          kicker="What we're known for"
          title="Signature Specialties"
          description="A full-service South Indian wedding and event kitchen, ready to shape a complete menu around your celebration."
        />
      </Reveal>

      <motion.div
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        variants={container}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "show"}
        viewport={{ once: true, margin: "-60px" }}
      >
        {SPECIALTIES.map((specialty, index) => {
          const Icon = specialty.icon;
          return (
            <motion.div key={specialty.title} variants={item}>
              <TiltCard max={6} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_26px_60px_-42px_rgba(11,70,38,0.55)] transition duration-300 group-hover:border-gold/50 hover:border-gold/50 hover:shadow-[0_34px_70px_-38px_rgba(11,70,38,0.6)]">
                  <span
                    className="absolute inset-x-0 top-0 z-10 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-soft to-transparent transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <FallbackImage
                      src={specialty.image}
                      alt={specialty.alt}
                      label={specialty.title}
                      loading="lazy"
                      decoding="async"
                      width={1000}
                      height={750}
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 92vw"
                      className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/85 via-brand-deep/15 to-transparent" />
                    <span className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-gold/95 text-brand-dark shadow-lg ring-1 ring-ivory/40 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="absolute right-4 top-4 font-display text-sm font-semibold tracking-[0.2em] text-ivory/70">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold leading-snug text-brand">
                      {specialty.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {specialty.description}
                    </p>
                    <span
                      className="mt-4 block h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-20"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
