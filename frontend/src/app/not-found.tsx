import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="border border-ink/25 bg-paper-alt p-8 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-oxide-ink">
          STATUS 404 // RECORD NOT FOUND
        </p>
        <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          This folio entry does not exist.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
          The page, project slug, or article you requested could not be found.
          Return to the index or inspect available projects and engineering notes.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-moss bg-moss px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-moss-dark"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center border border-ink bg-paper px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/50"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
