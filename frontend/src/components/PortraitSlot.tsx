import { PROFILE } from "@/lib/profile-data";

interface PortraitSlotProps {
  hasPhoto: boolean;
}

export function PortraitSlot({ hasPhoto }: PortraitSlotProps) {
  if (hasPhoto) {
    return (
      <figure className="border border-ink bg-paper-alt p-3">
        <div className="aspect-[4/5] overflow-hidden border border-stone bg-paper">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rajib-profile.jpg"
            alt={`Portrait of ${PROFILE.name}, ${PROFILE.role}`}
            className="h-full w-full object-cover object-top"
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
      <div className="editorial-grid-bg flex aspect-[4/5] flex-col items-center justify-center border border-stone p-6 text-center">
        <div className="flex h-24 w-24 items-center justify-center border border-ink bg-moss font-mono text-2xl font-semibold text-paper">
          {PROFILE.initials}
        </div>
        <p className="mt-4 font-serif text-xl font-semibold text-ink">
          {PROFILE.name}
        </p>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
          {PROFILE.role}
        </p>
      </div>
      <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
        <span>FIG. 01 // AUTHOR MONOGRAM</span>
        <span>DHAKA, BD</span>
      </figcaption>
    </figure>
  );
}
