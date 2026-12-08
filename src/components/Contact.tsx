import { site } from "@/content/site";
import Button from "./Button";
import EmailCopy from "./EmailCopy";
import FadeIn from "./FadeIn";
import { ArrowUpRight, GitHubIcon, LinkedInIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="px-3 pb-3 sm:px-4">
      <div className="wash grain relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] border border-line/60">
        <div className="relative z-[2] mx-auto max-w-3xl px-5 py-24 text-center sm:px-6 md:py-32">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-subtle">05 — Contact</p>
            <h2 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.045em] text-foreground md:text-7xl">
              Let&apos;s build something.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
              Graduating {site.graduation} and open to full-time roles in applied ML and data from
              that summer. Based in {site.location}.
            </p>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="mt-9 flex flex-col items-center gap-5">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button href={`mailto:${site.email}`}>Email me</Button>
                <Button href={site.resume} variant="secondary" external>
                  Resume <ArrowUpRight />
                </Button>
              </div>
              <EmailCopy />
            </div>
          </FadeIn>
        </div>

        <footer className="relative z-[2] border-t border-foreground/10 bg-white/60 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-muted sm:flex-row sm:px-6">
            <p>&copy; {new Date().getFullYear()} {site.name}. Built with Next.js, deployed on Vercel.</p>
            <div className="flex items-center gap-5">
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-foreground">
                <LinkedInIcon className="h-[18px] w-[18px]" />
              </a>
              <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-foreground">
                <GitHubIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}
