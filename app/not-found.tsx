import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell py-24 md:py-36">
      <p className="eyebrow">Page not found</p>
      <h1 className="mt-4 max-w-2xl text-5xl md:text-6xl">
        That page has moved or never existed.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        The site was rebuilt recently, so some old links no longer work.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/work" className="btn btn-quiet">
          See my work
        </Link>
      </div>
    </section>
  );
}
