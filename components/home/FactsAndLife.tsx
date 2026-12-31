import Image from "next/image";

import { person, quickFacts } from "@/lib/site";

export default function FactsAndLife() {
  return (
    <section className="py-16 md:py-24">
      <div className="shell grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div aria-labelledby="facts-title" role="region">
          <p className="eyebrow">Quick facts</p>
          <h2 id="facts-title" className="mt-3 text-4xl md:text-5xl">
            {person.name} at a glance
          </h2>
          <dl className="mt-8 border-t border-line">
            {quickFacts.map((fact) => (
              <div
                key={fact.term}
                className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
              >
                <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-muted sm:pt-0.5">
                  {fact.term}
                </dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div aria-labelledby="life-title" role="region">
          <p className="eyebrow">Outside work</p>
          <h2 id="life-title" className="mt-3 text-4xl md:text-5xl">
            Arizona, family, and being outdoors
          </h2>
          <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-accent-soft">
            <Image
              src="/images/benjamin-klarer-family.jpg"
              alt={`${person.name} walking outside with a toddler from his family`}
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
          <p className="mt-6 text-muted">
            I was born and raised in Phoenix, went to school in Tucson and
            settled in {person.location.city}. Family comes first for me, and
            being an uncle is one of my favorite jobs. Most of what I know
            about patience I learned there, not at a desk.
          </p>
        </div>
      </div>
    </section>
  );
}
