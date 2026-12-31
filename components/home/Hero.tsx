import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { company, person, stats } from "@/lib/site";

export default function Hero() {
  return (
    <>
      <section aria-labelledby="hero-title" className="relative">
        <div className="shell grid items-center gap-10 pb-20 pt-8 md:pb-24 md:pt-14 lg:min-h-[66svh] lg:grid-cols-[1.2fr_0.8fr] lg:gap-16 lg:pb-28">
          <div>
            <div
              className="rise flex items-center gap-4"
              style={{ "--i": 0 } as React.CSSProperties}
            >
              <Image
                src={person.image}
                alt=""
                width={112}
                height={112}
                priority
                sizes="56px"
                className="h-14 w-14 shrink-0 rounded-full object-cover object-[50%_35%] lg:hidden"
              />
              <p className="eyebrow">
                {person.role} · {person.location.city}, {person.location.region}
              </p>
            </div>
            <h1
              id="hero-title"
              className="rise mt-4 text-[clamp(3.1rem,9vw,6.75rem)] leading-[0.95]"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              Benjamin <span className="italic text-accent">Klarer</span>
            </h1>
            <p
              className="rise mt-6 max-w-xl font-display text-2xl leading-snug md:text-[1.75rem]"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              I set up automation and AI that help local service businesses
              answer every lead and book more jobs.
            </p>
            <p
              className="rise mt-5 hidden max-w-xl text-muted sm:block"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              I&apos;m Ben. I started in tax strategy, learned to build software
              by hand, and now put both to work on the unglamorous parts of a
              business: follow-up, scheduling, reviews, reporting and keeping
              projects on track.
            </p>
            <div
              className="rise mt-8 flex flex-wrap gap-3"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <a href={company.url} rel="noopener" className="btn btn-primary">
                Visit {company.name}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <Link href="/about" className="btn btn-quiet">
                About me
              </Link>
            </div>
          </div>

          <div
            className="rise relative mx-auto hidden w-full max-w-sm lg:block"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <div
              aria-hidden="true"
              className="absolute -left-5 top-8 h-full w-full rounded-t-full border border-accent/50"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-accent-soft">
              <Image
                src={person.image}
                alt={`${person.name} at his desk in ${person.location.city}, ${person.location.region}`}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 0px"
                className="object-cover object-[50%_35%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="relative -mt-14">
        <div className="shell">
          <div className="rounded-[1.75rem] border border-line bg-surface px-6 py-7 shadow-[0_24px_60px_-40px_rgba(35,28,22,0.45)] md:px-10 md:py-9">
            <h2
              id="proof-title"
              className="font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.14em] text-muted"
            >
              {stats.context}
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4">
              {stats.items.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col border-l border-line pl-4"
                >
                  <dt className="order-2 mt-1 text-[0.95rem] text-muted">{item.label}</dt>
                  <dd className="order-1 font-display text-[clamp(2rem,5vw,3.25rem)] leading-none text-accent">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
