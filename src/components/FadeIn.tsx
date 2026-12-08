"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Fades its children in once they scroll into view.
 *
 * The server and the client must render the same element: the server can't
 * know the visitor's motion preference, so it always emits the hidden initial
 * state. An earlier version swapped to a plain <div> on the client when reduced
 * motion was on; React kept the server's inline `opacity: 0`, and every section
 * stayed invisible for those visitors. Now reduced motion only changes the
 * animation (no slide, no delay, instant), never the element.
 */
export default function FadeIn({
  children,
  delay = 0,
  className = "",
}: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={reduced || isInView ? { opacity: 1, y: 0 } : undefined}
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
