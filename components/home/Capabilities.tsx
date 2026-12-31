import { Check } from "lucide-react";

import Section from "@/components/Section";
import { capabilities } from "@/lib/site";

export default function Capabilities() {
  return (
    <Section
      id="what-i-do"
      eyebrow="What I do"
      title="Five things I have done for real businesses"
      intro="Not a list of tools. These are the kinds of work I have been paid to do, with examples of each."
    >
      <ol className="border-t border-line">
        {capabilities.map((capability, index) => (
          <li
            key={capability.id}
            id={capability.id}
            className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-8 md:py-10"
          >
            <div className="flex items-baseline gap-4 md:col-span-4">
              <span
                aria-hidden="true"
                className="font-display text-lg italic text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-2xl md:text-[1.75rem]">{capability.title}</h3>
            </div>
            <p className="text-muted md:col-span-4">{capability.summary}</p>
            <ul className="space-y-2 md:col-span-4">
              {capability.done.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check
                    aria-hidden="true"
                    className="mt-1.5 h-4 w-4 shrink-0 text-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
