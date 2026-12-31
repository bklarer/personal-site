
import CompanyCta from "@/components/CompanyCta";
import { pageMetadata } from "@/lib/metadata";
import { caseStudy, education, roles, stats } from "@/lib/site";

const description =
  "Work history and results for Benjamin Klarer: automation and AI implementation at Practical A.T., web apps and project management with Eightfold Technologies, and earlier roles advising 200+ small businesses and five years at Verizon.";

export const metadata = pageMetadata({ title: "Work", description, path: "/work" });

export default function WorkPage() {
  return (
    <>
      <section aria-labelledby="work-title" className="pt-12 md:pt-20">
        <div className="shell">
          <p className="eyebrow">Work</p>
          <h1
            id="work-title"
            className="mt-4 max-w-4xl text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.98]"
          >
            What I have done, and what{" "}
            <span className="text-accent">came of it.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted">
            One detailed result from my current work, followed by the roles
            that got me here. Client names are left out on purpose.
          </p>
        </div>
      </section>

      <section aria-labelledby="case-title" className="py-14 md:py-20">
        <div className="shell">
          <article className="overflow-hidden rounded-[2rem] border border-line bg-surface">
            <div className="p-6 md:p-12">
              <p className="eyebrow">Case summary</p>
              <h2 id="case-title" className="mt-3 max-w-3xl text-4xl md:text-5xl">
                {caseStudy.title}
              </h2>

              <div className="mt-10 grid gap-10 lg:grid-cols-3">
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                    The problem
                  </h3>
                  <p className="mt-3">{caseStudy.problem}</p>
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                    What I built
                  </h3>
                  <ul className="mt-3 space-y-2">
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
                <div>
                  <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.14em] text-muted">
                    The outcome
                  </h3>
                  <p className="mt-3">{caseStudy.outcome}</p>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-2 border-t border-line bg-accent-soft lg:grid-cols-4">
              {stats.items.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col border-line p-6 odd:border-r max-lg:[&:nth-child(-n+2)]:border-b md:p-8 lg:border-r lg:last:border-r-0"
                >
                  <dt className="order-2 mt-1 text-[0.95rem] text-ink/75">{item.label}</dt>
                  <dd className="order-1 font-display text-[clamp(2rem,5vw,3.25rem)] leading-none text-accent">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </section>

      <section aria-labelledby="roles-title" className="pb-16 md:pb-24">
        <div className="shell">
          <p className="eyebrow">Experience</p>
          <h2 id="roles-title" className="mt-3 text-4xl md:text-5xl">
            Roles
          </h2>
          <ol className="mt-10 border-t border-line">
            {roles.map((role) => (
              <li
                key={role.id}
                id={role.id}
                className="grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8 md:py-12"
              >
                <div className="md:col-span-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
                    {role.start} to {role.end}
                  </p>
                  <p className="mt-3 font-display text-2xl">{role.organisation}</p>
                  {role.organisationNote && (
                    <p className="mt-1 text-sm text-muted">{role.organisationNote}</p>
                  )}
                </div>
                <div className="md:col-span-8">
                  <h3 className="text-3xl md:text-[2rem]">{role.title}</h3>
                  <p className="mt-4 max-w-2xl text-muted">{role.summary}</p>
                  <ul className="mt-5 max-w-2xl space-y-2">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="education-title" className="bg-surface py-16 md:py-24">
        <div className="shell">
          <p className="eyebrow">Education</p>
          <h2 id="education-title" className="mt-3 text-4xl md:text-5xl">
            Training
          </h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {education.map((entry) => (
              <li key={entry.id} className="border-t-2 border-ink pt-5">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">
                  {entry.start} to {entry.end}
                </p>
                <h3 className="mt-2 text-3xl">{entry.school}</h3>
                <p className="mt-1 font-semibold">{entry.credential}</p>
                <p className="mt-2 text-muted">{entry.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="pt-16 md:pt-24">
        <CompanyCta />
      </div>
    </>
  );
}
