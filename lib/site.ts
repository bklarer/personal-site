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
  tagline: "Automation and AI implementation for local service businesses",
  location: {
    city: "Prescott",
    region: "Arizona",
    regionCode: "AZ",
    country: "US",
  },
  /** One sentence. Used for meta descriptions and the Person schema. */
  summary:
    "Benjamin Klarer is the founder of Practical A.T. in Prescott, Arizona. He builds automation, AI workflows and marketing systems that help local service businesses answer leads faster and book more jobs.",
  /**
   * The official third-person bio. Reuse this exact text on LinkedIn and every
   * other profile so search engines and AI assistants see one consistent story.
   */
  bio: [
    "Benjamin Klarer is the founder of Practical A.T., where he sets up automation, AI workflows and marketing systems for local service businesses. His work covers lead follow-up, appointment reminders, review management, paid ads and reporting.",
    "He started his career in tax strategy and accounting, serving more than 200 clients, then trained as a full-stack developer at Flatiron School before AI coding tools existed. He spent two years building web applications and managing projects with Eightfold Technologies. He holds a degree in Business Management from the University of Arizona and lives in Prescott, Arizona.",
  ],
  image: "/images/benjamin-klarer.jpg",
} as const;

export const company = {
  name: "Practical A.T.",
  legalName: "Practical Accounting & Tax LLC",
  url: "https://practicalat.com",
  description:
    "Practical A.T. sets up automation, AI workflows and marketing systems for local service businesses.",
  foundingDate: "2020",
} as const;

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
  context: "In six months, for one local service business in Arizona",
  items: [
    { value: "300+", label: "leads generated" },
    { value: "$500K+", label: "in jobs from those leads" },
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
      "JavaScript, TypeScript, React and Next.js",
      "Ruby and Rails",
      "Web apps for dispatch, e-commerce and business brokering",
    ],
  },
] as const;

export const caseStudy = {
  title: "A lead system for a local service business in Arizona",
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
    "Over six months the system generated more than 300 leads and over $500,000 in jobs. Lead response time dropped to under five minutes and the appointment show rate doubled.",
} as const;

export const principles = [
  {
    title: "Fix the process first",
    body: "Automating a messy process gives you a faster mess. I map how the work really happens before I build anything.",
  },
  {
    title: "Follow the numbers",
    body: "Years in tax strategy left me with a habit: if it matters, it gets measured. Leads, response times, show rates, revenue.",
  },
  {
    title: "Plain language",
    body: "You should understand what was built and why. No jargon, no black boxes, and a straight answer when something will not work.",
  },
  {
    title: "Built for the people using it",
    body: "A system only helps if the team uses it on a busy Tuesday. I keep things simple enough to survive real life.",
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
      "I launched the automation side of my company in March 2023. Since March 2025 I have worked independently through it, setting up lead management, follow-up and marketing systems for local service businesses.",
    points: [
      "Built a lead funnel from Meta ads that produced 300+ leads and $500,000+ in jobs in six months for one client",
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
      "Built tailored tax strategies for more than 200 clients",
      "Prepared returns, kept books and produced financial reports",
      "Tested and evaluated software tools for the practice",
      "Grew the business through referrals",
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

/** Compact version of the story for the home page. */
export const path = [
  {
    years: "2011 to 2015",
    title: "Business degree",
    body: "Business Management at the University of Arizona. Won the entrepreneurship capstone competition.",
  },
  {
    years: "2020",
    title: "Tax strategy",
    body: "Founded Practical Accounting & Tax and served more than 200 clients.",
  },
  {
    years: "2022 to 2025",
    title: "Software",
    body: "Learned to code at Flatiron School, then built web apps and managed projects with Eightfold Technologies.",
  },
  {
    years: "2025 to now",
    title: "Automation and AI",
    body: "Working independently through Practical A.T. for local service businesses.",
  },
] as const;

export const toolbox = [
  {
    group: "Automation and marketing",
    items: ["GoHighLevel", "Meta Ads", "Google Business Profile", "Yelp", "SMS and email sequences"],
  },
  {
    group: "AI",
    items: ["AI-drafted customer replies", "Automated reporting", "Workflow design", "AI-assisted development"],
  },
  {
    group: "Software",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "Ruby", "Rails", "Shopify"],
  },
  {
    group: "Business",
    items: ["Tax strategy", "Accounting", "Financial reporting", "Project management", "Client communication"],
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
  "Tax strategy",
] as const;

export const quickFacts = [
  { term: "Name", detail: "Benjamin Klarer" },
  { term: "Role", detail: "Founder of Practical A.T." },
  {
    term: "Focus",
    detail: "Automation, AI implementation, and project and task management",
  },
  { term: "Works with", detail: "Local service businesses" },
  { term: "Based in", detail: "Prescott, Arizona" },
  { term: "Education", detail: "Business Management, University of Arizona (2015)" },
  { term: "Training", detail: "Full-stack software engineering, Flatiron School (2023)" },
  { term: "Background", detail: "Tax strategy, accounting and software development" },
] as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
] as const;
