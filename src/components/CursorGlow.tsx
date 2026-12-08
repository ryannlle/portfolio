"use client";

import { useEffect, useRef } from "react";

/**
 * Soft pastel light that trails the cursor. It sits above the page with
 * multiply blending so it tints whatever it passes (white, wash or cards)
 * without hiding anything. Only for fine pointers, off for reduced motion,
 * and it fades in on the first mouse move so it never flashes at load.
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

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      el.style.opacity = "1";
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

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] overflow-hidden mix-blend-multiply">
      <div
        ref={ref}
        className="absolute -left-[220px] -top-[220px] h-[440px] w-[440px] rounded-full opacity-0 blur-[60px] transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255,154,213,0.45) 0%, rgba(196,181,253,0.35) 35%, rgba(46,230,214,0.22) 60%, transparent 75%)",
        }}
      />
    </div>
  );
}
