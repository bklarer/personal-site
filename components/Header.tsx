import Link from "next/link";

import { ModeToggle } from "@/components/ModeToggle";
import { NavLinks } from "@/components/NavLinks";
import { person } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="whitespace-nowrap font-display text-lg font-medium tracking-tight text-ink sm:text-xl"
        >
          {person.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-3">
          <NavLinks />
          <ModeToggle />
        </nav>
      </div>
    </header>
  );
}
