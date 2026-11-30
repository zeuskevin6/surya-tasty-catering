import { Phone } from "lucide-react";
import { siteConfig, telPrimary } from "../config/siteConfig.js";
import FallbackImage from "./FallbackImage.jsx";
import Reveal from "./Reveal.jsx";

export default function Founder() {
  return (
    <section id="founder" className="bg-card">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/40" />
            <FallbackImage
              src={siteConfig.founderPhoto}
              alt={`${siteConfig.founderName} — Founder`}
              label="Founder"
              loading="lazy"
              className="aspect-[3/4] w-full rounded-[2rem] object-cover object-top shadow-xl"
            />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
              Meet the founder
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-brand sm:text-4xl">
              {siteConfig.founderName}
            </h2>
            <p className="mt-2 font-semibold text-slate">
              {siteConfig.founderTitle}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate">
              Rooted in authentic South Indian culinary tradition, Surya Tasty
              Catering prepares every feast with time-honoured recipes and the
              freshest ingredients. Our kitchen follows strict hygiene
              standards from preparation through to live service, so every
              guest dines with complete confidence. Above all, we serve with
              warm hospitality — treating your celebration as if it were our
              own family's.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate">
              <span className="font-semibold text-brand">
                {siteConfig.yearsOfExperience} of experience
              </span>
              <span>Serving {siteConfig.serviceRegion}</span>
            </div>

            <a
              href={telPrimary}
              className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-bold text-ivory transition hover:bg-brand-dark active:scale-[0.98]"
            >
              <Phone className="h-4 w-4" />
              Call {siteConfig.founderName}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
