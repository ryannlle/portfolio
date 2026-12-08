import { skillCategories } from "@/content/skills";
import { certifications } from "@/content/certifications";
import FadeIn from "./FadeIn";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "./Icons";
import { NewTab } from "./Emphasize";

/* One accent per category: a flash swatch plus an AA-contrast text colour. */
const accents = [
  { swatch: "flash-lagoon", text: "text-[#0a6e78]" },
  { swatch: "flash-orchid", text: "text-[#5b4bdb]" },
  { swatch: "flash-citrus", text: "text-[#c2410c]" },
  { swatch: "flash-sunrise", text: "text-[#be185d]" },
];

export default function Skills() {
  return (
    <Section id="skills" surface>
      <SectionHeading title="Skills" />

      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((cat, i) => (
          <FadeIn key={cat.title} delay={i * 0.04} className="bg-white p-6">
            <h3
              className={`flex items-center gap-2.5 font-display text-lg font-bold tracking-[-0.01em] ${accents[i % accents.length].text}`}
            >
              <span aria-hidden className={`${accents[i % accents.length].swatch} h-3 w-3 rounded-[4px]`} />
              {cat.title}
            </h3>
            <ul className="mt-4 space-y-1.5">
              {cat.skills.map((s) => (
                <li key={s} className="text-base text-foreground">
                  {s}
                </li>
              ))}
            </ul>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <div id="certifications" className="mt-10">
          <h3 className="mb-4 flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
            <span aria-hidden className="flash-tide h-3 w-3 rounded-[4px]" />
            Certifications
          </h3>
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
                  <NewTab />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>
    </Section>
  );
}
