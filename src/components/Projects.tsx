"use client";

import { useState } from "react";
import { featuredProjects, projects, slug, type Project } from "@/content/projects";
import FadeIn from "./FadeIn";
import Card from "./Card";
import Section from "./Section";
import SectionHeading from "./SectionHeading";
import { ArrowRight, ArrowUpRight, ChevronDown, GitHubIcon } from "./Icons";
import { DetectionMock, RuntimeMock } from "./visuals";
import Emphasize, { NewTab } from "./Emphasize";

// Two featured case studies, then two cards; "Show more" opens the rest as a
// row of three.
const INITIAL_VISIBLE = 2;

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
              <NewTab />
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
      <NewTab />
    </a>
  );
}

function Pipeline({ steps }: { steps: NonNullable<Project["pipeline"]> }) {
  return (
    <div className="rounded-2xl bg-white/90 p-4 shadow-[var(--shadow-lift)] backdrop-blur">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">Pipeline</p>
      <ol aria-label="System pipeline" className="mt-3 space-y-0">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-3 pb-3 last:pb-0">
            {i < steps.length - 1 && (
              <span aria-hidden className="absolute left-[11px] top-6 h-[calc(100%-18px)] w-px bg-line" />
            )}
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[10px] text-white">
              {i + 1}
            </span>
            <span className="pt-0.5">
              <span className="block text-sm font-semibold leading-snug text-foreground">{s.label}</span>
              {s.detail && <span className="block text-xs leading-snug text-muted">{s.detail}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function MetricGrid({ metrics, note }: { metrics: NonNullable<Project["metrics"]>; note?: string }) {
  return (
    <div className="rounded-2xl bg-white/90 p-4 shadow-[var(--shadow-lift)] backdrop-blur">
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">Results</p>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4">
        {metrics.map((m) => (
          <div key={m.label}>
            <dt className="sr-only">{m.label}</dt>
            <dd className="font-display text-2xl font-extrabold tracking-[-0.04em] text-foreground">{m.value}</dd>
            <dd className="mt-0.5 text-xs leading-snug text-muted">{m.label}</dd>
          </div>
        ))}
      </dl>
      {note && <p className="mt-3 border-t border-line pt-2 text-[11px] text-subtle">{note}</p>}
    </div>
  );
}

function FeaturedCard({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <Card id={slug(project.title)} interactive={false} className="scroll-mt-24">
      <div className={`grid lg:grid-cols-[0.85fr_1.15fr] ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        {/* Art panel */}
        <div className={`flash-${project.flash ?? "sunrise"} grain flex items-center justify-center p-5 sm:p-8`}>
          <div className="relative z-[2] flex w-full max-w-sm flex-col justify-center gap-4">
            {project.art === "detection" && <DetectionMock />}
            {project.art === "runtime" && <RuntimeMock />}
            {project.pipeline && <Pipeline steps={project.pipeline} />}
            {project.metrics && <MetricGrid metrics={project.metrics} note={project.note} />}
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

          {project.highlights && (
            <div>
              <h4 className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
                What I did
              </h4>
              <ul className="space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden className={`flash-${project.flash ?? "sunrise"} mt-2 h-2 w-2 shrink-0 rounded-full`} />
                    <span>
                      <Emphasize text={h} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Tags tags={project.tags} />
        </div>
      </div>
    </Card>
  );
}

function ProjectCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <Card>
      <div aria-hidden className={`flash-${project.flash ?? "orchid"} h-1.5 w-full`} />
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-start justify-between gap-4">
          <Meta project={project} />
          <RepoLink project={project} />
        </div>
        {/* fixed two-line title/subtitle block keeps descriptions aligned across a row */}
        <div className={compact ? "min-h-[4.25rem]" : ""}>
          <h3 className="font-display text-xl font-bold tracking-[-0.025em] text-foreground">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
        </div>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{project.description}</p>
        {project.metrics && (
          <dl className="mt-5 flex flex-wrap divide-x divide-line rounded-xl border border-line">
            {project.metrics.map((m) => (
              <div key={m.label} className="min-w-0 flex-1 px-3 py-2.5">
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-lg font-extrabold tracking-[-0.03em] text-foreground">{m.value}</dd>
                <dd className="text-[11px] leading-snug text-subtle">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}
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

  return (
    <Section id="projects" size="lg">
      <SectionHeading title="Projects" />

      <div className="space-y-6">
        {featuredProjects.map((p, i) => (
          <FadeIn key={p.title}>
            <FeaturedCard project={p} flip={i % 2 === 1} />
          </FadeIn>
        ))}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {projects.slice(0, INITIAL_VISIBLE).map((p, i) => (
          <FadeIn key={p.title} delay={i * 0.05} className="h-full">
            <ProjectCard project={p} />
          </FadeIn>
        ))}
      </div>

      {hiddenCount > 0 && (
        <div id="more-projects" hidden={!showAll} className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.slice(INITIAL_VISIBLE).map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.05} className="h-full">
              <ProjectCard project={p} compact />
            </FadeIn>
          ))}
        </div>
      )}

      {hiddenCount > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            aria-controls="more-projects"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/80 bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
          >
            {showAll ? "Show less" : `Show ${hiddenCount} more projects`}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </Section>
  );
}
