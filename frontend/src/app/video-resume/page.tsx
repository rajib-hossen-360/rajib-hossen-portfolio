import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { VideoResumePlayer } from "@/components/VideoResumePlayer";
import { getLocalAssetStatus } from "@/lib/assets";
import { PROFILE } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "Video Resume",
  description: `Video introduction for ${PROFILE.name}, ${PROFILE.academicRole} at ${PROFILE.university}.`,
  robots: {
    index: false,
    follow: true,
  },
};

export default function VideoResumePage() {
  const assets = getLocalAssetStatus();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 07 // VIDEO PRESENTATION"
        title="Video Resume"
        subtitle={
          assets.hasVideoResume
            ? `Recorded introduction by ${PROFILE.name}, ${PROFILE.academicRole} at ${PROFILE.university}.`
            : `Video introduction section for ${PROFILE.name}.`
        }
      />

      {assets.hasVideoResume ? (
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <VideoResumePlayer hasVideo={true} />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="border border-ink/25 bg-paper p-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
                TOPICS COVERED
              </p>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                  <span>
                    {PROFILE.name}, {PROFILE.academicRole} at {PROFILE.university} in {PROFILE.location}.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                  <span>
                    Full-stack toolkit: {PROFILE.coreTechnologies.slice(0, 7).join(", ")}.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                  <span>
                    Overview of EventHive API and Student Management System.
                  </span>
                </li>
              </ul>

              <div className="mt-5 border-t border-stone pt-4">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-moss hover:underline"
                >
                  <span>Review Project Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      ) : (
        <VideoResumePlayer hasVideo={false} />
      )}
    </div>
  );
}
