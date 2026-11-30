import { useState } from "react";
import { ChevronDown, MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig, whatsappBase } from "../config/siteConfig.js";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const reduce = useReducedMotion();

  const container = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
      };
  const item = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };

  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-brand via-brand to-brand-dark" />
      {!imgFailed && (
        <img
          src={siteConfig.heroImage}
          alt="Authentic South Indian banana leaf feast"
          onError={() => setImgFailed(true)}
          fetchPriority="high"
          decoding="async"
          className="hero-kenburns absolute inset-0 -z-10 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/85 via-brand/70 to-brand/95" />

      <motion.div
        className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6"
        variants={container}
        initial={reduce ? false : "hidden"}
        animate={reduce ? undefined : "show"}
      >
        <motion.span
          variants={item}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-brand/40 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft backdrop-blur sm:text-xs"
        >
          Traditional &amp; Modern Event Catering
          <span className="text-gold">•</span>
          Custom Menus Available
        </motion.span>

        <motion.h1
          variants={item}
          className="max-w-3xl font-display text-4xl font-bold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl"
        >
          Authentic South Indian Feasts Crafted for Unforgettable
          Celebrations.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg"
        >
          From 350+ traditional Tamil dishes and ancient millet specialties to
          festive biryani, tiffin varieties and live wedding counters — we
          curate a complete menu for your celebration, with custom options
          available on request.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <a
            href="#menu"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-7 text-sm font-bold text-brand-dark transition hover:bg-gold-soft active:scale-[0.98]"
          >
            Build Your Event Menu
          </a>
          <a
            href={whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ivory/40 px-7 text-sm font-bold text-ivory transition hover:bg-ivory/10 active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us Directly
          </a>
        </motion.div>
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
