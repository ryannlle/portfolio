import { ReactNode } from "react";

type Size = "sm" | "md" | "lg";

const padding: Record<Size, string> = {
  sm: "py-16 md:py-20",
  md: "py-20 md:py-28",
  lg: "py-24 md:py-32",
};

interface SectionProps {
  id: string;
  children: ReactNode;
  size?: Size;
  /** light grey band (translucent so the cursor glow shows through) */
  surface?: boolean;
  className?: string;
}

/** Standard section shell: one max width, one gutter, a set vertical rhythm. */
export default function Section({
  id,
  children,
  size = "md",
  surface = false,
  className = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative ${padding[size]} ${surface ? "bg-surface/70" : ""} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">{children}</div>
    </section>
  );
}
