import { useRef, useState } from "react";
import { MessageCircle, UtensilsCrossed } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import OrnamentDivider from "./OrnamentDivider.jsx";

const EASE = [0.22, 1, 0.36, 1];

const VALUE_POINTS = ["365-dish menu", "Live counters", "Custom menus"];

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "9%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -46]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.1]);

  const container = reduce
    ? undefined
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
      };
  const item = reduce
    ? undefined
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.8, ease: EASE },
        },
      };

  return (
    <section
      ref={ref}
      id="home"
      className="relative isolate overflow-hidden bg-brand-deep"
    >
      <div className="absolute inset-0 -z-30 bg-gradient-to-br from-brand via-brand to-brand-deep" />
      {!imgFailed && (
        <motion.div
          className="absolute inset-0 -z-20"
          style={reduce ? undefined : { y: imageY, scale: imageScale }}
        >
          <picture>
            <source
              srcSet={`${siteConfig.heroImageSmall} 800w, ${siteConfig.heroImageMedium} 1200w, ${siteConfig.heroImageWebp} 1600w`}
              sizes="100vw"
              type="image/webp"
            />
            <img
              src={siteConfig.heroImage}
              alt="Authentic South Indian banana leaf feast"
              onError={() => setImgFailed(true)}
              fetchPriority="high"
              decoding="async"
              width={1600}
              height={1067}
              className="h-full w-full object-cover"
            />
          </picture>
        </motion.div>
      )}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-brand/90 via-brand/80 to-brand-deep/95" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(115%_75%_at_50%_-10%,rgba(216,180,92,0.3),transparent_58%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(4,32,26,0.72)_100%)]" />
      <div
        className="gold-glow pointer-events-none absolute left-1/2 top-1/3 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="grain absolute inset-0 -z-10" aria-hidden="true" />

      <div
        className="pointer-events-none absolute inset-3 rounded-sm border border-gold/15 sm:inset-6"
        aria-hidden="true"
      />

      <motion.div
        className="relative mx-auto flex min-h-[82svh] max-w-4xl flex-col items-center justify-center px-5 pb-14 pt-14 text-center sm:min-h-[90svh] sm:px-6 sm:py-24"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="flex w-full flex-col items-center"
          variants={container}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "show"}
        >
          <motion.div variants={item} className="w-full">
            <OrnamentDivider tone="dark" className="mb-6" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft sm:text-xs sm:tracking-[0.3em]">
              South Indian Wedding &amp; Event Catering
            </p>
          </motion.div>

          <h1 className="mt-5 font-display text-[2.05rem] font-bold leading-[1.06] text-ivory sm:mt-6 sm:text-6xl lg:text-[4.35rem]">
            <motion.span variants={item} className="block">
              South Indian Feasts
            </motion.span>
            <motion.span variants={item} className="block">
              for the days you&rsquo;ll
            </motion.span>
            <motion.span variants={item} className="block">
              <span className="text-shimmer italic">never forget</span>
            </motion.span>
          </h1>

          <motion.p
            variants={item}
            className="mt-5 max-w-2xl text-[15px] leading-relaxed text-ivory/80 sm:mt-7 sm:text-lg"
          >
            <span className="sm:hidden">
              365 dishes, live counters and custom menus, a complete celebration
              meal plated with care.
            </span>
            <span className="hidden sm:inline">
              365 traditional Tamil dishes, heritage millet specialties, festive
              biryani and live wedding counters, a complete celebration menu
              plated with care, and custom options available on request.
            </span>
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#menu"
              className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
              Build Your Event Menu
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              WhatsApp Us Directly
            </a>
          </motion.div>

          <motion.ul
            variants={item}
            className="mt-8 hidden flex-wrap items-center justify-center min-[360px]:flex gap-x-2 gap-y-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-ivory/65 sm:mt-10 sm:gap-x-5 sm:text-xs sm:tracking-[0.16em]"
          >
            {VALUE_POINTS.map((point, i) => (
              <li key={point} className="flex items-center gap-2 sm:gap-5">
                {i > 0 && (
                  <span
                    className="h-0.5 w-0.5 rotate-45 bg-gold/70 sm:h-1 sm:w-1"
                    aria-hidden="true"
                  />
                )}
                <span>{point}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/55 sm:flex">
        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-ivory/20">
          <motion.span
            className="absolute inset-x-0 top-0 h-3 bg-gold"
            animate={reduce ? undefined : { y: [-12, 40] }}
            transition={
              reduce
                ? undefined
                : { duration: 1.9, repeat: Infinity, ease: "easeInOut" }
            }
          />
        </span>
      </div>
    </section>
  );
}
