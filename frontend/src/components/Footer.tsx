import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE } from "@/lib/profile-data";

interface FooterProps {
  hasVideoResume?: boolean;
}

export function Footer({ hasVideoResume = false }: FooterProps) {
  return (
    <footer className="border-t border-ink/20 bg-paper-alt text-ink">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-stone pb-10 md:grid-cols-12">
          {/* Colophon summary */}
          <div className="space-y-3 md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
              COLOPHON // PORTFOLIO EDITION
            </p>
            <h2 className="font-serif text-2xl font-semibold tracking-tight">
              {PROFILE.name}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              {PROFILE.academicRole} at {PROFILE.university}, {PROFILE.location}.
              {` ${PROFILE.professionalSummary}.`}
            </p>
          </div>

          {/* Site routes */}
          <div className="space-y-3 md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              SECTIONS
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <Link href="/" className="hover:text-moss hover:underline">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-moss hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-moss hover:underline">
                  Skills
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-moss hover:underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-moss hover:underline">
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/engineering-notes"
                  className="hover:text-moss hover:underline"
                >
                  Engineering Notes
                </Link>
              </li>
              {hasVideoResume && (
                <li>
                  <Link
                    href="/video-resume"
                    className="hover:text-moss hover:underline"
                  >
                    Video Resume
                  </Link>
                </li>
              )}
              <li>
                <Link href="/contact" className="hover:text-moss hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified links */}
          <div className="space-y-3 md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
              VERIFIED LINKS
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-moss hover:underline"
                >
                  <span>GitHub (@{PROFILE.githubHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-ink hover:text-moss hover:underline"
                >
                  <span>LinkedIn ({PROFILE.linkedinHandle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={PROFILE.emailHref}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:text-moss hover:underline"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-moss" aria-hidden="true" />
                  <span className="break-all">{PROFILE.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-6 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js,
            Express, Prisma & PostgreSQL.
          </p>
          <p>Editorial Engineering Journal · {PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
