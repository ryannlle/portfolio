import { overview, site } from "@/content/site";
import Button from "./Button";
import { ArrowRight, ArrowUpRight } from "./Icons";

function OverviewGroup({
  title,
  dot,
  items,
}: {
  title: string;
  dot: string;
  items: { role: string; org: string }[];
}) {
  return (
    <div>
      <h3 className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
        <span aria-hidden className={`${dot} h-2 w-2 rounded-full`} />
        {title}
      </h3>
      <ul className="mt-3 space-y-3">
        {items.map((it) => (
          <li key={it.role}>
            <p className="font-medium leading-snug text-foreground">{it.role}</p>
            <p className="text-sm text-muted">{it.org}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Hero() {
  const { education, now, previously } = overview;
  return (
    <section id="top" className="px-3 pt-3 sm:px-4">
      <div className="wash grain relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] border border-line/60">
        <div className="relative z-[2] mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-28">
          {/* Identity */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/70 px-3 py-1.5 text-sm text-foreground backdrop-blur">
              <span aria-hidden className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
              {site.availability}
            </p>

            <h1 className="mt-6 font-display text-[4rem] font-extrabold leading-[0.92] tracking-[-0.05em] text-foreground sm:text-8xl lg:text-[7.5rem]">
              {site.name}
            </h1>

            <p className="mt-5 font-display text-2xl font-bold tracking-[-0.025em] text-foreground sm:text-3xl md:text-4xl">
              I build ML that makes decisions.
            </p>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              Applied ML and data at San Diego State. At Realty Income I made a FinBERT scoring
              engine 21× faster; now I&apos;m leading evaluation on a model that reads your fridge
              and writes the recipe.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                See my projects <ArrowRight />
              </Button>
              <Button href={site.resume} variant="secondary" external>
                Resume <ArrowUpRight />
              </Button>
            </div>
          </div>

          {/* Overview card: GPA, graduation, current and past roles */}
          <aside
            aria-label="Overview"
            className="rounded-[1.75rem] border border-white/70 bg-white/75 p-6 shadow-[var(--shadow-lift)] backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span aria-hidden className="flash-sunrise grain mt-1 h-10 w-10 shrink-0 rounded-xl" />
              <div>
                <p className="font-semibold leading-snug text-foreground">{education.school}</p>
                <p className="text-sm leading-snug text-muted">{education.degree}</p>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {education.stats.map((s) => (
                <div key={s.label} className="bg-white px-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{s.label}</dt>
                  <dd className="mt-0.5 font-display text-3xl font-extrabold tracking-[-0.04em] text-foreground">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <OverviewGroup title="Now" dot="bg-emerald-500" items={now} />
              <OverviewGroup title="Previously" dot="flash-lagoon" items={previously} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
