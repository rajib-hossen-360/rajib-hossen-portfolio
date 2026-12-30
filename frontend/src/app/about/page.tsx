import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Terminal,
} from "lucide-react";
import { PortraitSlot } from "@/components/PortraitSlot";
import { ResumeControls } from "@/components/ResumeControls";
import { SectionHeader } from "@/components/SectionHeader";
import { getLocalAssetStatus } from "@/lib/assets";
import { PROFILE } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "About",
  description: `Background, programming journey, transition from frontend to full-stack engineering, and ${PROFILE.department} education of ${PROFILE.name} at ${PROFILE.university}.`,
};

export default function AboutPage() {
  const assets = getLocalAssetStatus();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 02 // BIOGRAPHY & EDUCATION"
        title="About Me"
        subtitle={`${PROFILE.academicRole} at ${PROFILE.university} in ${PROFILE.location}, building full-stack TypeScript web applications and relational database backends.`}
      />

      {/* Intro + Portrait */}
      <div className="grid gap-10 border-b border-stone pb-12 lg:grid-cols-12">
        <div className="space-y-5 text-base leading-relaxed text-ink-muted lg:col-span-8">
          <p className="text-lg leading-relaxed text-ink">
            Hello, I&apos;m <strong className="font-semibold">{PROFILE.name}</strong>,
            a {PROFILE.department} {PROFILE.academicStatus.toLowerCase()} student at{" "}
            <strong className="font-semibold">{PROFILE.university}</strong> in{" "}
            {PROFILE.location}. I focus on full-stack web development using React,
            Next.js, TypeScript, Node.js, Express.js, and PostgreSQL.
          </p>

          <p>
            My programming journey began with writing simple static HTML and CSS
            pages to understand how web layouts work. Seeing markup turn into
            usable interfaces pushed me to learn JavaScript, React component
            architecture, and client-side state management through hands-on
            projects such as{" "}
            <Link href="/projects/hero-io" className="text-moss underline">
              Hero IO
            </Link>{" "}
            and{" "}
            <Link href="/projects/frametech" className="text-moss underline">
              Frametech
            </Link>
            .
          </p>

          <p>
            Over time, keeping everything in static JSON or browser{" "}
            <code className="bg-paper-alt px-1.5 py-0.5 font-mono text-xs text-ink">
              localStorage
            </code>{" "}
            stopped being enough. I wanted to know how authentication, role-based
            permissions, validation, and concurrency-safe transactions actually
            work on the server. That led me to build{" "}
            <Link href="/projects/eventhive-api" className="text-moss underline">
              EventHive API
            </Link>{" "}
            with native parameterized PostgreSQL queries and later architect the{" "}
            <Link
              href="/projects/student-management-system"
              className="text-moss underline"
            >
              Student Management System
            </Link>{" "}
            with Prisma ORM 7 and Next.js App Router.
          </p>

          <div className="pt-2">
            <ResumeControls hasPdf={assets.hasResumePdf} />
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
          <PortraitSlot hasPhoto={assets.hasProfilePhoto} />
        </div>
      </div>

      {/* What I Enjoy Building & Learning Goals */}
      <div className="grid gap-6 border-b border-stone py-12 md:grid-cols-2">
        <div className="border border-ink/25 bg-paper-alt p-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>WHAT I ENJOY BUILDING</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            Structured Web Systems & Clear APIs
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
            <li>
              • Multi-page React and Next.js applications with clean component
              boundaries and accessible layouts.
            </li>
            <li>
              • Layered REST APIs with Zod request validation, JWT role-based
              access control, and predictable error handling.
            </li>
            <li>
              • Relational PostgreSQL schemas backed by foreign keys, CHECK
              constraints, and atomic transactions.
            </li>
          </ul>
        </div>

        <div className="border border-ink/25 bg-paper p-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>INTERESTS & LEARNING GOALS</span>
          </div>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            Deepening Engineering Fundamentals
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-muted">
            <li>
              • Strengthening advanced TypeScript type modeling across shared
              frontend and backend boundaries.
            </li>
            <li>
              • Practicing PostgreSQL schema optimization, query planning, and
              Prisma migration workflows on Neon.
            </li>
            <li>
              • Writing repeatable integration test suites with Vitest and
              Supertest alongside full-stack deployment pipelines.
            </li>
          </ul>
        </div>
      </div>

      {/* Education & Independent Development / Direct Contact */}
      <div className="grid gap-8 py-12 lg:grid-cols-12">
        {/* Education */}
        <div className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-moss">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>01 {"//"} EDUCATION</span>
          </div>
          <div className="divide-y divide-stone border border-ink/25 bg-paper-alt">
            <div className="p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-ink">
                  {PROFILE.university}
                </h3>
                <span className="border border-moss/40 bg-paper px-2.5 py-0.5 font-mono text-[11px] uppercase text-moss">
                  {PROFILE.academicStatus}
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-ink">
                Department of {PROFILE.department}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Location: {PROFILE.location}
              </p>
            </div>

            <div className="bg-paper p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-oxide-ink">
                DIRECT CONTACT
              </p>
              <div className="mt-3 space-y-2.5 text-sm">
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-2 font-mono text-xs text-ink hover:text-moss hover:underline"
                >
                  <Mail className="h-4 w-4 text-moss" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </a>
                <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink hover:text-moss hover:underline"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-ink hover:text-moss hover:underline"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Independent Development */}
        <div className="space-y-4 lg:col-span-6">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
            02 {"//"} ACADEMIC & INDEPENDENT DEVELOPMENT
          </div>
          <div className="border border-ink/25 bg-paper p-6">
            <h3 className="font-serif text-xl font-semibold text-ink">
              Independent Full-Stack & Academic Projects
            </h3>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              Personal & Coursework Repositories · github.com/{PROFILE.githubHandle}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              My engineering experience is built through designing, implementing,
              testing, and deploying full-stack and frontend systems—including{" "}
              <strong className="font-medium text-ink">EventHive API</strong>,{" "}
              <strong className="font-medium text-ink">
                Student Management System
              </strong>
              , <strong className="font-medium text-ink">Frametech</strong>, and{" "}
              <strong className="font-medium text-ink">Hero IO</strong>.
            </p>
            <div className="mt-5 border-t border-stone pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                CORE TECHNOLOGIES
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink">
                {PROFILE.coreTechnologies.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Next Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone pt-8">
        <Link
          href="/skills"
          className="inline-flex items-center gap-2 border border-ink bg-paper px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/45"
        >
          <span>Inspect Skills & Architecture</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 border border-moss bg-moss px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-moss-dark"
        >
          <span>View Verified Projects</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
