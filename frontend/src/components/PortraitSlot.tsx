import { User } from "lucide-react";
import { PROFILE } from "@/lib/profile-data";

interface PortraitSlotProps {
  hasPhoto: boolean;
}

export function PortraitSlot({ hasPhoto }: PortraitSlotProps) {
  if (hasPhoto) {
    return (
      <figure className="border border-ink bg-paper-alt p-3">
        <div className="aspect-[4/5] overflow-hidden border border-stone">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rajib-profile.jpg"
            alt="Portrait of Rajib Hossen, Full-Stack Developer"
            className="h-full w-full object-cover"
          />
        </div>
        <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          <span>FIG. 01 // AUTHOR PORTRAIT</span>
          <span>DHAKA, BD</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="border border-ink bg-paper-alt p-3">
      <div className="editorial-grid-bg relative flex aspect-[4/5] flex-col items-center justify-between border border-dashed border-ink/40 p-6 text-center">
        <div className="flex w-full items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-oxide-ink">
          <span>PORTRAIT SLOT</span>
          <span>4 : 5 RATIO</span>
        </div>

        <div className="my-auto flex flex-col items-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center border border-ink bg-paper">
            <User className="h-10 w-10 text-moss" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <p className="font-serif text-lg font-semibold text-ink">
              Rajib Hossen
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Authentic Photo Placeholder
            </p>
          </div>
        </div>

        <div className="w-full border-t border-stone pt-3 text-left font-mono text-[11px] leading-relaxed text-ink-muted">
          <span className="block text-oxide-ink">REPLACE BEFORE SUBMISSION:</span>
          <span>Add photo at </span>
          <code className="bg-paper px-1 text-ink">
            {PROFILE.placeholders.profilePhotoPath}
          </code>
        </div>
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
        <span>FIG. 01 // PROFILE PLACEHOLDER</span>
        <span>DHAKA, BD</span>
      </figcaption>
    </figure>
  );
}
