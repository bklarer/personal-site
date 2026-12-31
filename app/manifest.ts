import type { MetadataRoute } from "next";

import { person } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: person.name,
    short_name: person.name,
    description: person.summary,
    start_url: "/",
    display: "browser",
    background_color: "#f5eee2",
    theme_color: "#f5eee2",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
