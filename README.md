# benjaminklarer.com

Personal site for Benjamin Klarer. Three pages (Home, About, Work) built with Next.js 16, React 19 and Tailwind CSS 4, deployed on Vercel at https://www.benjaminklarer.com.

## Commands

```bash
npm run dev        # local development at http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

## Editing content

Every fact on the site lives in [`lib/site.ts`](lib/site.ts): name, bio, numbers, roles, dates, profile links. Pages, page metadata and structured data all read from that file, so a fact changed there changes everywhere. Do not hard-code facts in page files.

Things still to fill in (search for `TODO(ben)`):

- **Profile URLs.** `personalProfiles` (LinkedIn, X, YouTube) and `companyProfiles` (LinkedIn page, Facebook, Instagram). A profile with an empty `url` is hidden and left out of structured data.
- **Headshot.** Replace `public/images/benjamin-klarer.jpg` (portrait, at least 1200px wide). Keep the file name.
- **Testimonials.** There is no testimonial section yet. Add one when there are real quotes.

There is deliberately no email address on the site.

## SEO

- Per-page titles, descriptions, canonical URLs and Open Graph data via the Next.js Metadata API.
- Structured data in [`lib/schema.ts`](lib/schema.ts): a `Person`, the `Organization` for Practical A.T. and a `WebSite`, plus a `ProfilePage` on `/about`.
- `/sitemap.xml`, `/robots.txt` and a generated share image.
- `/portfolio` and `/experience` (old URLs) redirect permanently to `/work`.

### Checklist outside this repo

1. Use the bio text in `person.bio` in `lib/site.ts` (it is not shown on the site), the same headshot and the name "Benjamin Klarer" on every profile.
2. Link each profile back to https://www.benjaminklarer.com.
3. Verify the domain in Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`.
4. Turn on Web Analytics and Speed Insights for the project in the Vercel dashboard. The components are already in the layout.
5. On practicalat.com, set the Organization's `founder` to `{ "@id": "https://www.benjaminklarer.com/#person" }` and use `https://practicalat.com/#organization` as the Organization `@id`, so the two sites confirm each other.

## Security

Response headers are set in [`next.config.ts`](next.config.ts): Content-Security-Policy, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, Referrer-Policy and Permissions-Policy. The site has no forms and no third-party scripts apart from Vercel Analytics. If a new external script or image host is added, it has to be allowed in the CSP there.
