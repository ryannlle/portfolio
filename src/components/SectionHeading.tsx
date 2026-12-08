import FadeIn from "./FadeIn";

interface SectionHeadingProps {
  title: string;
  intro?: string;
}

/** Plain section title with a small colour-flash accent; no slogans. */
export default function SectionHeading({ title, intro }: SectionHeadingProps) {
  return (
    <FadeIn>
      <div className="mb-10 md:mb-14">
        <span aria-hidden className="flash-sunrise mb-4 block h-1.5 w-12 rounded-full" />
        <h2 className="font-display text-4xl font-bold tracking-[-0.035em] text-foreground md:text-5xl">
          {title}
        </h2>
        {intro && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </FadeIn>
  );
}
