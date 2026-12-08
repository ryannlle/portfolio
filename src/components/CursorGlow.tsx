"use client";

import { useEffect, useRef } from "react";

/* One palette per section; the glow fades between them as you move. */
const palettes: Record<string, [string, string, string]> = {
  top: ["rgba(255,154,213,0.55)", "rgba(196,181,253,0.45)", "rgba(46,230,214,0.30)"],
  projects: ["rgba(255,122,89,0.45)", "rgba(255,209,102,0.45)", "rgba(255,95,162,0.30)"],
  experience: ["rgba(46,230,214,0.45)", "rgba(59,130,246,0.35)", "rgba(196,181,253,0.30)"],
  about: ["rgba(200,241,105,0.50)", "rgba(46,230,214,0.40)", "rgba(59,130,246,0.25)"],
  skills: ["rgba(123,97,255,0.38)", "rgba(255,154,213,0.40)", "rgba(46,230,214,0.25)"],
  contact: ["rgba(255,209,102,0.50)", "rgba(255,154,213,0.45)", "rgba(46,230,214,0.30)"],
};
const sectionIds = Object.keys(palettes);

/**
 * A soft gradient light that follows the cursor. It sits BEHIND the page
 * (z-0), so it only shows through open background, the hero wash and the
 * translucent section bands; cards and text are drawn over it. Colours are
 * registered @property values (globals.css) so they cross-fade per section.
 * Fine pointers only; off for reduced motion.
 */
export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 3;
    let x = tx;
    let y = ty;
    let frame = 0;
    let current = "";

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((s): s is HTMLElement => s !== null);

    const pickPalette = () => {
      const hit = sections.find((s) => {
        const r = s.getBoundingClientRect();
        return ty >= r.top && ty <= r.bottom;
      });
      const id = hit?.id ?? "top";
      if (id === current) return;
      current = id;
      const [a, b, c] = palettes[id];
      el.style.setProperty("--glow-a", a);
      el.style.setProperty("--glow-b", b);
      el.style.setProperty("--glow-c", c);
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
      pickPalette();
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    pickPalette();
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", pickPalette, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", pickPalette);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        ref={ref}
        className="cursor-glow absolute -left-[280px] -top-[280px] h-[560px] w-[560px] rounded-full opacity-0 blur-[70px] will-change-transform"
      />
    </div>
  );
}
