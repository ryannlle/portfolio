"use client";

import { useInView } from "framer-motion";
import { ReactNode, useRef } from "react";

/**
 * Sets data-shown="true" once its box scrolls into view, so CSS-driven
 * animations (.box-in, .bar-grow) start then instead of off-screen.
 *
 * Deliberately no useReducedMotion here: markup must match between server
 * and client. Reduced motion is handled in CSS, which makes the animations
 * instant.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref} data-shown={inView} className={`group/reveal ${className}`}>
      {children}
    </div>
  );
}
