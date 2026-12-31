import type { Metadata } from "next";

import { person } from "@/lib/site";

type PageMetadataInput = {
  /** Short page title; the layout template appends the name. */
  title: string;
  description: string;
  /** Path starting with a slash, for example "/about". */
  path: string;
};

/**
 * Metadata for an inner page. Next.js replaces the whole `openGraph` object
 * when a page sets it, so the shared fields and share image are repeated here
 * instead of being inherited from the root layout.
 */
export function pageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${person.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "profile",
      siteName: person.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/opengraph-image"],
    },
  };
}
