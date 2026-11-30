import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "../config/siteConfig.js";

const EASE = [0.22, 1, 0.36, 1];
const STORAGE_KEY = "stc-loader-seen";

export default function PageLoader() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== "1";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(
      () => {
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // sessionStorage can be unavailable; the loader just shows again.
        }
        setVisible(false);
      },
      reduce ? 450 : 1250
    );

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
    };
  }, [visible, reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          role="status"
          aria-label="Loading Surya Tasty Catering"
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-brand-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.2 : 0.55, ease: EASE }}
        >
          <p className="sr-only">Loading {siteConfig.brandName}</p>

          <div className="relative flex h-24 w-24 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-gold/25" />
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-transparent border-r-gold/40 border-t-gold"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={
                reduce
                  ? undefined
                  : { repeat: Infinity, duration: 1.4, ease: "linear" }
              }
            />
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand font-display text-xl font-bold tracking-[0.16em] text-gold ring-1 ring-gold/50">
              {siteConfig.shortBrand}
            </span>
          </div>

          <p className="mt-7 font-display text-lg font-semibold tracking-wide text-ivory">
            {siteConfig.brandName}
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-gold/80">
            South Indian Catering
          </p>

          <div className="mt-7 h-0.5 w-40 overflow-hidden rounded-full bg-ivory/15">
            <motion.div
              className="h-full w-full origin-left rounded-full bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: reduce ? 0.35 : 1.25,
                ease: EASE,
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
