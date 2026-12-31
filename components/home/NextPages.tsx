import { ArrowRight } from "lucide-react";
import Link from "next/link";

const pages = [
  {
    href: "/about",
    eyebrow: "About",
    title: "Who I am and how I got here",
    body: "Retail, small-business advising, software, then automation. The full story, quick facts and life outside work.",
    cta: "Read about me",
  },
  {
    href: "/work",
    eyebrow: "Work",
    title: "Roles, results and experience",
    body: "The full client breakdown, every role I have held and my training, laid out like a résumé.",
    cta: "See my work",
  },
] as const;

/** Sends readers on to the two other pages instead of repeating them here. */
export default function NextPages() {
  return (
    <section aria-labelledby="next-pages-title" className="py-16 md:py-24">
      <div className="shell">
        <h2 id="next-pages-title" className="sr-only">
          More about Benjamin Klarer
        </h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {pages.map((page) => (
            <li key={page.href}>
              <Link
                href={page.href}
                className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-surface p-7 transition-colors hover:border-accent md:p-10"
              >
                <span className="eyebrow">{page.eyebrow}</span>
                <span className="mt-3 font-display text-3xl leading-tight md:text-4xl">
                  {page.title}
                </span>
                <span className="mt-4 text-muted">{page.body}</span>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-accent">
                  {page.cta}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
