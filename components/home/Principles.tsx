import Section from "@/components/Section";
import { principles } from "@/lib/site";

export default function Principles() {
  return (
    <Section
      id="how-i-work"
      eyebrow="How I work"
      title="A few things I hold to"
    >
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {principles.map((principle) => (
          <li key={principle.title} className="border-t-2 border-ink pt-5">
            <h3 className="text-2xl">{principle.title}</h3>
            <p className="mt-3 text-muted">{principle.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
