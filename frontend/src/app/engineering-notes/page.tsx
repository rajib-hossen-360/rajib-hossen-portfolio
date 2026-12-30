import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, NotebookPen } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { getEngineeringNotes } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Logbook of verified database, API design, concurrency, and frontend architecture notes learned across Rajib Hossen's software projects.",
};

export default async function EngineeringNotesPage() {
  const { data: notes, error } = await getEngineeringNotes();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 06 // TECHNICAL LOGBOOK"
        title="Engineering Notes"
        subtitle="Concise architecture, database, and API lessons documented directly from building EventHive API, Student Management System, Frametech, and Hero IO."
      />

      {error ? (
        <div className="border border-oxide bg-oxide/10 p-6 text-sm text-ink">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide-ink">
            UNABLE TO LOAD ENGINEERING NOTES
          </p>
          <p className="mt-1">{error}</p>
        </div>
      ) : notes.length === 0 ? (
        <div className="border border-stone bg-paper-alt p-8 text-sm text-ink-muted">
          No engineering notes found in the database yet.
        </div>
      ) : (
        <div className="space-y-6">
          {notes.map((note) => (
            <article
              key={note.id}
              id={note.slug}
              className="scroll-mt-24 border border-ink/25 bg-paper"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone bg-paper-alt px-6 py-3">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <NotebookPen className="h-4 w-4 text-moss" aria-hidden="true" />
                  <span className="font-medium text-oxide-ink">
                    {note.issueNumber}
                  </span>
                  <span className="border border-stone bg-paper px-2 py-0.5 text-ink">
                    {note.category}
                  </span>
                </div>

                {note.project && (
                  <Link
                    href={`/projects/${note.project.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs text-moss hover:underline"
                  >
                    <span>
                      Source: {note.project.indexCode} · {note.project.title}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>

              <div className="grid gap-6 p-6 lg:grid-cols-12">
                <div className="space-y-2 lg:col-span-5">
                  <h2 className="font-serif text-2xl font-semibold text-ink">
                    {note.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {note.summary}
                  </p>
                </div>

                <div className="space-y-4 border-t border-stone pt-4 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-moss">
                      TECHNICAL DECISION & LESSON
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink">
                      {note.lesson}
                    </p>
                  </div>

                  <div className="bg-paper-alt p-3 font-mono text-xs leading-relaxed text-ink-muted">
                    <span className="text-oxide-ink">VERIFIED CONTEXT: </span>
                    {note.contextNote}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
