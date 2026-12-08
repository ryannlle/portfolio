import { proof, site } from "@/content/site";
import Button from "./Button";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { DetectionMock, RuntimeMock, StatTile } from "./visuals";

/** Confetti tiles around the collage: pure colour flashes, no meaning. */
const confetti = [
  { cls: "flash-orchid", style: { top: "2%", left: "46%", width: 44, height: 44, rotate: "8deg" } },
  { cls: "flash-citrus", style: { top: "40%", left: "-3%", width: 28, height: 28, rotate: "-10deg" } },
  { cls: "flash-tide", style: { bottom: "2%", left: "12%", width: 56, height: 36, rotate: "4deg" } },
  { cls: "flash-ember", style: { top: "6%", right: "2%", width: 24, height: 24, rotate: "18deg" } },
];

export default function Hero() {
  return (
    <section id="top" className="px-3 pt-3 sm:px-4">
      <div className="wash grain relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] border border-line/60">
        <div className="relative z-[2] mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 pt-14 sm:px-6 md:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-20 lg:pt-24">
          {/* Copy */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-white/70 px-3 py-1.5 text-sm text-foreground backdrop-blur">
              <span aria-hidden className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
              {site.availability}
            </p>

            <h1 className="mt-6 font-display text-[3.1rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-7xl lg:text-[5.25rem]">
              I build ML that makes decisions.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              I&apos;m <span className="font-semibold text-foreground">Ryan Le</span>. At Realty
              Income I made a FinBERT scoring engine{" "}
              <span className="font-semibold text-foreground">21× faster</span>; now I&apos;m
              building a model that reads your fridge and writes the recipe. MIS + CS at San Diego
              State, graduating {site.graduation}.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="#projects">
                See my work <ArrowRight />
              </Button>
              <Button href={site.resume} variant="secondary" external>
                Resume <ArrowUpRight />
              </Button>
            </div>
          </div>

          {/* Collage: real project visuals on colour flashes */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="relative hidden aspect-[1/1] lg:block">
              {confetti.map((c, i) => (
                <span
                  key={i}
                  aria-hidden
                  className={`${c.cls} grain drift absolute rounded-lg`}
                  style={{ ...c.style, animationDelay: `${i * 0.9}s` }}
                />
              ))}
              <div
                className="flash-sunrise grain drift absolute left-[2%] top-[6%] w-[62%] rotate-[-2deg] rounded-[1.75rem] p-4 shadow-[var(--shadow-lift)]"
              >
                <div className="relative z-[2]">
                  <DetectionMock compact />
                </div>
              </div>
              <div
                className="flash-lagoon grain drift absolute bottom-[2%] right-[0%] w-[62%] rotate-[1.5deg] rounded-[1.75rem] p-4 shadow-[var(--shadow-lift)]"
                style={{ animationDelay: "1.6s" }}
              >
                <div className="relative z-[2]">
                  <RuntimeMock />
                </div>
              </div>
              <div className="drift absolute right-[6%] top-[14%] z-[3] w-[30%]" style={{ animationDelay: "0.8s" }}>
                <StatTile value="0.97" label="mAP, multi-label ingredient recognition" />
              </div>
            </div>

            {/* Small screens: one tile, no collage */}
            <div className="flash-sunrise grain rounded-[1.75rem] p-3 shadow-[var(--shadow-lift)] lg:hidden">
              <div className="relative z-[2]">
                <DetectionMock compact />
              </div>
            </div>
          </div>
        </div>

        {/* Proof strip */}
        <div className="relative z-[2] border-t border-foreground/10 bg-white/60 backdrop-blur">
          <div className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:px-6 md:grid-cols-4">
            {proof.map((p, i) => (
              <a
                key={p.label}
                href={p.href}
                className={`group py-5 pr-4 transition-colors hover:bg-white/50 md:py-6 ${
                  i % 2 === 1 ? "pl-4 md:pl-6" : "md:pl-6"
                } ${i > 0 ? "md:border-l md:border-foreground/10" : "md:pl-0"} ${
                  i === 1 ? "border-l border-foreground/10" : ""
                } ${i === 3 ? "border-l border-foreground/10" : ""} ${i >= 2 ? "border-t border-foreground/10 md:border-t-0" : ""}`}
              >
                <p className="font-display text-3xl font-extrabold tracking-[-0.04em] text-foreground md:text-4xl">
                  {p.value}
                </p>
                <p className="mt-1 text-sm text-muted group-hover:text-foreground">{p.label}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
