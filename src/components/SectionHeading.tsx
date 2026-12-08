import FadeIn from "./FadeIn";

interface SectionHeadingProps {
  /** two-digit chapter number, e.g. "01" */
  index: string;
  label: string;
  title: string;
  intro?: string;
}

/**
 * Editorial section opener: a mono chapter marker, a headline that makes a
 * point (not just a label), and an optional one-line intro.
 */
export default function SectionHeading({ index, label, title, intro }: SectionHeadingProps) {
  return (
    <FadeIn>
      <div className="mb-12 max-w-3xl md:mb-16">
        <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-subtle">
          <span className="text-foreground">{index}</span>
          <span aria-hidden className="h-px w-8 bg-line" />
          {label}
        </p>
        <h2 className="font-display text-4xl font-bold tracking-[-0.035em] text-foreground md:text-[3.25rem] md:leading-[1.05]">
          {title}
        </h2>
        {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </FadeIn>
  );
}
