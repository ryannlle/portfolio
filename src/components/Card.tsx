import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** hover lift + deeper shadow */
  interactive?: boolean;
  id?: string;
}

/** The single white card surface used across the page. */
export default function Card({ children, className = "", interactive = true, id }: CardProps) {
  return (
    <div
      id={id}
      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)] ${
        interactive
          ? "transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
