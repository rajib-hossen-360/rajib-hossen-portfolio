import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { VideoResumePlayer } from "@/components/VideoResumePlayer";
import { getLocalAssetStatus } from "@/lib/assets";
import { PROFILE } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "Video Resume",
  description:
    "Video resume presentation and recording guide for Rajib Hossen, CSE undergraduate and full-stack developer.",
};

export default function VideoResumePage() {
  const assets = getLocalAssetStatus();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 07 // VIDEO PRESENTATION"
        title="Video Resume"
        subtitle="A dedicated responsive slot ready for my recorded video introduction. Place the local MP4 file inside public/video/ to activate playback automatically."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <VideoResumePlayer hasVideo={assets.hasVideoResume} />
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-ink/25 bg-paper-alt p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
              PLACEMENT INSTRUCTIONS
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold text-ink">
              Adding Your Final Video
            </h2>
            <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              <li>
                1. Export your recorded video as{" "}
                <code className="bg-paper px-1 font-mono text-xs text-ink">
                  rajib-video-resume.mp4
                </code>
                .
              </li>
              <li>
                2. Save it inside{" "}
                <code className="bg-paper px-1 font-mono text-xs text-ink">
                  {PROFILE.placeholders.videoResumePath}
                </code>
                .
              </li>
              <li>
                3. Optionally replace{" "}
                <code className="bg-paper px-1 font-mono text-xs text-ink">
                  {PROFILE.placeholders.videoPosterPath}
                </code>{" "}
                with a thumbnail frame.
              </li>
            </ol>
          </div>

          <div className="border border-ink/25 bg-paper p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
              SUGGESTED TALKING POINTS
            </p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-muted">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <span>
                  Introduce yourself: Rajib Hossen, CSE undergraduate at Bangladesh University in Dhaka.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <span>
                  Highlight full-stack stack: React, Next.js, TypeScript, Express, Prisma, and PostgreSQL.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <span>
                  Briefly walk through EventHive API (transactional booking) and Student Management System (6-role RBAC).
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
    </div>
  );
}
