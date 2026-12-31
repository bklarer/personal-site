"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-1 sm:gap-2">
      {nav.map((item) => {
        const active = pathname === item.href;
        return (
          <li key={item.href} className={cn(item.href === "/" && "hidden sm:block")}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-3 text-[0.95rem] font-medium transition-colors sm:px-4",
                active ? "text-accent" : "text-ink hover:text-accent",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
