import Image from "next/image";
import FadeIn from "./FadeIn";
import Section from "./Section";
import SectionHeading from "./SectionHeading";

const involvement = [
  "AI For All (Secretary)",
  "AI4Business Research Lab",
  "AI Club",
  "World Computing Organization",
  "Asian Pacific Student Alliance (Mentor)",
  "Asian Business Association",
];

const coursework = [
  "Neural Networks",
  "Machine Learning",
  "Data Structures & Algorithms",
  "Linear Algebra",
  "Artificial Intelligence",
  "Principles of Data Science",
  "Database Theory",
  "System Analysis & Design",
];

export default function About() {
  return (
    <Section id="about">
      <SectionHeading title="About" />

      <div className="grid items-start gap-10 md:grid-cols-[280px_1fr] md:gap-14 lg:gap-20">
        <FadeIn>
          <div className="flash-lagoon grain relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-3xl p-2 md:mx-0">
            <div className="relative z-[2] h-full w-full overflow-hidden rounded-[1.15rem]">
              <Image
                src="/headshot.png"
                alt="Portrait of Ryan Le"
                fill
                sizes="(max-width: 768px) 80vw, 280px"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.06}>
          <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-foreground md:text-[1.75rem]">
            I came into tech through Management Information Systems: matching technology to how a
            business actually runs. A Computer Science minor gave me the other half, building the
            system myself.
          </p>

          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              I&apos;m aiming for applied ML and data roles where the work is as much about the
              people who use a model as the model itself. At SDSU&apos;s AI4Business lab I study the
              risks in LLM-generated code, which became a co-authored HICSS paper,{" "}
              <span className="text-foreground">&ldquo;Failures at the Seam.&rdquo;</span> Last
              summer at <span className="text-foreground">Realty Income</span> I owned a FinBERT
              scoring engine and pitched an acquisition to leadership.
            </p>
            <p>
              Outside of class and work I mentor through the Asian Pacific Student Alliance and help
              run AI For All, a new AI-focused student organization at San Diego State.
            </p>
          </div>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">Relevant coursework</h3>
              <ul className="mt-3 space-y-1.5 text-[17px] text-foreground">
                {coursework.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">Involvement</h3>
              <ul className="mt-3 space-y-1.5 text-[17px] text-foreground">
                {involvement.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
