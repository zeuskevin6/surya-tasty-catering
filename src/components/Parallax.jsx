import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Scroll-linked depth parallax for media inside any section.
 * `amount` is the total travel in pixels across the viewport pass.
 */
export default function Parallax({
  children,
  className = "",
  amount = 40,
  rotate = 0,
  scaleFrom = 1.06,
  as = "div",
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });
  const y = useTransform(smooth, [0, 1], [amount / 2, -amount / 2]);
  const r = useTransform(smooth, [0, 1], [rotate, -rotate]);
  const scale = useTransform(smooth, [0, 0.5, 1], [scaleFrom, 1, scaleFrom]);

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      ref={ref}
      style={{ y, rotate: rotate ? r : undefined, scale }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
