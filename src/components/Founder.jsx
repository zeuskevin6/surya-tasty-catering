import { Phone } from "lucide-react";
import { siteConfig, telPrimary } from "../config/siteConfig.js";
import FallbackImage from "./FallbackImage.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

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
          <Reveal className="relative mx-auto w-full max-w-md">
            <div
              className="absolute -inset-3 rounded-[2rem] border border-gold/45"
              aria-hidden="true"
            />
            <div
              className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gold/5"
              aria-hidden="true"
            />
            <FallbackImage
              src={siteConfig.founderPhoto}
              alt={`${founderName} — Founder`}
              label="Founder"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-[2rem] object-cover object-top shadow-[0_30px_70px_-30px_rgba(6,40,23,0.5)]"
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
              href={telPrimary}
              className="btn-gold mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full px-8 text-sm font-bold"
            >
              <Phone className="h-4 w-4" />
              {callLabel}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
