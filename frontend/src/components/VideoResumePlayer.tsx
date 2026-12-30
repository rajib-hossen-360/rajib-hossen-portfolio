import Link from "next/link";
import { ArrowRight, VideoOff } from "lucide-react";

interface VideoResumePlayerProps {
  hasVideo: boolean;
}

export function VideoResumePlayer({ hasVideo }: VideoResumePlayerProps) {
  if (hasVideo) {
    return (
      <div className="border border-ink/25 bg-paper-alt p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="uppercase tracking-[0.14em] text-oxide-ink">
            16:9 PLAYER FRAME {"//"} VIDEO INTRODUCTION
          </span>
        </div>

        <div className="aspect-video w-full overflow-hidden border border-ink bg-ink">
          <video
            controls
            preload="metadata"
            poster="/video/video-resume-poster.svg"
            className="h-full w-full object-contain"
          >
            <source src="/video/rajib-video-resume.mp4" type="video/mp4" />
            Your browser does not support embedded HTML5 MP4 video playback.
          </video>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-ink/25 bg-paper-alt p-8 sm:p-10">
      <div className="flex h-12 w-12 items-center justify-center border border-ink bg-paper text-moss">
        <VideoOff className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
        VIDEO INTRODUCTION STATUS
      </p>
      <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
        Video Resume Not Published Yet
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">
        A recorded video resume has not been published to this portfolio yet.
        You can review my live projects, engineering notes, or reach out
        directly via email or the contact form.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 border border-moss bg-moss px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-paper hover:bg-moss-dark"
        >
          <span>View Projects</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 border border-ink bg-paper px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-ink hover:bg-linen/45"
        >
          <span>Contact Me</span>
        </Link>
      </div>
    </div>
  );
}
