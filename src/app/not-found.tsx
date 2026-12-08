import type { Metadata } from "next";
import Button from "@/components/Button";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found | Ryan Le",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="relative z-[1] px-3 pt-3 sm:px-4">
      <div className="wash grain relative mx-auto flex min-h-[80vh] max-w-[1400px] items-center overflow-hidden rounded-[2rem] border border-line/60">
        <div className="relative z-[2] mx-auto max-w-2xl px-6 py-20 text-center">
          <p className="font-mono text-sm uppercase tracking-[0.14em] text-subtle">404</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.045em] text-foreground sm:text-6xl">
            This page doesn&apos;t exist.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-muted">
            The link may be old or mistyped. Everything lives on the home page.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">
              Back to home <ArrowRight />
            </Button>
            <Button href={site.resume} variant="secondary" external>
              Resume <ArrowUpRight />
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
