import type { Metadata } from "next";
import { ArrowUpRight, FolderGit2, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE } from "@/lib/profile-data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a direct message to Rajib Hossen via the PostgreSQL-backed contact API or reach out through verified GitHub and LinkedIn profiles.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <SectionHeader
        index="FOLIO 08 // CORRESPONDENCE"
        title="Contact"
        subtitle="Messages submitted through this form are validated by Zod, rate-limited by Express, and persisted directly into PostgreSQL."
      />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="border border-ink/25 bg-paper-alt p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-oxide-ink">
              DIRECT CHANNELS & PLACEHOLDERS
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
              Where to Reach Me
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3 border-b border-stone pb-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                    Location
                  </dt>
                  <dd className="mt-0.5 font-medium text-ink">
                    {PROFILE.location}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b border-stone pb-4">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-oxide-ink" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-oxide-ink">
                    Public Email [Placeholder]
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs text-ink">
                    {PROFILE.placeholders.email}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-oxide-ink" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-oxide-ink">
                    Phone Number [Placeholder]
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs text-ink">
                    {PROFILE.placeholders.phone}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="border border-ink/25 bg-paper p-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-moss">
              VERIFIED PROFILES
            </p>
            <div className="mt-4 space-y-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-stone bg-paper-alt px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <span className="inline-flex items-center gap-2">
                  <FolderGit2 className="h-4 w-4 text-moss" aria-hidden="true" />
                  <span>GitHub (@rajib-hossen-360)</span>
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-stone bg-paper-alt px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
              >
                <span>LinkedIn (linkedin.com/in/rajib-hossen)</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
