/**
 * Single source of truth for every fact on the site.
 *
 * Pages, metadata and structured data (JSON-LD) all read from here, so the
 * name, dates, numbers and links can never drift apart. Edit facts here, not
 * in the page files.
 */

export const SITE_URL = "https://www.benjaminklarer.com";

export const person = {
  name: "Benjamin Klarer",
  alternateName: "Ben Klarer",
  firstName: "Ben",
  jobTitle: "Automation and AI Implementation Consultant",
  role: "Founder of Practical A.T.",
  tagline: "Automation and AI implementation for small and medium businesses",
  location: {
    region: "Arizona",
    regionCode: "AZ",
    country: "US",
  },
  /** One sentence. Used for meta descriptions and the Person schema. */
  summary:
    "Benjamin Klarer is the founder of Practical A.T. in Arizona. He builds automation, AI workflows and marketing systems that help small and medium businesses answer leads faster and book more jobs.",
  /**
   * Third-person bio for LinkedIn and other profiles. Not shown on this site.
   * Reuse the exact text elsewhere so search engines and AI assistants see one
   * consistent story.
   */
  bio: [
    "Benjamin Klarer is the founder of Practical A.T., where he sets up automation, AI workflows and marketing systems for small and medium businesses. His work covers lead follow-up, appointment reminders, review management, paid ads and reporting.",
    "Before that he spent five years in sales at Verizon, advised more than 200 small-business clients as an Enrolled Agent, and trained as a software developer before AI coding tools existed. He spent two years building web applications and managing projects with Eightfold Technologies. He holds a degree in Business Management from the University of Arizona and lives in Arizona.",
  ],
  image: "/images/benjamin-klarer.jpg",
  /**
   * Wide photo shown across the Home hero. TODO(ben): swap for a landscape
   * photo where you are smiling and roughly centered, at least 2000px wide.
   * `focus` is the CSS object-position that keeps your face in the crop.
   */
  heroImage: {
    src: "/images/benjamin-klarer-cutout.webp",
    alt: "Benjamin Klarer smiling, in a navy t-shirt",
    width: 1400,
    height: 1212,
  },
} as const;

export const company = {
  name: "Practical A.T.",
  legalName: "Practical Accounting & Tax LLC",
  url: "https://practicalat.com",
  description:
    "Practical A.T. sets up automation, AI workflows and marketing systems for small and medium businesses, and is launching AI workshops to train their employees.",
  foundingDate: "2020",
  /** How the trade name relates to the legal entity. Shown in the footer. */
  relationship: "the automation division of",
} as const;

/** Professional licenses. Used in quick facts, the Work page and structured data. */
export const credentials = [
  {
    name: "Enrolled Agent",
    issuer: "Internal Revenue Service",
    issuerShort: "IRS",
    note: "Federal license to represent taxpayers before the IRS.",
  },
] as const;

export type Profile = { label: string; url: string };

/**
 * TODO(ben): paste each profile URL as it gets created.
 * A profile with an empty url is not shown anywhere and is left out of the
 * structured data, so it is safe to leave blanks.
 */
export const personalProfiles: Profile[] = [
  { label: "LinkedIn", url: "" },
  { label: "X", url: "" },
  { label: "YouTube", url: "" },
];

export const companyProfiles: Profile[] = [
  { label: "LinkedIn", url: "" },
  { label: "Facebook", url: "" },
  { label: "Instagram", url: "" },
];

export const live = (profiles: Profile[]) =>
  profiles.filter((profile) => profile.url.trim() !== "");

export const stats = {
  context: "Most recent project for a local small business. In six months:",
  items: [
    { value: "300+", label: "additional leads generated" },
    { value: "$500K+", label: "in additional jobs from those leads" },
    { value: "< 5 min", label: "lead response time" },
    { value: "2×", label: "appointment show rate" },
  ],
} as const;

