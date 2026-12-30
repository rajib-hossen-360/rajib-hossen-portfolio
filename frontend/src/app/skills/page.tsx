import type { Metadata } from "next";
import { SectionHeader } from "@/components/SectionHeader";
import { SkillsArchitectureMap } from "@/components/SkillsArchitectureMap";

export const metadata: Metadata = {
  title: "Skills & Architecture",
  description:
    "Frontend, backend, database, programming languages, and developer tooling used by Rajib Hossen across verified projects.",
};

export default function SkillsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 03 // TECHNICAL CAPABILITIES"
        title="Skills & System Layers"
        subtitle="An architectural view of the technologies I apply across frontend interfaces, Express REST APIs, PostgreSQL schemas, and deployment pipelines."
      />
      <SkillsArchitectureMap />
    </div>
  );
}
