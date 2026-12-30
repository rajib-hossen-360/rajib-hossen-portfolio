import type { Metadata } from "next";
import { ProjectsDirectory } from "@/components/ProjectsDirectory";
import { SectionHeader } from "@/components/SectionHeader";
import { getProjects } from "@/lib/api";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Case studies and repositories by Rajib Hossen including EventHive API, Student Management System, Frametech, and Hero IO.",
};

export default async function ProjectsPage() {
  const { data: projects, error } = await getProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 04 // PROJECT ARCHIVE"
        title="Projects"
        subtitle="Real applications loaded dynamically from PostgreSQL. Select any entry to examine its architecture, verified challenges, and live/source links."
      />

      {error ? (
        <div className="border border-oxide bg-oxide/10 p-6 text-sm text-ink">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-oxide-ink">
            UNABLE TO LOAD PROJECTS
          </p>
          <p className="mt-1">{error}</p>
        </div>
      ) : (
        <ProjectsDirectory projects={projects} />
      )}
    </div>
  );
}
