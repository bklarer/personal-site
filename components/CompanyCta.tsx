import { ArrowUpRight } from "lucide-react";

import ProfileLinks from "@/components/ProfileLinks";
import { company, companyProfiles } from "@/lib/site";

/** Closing band that hands business inquiries to practicalat.com. */
export default function CompanyCta() {
  return (
    <section aria-labelledby="cta-title" className="pb-16 md:pb-24">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2rem] bg-band px-6 py-12 text-band-ink md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-band-muted/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-72 w-72 rounded-full border border-band-muted/15"
          />
          <div className="relative max-w-2xl">
            <p className="text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-band-muted">
              Work with me
            </p>
            <h2 id="cta-title" className="mt-3 text-4xl md:text-5xl">
              Running a small or medium business?
            </h2>
            <p className="mt-5 text-lg text-band-muted">
              My client work runs through {company.name}, where you can see
              what I offer and start a conversation about your leads, follow-up
              and marketing. AI workshops for your team are coming soon.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={company.url}
                rel="noopener"
                className="btn bg-band-ink text-band hover:bg-white"
              >
                Visit {company.name}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <ProfileLinks profiles={companyProfiles} owner={company.name} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
