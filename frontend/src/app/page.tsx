import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FolderGit2,
  Mail,
  NotebookPen,
  Video,
} from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { PortraitSlot } from "@/components/PortraitSlot";
import { ProjectCard } from "@/components/ProjectCard";
import { ResumeControls } from "@/components/ResumeControls";
import { SectionHeader } from "@/components/SectionHeader";
import { getBlogs, getEngineeringNotes, getProjects } from "@/lib/api";
import { getLocalAssetStatus } from "@/lib/assets";
import { PROFILE, SKILL_CATEGORIES } from "@/lib/profile-data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const assets = getLocalAssetStatus();

  const [projectsResult, blogsResult, notesResult] = await Promise.all([
    getProjects(true),
    getBlogs(),
    getEngineeringNotes(),
  ]);

  const featuredProjects = projectsResult.data.slice(0, 4);
  const latestBlogs = blogsResult.data.slice(0, 2);
  const latestNotes = notesResult.data.slice(0, 3);

  return (
    <div className="divide-y divide-stone">
      {/* HERO MASTHEAD */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2 border border-stone bg-paper-alt px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink">
              <span className="h-2 w-2 bg-moss" aria-hidden="true" />
              <span>INDEX {"//"} FULL-STACK DEVELOPER PORTFOLIO</span>
            </div>

            <div className="space-y-3">
              <h1 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl">
                {PROFILE.name}
              </h1>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink sm:text-sm">
                {PROFILE.academicRole} · {PROFILE.university} · {PROFILE.location}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {PROFILE.shortIntro} I focus on clear relational database modeling,
              strict TypeScript contracts, and maintainable multi-page web
              applications.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-moss bg-moss px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:bg-moss-dark"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-ink bg-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:bg-linen/45"
              >
                <span>Contact Me</span>
              </Link>

              <ResumeControls hasPdf={assets.hasResumePdf} />
            </div>

            {/* External Profiles & Direct Email Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-stone pt-5 text-sm">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:text-moss hover:underline"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>GitHub / {PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:text-moss hover:underline"
              >
                <span>LinkedIn / {PROFILE.linkedinHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:text-moss hover:underline"
              >
                <Mail className="h-4 w-4 text-moss" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>

              {assets.hasVideoResume && (
                <Link
                  href="/video-resume"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:text-oxide-ink hover:underline"
                >
                  <Video className="h-4 w-4" aria-hidden="true" />
                  <span>Video Resume</span>
                </Link>
              )}
            </div>
          </div>

          {/* Right Column: Portrait */}
          <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
            <PortraitSlot hasPhoto={assets.hasProfilePhoto} />
          </div>
        </div>
      </section>

      {/* SEC 01 // FEATURED PROJECTS (DYNAMIC FROM POSTGRESQL) */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          index="SEC. 01 // SELECTED SYSTEMS"
          title="Featured Projects"
          subtitle="Verified projects fetched directly from PostgreSQL—spanning transactional REST APIs, multi-tenant full-stack software, and interactive React storefronts."
          rightSlot={
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 border border-ink bg-paper px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/45"
            >
              <span>All Projects</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        {projectsResult.error ? (
          <div className="border border-oxide bg-oxide/10 p-6 text-sm text-ink">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide-ink">
              BACKEND CONNECTION NOTICE
            </p>
            <p className="mt-1">{projectsResult.error}</p>
          </div>
        ) : featuredProjects.length === 0 ? (
          <div className="border border-stone bg-paper-alt p-8 text-sm text-ink-muted">
            No featured projects found in the database yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <MotionReveal key={project.id} delay={idx * 0.04}>
                <ProjectCard project={project} />
              </MotionReveal>
            ))}
          </div>
        )}
      </section>

      {/* SEC 02 // ABOUT & SKILLS PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* About Preview */}
          <div className="flex flex-col justify-between border border-ink/25 bg-paper-alt p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-oxide-ink">
                SEC. 02 {"//"} BACKGROUND
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-ink">
                From Browser UI Toward Full-Stack Systems
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                I began with static HTML and CSS layouts, moved into interactive
                React and Next.js interfaces, and expanded into backend APIs and
                PostgreSQL database engineering during my{" "}
                {PROFILE.department} undergraduate studies at{" "}
                <strong className="font-medium text-ink">
                  {PROFILE.university}
                </strong>
                .
              </p>
              <p className="text-sm leading-relaxed text-ink-muted">
                My current focus is writing predictable TypeScript APIs with
                explicit validation, relational integrity constraints, and clean
                frontend architecture.
              </p>
            </div>

            <div className="mt-6 border-t border-stone pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:text-oxide-ink"
              >
                <span>Read Full About & Education</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Skills Preview */}
          <div className="flex flex-col justify-between border border-ink/25 bg-paper p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-oxide-ink">
                    SEC. 03 {"//"} CORE CAPABILITIES
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-ink">
                    Technical Stack Matrix
                  </h2>
                </div>
                <Link
                  href="/skills"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:text-oxide-ink"
                >
                  <span>Explore Architecture Map</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    className="border border-stone bg-paper-alt p-4"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-oxide-ink">
                      {cat.code} {"//"} {cat.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {cat.items.map((i) => i.name).join(" · ")}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-5 font-mono text-xs text-ink-muted">
              Grouped by architectural layer and verified repository usage—never
              arbitrary self-rated percentages.
            </p>
          </div>
        </div>
      </section>

      {/* SEC 04 // JOURNAL & ENGINEERING NOTES PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          index="SEC. 04 // WRITING & LOGBOOK"
          title="Journal & Engineering Notes"
          subtitle="First-person reflections on learning software development alongside concise technical notes from real projects."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Journal Articles */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink">
                <BookOpen className="h-4 w-4 text-moss" aria-hidden="true" />
                <span>Personal Essays</span>
              </span>
              <Link
                href="/blog"
                className="font-mono text-xs uppercase tracking-[0.1em] text-moss hover:underline"
              >
                All Articles →
              </Link>
            </div>

            {latestBlogs.length === 0 ? (
              <p className="border border-stone bg-paper-alt p-4 text-sm text-ink-muted">
                Journal posts will appear once the backend database is connected.
              </p>
            ) : (
              latestBlogs.map((post) => (
                <article
                  key={post.id}
                  className="border border-stone bg-paper-alt p-5 transition-colors hover:border-ink"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] text-ink-muted">
                    <span className="text-oxide-ink">{post.issueCode}</span>
                    <span>{post.readingTime} min read</span>
                  </div>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-moss hover:underline"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {post.excerpt}
                  </p>
                </article>
              ))
            )}
          </div>

          {/* Engineering Notes */}
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-ink">
                <NotebookPen className="h-4 w-4 text-moss" aria-hidden="true" />
                <span>Engineering Logbook</span>
              </span>
              <Link
                href="/engineering-notes"
                className="font-mono text-xs uppercase tracking-[0.1em] text-moss hover:underline"
              >
                Open Logbook →
              </Link>
            </div>

            {latestNotes.length === 0 ? (
              <p className="border border-stone bg-paper-alt p-4 text-sm text-ink-muted">
                Engineering notes will appear once the backend database is
                connected.
              </p>
            ) : (
              <div className="divide-y divide-stone border border-stone bg-paper">
                {latestNotes.map((note) => (
                  <div key={note.id} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-oxide-ink">{note.issueNumber}</span>
                      <span className="bg-linen/50 px-2 py-0.5 text-ink">
                        {note.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold text-ink">
                      {note.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {note.summary}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SEC 05 // CONTACT CALL TO ACTION */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 border border-ink bg-moss p-8 text-paper sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-linen">
              SEC. 05 {"//"} CONTACT & COLLABORATION
            </p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight">
              Interested in collaborating or discussing a project?
            </h2>
            <p className="text-sm leading-relaxed text-paper/90 sm:text-base">
              Send a message through the PostgreSQL-backed contact form or email{" "}
              <a
                href={PROFILE.emailHref}
                className="underline decoration-linen underline-offset-4 hover:text-linen"
              >
                {PROFILE.email}
              </a>{" "}
              directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-paper bg-paper px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:bg-linen"
            >
              <span>Open Contact Form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
