import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { caseStudy } from "@/lib/site";

export default function FeaturedResult() {
  return (
    <section aria-labelledby="result-title" className="bg-surface py-16 md:py-24">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Recent result</p>
          <h2 id="result-title" className="mt-3 text-4xl md:text-5xl">
            {caseStudy.title}
          </h2>
          <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-[0.14em] text-muted">
            The problem
          </h3>
          <p className="mt-2 text-lg">{caseStudy.problem}</p>
          <Link href="/work" className="link mt-8 inline-flex items-center gap-2 font-semibold">
            Read the full breakdown
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[1.5rem] border border-line bg-paper p-6 md:p-8">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-muted">
              What I built
            </h3>
            <ul className="mt-4 space-y-2">
              {caseStudy.built.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[1.5rem] bg-accent-soft p-6 md:p-8">
            <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-ink/70">
              The outcome
            </h3>
            <p className="mt-3 font-display text-2xl leading-snug">
              {caseStudy.outcome}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
