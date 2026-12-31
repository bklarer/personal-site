type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renders structured data. Content comes only from lib/site.ts, never user input. */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
