import { useState } from "react";
import { ChevronDown, MessageCircle, UtensilsCrossed } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";

const EASE = [0.22, 1, 0.36, 1];

const VALUE_POINTS = ["365-dish menu", "Live counters", "Custom menus"];

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const reduce = useReducedMotion();

  const container = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
      };
  const item = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 26 },
        show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
      };
  const rule = reduce
    ? undefined
    : {
        hidden: { scaleX: 0, opacity: 0 },
        show: {
          scaleX: 1,
          opacity: 1,
          transition: { duration: 0.9, ease: EASE, delay: 0.35 },
        },
      };

  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-brand via-brand to-brand-dark" />
      {!imgFailed && (
        <img
          src={siteConfig.heroImage}
          alt="Authentic South Indian banana leaf feast"
          onError={() => setImgFailed(true)}
          fetchPriority="high"
          decoding="async"
          className="hero-kenburns absolute inset-0 -z-20 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-brand/90 via-brand/75 to-brand-dark" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_15%_0%,rgba(212,175,55,0.28),transparent_55%)]" />
      <div
        className="gold-glow pointer-events-none absolute -left-24 top-1/3 -z-10 h-72 w-72 rounded-full bg-gold/25 blur-3xl"
        aria-hidden="true"
      />

      <motion.div
        className="mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6"
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={reduce ? undefined : "show"}
      >
        <motion.span
          variants={item}
          className="mb-6 inline-flex w-fit max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-gold/40 bg-brand-dark/40 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-soft backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.18em]"
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Traditional &amp; Modern Event Catering
          </span>
          <span className="hidden text-gold/70 sm:inline">•</span>
          <span className="text-gold-soft/90">Custom Menus Available</span>
        </motion.span>

        <h1 className="max-w-4xl font-display text-[2.15rem] font-bold leading-[1.07] text-ivory sm:text-5xl lg:text-6xl xl:text-[4.15rem]">
          <motion.span variants={item} className="block">
            South Indian Feasts,
          </motion.span>
          <motion.span variants={item} className="block">
            <span className="text-shimmer italic">Crafted</span> for the
          </motion.span>
          <motion.span variants={item} className="block">
            Celebrations You&rsquo;ll Remember
          </motion.span>
        </h1>

        <motion.div
          variants={rule}
          className="mt-7 h-px w-24 origin-left bg-gradient-to-r from-gold via-gold-soft to-transparent sm:w-32"
          aria-hidden="true"
        />

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg"
        >
          From 365 traditional Tamil dishes and ancient millet specialties to
          festive biryani, tiffin varieties and live wedding counters, we curate
          a complete menu for your celebration, with custom options available on
          request.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <a
            href="#menu"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 text-sm font-bold text-brand-dark shadow-lg shadow-gold/20 transition hover:-translate-y-0.5 hover:bg-gold-soft active:translate-y-0 active:scale-[0.98]"
          >
            <UtensilsCrossed className="h-4 w-4" />
            Build Your Event Menu
          </a>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ivory/40 px-7 text-sm font-bold text-ivory transition hover:-translate-y-0.5 hover:bg-ivory/10 active:translate-y-0 active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us Directly
          </a>
        </motion.div>

        <motion.ul
          variants={item}
          className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory/70 sm:gap-x-4 sm:text-[13px]"
        >
          {VALUE_POINTS.map((point, i) => (
            <li key={point} className="flex items-center gap-3">
              {i > 0 && (
                <span className="h-1 w-1 rounded-full bg-gold/70" aria-hidden="true" />
              )}
              <span>{point}</span>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2">
        <motion.a
          href="#specialties"
          aria-label="Scroll to specialties"
          className="pointer-events-auto block text-ivory/70 transition-colors hover:text-ivory"
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={
            reduce
              ? undefined
              : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <ChevronDown className="h-7 w-7" />
        </motion.a>
      </div>
    </section>
  );
}
