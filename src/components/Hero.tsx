import { overview, site } from "@/content/site";
import Image from "next/image";
import Button from "./Button";
import { ArrowRight, ArrowUpRight } from "./Icons";

type Role = { role: string; org: string };

function GroupLabel({ children, dot }: { children: string; dot: string }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">
      <span aria-hidden className={`${dot} h-2 w-2 rounded-full`} />
      {children}
    </p>
  );
}

/** Current positions: the most prominent part of the card. */
function NowList({ items }: { items: Role[] }) {
  return (
    <div>
      <GroupLabel dot="pulse-dot bg-emerald-500">Now</GroupLabel>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li
            key={it.role}
            className="relative overflow-hidden rounded-2xl border border-line bg-white py-3 pl-5 pr-4"
          >
            <span aria-hidden className="flash-sunrise absolute inset-y-0 left-0 w-1" />
            <p className="font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-foreground">
              {it.role}
            </p>
            <p className="text-sm text-muted">{it.org}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Past roles: quieter, one compact line each. */
function PreviousList({ items }: { items: Role[] }) {
  return (
    <div>
      <GroupLabel dot="flash-lagoon">Previously</GroupLabel>
      <ul className="mt-3 space-y-2.5">
        {items.map((it) => (
          <li key={it.role} className="text-sm leading-snug">
            <p className="font-medium text-foreground">{it.role}</p>
            <p className="text-subtle">{it.org}</p>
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
        <div className="relative z-[2] mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-6 md:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-28">
          {/* Identity */}
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flash-sunrise grain block h-14 w-14 shrink-0 rounded-full p-[3px] sm:h-16 sm:w-16">
                <span className="relative z-[2] block h-full w-full overflow-hidden rounded-full bg-white">
                  <Image
                    src="/headshot.png"
                    alt=""
                    fill
                    sizes="64px"
                    priority
                    className="object-cover object-[50%_20%]"
                  />
                </span>
              </span>
              <p className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/70 px-3 py-1.5 text-sm text-foreground backdrop-blur">
                <span aria-hidden className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
                {site.availability}
              </p>
            </div>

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
            className="rounded-[1.75rem] border border-white/70 bg-white/75 p-5 shadow-[var(--shadow-lift)] backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span aria-hidden className="flash-sunrise grain mt-1 hidden h-10 w-10 shrink-0 rounded-xl sm:block" />
              <div>
                <p className="font-semibold leading-snug text-foreground">{education.school}</p>
                <p className="text-sm leading-snug text-muted">{education.degree}</p>
              </div>
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {education.stats.map((s) => (
                <div key={s.label} className="bg-white px-4 py-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{s.label}</dt>
                  <dd className="mt-0.5 whitespace-nowrap font-display text-2xl font-extrabold sm:text-3xl tracking-[-0.04em] text-foreground">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
              <NowList items={now} />
              <PreviousList items={previously} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
