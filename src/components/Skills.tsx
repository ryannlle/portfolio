import { skillCategories } from "@/content/skills";
import { certifications } from "@/content/certifications";
import FadeIn from "./FadeIn";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "./Icons";

export default function Skills() {
  return (
    <Section id="skills" surface>
      <SectionHeading index="04" label="Skills" title="The stack behind the numbers." />

      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((cat, i) => (
          <FadeIn key={cat.title} delay={i * 0.04} className="bg-white p-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{cat.title}</h3>
            <ul className="mt-4 space-y-1.5">
              {cat.skills.map((s) => (
                <li key={s} className="text-[15px] text-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <div id="certifications" className="mt-10">
          <h3 className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Certifications</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.title}>
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white px-5 py-4 transition-shadow hover:shadow-[var(--shadow-card)]"
                >
                  <span>
                    <span className="block font-medium text-foreground">{c.title}</span>
                    <span className="block text-sm text-subtle">
                      {c.issuer} · {c.issued}
                      {c.expires && <> · expires {c.expires}</>}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-colors group-hover:text-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </Section>
  );
}
