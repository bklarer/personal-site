import Image from "next/image";
import Link from "next/link";

import FactsAndLife from "@/components/about/FactsAndLife";
import CompanyCta from "@/components/CompanyCta";
import { pageMetadata } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import { profilePage } from "@/lib/schema";
import { company, credentials, education, person, toolbox } from "@/lib/site";

const description =
  "The story of Benjamin Klarer: business degree, sales, small-business advising, software development, and now founder of Practical A.T., building automation and AI systems for small and medium businesses.";

export const metadata = pageMetadata({ title: "About", description, path: "/about" });

const chapters = [
  {
    id: "business",
    years: "2011 to 2015",
    title: "A business degree and a first win",
    body: [
      "I grew up in Phoenix and moved to Tucson at 18 to study at the University of Arizona. I tried science and economics before settling on Business Management, and my first taste of programming came from a statistics class.",
      "In my final year my team won the entrepreneurship capstone competition against about 30 others. It was the first time I saw that I liked building a business as much as studying one.",
    ],
  },
  {
    id: "verizon",
    years: "2015 to 2020",
    title: "Five years at Verizon",
    body: [
      "After graduating I joined a Verizon retail store as a Solutions Specialist and stayed for five years. Selling was only part of it. I managed inventory, was the person the team came to for tech support, handled the customers whose technical problems had turned into frustration, and ran workshops that taught people about their phones and how to use them.",
      "I was also made a keyholder, opening and closing the store and covering as acting manager, and I took part in Verizon's leadership development program.",
    ],
  },
  {
    id: "tax",
    years: "2020 to 2023",
    title: "My own company, and 200 small businesses",
    body: [
      "In January 2020 I founded Practical Accounting & Tax LLC. I became an Enrolled Agent, licensed by the IRS, and worked with E.R. Taxes on tax strategy, tax preparation, accounting and reporting for small businesses. I also tested the software the practice relied on.",
      "Over four years I worked with more than 200 clients. Sitting across from that many owners taught me how small businesses really run. It is also where I started thinking in bottlenecks: most businesses have one constraint that matters more than the rest, and fixing it has the largest impact.",
    ],
  },
  {
    id: "software",
    years: "2022 to 2025",
    title: "Learning to build software by hand",
    body: [
      "I wanted to build the tools I kept wishing my clients had, so in 2022 I enrolled at Flatiron School and learned JavaScript, React, Ruby and Rails. This was before AI coding assistants, which means I learned to read, write and debug code the slow way. That still matters every time I check what an AI has produced.",
      "In March 2023 I launched the software and automation side of my company under the name Practical A.T. and began contracting with Eightfold Technologies. Over two years I built web applications there, mostly on the frontend: a dispatch app for scheduling police officers, an e-commerce shop for health products, a Shopify store for commercial kitchen equipment and an app for a business brokerage.",
      "Just as much of the job was keeping projects moving. I coordinated between multiple teams to keep tasks and dependencies updated and the client informed. I also scoped work, set priorities and ran QA.",
    ],
  },
  {
    id: "automation",
    years: "2025 to now",
    title: "Automation and AI for small and medium businesses",
    body: [
      "Since March 2025 I have worked independently through Practical A.T. I set up the systems a small or medium business needs to turn inquiries into booked jobs: ads that bring leads in, automated texts and emails that follow up, reminders that get people to their appointments, and reporting that shows what is working.",
      "For one local small business that produced more than 300 additional leads and over $500,000 in additional jobs in six months, with response times under five minutes and twice the appointment show rate.",
      "I use AI where it earns its place: drafting replies to reviews and client questions, automating reports on SEO competitors and ad performance, and improving the workflows themselves.",
    ],
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePage} />

      <section aria-labelledby="about-title" className="pt-12 md:pt-20">
        <div className="shell grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="eyebrow">About</p>
            <h1
              id="about-title"
              className="mt-4 text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98]"
            >
              I&apos;m Ben. I make the busywork run{" "}
              <span className="text-accent">itself.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              I&apos;m {person.name}, founder of {company.name} in{" "}
              {person.location.region}. I came to
              automation and AI after years of advising small businesses and
              building software, and I still lean on both every day.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-accent-soft">
              <Image
                src={person.image}
                alt={`Portrait of ${person.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 24rem, 90vw"
                className="object-cover object-[50%_35%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="story-title" className="py-16 md:py-24">
        <div className="shell">
          <h2 id="story-title" className="max-w-2xl text-4xl md:text-5xl">
            How I got here
          </h2>
          <ol className="mt-10 border-t border-line md:mt-14">
            {chapters.map((chapter) => (
              <li
                key={chapter.id}
                id={chapter.id}
                className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent md:col-span-3 md:pt-2">
                  {chapter.years}
                </p>
                <div className="md:col-span-9">
                  <h3 className="text-3xl md:text-[2rem]">{chapter.title}</h3>
                  <div className="mt-4 max-w-2xl space-y-4">
                    {chapter.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="border-t border-line">
        <FactsAndLife />
      </div>

      <section aria-labelledby="next-title" className="bg-surface py-16 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Where this is going</p>
            <h2 id="next-title" className="mt-3 text-4xl md:text-5xl">
              Helping a business put AI to work, properly
            </h2>
            <div className="mt-6 max-w-xl space-y-4 text-muted">
              <p>
                The work I enjoy most sits between people and systems: working
                out what a team really needs, getting the right things built in
                the right order, and making sure they keep working.
              </p>
              <p>
                Next, {company.name} is starting AI workshops that train the
                employees of small and medium businesses to use AI in their
                own work.
              </p>
              <p>
                That is what I do for clients through {company.name} today, and
                it is the work I want to keep growing into, whether that means
                running my own company or leading automation, AI and project
                delivery inside a larger one.
              </p>
            </div>
            <Link href="/work" className="btn btn-quiet mt-8">
              See my work history
            </Link>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-accent-soft">
              <Image
                src="/images/benjamin-klarer-suit.jpg"
                alt={`${person.name} in a dark suit and red tie, arms crossed`}
                fill
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="toolbox-title" className="py-16 md:py-24">
        <div className="shell">
          <p className="eyebrow">Toolbox</p>
          <h2 id="toolbox-title" className="mt-3 max-w-2xl text-4xl md:text-5xl">
            What I work with
          </h2>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {toolbox.map((group) => (
              <div key={group.group} className="border-t-2 border-ink pt-5">
                <dt className="font-display text-2xl">{group.group}</dt>
                <dd className="mt-3">
                  <ul className="space-y-1.5 text-muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-16">
            <p className="eyebrow">Education and license</p>
            <ul className="mt-4 grid gap-6 sm:grid-cols-3">
              {education.map((entry) => (
                <li key={entry.id}>
                  <p className="font-display text-xl">{entry.school}</p>
                  <p className="text-muted">
                    {entry.credential}, {entry.start} to {entry.end}
                  </p>
                </li>
              ))}
              {credentials.map((credential) => (
                <li key={credential.name}>
                  <p className="font-display text-xl">{credential.name}</p>
                  <p className="text-muted">
                    Licensed by the {credential.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CompanyCta />
    </>
  );
}
