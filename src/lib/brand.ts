export const brand = {
  name: "OMNQOR Technologies",
  shortName: "OMNQOR",
  tagline: "THE CORE OF WHAT'S NEXT.",
  secondary: "Engineering. Intelligence. Innovation. Together.",
  description:
    "OMNQOR Technologies is a software company and innovation ecosystem. We bring developers, engineers, founders, and businesses together to build products, collaborate on ambitious work, and launch new ventures.",
  supportEmail: "hello@omnqor.com",
  mission:
    "Bring talented people, powerful technology, and ambitious ideas together to build what would be impossible alone.",
  vision:
    "A lasting technology company where exceptional people form teams, ship software, and grow ventures from a shared foundation of engineering excellence.",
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
      "Where developers and technical professionals connect, share knowledge, find collaborators, and form teams.",
    detail:
      "Network is the people layer of OMNQOR—profiles, skills, collaboration spaces, and pathways to form teams around real work. We are designing it as durable infrastructure for the ecosystem, not a disposable chat room.",
  },
  {
    id: "labs",
    name: "OMNQOR Labs",
    status: "In development",
    summary:
      "Where ideas are pressure-tested through research, experimentation, and engineering.",
    detail:
      "Labs is the environment for prototypes, applied research, and technical exploration. The goal is simple: turn promising ideas into working systems with rigorous standards before they become products or ventures.",
  },
  {
    id: "ventures",
    name: "OMNQOR Ventures",
    status: "Planned",
    summary:
      "Where strong technical ideas become real businesses.",
    detail:
      "Ventures is our planned path from concept to company—helping technical founders and teams inside the OMNQOR ecosystem build, launch, and scale products with structure and support.",
  },
  {
    id: "systems",
    name: "OMNQOR Systems",
    status: "In development",
    summary:
      "Software products, platforms, and infrastructure built and operated by OMNQOR.",
    detail:
      "Systems is the product arm of the company—tools, platforms, and SaaS that OMNQOR engineers and ships. Public releases will appear in Projects as they are ready.",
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
