import { ReactNode } from "react";
import { NewTab } from "./Emphasize";

type Variant = "primary" | "secondary" | "ink";

const styles: Record<Variant, string> = {
  // bright CTA fill, always ink text (12.4:1)
  primary: "bg-cta text-foreground hover:bg-cta-hover",
  // outlined, sits on white or on the pastel wash
  secondary: "border border-foreground/80 text-foreground hover:bg-foreground hover:text-white",
  ink: "bg-foreground text-white hover:bg-foreground/85",
};

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md";
  external?: boolean;
  className?: string;
}

/** Pill link-button. One primary per view; everything else secondary. */
export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
}: ButtonProps) {
  const sizing = size === "sm" ? "px-4 py-2 text-sm" : "px-6 py-3 text-[15px]";
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 ${sizing} ${styles[variant]} ${className}`}
    >
      {children}
      {external && <NewTab />}
    </a>
  );
}
