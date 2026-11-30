import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";
import FallbackImage from "./FallbackImage.jsx";
import Lightbox from "./Lightbox.jsx";
import Reveal from "./Reveal.jsx";

export default function EventGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section id="events" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
            From our kitchen
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand sm:text-4xl">
            Our Real Events
          </h2>
          <p className="mt-4 text-slate">
            Real dishes and live setups from our kitchen and celebrations.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
          {siteConfig.eventPhotos.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 0.06}>
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                className="group block w-full overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md"
              >
                <FallbackImage
                  src={src}
                  alt={`Event setup ${i + 1}`}
                  label={`Event ${i + 1}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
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
