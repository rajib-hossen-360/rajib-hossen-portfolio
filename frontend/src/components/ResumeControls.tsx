"use client";

import { useState } from "react";
import { Download, Eye, FileText, Printer, X } from "lucide-react";
import { PROFILE } from "@/lib/profile-data";

interface ResumeControlsProps {
  hasPdf: boolean;
  compact?: boolean;
}

export function ResumeControls({ hasPdf, compact = false }: ResumeControlsProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        {hasPdf ? (
          <>
            <a
              href="/resume/Rajib-Hossen-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 border border-ink bg-paper px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-colors hover:bg-linen/50 ${
                compact ? "py-2" : ""
              }`}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </a>
            <a
              href="/resume/Rajib-Hossen-Resume.pdf"
              download="Rajib-Hossen-Resume.pdf"
              className={`inline-flex items-center gap-2 border border-moss bg-moss px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper transition-colors hover:bg-moss-dark ${
                compact ? "py-2" : ""
              }`}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-2 border border-ink bg-paper px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-colors hover:bg-linen/50 ${
                compact ? "py-2" : ""
              }`}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className={`inline-flex items-center gap-2 border border-ink/30 bg-paper-alt px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink ${
                compact ? "py-2" : ""
              }`}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (Draft)</span>
            </button>
          </>
        )}
      </div>

      {modalOpen && !hasPdf && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-placeholder-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-ink bg-paper p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-stone pb-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
                  RESUME PLACEHOLDER PREVIEW
                </p>
                <h3
                  id="resume-placeholder-title"
                  className="mt-1 font-serif text-2xl font-semibold text-ink"
                >
                  {PROFILE.name} — Curriculum Vitae Draft
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close resume preview"
                className="border border-stone p-2 text-ink hover:border-ink hover:bg-paper-alt"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 border border-oxide bg-linen/35 p-4 text-sm text-ink">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-oxide-ink">
                PDF FILE NOT YET PLACED
              </p>
              <p className="mt-1 leading-relaxed">
                To enable direct PDF viewing and file download without broken
                links, place your exported resume PDF at{" "}
                <code className="bg-paper px-1.5 py-0.5 font-mono text-xs">
                  {PROFILE.placeholders.resumePdfPath}
                </code>
                . Meanwhile, you can inspect or print this verified summary.
              </p>
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-ink">
              <section className="border-b border-stone pb-4">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                  01 // PROFILE
                </h4>
                <p className="mt-2 font-semibold">
                  {PROFILE.name} — {PROFILE.role}
                </p>
                <p className="text-ink-muted">
                  {PROFILE.academicRole}, {PROFILE.university} · {PROFILE.location}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  Email: {PROFILE.placeholders.email} · Phone: {PROFILE.placeholders.phone}
                </p>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  GitHub: github.com/rajib-hossen-360 · LinkedIn: linkedin.com/in/rajib-hossen
                </p>
              </section>

              <section className="border-b border-stone pb-4">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                  02 // TECHNICAL STACK
                </h4>
                <p className="mt-2">{PROFILE.coreTechnologies.join(" · ")}</p>
              </section>

              <section className="border-b border-stone pb-4">
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                  03 // EDUCATION
                </h4>
                <p className="mt-2 font-medium">
                  B.Sc. in Computer Science and Engineering — Bangladesh University
                </p>
                <p className="font-mono text-xs text-ink-muted">
                  {PROFILE.placeholders.bscDates} · {PROFILE.placeholders.cgpa}
                </p>
              </section>

              <section>
                <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                  04 // VERIFIED PROJECTS
                </h4>
                <ul className="mt-2 space-y-2 text-ink-muted">
                  <li>
                    <strong className="text-ink">EventHive API:</strong> Express 5, TypeScript,
                    PostgreSQL (pg Pool), JWT RBAC, transactional seat booking.
                  </li>
                  <li>
                    <strong className="text-ink">Student Management System:</strong> Multi-tenant
                    Next.js 15 + Express + Prisma 7 + Neon PostgreSQL system with 6 portals.
                  </li>
                  <li>
                    <strong className="text-ink">Frametech:</strong> Next.js, TypeScript, Tailwind CSS
                    electronics storefront with PC Builder & AC BTU Calculator.
                  </li>
                  <li>
                    <strong className="text-ink">Hero IO:</strong> React, Vite, Recharts &
                    localStorage app discovery and analytics platform.
                  </li>
                </ul>
              </section>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone pt-4">
              <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Target file: public/resume/Rajib-Hossen-Resume.pdf</span>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-moss bg-moss px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-moss-dark"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print / Save as PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
