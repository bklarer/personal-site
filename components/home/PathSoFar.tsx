import { ArrowRight } from "lucide-react";
import Link from "next/link";

import Section from "@/components/Section";
import { path } from "@/lib/site";

export default function PathSoFar() {
  return (
    <Section
      id="path"
      eyebrow="Path so far"
      title="Numbers, then code, then systems"
      intro="Each step still shows up in the work. Tax taught me to follow the money, software taught me to build, and clients taught me what is worth building."
      className="bg-surface"
    >
      <ol className="grid gap-8 md:grid-cols-4 md:gap-6">
        {path.map((step) => (
          <li key={step.title} className="relative border-t border-line pt-5">
            <span
              aria-hidden="true"
              className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-accent"
            />
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-muted">
              {step.years}
            </p>
            <h3 className="mt-2 text-2xl">{step.title}</h3>
            <p className="mt-2 text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
      <Link href="/about" className="link mt-10 inline-flex items-center gap-2 font-semibold">
        Read the whole story
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </Section>
  );
}
