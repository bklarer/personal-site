import Link from "next/link";

import ProfileLinks from "@/components/ProfileLinks";
import { company, nav, person, personalProfiles } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-medium">{person.name}</p>
          <p className="mt-3 max-w-sm text-muted">
            {person.tagline}. Based in {person.location.city},{" "}
            {person.location.region}.
          </p>
          <ProfileLinks
            profiles={personalProfiles}
            owner={person.name}
            className="mt-5"
          />
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Pages</p>
          <ul className="mt-4 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-9 items-center hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Work with me</p>
          <p className="mt-4 text-muted">
            Business inquiries go through my company.
          </p>
          <a
            href={company.url}
            rel="noopener"
            className="link mt-2 inline-flex min-h-9 items-center font-semibold"
          >
            {company.name}
          </a>
        </div>
      </div>

      <div className="shell">
        <p className="border-t border-line py-6 text-sm text-muted">
          © {new Date().getFullYear()} {person.name}. {company.name} is{" "}
          {company.relationship} {company.legalName}.
        </p>
      </div>
    </footer>
  );
}
