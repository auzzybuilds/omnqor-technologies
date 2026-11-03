export const brand = {
  name: "OMNQOR Technologies",
  shortName: "OMNQOR",
  tagline: "THE CORE OF WHAT'S NEXT.",
  secondary: "Engineering. Intelligence. Innovation. Together.",
  description:
    "OMNQOR is a technology company and innovation ecosystem connecting developers, engineers, founders, and businesses to build software, develop products, and launch new ventures.",
  supportEmail: "hello@omnqor.com",
} as const;

export const navLinks = [
  { href: "/about", label: "About" },
  { href: "/ecosystem", label: "Ecosystem" },
  { href: "/projects", label: "Projects" },
  { href: "/build", label: "Build With Us" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export const ecosystemPillars = [
  {
    id: "network",
    name: "OMNQOR Network",
    status: "In development",
    summary:
      "A community where developers and technical professionals connect, exchange knowledge, find collaborators, and form teams.",
    detail:
      "Network is being designed as the connective tissue of the ecosystem—profiles, skills, collaboration spaces, and project matching. It is planned infrastructure, not a live community product yet.",
  },
  {
    id: "labs",
    name: "OMNQOR Labs",
    status: "In development",
    summary:
      "An environment for experimentation, research, engineering, and product development.",
    detail:
      "Labs will host applied research and engineering prototypes. Current work focuses on establishing standards, tooling, and review practices before public-facing experiments ship.",
  },
  {
    id: "ventures",
    name: "OMNQOR Ventures",
    status: "Planned",
    summary:
      "A future initiative focused on helping promising ideas become businesses.",
    detail:
      "Ventures is a planned pathway from concept to company—structured support for technical founders building inside the OMNQOR ecosystem. It is not operating as an investment or accelerator program today.",
  },
  {
    id: "systems",
    name: "OMNQOR Systems",
    status: "In development",
    summary:
      "Software products, infrastructure, and SaaS solutions developed under the company.",
    detail:
      "Systems covers product engineering for tools and platforms that OMNQOR builds and operates. Early concepts are internal; public releases will be listed on the Projects page when ready.",
  },
] as const;

export const roles = [
  "Software Engineer",
  "Full-Stack Developer",
  "Backend Developer",
  "Frontend Developer",
  "AI Engineer",
  "Machine Learning Engineer",
  "DevOps Engineer",
  "UI/UX Designer",
  "Product Manager",
  "Startup Founder",
  "Technical Entrepreneur",
  "Other",
] as const;

export const experienceLevels = [
  "Student / Early career",
  "1–3 years",
  "3–5 years",
  "5–10 years",
  "10+ years",
] as const;

export const inquiryCategories = [
  "Business partnership",
  "Product or engineering inquiry",
  "Press / media",
  "Careers question",
  "General",
] as const;

export const applicationStatuses = [
  "new",
  "reviewing",
  "interview",
  "accepted",
  "declined",
] as const;

export type ApplicationStatus = (typeof applicationStatuses)[number];
