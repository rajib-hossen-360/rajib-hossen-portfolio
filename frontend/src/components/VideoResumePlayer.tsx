import { Film, FolderUp } from "lucide-react";
import { PROFILE } from "@/lib/profile-data";

interface VideoResumePlayerProps {
  hasVideo: boolean;
}

export function VideoResumePlayer({ hasVideo }: VideoResumePlayerProps) {
  return (
    <div className="border border-ink/25 bg-paper-alt p-4 sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="uppercase tracking-[0.14em] text-oxide-ink">
          16:9 PLAYER FRAME // {hasVideo ? "LOCAL VIDEO ACTIVE" : "VIDEO PLACEHOLDER"}
        </span>
        <span className="text-ink-muted">
          TARGET: {PROFILE.placeholders.videoResumePath}
        </span>
      </div>

      {hasVideo ? (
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
      ) : (
        <div className="relative aspect-video w-full overflow-hidden border border-dashed border-ink/50 bg-ink text-paper">
          {/* Poster Cover Image Placeholder */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/video/video-resume-poster.svg"
            alt="Video resume poster placeholder for Rajib Hossen"
            className="h-full w-full object-cover opacity-35"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center border border-linen bg-moss/90 text-paper">
              <Film className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-linen">
              RECORDING PENDING // READY FOR LOCAL VIDEO EMBED
            </p>
            <h2 className="mt-2 font-serif text-xl font-semibold sm:text-3xl">
              Video Resume Placeholder
            </h2>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-stone sm:text-sm">
              Place your recorded MP4 file at{" "}
              <code className="border border-stone/40 bg-ink px-1.5 py-0.5 font-mono text-linen">
                {PROFILE.placeholders.videoResumePath}
              </code>{" "}
              and this container will automatically switch to a responsive HTML5{" "}
              <code className="font-mono text-linen">&lt;video controls&gt;</code>{" "}
              player using the poster image.
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2 border-t border-stone pt-4 font-mono text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <FolderUp className="h-4 w-4 text-moss" aria-hidden="true" />
          <span>
            Poster placeholder:{" "}
            <code className="text-ink">{PROFILE.placeholders.videoPosterPath}</code>
          </span>
        </div>
        <span>Recommended: 1080p MP4 (H.264 / AAC)</span>
      </div>
    </div>
  );
}
