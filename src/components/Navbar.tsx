"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import Button from "./Button";
import { ArrowUpRight } from "./Icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || menuOpen
          ? "border-b border-line bg-white/85 backdrop-blur-xl"
          : "border-b border-transparent bg-white"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-lg font-bold tracking-[-0.02em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4"
        >
          <span aria-hidden className="flash-sunrise grain h-6 w-6 rounded-[7px]" />
          {site.name}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button href={site.resume} variant="secondary" size="sm" external>
            Resume <ArrowUpRight className="h-3 w-3" />
          </Button>
          <Button href="#contact" size="sm">
            Get in touch
          </Button>
        </div>

        <button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block h-0.5 w-5 bg-foreground transition-transform duration-200 ${menuOpen ? "translate-y-[4px] rotate-45" : ""}`} />
          <span className={`block h-0.5 w-5 bg-foreground transition-transform duration-200 ${menuOpen ? "-translate-y-[4px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-white md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {nav.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-2.5 text-base text-foreground hover:bg-surface"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-3 flex gap-2">
              <Button href="#contact" size="sm" className="flex-1">
                Get in touch
              </Button>
              <Button href={site.resume} variant="secondary" size="sm" external className="flex-1">
                Resume <ArrowUpRight className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
