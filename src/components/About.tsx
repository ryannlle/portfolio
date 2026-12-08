import Image from "next/image";
import { site } from "@/content/site";
import FadeIn from "./FadeIn";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const facts = [
  { label: "GPA", value: "3.8" },
  { label: "Graduating", value: site.graduation },
  { label: "Based in", value: "San Diego & Irvine" },
  { label: "Open to", value: "Full-time, Summer 2027" },
];

const involvement = [
  "AI For All (Secretary)",
  "AI4Business Research Lab",
  "AI Club",
  "World Computing Organization",
  "Asian Pacific Student Alliance (Mentor)",
  "Asian Business Association",
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeading index="03" label="About" title="Business problems, built-out systems." />

      <div className="grid gap-12 md:grid-cols-[320px_1fr] md:gap-16">
        <FadeIn>
          <div className="md:sticky md:top-28">
            <div className="flash-lagoon grain relative mx-auto aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-3xl p-2.5 md:mx-0">
              <div className="relative z-[2] h-full w-full overflow-hidden rounded-[1.1rem]">
                <Image
                  src="/headshot.png"
                  alt="Portrait of Ryan Le"
                  fill
                  sizes="(max-width: 768px) 80vw, 320px"
                  className="object-cover object-[50%_18%]"
                />
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I came into tech through{" "}
              <span className="font-medium text-foreground">Management Information Systems</span>,
              which is about matching technology to how a business actually runs. My{" "}
              <span className="font-medium text-foreground">Computer Science</span> minor and
              coursework in neural networks, machine learning, and databases gave me the other half:
              building the system myself. I&apos;m aiming for applied ML and data roles where the
              work is as much about the people who use a model as the model itself.
            </p>
            <p>
              As a research assistant with SDSU&apos;s AI4Business lab I study the risks in
              LLM-generated code, work that became a 14-page co-authored paper,{" "}
              <span className="font-medium text-foreground">&ldquo;Failures at the Seam,&rdquo;</span>{" "}
              submitted to HICSS 2026. Over summer 2026 I was an Applied ML Intern at{" "}
              <span className="font-medium text-foreground">Realty Income</span>, where I owned a
              FinBERT-based scoring engine, cut its runtime 21&times;, and pitched a 7-Eleven
              acquisition at a 7.14% risk-adjusted IRR.
            </p>
            <p>
              This fall I&apos;m leading data engineering and evaluation for{" "}
              <a href="#what-can-i-cook" className="font-medium text-foreground underline decoration-line underline-offset-4 hover:decoration-foreground">
                What Can I Cook?
              </a>
              , a multimodal pipeline that turns a photo of your fridge into recipes.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="bg-white px-5 py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">{f.label}</dt>
                <dd className="mt-1.5 font-display text-lg font-bold tracking-[-0.02em] text-foreground">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle">Involvement</h3>
            <p className="mt-2 leading-relaxed text-muted">{involvement.join(" · ")}</p>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
