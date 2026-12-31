import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { capabilities, company, person, stats } from "@/lib/site";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Hero() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative overflow-hidden border-b border-line bg-surface"
      >
        {/* Soft blue wash behind the headline. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-40 mx-auto h-[32rem] max-w-4xl rounded-full bg-accent-soft opacity-70 blur-3xl"
        />

        <div className="shell relative flex flex-col items-center pb-28 pt-10 text-center md:pb-32 md:pt-16 lg:min-h-[64svh] lg:justify-center">
          <div
            className="rise flex items-center gap-3 rounded-full border border-line bg-paper py-1.5 pl-1.5 pr-5"
            style={step(0)}
          >
            <Image
              src={person.image}
              alt={`Portrait of ${person.name}`}
              width={96}
              height={96}
              priority
              sizes="44px"
              className="h-11 w-11 rounded-full object-cover object-[50%_35%]"
            />
            <p className="text-left text-sm font-semibold leading-tight">
              {person.role}
              <span className="block font-normal text-muted">
                {person.location.city}, {person.location.region}
              </span>
            </p>
          </div>

          <h1
            id="hero-title"
            className="rise mt-7 text-[clamp(3rem,10vw,7.5rem)] leading-[0.95]"
            style={step(1)}
          >
            {person.name}
          </h1>

          <p
            className="rise mt-6 max-w-2xl font-display text-2xl leading-snug md:text-[1.9rem]"
            style={step(2)}
          >
            I set up automation and AI that help local service businesses{" "}
            <span className="text-accent">
              answer every lead and book more jobs.
            </span>
          </p>

          <div
            className="rise mt-8 flex flex-wrap justify-center gap-3"
            style={step(3)}
          >
            <a href={company.url} rel="noopener" className="btn btn-primary">
              Visit {company.name}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link href="/about" className="btn btn-quiet">
              About me
            </Link>
          </div>

          <ul
            aria-label="What I do"
            className="rise mt-9 hidden flex-wrap justify-center gap-x-2 gap-y-2 sm:flex"
            style={step(4)}
          >
            {capabilities.map((capability) => (
              <li key={capability.id}>
                <a
                  href={`#${capability.id}`}
                  className="inline-flex min-h-9 items-center rounded-full border border-line bg-paper px-4 text-sm font-medium text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  {capability.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="relative -mt-16">
        <div className="shell">
          <div className="rounded-[1.75rem] border border-line bg-paper px-6 py-7 shadow-[0_24px_60px_-36px_rgba(13,27,62,0.35)] md:px-10 md:py-9">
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
                  <dt className="order-2 mt-1 text-[0.95rem] text-muted">
                    {item.label}
                  </dt>
                  <dd className="order-1 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-none text-accent">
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
