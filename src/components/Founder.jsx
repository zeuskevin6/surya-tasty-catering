import { MapPin, Phone } from "lucide-react";
import {
  addressLines,
  siteConfig,
  telPrimary,
} from "../config/siteConfig.js";
import FallbackImage from "./FallbackImage.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Parallax from "./Parallax.jsx";
import TiltCard from "./TiltCard.jsx";

const isPlaceholder = (value) =>
  typeof value === "string" && value.includes("[");

export default function Founder() {
  const founderName = isPlaceholder(siteConfig.founderName)
    ? "Our Founder"
    : siteConfig.founderName;
  const showExperience = !isPlaceholder(siteConfig.yearsOfExperience);
  const showRegion = !isPlaceholder(siteConfig.serviceRegion);
  const callLabel = isPlaceholder(siteConfig.founderName)
    ? "Call Us"
    : `Call ${siteConfig.founderName}`;

  return (
    <section id="founder" className="relative overflow-hidden bg-cream/70">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md [perspective:1200px]">
            <div
              className="absolute -inset-3 rounded-[2rem] border border-gold/45"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold/5"
              aria-hidden="true"
            />
            <TiltCard max={5} className="overflow-hidden rounded-[2rem]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] shadow-[0_30px_70px_-30px_rgba(6,40,23,0.5)]">
                <Parallax
                  amount={44}
                  scaleFrom={1.12}
                  className="absolute inset-0"
                >
                  <FallbackImage
                    src={siteConfig.founderPhoto}
                    alt={`${founderName} — Founder`}
                    label="Founder"
                    loading="lazy"
                    decoding="async"
                    width={1000}
                    height={1333}
                    sizes="(min-width: 1024px) 34vw, 92vw"
                    className="h-full w-full object-cover object-top"
                  />
                </Parallax>
                <span
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-deep/35 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
            </TiltCard>
            <span
              className="pointer-events-none absolute -left-1 -top-1 h-10 w-10 border-l border-t border-gold"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-1 -right-1 h-10 w-10 border-b border-r border-gold"
              aria-hidden="true"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading kicker="Meet the founder" title={founderName} />
            <p className="mt-2 font-semibold text-slate">
              {siteConfig.founderTitle}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate">
              Rooted in authentic South Indian culinary tradition, Surya Tasty
              Catering prepares every feast with time-honoured recipes and the
              freshest ingredients. Our kitchen follows strict hygiene standards
              from preparation through to live service, so every guest dines
              with complete confidence. Above all, we serve with warm
              hospitality, treating your celebration as if it were our own
              family&rsquo;s.
            </p>

            {(showExperience || showRegion) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {showExperience && (
                  <span className="inline-flex items-center rounded-full border border-gold/40 bg-card px-4 py-2 text-sm font-semibold text-brand">
                    {siteConfig.yearsOfExperience} of experience
                  </span>
                )}
                {showRegion && (
                  <span className="inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-slate">
                    Serving {siteConfig.serviceRegion}
                  </span>
                )}
              </div>
            )}

            <a
              href={siteConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex max-w-md items-start gap-3 rounded-2xl border border-border bg-card/70 p-4 transition-colors hover:border-gold/50"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-gold">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-slate/80">
                  Kitchen &amp; office
                </span>
                <span className="mt-1 block text-sm font-semibold leading-relaxed text-brand">
                  {addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
                <span className="mt-1 inline-block text-xs font-semibold text-gold">
                  Get directions
                </span>
              </span>
            </a>

            <a
              href={telPrimary}
              className="btn-gold mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {callLabel}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
