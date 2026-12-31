import {
  SITE_URL,
  company,
  companyProfiles,
  credentials,
  education,
  knowsAbout,
  live,
  person,
  personalProfiles,
} from "@/lib/site";

/**
 * Stable identifiers. practicalat.com should reference the same PERSON_ID as
 * the founder of its Organization so the two sites confirm each other.
 */
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANISATION_ID = `${company.url}/#organization`;

const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: person.name,
  alternateName: person.alternateName,
  givenName: "Benjamin",
  familyName: "Klarer",
  url: SITE_URL,
  image: `${SITE_URL}${person.image}`,
  jobTitle: person.jobTitle,
  description: person.summary,
  address: {
    "@type": "PostalAddress",
    addressLocality: person.location.city,
    addressRegion: person.location.regionCode,
    addressCountry: person.location.country,
  },
  worksFor: { "@id": ORGANISATION_ID },
  alumniOf: education.map((entry) => ({
    "@type": "EducationalOrganization",
    name: entry.school,
  })),
  hasCredential: credentials.map((credential) => ({
    "@type": "EducationalOccupationalCredential",
    name: credential.name,
    credentialCategory: "license",
    recognizedBy: { "@type": "GovernmentOrganization", name: credential.issuer },
  })),
  knowsAbout: [...knowsAbout],
  sameAs: [...live(personalProfiles).map((profile) => profile.url), company.url],
};

const organisationNode = {
  "@type": "Organization",
  "@id": ORGANISATION_ID,
  name: company.name,
  legalName: company.legalName,
  url: company.url,
  description: company.description,
  foundingDate: company.foundingDate,
  founder: { "@id": PERSON_ID },
  ...(live(companyProfiles).length > 0 && {
    sameAs: live(companyProfiles).map((profile) => profile.url),
  }),
};

const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: person.name,
  description: person.summary,
  inLanguage: "en-US",
  publisher: { "@id": PERSON_ID },
};

/** Site-wide graph, rendered once in the root layout. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [personNode, organisationNode, websiteNode],
};

/** Page-level node for the About page. */
export const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/about#profilepage`,
  url: `${SITE_URL}/about`,
  name: `About ${person.name}`,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
};
