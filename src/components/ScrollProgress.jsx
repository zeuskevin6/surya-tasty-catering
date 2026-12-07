import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: width }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-gradient-to-r from-gold/40 via-gold to-gold-soft shadow-[0_0_12px_rgba(216,180,92,0.6)]"
    />
  );
}
