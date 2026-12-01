import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";
import FallbackImage from "./FallbackImage.jsx";
import Lightbox from "./Lightbox.jsx";
import Reveal from "./Reveal.jsx";
import SectionHeading from "./SectionHeading.jsx";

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
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`View event photo ${i + 1}`}
                className="group block w-full overflow-hidden rounded-xl ring-1 ring-gold/20 transition duration-300 hover:-translate-y-0.5 hover:ring-gold/60 focus-visible:ring-2 focus-visible:ring-gold"
              >
                <div className="relative">
                  <FallbackImage
                    src={src}
                    alt={`Event setup ${i + 1}`}
                    label={`Event ${i + 1}`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/60 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-30" />
                </div>
              </button>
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
