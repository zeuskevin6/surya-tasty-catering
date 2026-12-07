import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { siteConfig } from "../config/siteConfig.js";
import FallbackImage from "./FallbackImage.jsx";
import Lightbox from "./Lightbox.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";
import Parallax from "./Parallax.jsx";
import TiltCard from "./TiltCard.jsx";

export default function EventGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section id="events" className="relative isolate overflow-hidden bg-brand-deep">
      <span
        className="hairline-gold absolute inset-x-0 top-0 h-px"
        aria-hidden="true"
      />
      <div className="grain absolute inset-0" aria-hidden="true" />
      <div className="absolute inset-0 bg-[radial-gradient(90%_60%_at_50%_0%,rgba(216,180,92,0.1),transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
        <Reveal>
          <SectionHeading
            align="center"
            tone="dark"
            kicker="From our kitchen"
            title="Our Real Events"
            description="Real dishes and live setups from our kitchen and celebrations."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-3">
          {siteConfig.eventPhotos.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 0.06}>
              <TiltCard max={4}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`View event photo ${i + 1}`}
                  className="group relative block w-full overflow-hidden rounded-xl ring-1 ring-gold/20 transition duration-300 hover:ring-gold/60 focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Parallax amount={30} scaleFrom={1.14} className="absolute inset-0">
                      <FallbackImage
                        src={src}
                        alt={`Event setup ${i + 1}`}
                        label={`Event ${i + 1}`}
                        loading="lazy"
                        decoding="async"
                        width={1200}
                        height={900}
                        sizes="(min-width: 768px) 30vw, 46vw"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </Parallax>
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-brand-deep/5 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-40" />
                    <span className="absolute right-3 top-3 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-ivory/25 bg-brand-dark/60 text-ivory opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="absolute bottom-3 left-3 font-display text-xs font-semibold tracking-[0.22em] text-ivory/75">
                      0{i + 1}
                    </span>
                  </div>
                </button>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            key="lightbox"
            photos={siteConfig.eventPhotos}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            setIndex={setLightboxIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
