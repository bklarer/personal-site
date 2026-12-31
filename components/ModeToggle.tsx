"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative grid h-11 w-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
    >
      <Sun
        aria-hidden="true"
        className="h-[1.15rem] w-[1.15rem] transition-transform dark:scale-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute h-[1.15rem] w-[1.15rem] scale-0 transition-transform dark:scale-100"
      />
      <span className="sr-only">Switch between light and dark theme</span>
    </button>
  );
}