export const capabilities = [
  {
    id: "automation",
    title: "Automation",
    summary:
      "Follow-up that happens on its own, so no lead waits on someone remembering to call back.",
    done: [
      "Appointment reminder texts in GoHighLevel",
      "Text and email nurture for new and quiet leads",
      "Lead response time cut to under five minutes",
    ],
  },
  {
    id: "ai",
    title: "AI implementation",
    summary:
      "AI put to work on everyday tasks where it saves real time, with a person still checking the result.",
    done: [
      "AI-drafted replies to reviews and client questions",
      "Automated reporting on SEO competitors and ad performance",
      "AI used to design and improve GoHighLevel workflows",
    ],
  },
  {
    id: "project-management",
    title: "Project and task management",
    summary:
      "Keeping work moving: clear scope, clear priorities, and nothing stuck waiting on an answer.",
    done: [
      "Coordinated between multiple teams to keep tasks and dependencies updated, and kept the client informed",
      "Scoped and prioritized work across several projects at once",
      "Turned QA findings into tracked, assignable tasks",
      "Handled client communication and deadlines",
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    summary:
      "The full path from an ad to a booked job, measured at every step.",
    done: [
      "Lead funnel built from Meta ads",
      "Removed false negative reviews from Google and Yelp",
      "Ongoing website management",
    ],
  },
  {
    id: "development",
    title: "Full-stack development",
    summary:
      "The foundation under everything else. I learned to program before AI could write the code for me.",
    done: [
      "JavaScript, TypeScript and Next.js",
      "Web apps for dispatch, e-commerce and business brokering",
      "n8n, GoHighLevel and Airtable",
    ],
  },
] as const;

export const caseStudy = {
  title: "A lead system for a local small business",
  problem:
    "Leads came in but follow-up depended on someone being free to call back. Appointments were missed, and false negative reviews sat on the company's Google and Yelp listings.",
  built: [
    "A lead funnel running from Meta ads",
    "Appointment reminder texts through GoHighLevel",
    "Text and email nurture sequences",
    "Reputation management, including removal of false negative reviews from Google and Yelp",
    "Website management",
  ],
  outcome:
    "Over six months the system generated more than 300 additional leads and over $500,000 in additional jobs. Lead response time dropped to under five minutes and the appointment show rate doubled.",
} as const;

export const principles = [
  {
    title: "Find the bottleneck",
    body: "I start with the bottleneck because fixing it has the largest impact on the business. Everything else waits until the biggest constraint is dealt with.",
  },
  {
    title: "Fix the process, then automate",
    body: "Automating a messy process gives you a faster mess. I map how the work really happens before I build anything.",
  },
  {
    title: "Follow the numbers",
    body: "If it matters, it gets measured: leads, response times, show rates, revenue. The numbers decide what gets built next.",
  },
  {
    title: "Plain language, built for real use",
    body: "You should understand what was built and why, and your team should still be using it on a busy Tuesday. No jargon and no black boxes.",
  },
] as const;

export type Role = {
  id: string;
  title: string;
  organisation: string;
  organisationNote?: string;
  start: string;
  end: string;
  summary: string;
  points: string[];
};

export const roles: Role[] = [
  {
    id: "practical-at",
    title: "Founder, automation and AI implementation",
    organisation: "Practical A.T.",
    start: "March 2023",
    end: "Present",
    summary:
      "I launched the automation side of my company in March 2023. Since March 2025 I have worked independently through it, setting up lead management, follow-up and marketing systems for small and medium businesses.",
    points: [
      "Built a lead funnel from Meta ads that produced 300+ additional leads and $500,000+ in additional jobs in six months for one client",
      "Brought lead response time under five minutes and doubled the appointment show rate with GoHighLevel text automation",
      "Set up text and email nurture sequences for new and returning leads",
      "Removed false negative reviews from Google and Yelp",
      "Automated reporting on SEO competitors and ad performance, and use AI to draft replies to reviews and client questions",
    ],
  },
  {
    id: "eightfold",
    title: "Full-stack developer",
    organisation: "Eightfold Technologies",
    organisationNote: "Marketing and development company. Contracted through Practical A.T.",
    start: "March 2023",
    end: "March 2025",
    summary:
      "I built web applications, mostly on the frontend, and managed the tasks that kept each project moving from request to release.",
    points: [
      "A dispatch app for scheduling police officers on private jobs, including a report builder and a messaging tool for email, SMS and push notifications",
      "An e-commerce shop for a health products company",
      "A Shopify store for commercial kitchen equipment",
      "A web app for a business brokerage",
      "Coordinated between multiple teams to keep tasks and dependencies updated, and kept the client informed",
      "Ran QA on each app and turned the findings into tracked tasks",
      "Scoped work, set priorities and handled client communication",
      "Met regularly with the CEO and CTO to improve how projects were run",
    ],
  },
  {
    id: "tax",
    title: "Owner and tax strategist",
    organisation: "Practical Accounting & Tax LLC",
    organisationNote: "Working with E.R. Taxes",
    start: "January 2020",
    end: "December 2023",
    summary:
      "I founded my company to provide tax strategy, tax preparation, accounting and reporting for small businesses, working with E.R. Taxes.",
    points: [
      "Licensed as an Enrolled Agent by the IRS",
      "Built tailored tax strategies for more than 200 clients",
      "Prepared returns, kept books and produced financial reports",
      "Tested and evaluated software tools for the practice",
      "Grew the business through referrals",
    ],
  },
  {
    id: "verizon",
    title: "Solutions Specialist",
    organisation: "Verizon",
    organisationNote: "Retail store",
    start: "2015",
    end: "2020",
    summary:
      "I sold in a Verizon retail store and took on much of the work that kept it running day to day.",
    points: [
      "Took part in Verizon's leadership development program",
      "Assigned keyholder: opened and closed the store and covered acting-manager duties",
      "Managed store inventory",
      "Ran workshops that taught people about their phones and how to use them",
      "Handled technical support for customers, including de-escalating difficult situations",
      "Provided internal tech support for the store team",
    ],
  },
];

export const education = [
  {
    id: "flatiron",
    school: "Flatiron School",
    credential: "Full-stack software engineering",
    start: "May 2022",
    end: "May 2023",
    note: "JavaScript, React, Ruby and Rails, learned and practiced before AI coding assistants.",
  },
  {
    id: "arizona",
    school: "University of Arizona",
    credential: "Business Management",
    start: "August 2011",
    end: "May 2015",
    note: "Won the entrepreneurship capstone competition against about 30 teams.",
  },
] as const;

export const toolbox = [
  {
    group: "AI",
    items: ["AI-drafted customer replies", "Automated reporting", "Workflow design", "AI-assisted development"],
  },
  {
    group: "Marketing",
    items: ["Meta Ads", "Google Business Profile", "Yelp", "SMS and email sequences", "Website management"],
  },
  {
    group: "Software",
    items: ["n8n", "GoHighLevel", "Airtable", "JavaScript", "TypeScript", "Next.js"],
  },
  {
    group: "Business",
    items: ["Small and medium business operations", "Process design", "Bottleneck analysis", "Project management", "Client communication"],
  },
] as const;

export const knowsAbout = [
  "Business process automation",
  "AI implementation",
  "Marketing automation",
  "GoHighLevel",
  "Lead management",
  "Project management",
  "Task management",
  "Meta advertising",
  "Reputation management",
  "Full-stack web development",
  "Small business operations",
  "Process improvement",
  "Bottleneck analysis",
  "n8n",
  "Airtable",
] as const;

export const quickFacts = [
  { term: "Name", detail: "Benjamin Klarer" },
  { term: "Role", detail: "Founder of Practical A.T." },
  {
    term: "Focus",
    detail: "Automation, AI implementation, and project and task management",
  },
  { term: "Works with", detail: "Small and medium businesses" },
  { term: "Based in", detail: "Arizona" },
  { term: "Education", detail: "Business Management, University of Arizona (2015)" },
  { term: "Training", detail: "Full-stack software engineering, Flatiron School (2023)" },
  { term: "License", detail: "Enrolled Agent (IRS)" },
  { term: "Background", detail: "Small-business advising, sales and software development" },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
] as const;
