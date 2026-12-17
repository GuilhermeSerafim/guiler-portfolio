import type { Experience, Project } from "./data";

type ProjectContent = Pick<
  Project,
  | "eyebrow"
  | "title"
  | "description"
  | "decisionSummary"
  | "stage"
  | "problem"
  | "approach"
  | "decisions"
  | "outcome"
  | "resultHighlight"
  | "demoNotice"
>;

// Project names, category keys, technologies and destinations remain in data.ts.
export const englishProjectContent: Record<Project["id"], ProjectContent> = {
  georisk: {
    eyebrow: "TERRITORIAL INTELLIGENCE / WATER UTILITIES",
    title: "What should a field team investigate first?",
    description: "I built a workflow to screen water and wastewater sites for flood exposure.",
    decisionSummary: "Python rules calculate the indicator. AI explains the result.",
    stage: "Geospatial screening prototype",
    problem: "Before a site visit, a utility team needs to understand how a facility sits within the terrain and nearby waterways. A location alone tells the team little about what to check in the field.",
    approach: "I built a workflow that starts with a representative point on the map. The team defines the surrounding area and examines terrain, waterways, land cover and past surface water to guide its investigation.",
    decisions: [
      "Show the source and date of the hydrography lookup so the team can trace the evidence for the nearest waterway.",
      "Stop the calculation if valid hydrographic coverage is missing or the search finds no eligible body of water within 5 km.",
      "Calculate the indicator with rules in Python and use AI to explain the factors behind the classification.",
    ],
    outcome: "The prototype brings the preliminary indicator, its components and an explanation into one view of the surrounding area. Teams can use that evidence to plan a field visit or commission a more detailed study. The project placed second at the OpenAI Hackathon.",
  },
  orbcommu: {
    eyebrow: "WEB PRODUCT / COMMUNITIES",
    title: "Who was next in line when the group filled up?",
    description: "A waiting list for WhatsApp communities.",
    decisionSummary: "If two team members invite the same applicant at once, the system reserves just one spot.",
    stage: "Published web application",
    problem: "A campaign can attract more people than a group can admit. When a spot opens up, the team needs to know who arrived first, whose request has been reviewed and who already has an invitation.",
    approach: "People request a spot from their phones. In the dashboard, the team reviews requests in arrival order, records its decision and opens a WhatsApp conversation with the invitation ready to send.",
    decisions: [
      "Keep each person's original place in line when the team approves their request.",
      "Reuse the same reservation when two operators try to invite the same person at the same time.",
      "Record who confirmed sending the invitation and when. The invitee then has 24 hours to request entry to the group.",
    ],
    outcome: "The team can pick up a request and see who is waiting for review, who is ready for an invitation and whose invitation is still open.",
  },
  "seven-tools": {
    eyebrow: "FULL STACK / BUSINESS TOOLS",
    title: "AI for everyday sales workflows.",
    description: "I built interfaces and APIs for lead qualification.",
    decisionSummary: "AI interprets the conversation. Each company’s rules determine the score.",
    stage: "Professional project · partial implementation",
    problem:
      "Sales operations involve tasks that depend on context: drafting proposals, identifying bottlenecks, and prioritizing opportunities. The challenge was to bring these tools into one environment for members of the SEVEN ecosystem.",
    approach:
      "I implemented interfaces, APIs, and integrations for proposals, sales diagnostics, and lead qualification using React/TypeScript, Python/FastAPI, and PostgreSQL. The hub uses a shared chat interface with persisted conversation history and access for approved members.",
    decisions: [
      "Return the user and company in a single session response, removing a redundant HTTP request when initializing an authenticated session.",
      "Load modules by route and keep authentication and favorites providers off the public page.",
      "Persist conversation history and separate AI interpretation from lead qualification scoring, calculated in the backend using company-specific criteria.",
      "Design and implement Seven Plus eligibility through ClickUp: approve registrations whose email matches the company's contact in the member database and route the others for review.",
    ],
    outcome:
      "I reduced the API calls needed to load the user and company at authenticated session startup from two to one by combining them in a single response. I also implemented the ClickUp eligibility integration, approving registrations by email match and routing the rest for review.",
    resultHighlight: {
      value: "2 → 1",
      label: "session API calls",
      context: "User and company loaded at authenticated session startup.",
    },
  },
  playsenac: {
    eyebrow: "WEB PRODUCT / SCHEDULING",
    title: "Bookings and time slots in one workflow.",
    description: "I worked on the booking interface for a team project to reserve sports courts.",
    decisionSummary: "The booking list updates after each change without a page reload.",
    stage: "Team project",
    problem:
      "Court management needs to bring together availability, bookings, and administrative blocks, with clear information for the people making reservations and managing schedules.",
    approach:
      "I worked on the Angular frontend of a system built as a team, integrated with a Spring Boot API. My contribution includes booking and administration interfaces, forms, dialogs, responsive layouts, and HTTP communication. The team's backend handles conflict rules, time slot blocks, and persistence.",
    decisions: [
      "Integrate booking creation, retrieval, updates, and deletion with the API while maintaining typed contracts in the frontend.",
      "Use validated forms, dialogs, and loading and error feedback to guide the booking workflow.",
      "Update lists reactively with RxJS and paginate the administrative booking view.",
    ],
    outcome:
      "I integrated booking management operations into the Angular frontend, connecting the API to validated forms and reactive list updates. The team's system brings together bookings, court administration, and blocked time slots.",
  },
  mesa: {
    eyebrow: "FRONTEND / SALES EXPERIENCE",
    title: "From value proposition to application.",
    description: "I built the application page for Mesa de Negócios.",
    decisionSummary: "The form opens directly on mobile and in a dialog on desktop.",
    stage: "Published landing page",
    problem:
      "The offer needed to communicate its value proposition, participation criteria, and credibility, with a clear path to apply for a place across devices.",
    approach:
      "I built and improved the Grupo SEVEN / Grupo Nakamura landing page in React and TypeScript, using Tailwind CSS and shadcn/ui. I organized the sales narrative, resource pages, and application flow, with a Respondi form adapted to each device.",
    decisions: [
      "Direct all calls to action to a single step: a Respondi form in a modal on desktop and direct navigation on mobile.",
      "Split the code, load the form on demand, and defer mounting secondary sections to reduce the entry JavaScript file.",
      "Automate linting, tests, and builds with GitHub Actions and connect the repository to Vercel.",
    ],
    outcome:
      "I reduced the entry JavaScript file size by 52.4%, from 540.93 to 257.50 kB, through code splitting, on-demand loading, and deferred mounting of React components. The measurement compares the entry file from two builds recorded on May 15, 2026.",
    resultHighlight: {
      value: "−52.4%",
      label: "entry JavaScript",
      context: "540.93 → 257.50 kB across two builds on May 15, 2026.",
    },
  },
};

