"use client";

import { useState } from "react";
import { featuredProjects, projects, slug, type Project } from "@/content/projects";
import FadeIn from "./FadeIn";
import Card from "./Card";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ArrowRight, ArrowUpRight, ChevronDown, GitHubIcon } from "./Icons";
import { DetectionMock, RuntimeMock } from "./visuals";

// Two featured case studies sit above the grid; 4 grid cards show by default.
const INITIAL_VISIBLE = 4;

function Meta({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-subtle">
      {project.badge && (
        <span className="rounded-full bg-foreground px-2.5 py-1 font-sans text-[11px] font-medium text-white">
          {project.badge}
        </span>
      )}
      <span>{project.period}</span>
      {project.org && (
        <>
          <span aria-hidden>·</span>
          {project.orgUrl ? (
            <a
              href={project.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 underline decoration-line underline-offset-4 hover:text-foreground hover:decoration-foreground"
            >
              {project.org}
              <ArrowUpRight className="h-3 w-3" />
            </a>
          ) : (
            <span>{project.org}</span>
          )}
        </>
      )}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
      {tags.map((t) => (
        <li key={t} className="rounded-md bg-surface px-2 py-1 font-mono text-[11px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function RepoLink({ project, label = false }: { project: Project; label?: boolean }) {
  if (!project.repo) return null;
  return (
    <a
      href={project.repo}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} source code on GitHub`}
      className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none"
    >
      <GitHubIcon className="h-[18px] w-[18px]" />
      {label && <span aria-hidden>Code</span>}
    </a>
  );
}

function Pipeline({ steps }: { steps: NonNullable<Project["pipeline"]> }) {
  return (
    <ol aria-label="System pipeline" className="grid gap-2 sm:grid-cols-4">
      {steps.map((s, i) => (
        <li key={s.label} className="relative rounded-xl border border-line bg-white px-3 py-2.5">
          <p className="font-mono text-[10px] text-subtle">{String(i + 1).padStart(2, "0")}</p>
          <p className="mt-0.5 text-sm font-semibold leading-snug text-foreground">{s.label}</p>
          {s.detail && <p className="text-xs leading-snug text-muted">{s.detail}</p>}
          {i < steps.length - 1 && (
            <ArrowRight className="absolute -right-[13px] top-1/2 z-10 hidden h-4 w-4 -translate-y-1/2 rounded-full bg-white text-subtle sm:block" />
          )}
        </li>
      ))}
    </ol>
  );
}

function FeaturedCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <Card id={slug(project.title)} interactive={false} className="scroll-mt-24">
      <div className={`grid lg:grid-cols-[0.9fr_1.1fr] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        {/* Art panel */}
        <div className={`flash-${project.flash ?? "sunrise"} grain flex justify-center p-6 sm:p-10`}>
          <div className="relative z-[2] w-full max-w-sm self-start lg:sticky lg:top-28">
            {project.art === "detection" && <DetectionMock />}
            {project.art === "runtime" && <RuntimeMock />}
          </div>
        </div>

        {/* Case study */}
        <div className="flex flex-col gap-6 p-6 sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-4">
            <Meta project={project} />
            <RepoLink project={project} label />
          </div>

          <div>
            <h3 className="font-display text-3xl font-bold tracking-[-0.035em] text-foreground md:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1.5 text-[15px] font-medium text-accent">{project.subtitle}</p>
            <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
          </div>

          {project.pipeline && <Pipeline steps={project.pipeline} />}

          {project.highlights && (
            <div>
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
                What I did
              </h4>
              <ul className="space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden className={`flash-${project.flash ?? "sunrise"} mt-2 h-2 w-2 shrink-0 rounded-full`} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.metrics && (
            <div>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                {project.metrics.map((m) => (
                  <div key={m.label} className="bg-white px-4 py-3.5">
                    <dt className="sr-only">{m.label}</dt>
                    <dd className="font-display text-2xl font-extrabold tracking-[-0.04em] text-foreground">
                      {m.value}
                    </dd>
                    <dd className="mt-0.5 text-xs leading-snug text-subtle">{m.label}</dd>
                  </div>
                ))}
              </dl>
              {project.note && <p className="mt-2 text-xs text-subtle">{project.note}</p>}
            </div>
          )}

          <Tags tags={project.tags} />
        </div>
      </div>
    </Card>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card>
      <div aria-hidden className={`flash-${project.flash ?? "orchid"} h-1.5 w-full`} />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <Meta project={project} />
          <RepoLink project={project} />
        </div>
        <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-foreground">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>
        <div className="mt-5">
          <Tags tags={project.tags} />
        </div>
        {project.cta && (
          <a
            href={project.cta.href}
            className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-medium text-foreground underline decoration-line underline-offset-4 hover:decoration-foreground"
          >
            {project.cta.label} <ArrowRight className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </Card>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const hiddenCount = projects.length - INITIAL_VISIBLE;
  const visible = showAll || hiddenCount <= 0 ? projects : projects.slice(0, INITIAL_VISIBLE);

  return (
    <Section id="projects" size="lg">
      <SectionHeading
        index="01"
        label="Selected work"
        title="Problem, system, result."
        intro="Two case studies first, then the rest. Every project lists what I built and what it measurably did."
      />

      <div className="space-y-6">
        {featuredProjects.map((p, i) => (
          <FadeIn key={p.title}>
            <FeaturedCard project={p} flip={i % 2 === 1} />
          </FadeIn>
        ))}
      </div>

      <div id="more-projects" className="mt-6 grid gap-6 md:grid-cols-2">
        {visible.map((p, i) => (
          <FadeIn key={p.title} delay={Math.min(i, INITIAL_VISIBLE) * 0.05}>
            <ProjectCard project={p} />
          </FadeIn>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            aria-controls="more-projects"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/80 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            {showAll ? "Show less" : `Show ${hiddenCount} more`}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </Section>
  );
}
