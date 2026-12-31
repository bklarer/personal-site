import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { company, person, stats } from "@/lib/site";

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

        <div className="shell relative flex flex-col items-center pt-10 text-center md:pt-14">
          <p className="eyebrow rise" style={step(0)}>
            {person.role} · {person.location.city}, {person.location.region}
          </p>

          <h1
            id="hero-title"
            className="rise mt-4 text-[clamp(3rem,10vw,7rem)] leading-[0.95]"
            style={step(1)}
          >
            {person.name}
          </h1>

          <p
            className="rise mt-6 max-w-2xl font-display text-2xl leading-snug md:text-[1.9rem]"
            style={step(2)}
          >
            I set up automation and AI that help small and medium businesses{" "}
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

          {/* Cut-out portrait standing on a soft panel; the results card overlaps its base. */}
          <div
            className="rise relative mt-14 aspect-[4/3] w-full sm:aspect-[2/1] md:mt-16"
            style={step(4)}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden rounded-t-[1.75rem] bg-gradient-to-b from-accent-soft to-surface"
            >
              <div className="absolute left-1/2 top-[12%] aspect-square h-[130%] -translate-x-1/2 rounded-full bg-paper/60" />
            </div>
            {/* Taller than the panel, so the head rises above its top edge. */}
            <Image
              src={person.heroImage.src}
              alt={person.heroImage.alt}
              width={person.heroImage.width}
              height={person.heroImage.height}
              priority
              sizes="(min-width: 1152px) 42rem, (min-width: 640px) 62vw, 100vw"
              className="absolute bottom-0 left-1/2 h-[108%] w-auto max-w-none -translate-x-[60%]"
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="relative -mt-12 md:-mt-20">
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
