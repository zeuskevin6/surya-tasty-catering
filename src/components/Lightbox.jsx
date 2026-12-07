import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import FallbackImage from "./FallbackImage.jsx";

const EASE = [0.22, 1, 0.36, 1];

export default function Lightbox({ photos, index, onClose, setIndex }) {
  const total = photos.length;
  const prev = () => setIndex((index - 1 + total) % total);
  const next = () => setIndex((index + 1) % total);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  });

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-ivory ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-black/70"
        aria-label="Close"
      >
        <X className="h-5 w-5" />
      </button>

      {total > 1 && (
        <button
          type="button"
          onClick={prev}
          className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-ivory ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-black/70 sm:left-4"
          aria-label="Previous photo"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
      )}

      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="max-h-[80vh] max-w-full"
      >
        <FallbackImage
          src={photos[index]}
          alt={`Event photo ${index + 1}`}
          label={`Event ${index + 1}`}
          sizes="(min-width: 768px) 70vw, 100vw"
          className="max-h-[80vh] w-auto max-w-full rounded-2xl object-contain"
        />
      </motion.div>

      {total > 1 && (
        <button
          type="button"
          onClick={next}
          className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-ivory ring-1 ring-white/20 backdrop-blur transition-colors hover:bg-black/70 sm:right-4"
          aria-label="Next photo"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      )}

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-ivory">
        {index + 1} / {total}
      </div>
    </motion.div>,
    document.body
  );
}