export const englishExperience: Experience[] = [
  {
    company: "Naka&Co",
    role: "Full Stack Developer",
    period: "FEB — AUG 2026",
    field: "SALES TOOLS / AI",
    number: "01",
    description:
      "Interfaces, APIs, and integrations for AI sales tools, alongside improvements to customer acquisition pages.",
    contributions: [
      "Reduced Mesa de Negócios entry JavaScript by 52.4% between builds.",
      "Initialized SEVEN Tools sessions with one API call instead of two.",
      "Built features for proposals, sales diagnostics, and lead qualification.",
    ],
    stack: "React / TypeScript / Python / FastAPI / PostgreSQL / SQLAlchemy / Alembic / OpenAI API",
  },
  {
    company: "Quipux",
    role: "Mid-level Full Stack Developer",
    period: "APR — SEP 2025",
    field: "E-GOVERNMENT",
    number: "02",
    description:
      "Modernized systems used in day-to-day public service delivery.",
    contributions: [
      "Migrated from AngularJS to Angular 17+.",
      "Optimized 12+ REST endpoints with Spring Boot and SQL.",
      "Reviewed legacy queries, indexes, and dependencies.",
    ],
    stack: "Java / Spring Boot / Angular / SQL",
  },
  {
    company: "Tokio Marine",
    role: "Full Stack Developer",
    period: "AUG 2023 — NOV 2024",
    field: "INSURANCE",
    number: "03",
    description:
      "Architecture and performance work on an insurance billing platform.",
    contributions: [
      "Restructured the platform with .NET 7, Onion Architecture, and SOLID.",
      "Optimized 15+ stored procedures and queries.",
      "Modernized the interface with React and Material UI.",
    ],
    stack: "C# / .NET / React / SQL Server",
  },
];
