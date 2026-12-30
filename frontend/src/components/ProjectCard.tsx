import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderGit2 } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex flex-col border border-ink/25 bg-paper transition-colors hover:border-ink">
      {/* Top Index Bar */}
      <div className="flex items-center justify-between border-b border-stone bg-paper-alt px-4 py-2.5 font-mono text-xs">
        <span className="font-medium tracking-[0.12em] text-oxide-ink">
          {project.indexCode}
        </span>
        <span className="border border-stone bg-paper px-2 py-0.5 text-[11px] uppercase tracking-[0.08em] text-ink">
          {project.category}
        </span>
      </div>

      {/* Schematic / Screenshot Frame */}
      <Link
        href={`/projects/${project.slug}`}
        className="block overflow-hidden border-b border-stone bg-paper-alt"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.thumbnail}
          alt={`${project.title} architecture schematic and preview`}
          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
        />
      </Link>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1 space-y-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {project.role}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-ink">
              <Link
                href={`/projects/${project.slug}`}
                className="hover:text-moss hover:underline"
              >
                {project.title}
              </Link>
            </h3>
          </div>

          <p className="text-sm leading-relaxed text-ink-muted">
            {project.shortDescription}
          </p>

          <ul
            aria-label={`Technologies used in ${project.title}`}
            className="flex flex-wrap gap-1.5 pt-1"
          >
            {project.technologies.slice(0, 6).map((tech) => (
              <li
                key={tech}
                className="border border-stone bg-paper-alt px-2 py-0.5 font-mono text-[11px] text-ink"
              >
                {tech}
              </li>
            ))}
            {project.technologies.length > 6 && (
              <li className="border border-stone px-2 py-0.5 font-mono text-[11px] text-ink-muted">
                +{project.technologies.length - 6} more
              </li>
            )}
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-[0.1em] text-moss hover:text-oxide-ink"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink hover:underline"
                aria-label={`${project.title} GitHub repository`}
              >
                <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-ink hover:underline"
                aria-label={`${project.title} live deployment`}
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
