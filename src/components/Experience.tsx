import { experiences } from "@/content/experience";
import FadeIn from "./FadeIn";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "./Icons";

export default function Experience() {
  return (
    <Section id="experience" surface>
      <SectionHeading
        index="02"
        label="Experience"
        title="Where the work happened."
        intro="Industry ML, research, and the data systems underneath both."
      />

      <ol className="relative">
        {experiences.map((exp, i) => (
          <li key={exp.role + exp.company} className="border-t border-line">
            <FadeIn delay={i * 0.05} className="grid gap-3 py-9 md:grid-cols-[200px_1fr] md:gap-12">
              <div className="font-mono text-sm text-subtle">
                <p>{exp.period}</p>
                {exp.type && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-sans text-xs font-medium text-foreground ring-1 ring-line">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {exp.type}
                  </p>
                )}
              </div>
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
                  </a>
                ) : (
                  <p className="mt-1 text-[15px] font-medium text-accent">{exp.company}</p>
                )}
                {exp.description.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {exp.description.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-muted">
                        <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-subtle" />
                        <span>{item}</span>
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
