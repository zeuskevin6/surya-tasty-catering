import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Flame, Leaf, Sparkles, UtensilsCrossed } from "lucide-react";
import { siteConfig } from "../config/siteConfig.js";
import { whatsappLink } from "../lib/whatsapp.js";
import { MENU, DISHES } from "../data/menuData.js";
import Reveal from "./Reveal.jsx";
import StatNumber from "./StatNumber.jsx";
import Parallax from "./Parallax.jsx";
import TiltCard from "./TiltCard.jsx";
import SectionHeading from "./SectionHeading.jsx";

const ThaliScene = lazy(() => import("./three/ThaliScene.jsx"));

const SECTION_COUNT = MENU.reduce(
  (sum, category) => sum + category.subcategories.length,
  0
);

const POINTS = [
  {
    icon: Leaf,
    title: "Served on fresh banana leaf",
    body: "The traditional Tamil service, plated course by course.",
  },
  {
    icon: Flame,
    title: "Live counters at your venue",
    body: "Dosai, uthappam, kothu parotta and dessert counters.",
  },
  {
    icon: UtensilsCrossed,
    title: "Menus built around you",
    body: "Mix heritage millet dishes with festive favourites.",
  },
];

function useCanRender3D() {
  const reduce = useReducedMotion();
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (reduce) {
      setOk(false);
      return undefined;
    }
    const mq = window.matchMedia("(min-width: 1024px)");
    const check = () => {
      let webgl = false;
      try {
        const canvas = document.createElement("canvas");
        webgl = Boolean(
          canvas.getContext("webgl2") || canvas.getContext("webgl")
        );
      } catch {
        webgl = false;
      }
      setOk(mq.matches && webgl);
    };
    check();
    mq.addEventListener("change", check);
    return () => mq.removeEventListener("change", check);
  }, [reduce]);

  return ok;
}

export default function ThaliSection() {
  const reduce = useReducedMotion();
  const can3d = useCanRender3D();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const glowY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      id="signature"
      ref={ref}
      className="relative isolate overflow-hidden bg-brand-deep text-ivory"
    >
      <span
        className="hairline-gold absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-gold/10 blur-[110px]"
        aria-hidden="true"
      />
      <div className="grain absolute inset-0 -z-10" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
          <div>
            <Reveal>
              <SectionHeading
                tone="dark"
                kicker="The signature experience"
                title="One banana leaf. Endless possibilities."
                description="Every Surya Tasty feast begins the same way: a fresh leaf, a warm welcome, and dishes cooked to order through the morning of your celebration."
              />
            </Reveal>

            <ul className="mt-9 space-y-5">
              {POINTS.map((point, i) => {
                const Icon = point.icon;
                return (
                  <Reveal as="li" key={point.title} delay={0.06 * i}>
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-semibold text-ivory">
                          {point.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-ivory/65">
                          {point.body}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>

            <Reveal delay={0.12}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#menu"
                  className="btn-gold inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold"
                >
                  <UtensilsCrossed className="h-4 w-4" aria-hidden="true" />
                  Explore the 365-dish menu
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost inline-flex h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-bold"
                >
                  Ask about your date
                </a>
              </div>
            </Reveal>
          </div>

          {/* 3D stage */}
          <div className="relative mx-auto w-full max-w-[34rem]">
            <motion.div
              aria-hidden="true"
              style={reduce ? undefined : { y: glowY }}
              className="pointer-events-none absolute inset-6 rounded-full bg-gold/15 blur-3xl"
            />
            <div
              className="pointer-events-none absolute inset-0 rounded-full border border-gold/15"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-8 rounded-full border border-dashed border-gold/10"
              aria-hidden="true"
            />

            <div className="relative aspect-square w-full">
              {can3d ? (
                <Suspense fallback={<StageFallback />}>
                  <ThaliScene
                    progress={scrollYProgress}
                    className="absolute inset-0"
                  />
                </Suspense>
              ) : (
                <StageFallback showPhoto />
              )}
            </div>

            <div className="pointer-events-none absolute bottom-2 left-1/2 flex w-max -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-gold/25 bg-brand-dark/80 px-4 py-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-soft backdrop-blur sm:text-[10px]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {can3d ? "Scroll to turn the thali" : "Scroll to explore"}
            </div>
          </div>
        </div>

        <Reveal delay={0.08}>
          <dl className="mt-16 grid grid-cols-2 gap-y-8 border-t border-gold/15 pt-10 sm:grid-cols-4">
            <Stat
              value={DISHES.length}
              suffix="+"
              label="Dishes on the menu"
              note="every one selectable"
            />
            <Stat value={SECTION_COUNT} label="Menu sections" note="sweet to savoury" />
            <Stat value={MENU.length} label="Course chapters" note="breakfast to dinner" />
            <div className="text-center sm:text-left">
              <dd className="font-display text-3xl font-bold text-gold-soft sm:text-4xl">
                <span className="relative inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
                  </span>
                  Live
                </span>
              </dd>
              <dt className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ivory/60">
                Counters at events
              </dt>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Stat({ value, suffix = "", label, note }) {
  return (
    <div className="text-center sm:text-left">
      <dd className="font-display text-3xl font-bold text-gold-soft sm:text-4xl">
        <StatNumber value={value} suffix={suffix} />
      </dd>
      <dt className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ivory/60">
        {label}
      </dt>
      <p className="mt-1 text-xs text-ivory/40">{note}</p>
    </div>
  );
}

function StageFallback({ showPhoto = false }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {showPhoto ? (
        <Parallax amount={26} className="h-full w-full">
          <TiltCard max={6} className="h-full w-full overflow-hidden rounded-full ring-1 ring-gold/25">
            <img
              src={siteConfig.foodPhotos.spread.replace(/\.jpg$/, ".webp")}
              alt="A South Indian feast served on a banana leaf"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </TiltCard>
        </Parallax>
      ) : (
        <span className="h-24 w-24 animate-pulse rounded-full border border-gold/25 bg-gold/5" />
      )}
    </div>
  );
}
