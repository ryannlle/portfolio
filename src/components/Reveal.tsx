"use client";

import { ReactNode, useRef } from "react";
import { useInView } from "@/hooks/useInView";

/**
 * Sets data-shown="true" once its box scrolls into view, so CSS-driven
 * animations (.box-in, .bar-grow) start then instead of off-screen.
 * Markup is identical on server and client; reduced motion is handled in CSS.
 */
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, "0px 0px -60px 0px");
  return (
    <div ref={ref} data-shown={inView} className={`group/reveal ${className}`}>
      {children}
    </div>
  );
}
