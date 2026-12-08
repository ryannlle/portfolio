import { experiences } from "@/content/experience";
import FadeIn from "./FadeIn";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "./Icons";
import Emphasize, { NewTab } from "./Emphasize";

export default function Experience() {
  return (
    <Section id="experience" surface>
      <SectionHeading title="Experience" />

      <ol className="relative space-y-4">
        {experiences.map((exp, i) => (
          <li
            key={exp.role + exp.company}
            className={
              exp.current
                ? "relative overflow-hidden rounded-3xl border border-line bg-white shadow-[var(--shadow-card)]"
                : "border-t border-line first-of-type:border-t-0"
            }
          >
            {/* Current roles: white card with a gradient edge, so they read first. */}
            {exp.current && (
              <span aria-hidden className="flash-sunrise absolute inset-y-0 left-0 w-1.5" />
            )}
            <FadeIn
              delay={i * 0.05}
              className={`grid gap-3 md:grid-cols-[200px_1fr] md:gap-12 ${
                exp.current ? "px-6 py-8 sm:px-8" : "py-9"
              }`}
            >
              <p className="font-mono text-sm text-subtle">
                {exp.current ? (
                  <>
                    {exp.period.replace(/\s*–\s*Present$/, "")} –{" "}
                    <span className="font-semibold text-accent">Present</span>
                  </>
                ) : (
                  exp.period
                )}
              </p>
              <div>
                <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-foreground md:text-2xl">
                  {exp.role}
                </h3>
                {exp.link ? (
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[15px] font-medium text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {exp.company}
                    <ArrowUpRight className="h-3 w-3" />
                    <NewTab />
                  </a>
                ) : (
                  <p className="mt-1 text-[15px] font-medium text-accent">{exp.company}</p>
                )}
                {exp.description.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {exp.description.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-muted">
                        <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-subtle" />
                        <span>
                          <Emphasize text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </Section>
  );
}
