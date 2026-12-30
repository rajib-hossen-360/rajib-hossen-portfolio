import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckSquare,
  FolderGit2,
  Lightbulb,
  Wrench,
} from "lucide-react";
import { getProjectBySlug } from "@/lib/api";

export const dynamic = "force-dynamic";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data: project } = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} | Rajib Hossen`,
      description: project.shortDescription,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const { data: project, notFound: isMissing, error } = await getProjectBySlug(slug);

  if (isMissing) {
    notFound();
  }

  if (error || !project) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
        <div className="mt-6 border border-oxide bg-oxide/10 p-6 text-sm text-ink">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide-ink">
            BACKEND ERROR
          </p>
          <p className="mt-1">
            {error || "Could not load project details from the database."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Back navigation */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-stone pb-4">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:text-oxide-ink hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to All Projects</span>
        </Link>
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
          {project.indexCode} {"//"} {project.category}
        </span>
      </div>

      {/* Header & Links */}
      <header className="grid gap-8 border-b border-stone pb-10 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            ROLE: {project.role}
          </p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-ink-muted">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-moss bg-moss px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-moss-dark"
              >
                <span>Open Live Demo / API</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-ink bg-paper px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/45"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>View GitHub Repository</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Technology Stack Summary Box */}
        <aside className="border border-ink/25 bg-paper-alt p-5 lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
            TECHNOLOGY STACK
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-stone bg-paper px-2.5 py-1 font-mono text-xs text-ink"
              >
                {tech}
              </li>
            ))}
          </ul>
        </aside>
      </header>

      {/* Visual Architecture / Preview Banner */}
      <div className="my-10 border border-ink/25 bg-paper-alt p-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.thumbnail}
          alt={`${project.title} architecture diagram and system layout`}
          className="aspect-[16/9] w-full border border-stone object-cover"
        />
      </div>

      {/* Case Study Sections */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section aria-labelledby="sec-overview" className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
              01 // PROJECT OVERVIEW
            </p>
            <h2
              id="sec-overview"
              className="font-serif text-2xl font-semibold text-ink"
            >
              System Overview
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              {project.fullDescription}
            </p>
          </section>

          <section
            aria-labelledby="sec-problem"
            className="grid gap-6 border-y border-stone py-8 md:grid-cols-2"
          >
            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
                02 // PROBLEM & PURPOSE
              </p>
              <h2
                id="sec-problem"
                className="font-serif text-xl font-semibold text-ink"
              >
                Why It Was Built
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {project.problemStatement}
              </p>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                03 // MY CONTRIBUTION
              </p>
              <h2 className="font-serif text-xl font-semibold text-ink">
                What I Engineered
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {project.contribution}
              </p>
            </div>
          </section>

          <section aria-labelledby="sec-features" className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-moss">
              <CheckSquare className="h-4 w-4" aria-hidden="true" />
              <span>04 // VERIFIED FEATURES</span>
            </div>
            <h2
              id="sec-features"
              className="font-serif text-2xl font-semibold text-ink"
            >
              Main Capabilities
            </h2>
            <ul className="divide-y divide-stone border border-stone bg-paper-alt">
              {project.features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex gap-3 p-4 text-sm leading-relaxed text-ink"
                >
                  <span className="font-mono text-xs text-oxide-ink">
                    0{index + 1}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {project.technicalDecisions.length > 0 && (
            <section aria-labelledby="sec-decisions" className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
                05 // ARCHITECTURE & TRADE-OFFS
              </p>
              <h2
                id="sec-decisions"
                className="font-serif text-2xl font-semibold text-ink"
              >
                Technical Decisions
              </h2>
              <ul className="space-y-3">
                {project.technicalDecisions.map((decision) => (
                  <li
                    key={decision}
                    className="border-l-2 border-moss bg-paper-alt py-3 pr-4 pl-4 text-sm leading-relaxed text-ink"
                  >
                    {decision}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.challenges.length > 0 && (
            <section aria-labelledby="sec-challenges" className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                <span>06 // CHALLENGES & SOLUTIONS</span>
              </div>
              <h2
                id="sec-challenges"
                className="font-serif text-2xl font-semibold text-ink"
              >
                Verified Technical Challenges
              </h2>
              <ul className="space-y-3">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="border border-stone bg-paper p-4 text-sm leading-relaxed text-ink-muted"
                  >
                    {challenge}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.futureImprovements.length > 0 && (
            <section aria-labelledby="sec-future" className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-moss">
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                <span>07 // ROADMAP</span>
              </div>
              <h2
                id="sec-future"
                className="font-serif text-2xl font-semibold text-ink"
              >
                Future Improvements
              </h2>
              <ul className="space-y-2 border border-stone bg-paper-alt p-5 text-sm leading-relaxed text-ink-muted">
                {project.futureImprovements.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Right Sidebar: Related Engineering Notes & Metadata */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-ink/25 bg-paper-alt p-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
              PROJECT METADATA
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="border-b border-stone pb-2">
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  Index ID
                </dt>
                <dd className="mt-0.5 font-mono text-ink">{project.indexCode}</dd>
              </div>
              <div className="border-b border-stone pb-2">
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  Category
                </dt>
                <dd className="mt-0.5 text-ink">{project.category}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  Source & Demo
                </dt>
                <dd className="mt-1.5 flex flex-col gap-1.5 font-mono text-xs">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-moss hover:underline"
                    >
                      GitHub Repository →
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-moss hover:underline"
                    >
                      Live URL →
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          {project.engineeringNotes && project.engineeringNotes.length > 0 && (
            <div className="border border-ink/25 bg-paper p-5">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                LINKED ENGINEERING NOTES
              </p>
              <ul className="mt-3 space-y-3">
                {project.engineeringNotes.map((note) => (
                  <li
                    key={note.id}
                    className="border-b border-stone pb-3 last:border-b-0 last:pb-0"
                  >
                    <p className="font-mono text-[11px] text-oxide-ink">
                      {note.issueNumber} · {note.category}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">
                      {note.title}
                    </p>
                    <Link
                      href={`/engineering-notes#${note.slug}`}
                      className="mt-1 inline-block font-mono text-[11px] uppercase text-moss hover:underline"
                    >
                      Read Note →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
