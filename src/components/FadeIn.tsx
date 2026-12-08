"use client";

import { CSSProperties, ReactNode, useRef } from "react";
import { useInView } from "@/hooks/useInView";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Fades and lifts its children in once they scroll into view. Pure CSS
 * transition (see .fade-in in globals.css) toggled by data-shown.
 *
 * Server and client render identical markup (data-shown="false"), so
 * hydration can't leave anything hidden. Reduced motion and no-JS are handled
 * in CSS: content is simply visible.
 */
export default function FadeIn({ children, delay = 0, className = "" }: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shown = useInView(ref);
  return (
    <div
      ref={ref}
      data-shown={shown}
      className={`fade-in ${className}`}
      style={{ "--fade-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
